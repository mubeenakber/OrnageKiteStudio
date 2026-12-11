import { getInMemoryIdToken } from '../contexts/AuthContext';
import { CaseStudy, InsightArticle } from '../types';

export interface EmailNotificationMeta {
  sent: boolean;
  recipient: string;
  provider: string;
  timestamp: string;
  error?: string;
}

export interface MailerStatus {
  recipient: string;
  configured: boolean;
  provider: string;
}

export interface FormSubmission {
  id: string;
  uid?: string | null;
  type: string;
  stage: string;
  disciplines: string[];
  timeline: string;
  budgetRange: string;
  name: string;
  email: string;
  company: string;
  brief: string;
  files: { url: string; originalName: string; size?: number }[];
  recommendedPackage: string;
  estimatedBudget: string;
  turnaround: string;
  status: 'new' | 'contacted' | 'scoped' | 'in_progress';
  notes: string;
  emailNotification?: EmailNotificationMeta;
  createdAt: string;
}

function buildAuthHeaders(extra: Record<string, string> = {}): Record<string, string> {
  const headers: Record<string, string> = { ...extra };
  const token = getInMemoryIdToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  const studioToken = sessionStorage.getItem('oks_admin_token');
  if (studioToken) {
    headers['x-studio-token'] = studioToken;
  }
  return headers;
}

export const api = {
  // Admin Login
  async adminLogin(email: string, password: string): Promise<{ token: string; email: string }> {
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const json = await res.json();
    if (!res.ok || !json.token) {
      throw new Error(json.error || 'Invalid credentials');
    }
    return { token: json.token, email: json.email };
  },

  async getMailerStatus(): Promise<{ recipient: string; configured: boolean; provider: string }> {
    const res = await fetch('/api/admin/mailer-status', {
      headers: buildAuthHeaders(),
    });
    if (!res.ok) throw new Error('Failed to fetch mailer status');
    const json = await res.json();
    return json.data;
  },

  async sendTestEmail(): Promise<EmailNotificationMeta> {
    const res = await fetch('/api/admin/test-email', {
      method: 'POST',
      headers: buildAuthHeaders(),
    });
    if (!res.ok) throw new Error('Failed to run test email');
    const json = await res.json();
    return json.data;
  },

  // Insights / Blog CMS
  async getInsights(category?: string, search?: string, includeDrafts = false): Promise<InsightArticle[]> {
    try {
      const params = new URLSearchParams();
      if (category && category !== 'All' && category !== 'all') params.append('category', category);
      if (search) params.append('search', search);
      if (includeDrafts) params.append('includeDrafts', 'true');

      const res = await fetch(`/api/insights?${params.toString()}`, {
        headers: includeDrafts ? buildAuthHeaders() : undefined,
      });
      if (!res.ok) throw new Error('Failed to fetch insights');
      const json = await res.json();
      return json.data;
    } catch (e) {
      console.warn('Backend unavailable, using fallback', e);
      return [];
    }
  },

  async createInsight(data: Partial<InsightArticle>): Promise<InsightArticle | null> {
    const res = await fetch('/api/insights', {
      method: 'POST',
      headers: buildAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(data),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(json.error || 'Failed to create blog post');
    return json.data;
  },

  async updateInsight(id: string, data: Partial<InsightArticle>): Promise<InsightArticle | null> {
    const res = await fetch(`/api/insights/${encodeURIComponent(id)}`, {
      method: 'PUT',
      headers: buildAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(data),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(json.error || 'Failed to update blog post');
    return json.data;
  },

  async deleteInsight(id: string): Promise<boolean> {
    const res = await fetch(`/api/insights/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: buildAuthHeaders(),
    });
    return res.ok;
  },

  // Case Studies CMS
  async getCaseStudies(): Promise<CaseStudy[]> {
    try {
      const res = await fetch('/api/case-studies');
      if (!res.ok) throw new Error('Failed to fetch case studies');
      const json = await res.json();
      return json.data;
    } catch {
      return [];
    }
  },

  async createCaseStudy(data: Partial<CaseStudy>): Promise<CaseStudy | null> {
    const res = await fetch('/api/case-studies', {
      method: 'POST',
      headers: buildAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create case study');
    const json = await res.json();
    return json.data;
  },

  async updateCaseStudy(id: string, data: Partial<CaseStudy>): Promise<CaseStudy | null> {
    const res = await fetch(`/api/case-studies/${id}`, {
      method: 'PUT',
      headers: buildAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update case study');
    const json = await res.json();
    return json.data;
  },

  async deleteCaseStudy(id: string): Promise<boolean> {
    const res = await fetch(`/api/case-studies/${id}`, {
      method: 'DELETE',
      headers: buildAuthHeaders(),
    });
    return res.ok;
  },

  // Submissions (Package Finder & Client Onboarding)
  async submitBrief(payload: any): Promise<FormSubmission> {
    const res = await fetch('/api/submissions', {
      method: 'POST',
      headers: buildAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error('Failed to submit brief');
    const json = await res.json();
    return json.data;
  },

  async getMySubmissions(): Promise<FormSubmission[]> {
    const res = await fetch('/api/me/submissions', {
      headers: buildAuthHeaders(),
    });
    if (!res.ok) throw new Error('Failed to fetch user submissions');
    const json = await res.json();
    return json.data;
  },

  async getSubmissions(): Promise<FormSubmission[]> {
    const res = await fetch('/api/submissions', {
      headers: buildAuthHeaders(),
    });
    if (!res.ok) throw new Error('Failed to fetch submissions');
    const json = await res.json();
    return json.data;
  },

  async updateSubmissionStatus(
    id: string,
    statusOrUpdates:
      | string
      | {
          status?: FormSubmission['status'];
          notes?: string;
          recommendedPackage?: string;
          estimatedBudget?: string;
          turnaround?: string;
        },
    notes?: string
  ): Promise<FormSubmission> {
    const payload =
      typeof statusOrUpdates === 'string'
        ? { status: statusOrUpdates, notes }
        : statusOrUpdates;
    const res = await fetch(`/api/submissions/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: buildAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error('Failed to update submission');
    const json = await res.json();
    return json.data;
  },

  async deleteSubmission(id: string): Promise<boolean> {
    const res = await fetch(`/api/submissions/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: buildAuthHeaders(),
    });
    return res.ok;
  },

  // File Upload
  async uploadFile(file: File): Promise<{ url: string; originalName: string; size: number }> {
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: buildAuthHeaders(),
      body: formData,
    });
    if (!res.ok) throw new Error('Upload failed');
    const json = await res.json();
    return json.data;
  },

  // Stats
  async getStats(): Promise<any> {
    const res = await fetch('/api/stats', {
      headers: buildAuthHeaders(),
    });
    if (!res.ok) throw new Error('Failed to get stats');
    const json = await res.json();
    return json.data;
  },
};
