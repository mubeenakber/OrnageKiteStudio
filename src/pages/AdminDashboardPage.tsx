import React, { useState, useEffect, useMemo } from 'react';
import {
  Lock,
  Mail,
  FileText,
  Inbox,
  FolderGit2,
  UploadCloud,
  Plus,
  Trash2,
  Edit3,
  ExternalLink,
  Download,
  CheckCircle2,
  AlertCircle,
  Search,
  ArrowLeft,
  RefreshCw,
  LogOut,
  ChevronDown,
  ChevronUp,
  Send,
  Globe,
  Eye,
  Image as ImageIcon,
  Save,
  Star,
  Heading2,
  List,
  Quote,
} from 'lucide-react';
import { api, FormSubmission, MailerStatus } from '../lib/api';
import { LOGO_URL, TEAM_MEMBERS } from '../data/content';
import { InsightArticle, CaseStudy, PageId } from '../types';

interface AdminDashboardPageProps {
  onNavigate: (page: PageId, options?: { filter?: string; anchor?: string; slug?: string }) => void;
}

const COVER_PRESETS = [
  { label: 'Architectural Studio', url: '/src/assets/images/blog_stoic_agency_1797017945649.jpg' },
  { label: 'AI & Workflows', url: '/src/assets/images/blog_ai_automation_1797017945731.jpg' },
  { label: 'Visual Systems', url: '/src/assets/images/blog_brand_systems_1797017945447.jpg' },
  { label: 'E-Commerce Craft', url: '/src/assets/images/blog_ecommerce_craft_1797017945105.jpg' },
];

const BLOG_CATEGORIES: InsightArticle['category'][] = [
  'Brand Strategy',
  'Creative Intelligence',
  'AI & Automation',
  'E-Commerce Growth',
  'Market Perspectives',
];

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function normalizeFormType(type?: string): 'package_finder' | 'client_onboarding' | 'other' {
  const t = (type || '').toLowerCase().replace(/-/g, '_');
  if (t.includes('package')) return 'package_finder';
  if (t.includes('onboarding')) return 'client_onboarding';
  return 'other';
}

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({ onNavigate }) => {
  // Authentication state backed by x-studio-token from /api/admin/login
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return Boolean(sessionStorage.getItem('oks_admin_token'));
  });
  const [adminEmail, setAdminEmail] = useState<string>(() => {
    return sessionStorage.getItem('oks_admin_email') || 'khanmati865@gmail.com';
  });
  const [emailInput, setEmailInput] = useState('khanmati865@gmail.com');
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Active section tab
  const [activeTab, setActiveTab] = useState<'submissions' | 'insights' | 'casestudies' | 'files'>('submissions');

  // Data states
  const [submissions, setSubmissions] = useState<FormSubmission[]>([]);
  const [insights, setInsights] = useState<InsightArticle[]>([]);
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([]);
  const [mailerStatus, setMailerStatus] = useState<MailerStatus | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSendingTestEmail, setIsSendingTestEmail] = useState(false);
  const [toast, setToast] = useState<{ msg: string; isError?: boolean } | null>(null);

  // Inline confirmation states (avoid window.confirm/window.alert inside iframes)
  const [confirmDeleteId, setConfirmDeleteId] = useState<{
    type: 'submission' | 'insight' | 'casestudy';
    id: string;
  } | null>(null);

  // Submission Filters & Editor
  const [submissionFilter, setSubmissionFilter] = useState<'all' | 'package_finder' | 'client_onboarding'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'new' | 'contacted' | 'scoped' | 'in_progress'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedSubmissionId, setExpandedSubmissionId] = useState<string | null>(null);
  const [submissionDraftEdits, setSubmissionDraftEdits] = useState<
    Record<string, { notes: string; recommendedPackage: string; estimatedBudget: string; turnaround: string }>
  >({});
  const [savingSubId, setSavingSubId] = useState<string | null>(null);
  const [isNewSubmissionOpen, setIsNewSubmissionOpen] = useState(false);
  const [newSubmissionForm, setNewSubmissionForm] = useState({
    name: '',
    email: '',
    company: '',
    type: 'package_finder',
    stage: 'launch',
    recommendedPackage: 'Brand Identity & Digital Flagship',
    estimatedBudget: 'Tier 2 (Growth / Scale)',
    turnaround: '4 - 6 Weeks',
    brief: '',
  });

  // Blog Post Filters & Full Workspace Editor
  const [blogSearch, setBlogSearch] = useState('');
  const [blogStatusFilter, setBlogStatusFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [blogCategoryFilter, setBlogCategoryFilter] = useState<string>('all');
  const [editingInsight, setEditingInsight] = useState<Partial<InsightArticle> | null>(null);
  const [rawBlogContent, setRawBlogContent] = useState('');
  const [rawTags, setRawTags] = useState('');
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
  const [editorMode, setEditorMode] = useState<'write' | 'preview'>('write');
  const [isBlogEditorOpen, setIsBlogEditorOpen] = useState(false);
  const [isSavingPost, setIsSavingPost] = useState(false);
  const [isUploadingCover, setIsUploadingCover] = useState(false);

  // Case Study Editor Modal
  const [editingCaseStudy, setEditingCaseStudy] = useState<Partial<CaseStudy> | null>(null);
  const [isCaseStudyModalOpen, setIsCaseStudyModalOpen] = useState(false);

  const showNotification = (msg: string, isError: boolean = false) => {
    setToast({ msg, isError });
    setTimeout(() => setToast(null), 4000);
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadAllData();
    }
  }, [isAuthenticated]);

  const loadAllData = async () => {
    setIsLoading(true);
    try {
      const [subs, ins, cases, mail] = await Promise.all([
        api.getSubmissions(),
        api.getInsights(undefined, undefined, true),
        api.getCaseStudies(),
        api.getMailerStatus().catch(() => null),
      ]);
      setSubmissions(subs);
      setInsights(ins);
      setCaseStudies(cases);
      if (mail) setMailerStatus(mail);
    } catch (err: any) {
      const message = err?.message || '';
      if (message.includes('401') || message.includes('403') || message.includes('Unauthorized')) {
        handleLogout();
        setAuthError('Your admin session expired. Please sign in again.');
      } else {
        showNotification('Could not sync studio data. Check server connection.', true);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setIsLoggingIn(true);
    try {
      const res = await api.adminLogin(emailInput.trim(), passwordInput);
      sessionStorage.setItem('oks_admin_token', res.token);
      sessionStorage.setItem('oks_admin_auth', 'true');
      sessionStorage.setItem('oks_admin_email', res.email);
      setAdminEmail(res.email);
      setIsAuthenticated(true);
      setPasswordInput('');
    } catch (err: any) {
      setAuthError(err?.message || 'Invalid email or password.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('oks_admin_token');
    sessionStorage.removeItem('oks_admin_auth');
    sessionStorage.removeItem('oks_admin_email');
  };

  const handleTestEmail = async () => {
    setIsSendingTestEmail(true);
    try {
      const result = await api.sendTestEmail();
      if (result.sent) {
        showNotification(`Test email delivered to ${result.recipient} via ${result.provider}`);
      } else {
        showNotification(
          result.error || 'Email stored locally — add SMTP or Resend credentials in Secrets to send live emails.',
          true
        );
      }
    } catch (err: any) {
      showNotification(err?.message || 'Test email request failed.', true);
    } finally {
      setIsSendingTestEmail(false);
    }
  };

  // ======================== SUBMISSION HANDLERS ======================== //
  const handleStatusChange = async (id: string, newStatus: FormSubmission['status']) => {
    try {
      await api.updateSubmissionStatus(id, { status: newStatus });
      setSubmissions((prev) => prev.map((s) => (s.id === id ? { ...s, status: newStatus } : s)));
      showNotification(`Inquiry updated to "${newStatus.replace('_', ' ')}"`);
    } catch {
      showNotification('Failed to update status', true);
    }
  };

  const handleToggleExpandSubmission = (sub: FormSubmission) => {
    if (expandedSubmissionId === sub.id) {
      setExpandedSubmissionId(null);
      return;
    }
    setSubmissionDraftEdits((prev) => ({
      ...prev,
      [sub.id]: prev[sub.id] || {
        notes: sub.notes || '',
        recommendedPackage: sub.recommendedPackage || '',
        estimatedBudget: sub.estimatedBudget || sub.budgetRange || '',
        turnaround: sub.turnaround || sub.timeline || '',
      },
    }));
    setExpandedSubmissionId(sub.id);
  };

  const handleSaveSubmissionDetails = async (id: string) => {
    const draft = submissionDraftEdits[id];
    if (!draft) return;
    setSavingSubId(id);
    try {
      const updated = await api.updateSubmissionStatus(id, {
        notes: draft.notes,
        recommendedPackage: draft.recommendedPackage,
        estimatedBudget: draft.estimatedBudget,
        turnaround: draft.turnaround,
      });
      setSubmissions((prev) => prev.map((s) => (s.id === id ? { ...s, ...updated } : s)));
      showNotification('Submission details & notes saved');
    } catch {
      showNotification('Failed to save submission changes', true);
    } finally {
      setSavingSubId(null);
    }
  };

  const handleCreateManualSubmission = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubmissionForm.name.trim() || !newSubmissionForm.email.trim()) return;
    try {
      const created = await api.submitBrief({
        ...newSubmissionForm,
        disciplines: [newSubmissionForm.recommendedPackage],
        budgetRange: newSubmissionForm.estimatedBudget,
        timeline: newSubmissionForm.turnaround,
        files: [],
      });
      setSubmissions((prev) => [created, ...prev]);
      setIsNewSubmissionOpen(false);
      setNewSubmissionForm({
        name: '',
        email: '',
        company: '',
        type: 'package_finder',
        stage: 'launch',
        recommendedPackage: 'Brand Identity & Digital Flagship',
        estimatedBudget: 'Tier 2 (Growth / Scale)',
        turnaround: '4 - 6 Weeks',
        brief: '',
      });
      showNotification('Inquiry added to tracker');
    } catch {
      showNotification('Failed to add inquiry', true);
    }
  };

  const handleDeleteSubmission = async (id: string) => {
    try {
      await api.deleteSubmission(id);
      setSubmissions((prev) => prev.filter((s) => s.id !== id));
      setConfirmDeleteId(null);
      showNotification('Submission deleted');
    } catch {
      showNotification('Failed to delete submission', true);
    }
  };

  const exportSubmissionsToCSV = () => {
    if (submissions.length === 0) {
      showNotification('No inquiries to export yet', true);
      return;
    }
    const headers = [
      'ID',
      'Type',
      'Date',
      'Name',
      'Company',
      'Email',
      'Status',
      'Recommended Package',
      'Est. Budget',
      'Turnaround',
      'Brief',
      'Team Notes',
      'Files Count',
    ];
    const rows = submissions.map((s) => [
      s.id,
      s.type,
      new Date(s.createdAt).toLocaleDateString(),
      `"${(s.name || '').replace(/"/g, '""')}"`,
      `"${(s.company || '').replace(/"/g, '""')}"`,
      `"${(s.email || '').replace(/"/g, '""')}"`,
      s.status,
      `"${(s.recommendedPackage || '').replace(/"/g, '""')}"`,
      `"${(s.estimatedBudget || '').replace(/"/g, '""')}"`,
      `"${(s.turnaround || '').replace(/"/g, '""')}"`,
      `"${(s.brief || '').replace(/"/g, '""')}"`,
      `"${(s.notes || '').replace(/"/g, '""')}"`,
      s.files?.length || 0,
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `oks_inquiries_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showNotification('Exported CSV successfully');
  };

  // ======================== BLOG POST CMS HANDLERS ======================== //
  const openNewBlogPostEditor = () => {
    const defaultAuthor = TEAM_MEMBERS[0];
    setEditingInsight({
      title: '',
      slug: '',
      metaTitle: '',
      metaDescription: '',
      category: 'Brand Strategy',
      excerpt: '',
      content: [''],
      coverImage: COVER_PRESETS[0].url,
      tags: [],
      status: 'published',
      featured: false,
      author: {
        name: defaultAuthor.name,
        role: defaultAuthor.role,
        avatar: defaultAuthor.imageUrl,
      },
      date: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      readTime: '4',
      pullQuote: '',
    });
    setRawBlogContent('');
    setRawTags('');
    setSlugManuallyEdited(false);
    setEditorMode('write');
    setIsBlogEditorOpen(true);
    setActiveTab('insights');
  };

  const openEditBlogPostEditor = (article: InsightArticle) => {
    setEditingInsight({ ...article });
    setRawBlogContent((article.content || []).join('\n\n'));
    setRawTags((article.tags || []).join(', '));
    setSlugManuallyEdited(true);
    setEditorMode('write');
    setIsBlogEditorOpen(true);
  };

  const handleTitleChange = (newTitle: string) => {
    if (!editingInsight) return;
    const next: Partial<InsightArticle> = { ...editingInsight, title: newTitle };
    if (!slugManuallyEdited && !editingInsight.id) {
      next.slug = slugify(newTitle);
    }
    setEditingInsight(next);
  };

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingInsight) return;
    setIsUploadingCover(true);
    try {
      const uploaded = await api.uploadFile(file);
      setEditingInsight({ ...editingInsight, coverImage: uploaded.url });
      showNotification('Cover image uploaded');
    } catch {
      showNotification('Cover image upload failed (max 25MB)', true);
    } finally {
      setIsUploadingCover(false);
    }
  };

  const insertMarkdownBlock = (snippet: string) => {
    setRawBlogContent((prev) => {
      const trimmed = prev.trimEnd();
      return trimmed ? `${trimmed}\n\n${snippet}` : snippet;
    });
    setEditorMode('write');
  };

  const handleSaveBlogPost = async (targetStatus?: 'published' | 'draft') => {
    if (!editingInsight?.title?.trim()) {
      showNotification('Please enter a blog post title.', true);
      return;
    }
    if (!editingInsight?.excerpt?.trim()) {
      showNotification('Please enter a short summary/excerpt.', true);
      return;
    }
    const paragraphs = rawBlogContent
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);

    if (paragraphs.length === 0) {
      showNotification('Please write the complete blog post content.', true);
      return;
    }

    const tagsArray = rawTags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const payload: Partial<InsightArticle> = {
      ...editingInsight,
      title: editingInsight.title.trim(),
      slug: slugify(editingInsight.slug || editingInsight.title),
      metaTitle: editingInsight.metaTitle?.trim() || `${editingInsight.title.trim()} | Orange Kite Studio`,
      metaDescription: editingInsight.metaDescription?.trim() || editingInsight.excerpt.trim().slice(0, 160),
      content: paragraphs,
      tags: tagsArray,
      status: targetStatus || editingInsight.status || 'published',
    };

    setIsSavingPost(true);
    try {
      if (editingInsight.id) {
        await api.updateInsight(editingInsight.id, payload);
        showNotification(
          payload.status === 'draft' ? 'Blog post saved as draft' : 'Blog post updated & live'
        );
      } else {
        await api.createInsight(payload);
        showNotification(
          payload.status === 'draft' ? 'Draft blog post created' : 'New blog post published to Blog page'
        );
      }
      setIsBlogEditorOpen(false);
      setEditingInsight(null);
      await loadAllData();
    } catch (err: any) {
      showNotification(err?.message || 'Failed to save blog post', true);
    } finally {
      setIsSavingPost(false);
    }
  };

  const handleTogglePostStatus = async (article: InsightArticle) => {
    const nextStatus = article.status === 'draft' ? 'published' : 'draft';
    try {
      await api.updateInsight(article.id, { status: nextStatus });
      setInsights((prev) =>
        prev.map((a) => (a.id === article.id ? { ...a, status: nextStatus } : a))
      );
      showNotification(nextStatus === 'published' ? 'Post published to live Blog' : 'Post moved to Drafts');
    } catch {
      showNotification('Could not update post status', true);
    }
  };

  const handleDeleteInsight = async (id: string) => {
    try {
      await api.deleteInsight(id);
      setInsights((prev) => prev.filter((i) => i.id !== id));
      setConfirmDeleteId(null);
      showNotification('Blog post deleted');
    } catch {
      showNotification('Failed to delete blog post', true);
    }
  };

  // ======================== CASE STUDY HANDLERS ======================== //
  const handleSaveCaseStudy = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCaseStudy?.client) return;
    try {
      if (editingCaseStudy.id) {
        await api.updateCaseStudy(editingCaseStudy.id, editingCaseStudy);
        showNotification('Case study updated');
      } else {
        await api.createCaseStudy(editingCaseStudy);
        showNotification('New case study published');
      }
      setIsCaseStudyModalOpen(false);
      setEditingCaseStudy(null);
      await loadAllData();
    } catch {
      showNotification('Failed to save case study', true);
    }
  };

  const handleDeleteCaseStudy = async (id: string) => {
    try {
      await api.deleteCaseStudy(id);
      setCaseStudies((prev) => prev.filter((c) => c.id !== id));
      setConfirmDeleteId(null);
      showNotification('Case study removed');
    } catch {
      showNotification('Failed to delete case study', true);
    }
  };

  // ======================== DERIVED LISTS ======================== //
  const filteredSubmissions = useMemo(() => {
    return submissions.filter((s) => {
      if (submissionFilter !== 'all' && normalizeFormType(s.type) !== submissionFilter) return false;
      if (statusFilter !== 'all' && s.status !== statusFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          s.name?.toLowerCase().includes(q) ||
          s.email?.toLowerCase().includes(q) ||
          s.company?.toLowerCase().includes(q) ||
          s.brief?.toLowerCase().includes(q) ||
          s.recommendedPackage?.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [submissions, submissionFilter, statusFilter, searchQuery]);

  const filteredInsights = useMemo(() => {
    return insights.filter((post) => {
      const postStatus = post.status || 'published';
      if (blogStatusFilter !== 'all' && postStatus !== blogStatusFilter) return false;
      if (blogCategoryFilter !== 'all' && post.category !== blogCategoryFilter) return false;
      if (blogSearch.trim()) {
        const q = blogSearch.toLowerCase();
        return (
          post.title.toLowerCase().includes(q) ||
          post.excerpt.toLowerCase().includes(q) ||
          (post.metaTitle || '').toLowerCase().includes(q) ||
          (post.slug || '').toLowerCase().includes(q) ||
          post.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [insights, blogStatusFilter, blogCategoryFilter, blogSearch]);

  const allUploadedFiles = useMemo(
    () =>
      submissions.flatMap((s) =>
        (s.files || []).map((f) => ({
          ...f,
          submissionId: s.id,
          clientName: s.name,
          clientCompany: s.company,
          date: s.createdAt,
        }))
      ),
    [submissions]
  );

  const publishedPostsCount = insights.filter((i) => i.status !== 'draft').length;
  const draftPostsCount = insights.filter((i) => i.status === 'draft').length;

  const estimatedWords = useMemo(() => {
    return rawBlogContent.split(/\s+/).filter(Boolean).length;
  }, [rawBlogContent]);

  // ======================== LOGIN GATE ======================== //
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#F7F4EE] flex flex-col justify-center items-center px-4 py-16">
        <div className="w-full max-w-md bg-white border border-[#E8DCCB] rounded-2xl p-8 shadow-sm">
          <div className="flex items-center gap-3.5 mb-6">
            <img
              src={LOGO_URL}
              alt="Orange Kite Studio"
              className="h-11 w-11 object-contain rounded-lg border border-[#E8DCCB] p-1 bg-[#FCF9F8]"
            />
            <div>
              <span className="text-xs tracking-wide text-[#0F766E] font-semibold block">
                Orange Kite Studio
              </span>
              <h1 className="text-xl font-['Playfair_Display'] text-[#2C2C2C] font-bold">
                Admin Panel Sign In
              </h1>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#545454] mb-6 leading-relaxed">
            Sign in to manage client form submissions, write SEO-ready blog posts, and update studio portfolio items.
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                Admin Email
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="khanmati865@gmail.com"
                  className="w-full pl-10 pr-4 py-3 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg text-sm text-[#2C2C2C] focus:outline-none focus:border-[#0F766E]"
                />
                <Mail className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Enter password"
                  className="w-full pl-10 pr-4 py-3 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg text-sm text-[#2C2C2C] focus:outline-none focus:border-[#0F766E]"
                  autoFocus
                />
                <Lock className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5" />
              </div>
            </div>

            {authError && (
              <p className="text-xs text-red-700 flex items-center gap-1.5 bg-red-50 border border-red-200 rounded-lg p-2.5">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{authError}</span>
              </p>
            )}

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full py-3 rounded-lg bg-[#0F766E] text-white text-xs tracking-wider uppercase font-semibold hover:bg-[#0A4E49] transition-colors disabled:opacity-60 cursor-pointer"
            >
              {isLoggingIn ? 'Signing In...' : 'Sign In to Admin Panel'}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-[#E8DCCB] flex justify-between items-center text-xs text-neutral-500">
            <button
              onClick={() => onNavigate('home')}
              className="hover:text-[#0F766E] flex items-center gap-1 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Return to Website
            </button>
            <button
              onClick={() => onNavigate('insights')}
              className="text-[#0F766E] hover:underline cursor-pointer"
            >
              View Public Blog
            </button>
          </div>
        </div>
      </div>
    );
  }

  const activeSectionLabel =
    activeTab === 'submissions'
      ? 'Form Submissions'
      : activeTab === 'insights'
      ? isBlogEditorOpen
        ? editingInsight?.id
          ? 'Blog Posts / Edit Post'
          : 'Blog Posts / New Post'
        : 'Blog Posts & SEO'
      : activeTab === 'casestudies'
      ? 'Case Studies'
      : 'Client Files';

  return (
    <div className="min-h-screen bg-[#F7F4EE] flex text-[#2C2C2C]">
      {/* Workspace Sidebar (Desktop) */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-white border-r border-[#E8DCCB] z-30">
        <div className="h-16 px-5 flex items-center gap-3 border-b border-[#E8DCCB]">
          <img src={LOGO_URL} alt="Orange Kite Studio" className="h-8 w-8 object-contain" />
          <div className="min-w-0">
            <span className="font-['Playfair_Display'] text-base font-bold text-[#2C2C2C] block truncate">
              Orange Kite
            </span>
            <span className="text-[11px] text-[#0F766E] font-medium block">Studio Admin</span>
          </div>
        </div>

        <nav className="flex-1 px-3 py-5 space-y-1">
          <button
            onClick={() => {
              setActiveTab('submissions');
              setIsBlogEditorOpen(false);
            }}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              activeTab === 'submissions'
                ? 'bg-[#E6F2F0] text-[#0F766E] font-semibold'
                : 'text-[#545454] hover:bg-[#F7F4EE] hover:text-[#2C2C2C]'
            }`}
          >
            <span className="flex items-center gap-2.5 whitespace-nowrap">
              <Inbox className="w-4 h-4 shrink-0" />
              Form Submissions
            </span>
            <span className="text-xs tabular-nums">{submissions.length}</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('insights');
              setIsBlogEditorOpen(false);
            }}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              activeTab === 'insights'
                ? 'bg-[#E6F2F0] text-[#0F766E] font-semibold'
                : 'text-[#545454] hover:bg-[#F7F4EE] hover:text-[#2C2C2C]'
            }`}
          >
            <span className="flex items-center gap-2.5 whitespace-nowrap">
              <FileText className="w-4 h-4 shrink-0" />
              Blog Posts
            </span>
            <span className="text-xs tabular-nums">{insights.length}</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('casestudies');
              setIsBlogEditorOpen(false);
            }}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              activeTab === 'casestudies'
                ? 'bg-[#E6F2F0] text-[#0F766E] font-semibold'
                : 'text-[#545454] hover:bg-[#F7F4EE] hover:text-[#2C2C2C]'
            }`}
          >
            <span className="flex items-center gap-2.5 whitespace-nowrap">
              <FolderGit2 className="w-4 h-4 shrink-0" />
              Case Studies
            </span>
            <span className="text-xs tabular-nums">{caseStudies.length}</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('files');
              setIsBlogEditorOpen(false);
            }}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              activeTab === 'files'
                ? 'bg-[#E6F2F0] text-[#0F766E] font-semibold'
                : 'text-[#545454] hover:bg-[#F7F4EE] hover:text-[#2C2C2C]'
            }`}
          >
            <span className="flex items-center gap-2.5 whitespace-nowrap">
              <UploadCloud className="w-4 h-4 shrink-0" />
              Client Files
            </span>
            <span className="text-xs tabular-nums">{allUploadedFiles.length}</span>
          </button>

          <div className="pt-4 mt-4 border-t border-[#E8DCCB] space-y-1">
            <button
              onClick={() => onNavigate('insights')}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-[#545454] hover:bg-[#F7F4EE] hover:text-[#0F766E] transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <Globe className="w-4 h-4" />
                Open Live Blog Page
              </span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onNavigate('home')}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-[#545454] hover:bg-[#F7F4EE] hover:text-[#2C2C2C] transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back to Studio Site
              </span>
            </button>
          </div>
        </nav>

        <div className="p-4 border-t border-[#E8DCCB] space-y-3">
          <div className="text-xs text-[#545454] truncate" title={adminEmail}>
            Signed in as <span className="font-semibold text-[#2C2C2C] block truncate">{adminEmail}</span>
          </div>
          <button
            onClick={handleLogout}
            className="w-full py-2 px-3 rounded-lg bg-[#F7F4EE] hover:bg-[#E8DCCB] text-[#2C2C2C] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Top Bar Contract */}
        <header className="h-16 bg-white border-b border-[#E8DCCB] sticky top-0 z-20 px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => onNavigate('home')}
              className="lg:hidden p-1.5 rounded-lg border border-[#E8DCCB] text-[#545454] hover:text-[#0F766E] cursor-pointer"
              aria-label="Back to website"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <span className="text-sm text-[#545454] truncate">
              Admin <span className="mx-1.5 text-[#2C2C2C]/30">/</span>{' '}
              <strong className="font-semibold text-[#2C2C2C]">{activeSectionLabel}</strong>
            </span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={loadAllData}
              disabled={isLoading}
              className="px-3 py-2 rounded-lg bg-[#F7F4EE] hover:bg-[#E8DCCB] text-[#2C2C2C] text-xs font-semibold flex items-center gap-1.5 border border-[#E8DCCB] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <button
              onClick={openNewBlogPostEditor}
              className="px-4 py-2 rounded-lg bg-[#E67E22] hover:bg-[#CF6D17] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Write Blog Post</span>
            </button>
          </div>
        </header>

        {/* Mobile Tab Switcher */}
        <div className="lg:hidden bg-white border-b border-[#E8DCCB] px-4 py-2 flex items-center gap-2 overflow-x-auto">
          {[
            { id: 'submissions', label: `Inquiries (${submissions.length})` },
            { id: 'insights', label: `Blog (${insights.length})` },
            { id: 'casestudies', label: `Work (${caseStudies.length})` },
            { id: 'files', label: `Files (${allUploadedFiles.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as any);
                setIsBlogEditorOpen(false);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#0F766E] text-white'
                  : 'bg-[#F7F4EE] text-[#545454]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Toast Notification */}
        {toast && (
          <div
            className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded-lg shadow-xl flex items-center gap-3 border text-white ${
              toast.isError ? 'bg-red-700 border-red-400' : 'bg-[#0F766E] border-emerald-400'
            }`}
          >
            {toast.isError ? (
              <AlertCircle className="w-4 h-4 shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-200" />
            )}
            <span className="text-xs font-semibold">{toast.msg}</span>
          </div>
        )}

        {/* Main Content Viewport */}
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-8 space-y-6">
          {/* Metric Strip */}
          {!isBlogEditorOpen && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white border border-[#E8DCCB] rounded-xl p-5">
                <span className="text-xs font-medium text-[#545454] block mb-1">Total Form Inquiries</span>
                <div className="text-2xl font-['Playfair_Display'] font-bold text-[#2C2C2C] tabular-nums">
                  {submissions.length}
                </div>
                <span className="text-xs text-[#0F766E] mt-1 block tabular-nums">
                  {submissions.filter((s) => s.status === 'new').length} awaiting response
                </span>
              </div>

              <div className="bg-white border border-[#E8DCCB] rounded-xl p-5">
                <span className="text-xs font-medium text-[#545454] block mb-1">Published Blog Posts</span>
                <div className="text-2xl font-['Playfair_Display'] font-bold text-[#2C2C2C] tabular-nums">
                  {publishedPostsCount}
                </div>
                <span className="text-xs text-[#545454] mt-1 block tabular-nums">
                  {draftPostsCount} saved as draft
                </span>
              </div>

              <div className="bg-white border border-[#E8DCCB] rounded-xl p-5">
                <span className="text-xs font-medium text-[#545454] block mb-1">Case Studies</span>
                <div className="text-2xl font-['Playfair_Display'] font-bold text-[#2C2C2C] tabular-nums">
                  {caseStudies.length}
                </div>
                <span className="text-xs text-[#545454] mt-1 block">Live on Work page</span>
              </div>

              <div className="bg-white border border-[#E8DCCB] rounded-xl p-5">
                <span className="text-xs font-medium text-[#545454] block mb-1">Client Files</span>
                <div className="text-2xl font-['Playfair_Display'] font-bold text-[#2C2C2C] tabular-nums">
                  {allUploadedFiles.length}
                </div>
                <span className="text-xs text-[#545454] mt-1 block">Onboarding uploads</span>
              </div>
            </div>
          )}

          {/* ================= TAB 1: FORM SUBMISSIONS MANAGEMENT ================= */}
          {activeTab === 'submissions' && (
            <div className="space-y-5">
              {/* Email Routing Status */}
              <div className="bg-white border border-[#E8DCCB] rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start sm:items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                      mailerStatus?.configured
                        ? 'bg-[#E6F2F0] text-[#0F766E]'
                        : 'bg-[#FDF2E9] text-[#E67E22]'
                    }`}
                  >
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#2C2C2C]">
                      Lead Inbox: {mailerStatus?.recipient || 'studio@okites.com'}
                      <span className="mx-2 text-[#2C2C2C]/30">·</span>
                      <span className={mailerStatus?.configured ? 'text-[#0F766E]' : 'text-[#E67E22]'}>
                        {mailerStatus?.configured ? `Active (${mailerStatus.provider})` : 'Local Capture Active'}
                      </span>
                    </div>
                    <p className="text-xs text-[#545454] mt-0.5">
                      {mailerStatus?.configured
                        ? 'New submissions automatically send email alerts to your studio inbox.'
                        : 'All form submissions are captured here. Add RESEND_API_KEY or SMTP secrets to also send live emails.'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleTestEmail}
                  disabled={isSendingTestEmail}
                  className="px-4 py-2 rounded-lg bg-[#0F766E] hover:bg-[#0A4E49] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  {isSendingTestEmail ? 'Sending...' : 'Send Test Email'}
                </button>
              </div>

              {/* Filter & Action Toolbar */}
              <div className="bg-white border border-[#E8DCCB] rounded-xl p-4 flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
                <div className="flex flex-wrap items-center gap-2.5 flex-1">
                  <div className="relative flex-1 min-w-[200px] max-w-xs">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search client, email, company, brief..."
                      className="w-full pl-9 pr-3 py-2 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg text-xs text-[#2C2C2C] focus:outline-none focus:border-[#0F766E]"
                    />
                    <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-2.5" />
                  </div>

                  <select
                    value={submissionFilter}
                    onChange={(e) => setSubmissionFilter(e.target.value as any)}
                    className="px-3 py-2 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg text-xs text-[#2C2C2C] focus:outline-none focus:border-[#0F766E]"
                  >
                    <option value="all">All Form Types</option>
                    <option value="package_finder">Package Finder</option>
                    <option value="client_onboarding">Client Onboarding</option>
                  </select>

                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as any)}
                    className="px-3 py-2 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg text-xs text-[#2C2C2C] focus:outline-none focus:border-[#0F766E]"
                  >
                    <option value="all">All Statuses</option>
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="scoped">Quoted</option>
                    <option value="in_progress">Active</option>
                  </select>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    onClick={() => setIsNewSubmissionOpen((v) => !v)}
                    className="px-3.5 py-2 rounded-lg bg-[#F7F4EE] hover:bg-[#E8DCCB] text-[#2C2C2C] border border-[#E8DCCB] text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Log Inquiry
                  </button>
                  <button
                    onClick={exportSubmissionsToCSV}
                    className="px-3.5 py-2 rounded-lg bg-white hover:bg-[#F7F4EE] text-[#0F766E] border border-[#0F766E] text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" /> Export CSV
                  </button>
                </div>
              </div>

              {/* Manual Lead Entry Drawer */}
              {isNewSubmissionOpen && (
                <form
                  onSubmit={handleCreateManualSubmission}
                  className="bg-white border border-[#0F766E]/30 rounded-xl p-5 space-y-4"
                >
                  <div className="flex items-center justify-between border-b border-[#E8DCCB] pb-3">
                    <h3 className="font-['Playfair_Display'] text-base font-bold text-[#2C2C2C]">
                      Log Manual Client Inquiry
                    </h3>
                    <button
                      type="button"
                      onClick={() => setIsNewSubmissionOpen(false)}
                      className="text-xs text-[#545454] hover:text-[#2C2C2C] cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="Client Name *"
                      value={newSubmissionForm.name}
                      onChange={(e) => setNewSubmissionForm({ ...newSubmissionForm, name: e.target.value })}
                      className="px-3 py-2 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg text-xs"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Client Email *"
                      value={newSubmissionForm.email}
                      onChange={(e) => setNewSubmissionForm({ ...newSubmissionForm, email: e.target.value })}
                      className="px-3 py-2 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Company"
                      value={newSubmissionForm.company}
                      onChange={(e) => setNewSubmissionForm({ ...newSubmissionForm, company: e.target.value })}
                      className="px-3 py-2 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg text-xs"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      placeholder="Recommended Package"
                      value={newSubmissionForm.recommendedPackage}
                      onChange={(e) =>
                        setNewSubmissionForm({ ...newSubmissionForm, recommendedPackage: e.target.value })
                      }
                      className="px-3 py-2 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Estimated Budget"
                      value={newSubmissionForm.estimatedBudget}
                      onChange={(e) =>
                        setNewSubmissionForm({ ...newSubmissionForm, estimatedBudget: e.target.value })
                      }
                      className="px-3 py-2 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Turnaround"
                      value={newSubmissionForm.turnaround}
                      onChange={(e) => setNewSubmissionForm({ ...newSubmissionForm, turnaround: e.target.value })}
                      className="px-3 py-2 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg text-xs"
                    />
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Project brief or call summary..."
                    value={newSubmissionForm.brief}
                    onChange={(e) => setNewSubmissionForm({ ...newSubmissionForm, brief: e.target.value })}
                    className="w-full px-3 py-2 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg text-xs"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setIsNewSubmissionOpen(false)}
                      className="px-4 py-2 rounded-lg border border-[#E8DCCB] text-xs font-semibold text-[#545454] cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-[#0F766E] text-white text-xs font-semibold cursor-pointer"
                    >
                      Save Inquiry
                    </button>
                  </div>
                </form>
              )}

              {/* Submissions List */}
              {filteredSubmissions.length === 0 ? (
                <div className="bg-white border border-[#E8DCCB] rounded-xl p-12 text-center">
                  <Inbox className="w-10 h-10 text-neutral-300 mx-auto mb-3" />
                  <h3 className="font-['Playfair_Display'] text-lg text-[#2C2C2C] font-semibold mb-1">
                    No form submissions match this filter
                  </h3>
                  <p className="text-xs text-[#545454] max-w-md mx-auto">
                    Submissions from the Package Finder and Client Onboarding forms appear here automatically.
                  </p>
                </div>
              ) : (
                <div className="bg-white border border-[#E8DCCB] rounded-xl divide-y divide-[#E8DCCB] overflow-hidden">
                  {filteredSubmissions.map((sub) => {
                    const isExpanded = expandedSubmissionId === sub.id;
                    const formKind =
                      normalizeFormType(sub.type) === 'package_finder'
                        ? 'Package Finder'
                        : normalizeFormType(sub.type) === 'client_onboarding'
                        ? 'Client Onboarding'
                        : 'Studio Form';
                    const dateStr = new Date(sub.createdAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    });
                    const draft = submissionDraftEdits[sub.id] || {
                      notes: sub.notes || '',
                      recommendedPackage: sub.recommendedPackage || '',
                      estimatedBudget: sub.estimatedBudget || sub.budgetRange || '',
                      turnaround: sub.turnaround || sub.timeline || '',
                    };

                    return (
                      <div key={sub.id} className="transition-colors">
                        <div className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#FCF9F8]">
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                              <h4 className="font-['Playfair_Display'] font-bold text-base text-[#2C2C2C]">
                                {sub.name || 'Website Inquiry'}
                              </h4>
                              {sub.company && (
                                <span className="text-xs font-medium text-[#545454]">
                                  {sub.company}
                                </span>
                              )}
                            </div>

                            <div className="text-xs text-[#545454] flex flex-wrap items-center gap-x-2 gap-y-1">
                              <a href={`mailto:${sub.email}`} className="font-medium text-[#0F766E] hover:underline">
                                {sub.email}
                              </a>
                              <span aria-hidden="true">·</span>
                              <span>{formKind}</span>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">{dateStr}</span>
                              {sub.recommendedPackage && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="text-[#2C2C2C] font-medium">{sub.recommendedPackage}</span>
                                </>
                              )}
                              {sub.files?.length > 0 && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="text-[#E67E22] font-semibold tabular-nums">
                                    {sub.files.length} file{sub.files.length > 1 ? 's' : ''}
                                  </span>
                                </>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-2.5 shrink-0">
                            <select
                              value={sub.status}
                              onChange={(e) => handleStatusChange(sub.id, e.target.value as any)}
                              className="text-xs px-3 py-1.5 rounded-lg font-semibold bg-[#F7F4EE] border border-[#E8DCCB] text-[#2C2C2C] focus:outline-none focus:border-[#0F766E]"
                            >
                              <option value="new">New</option>
                              <option value="contacted">Contacted</option>
                              <option value="scoped">Quoted</option>
                              <option value="in_progress">Active</option>
                            </select>

                            <button
                              onClick={() => handleToggleExpandSubmission(sub)}
                              className="px-3 py-1.5 rounded-lg hover:bg-[#F7F4EE] text-xs font-medium text-[#2C2C2C] border border-[#E8DCCB] flex items-center gap-1 cursor-pointer"
                            >
                              <span>{isExpanded ? 'Hide' : 'Manage'}</span>
                              {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                            </button>

                            {confirmDeleteId?.type === 'submission' && confirmDeleteId.id === sub.id ? (
                              <div className="flex items-center gap-1">
                                <button
                                  onClick={() => handleDeleteSubmission(sub.id)}
                                  className="px-2.5 py-1.5 rounded-lg bg-red-600 text-white text-xs font-semibold cursor-pointer"
                                >
                                  Delete
                                </button>
                                <button
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="px-2.5 py-1.5 rounded-lg bg-neutral-200 text-neutral-700 text-xs font-semibold cursor-pointer"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => setConfirmDeleteId({ type: 'submission', id: sub.id })}
                                className="p-1.5 rounded-lg hover:bg-red-50 text-neutral-400 hover:text-red-600 border border-[#E8DCCB] transition-colors cursor-pointer"
                                title="Delete inquiry"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </div>

                        {isExpanded && (
                          <div className="px-5 pb-6 pt-4 border-t border-[#E8DCCB] bg-[#FCF9F8] space-y-4 text-xs">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              <div className="bg-white p-4 rounded-xl border border-[#E8DCCB] space-y-2.5">
                                <span className="text-[11px] font-semibold text-[#0F766E] block">
                                  Editable Scope &amp; Quote
                                </span>
                                <div>
                                  <label className="text-[11px] text-[#545454] block mb-1">Recommended Package</label>
                                  <input
                                    type="text"
                                    value={draft.recommendedPackage}
                                    onChange={(e) =>
                                      setSubmissionDraftEdits((prev) => ({
                                        ...prev,
                                        [sub.id]: { ...draft, recommendedPackage: e.target.value },
                                      }))
                                    }
                                    className="w-full px-2.5 py-1.5 rounded border border-[#E8DCCB] bg-[#F7F4EE] text-xs"
                                  />
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                  <div>
                                    <label className="text-[11px] text-[#545454] block mb-1">Budget</label>
                                    <input
                                      type="text"
                                      value={draft.estimatedBudget}
                                      onChange={(e) =>
                                        setSubmissionDraftEdits((prev) => ({
                                          ...prev,
                                          [sub.id]: { ...draft, estimatedBudget: e.target.value },
                                        }))
                                      }
                                      className="w-full px-2.5 py-1.5 rounded border border-[#E8DCCB] bg-[#F7F4EE] text-xs"
                                    />
                                  </div>
                                  <div>
                                    <label className="text-[11px] text-[#545454] block mb-1">Turnaround</label>
                                    <input
                                      type="text"
                                      value={draft.turnaround}
                                      onChange={(e) =>
                                        setSubmissionDraftEdits((prev) => ({
                                          ...prev,
                                          [sub.id]: { ...draft, turnaround: e.target.value },
                                        }))
                                      }
                                      className="w-full px-2.5 py-1.5 rounded border border-[#E8DCCB] bg-[#F7F4EE] text-xs"
                                    />
                                  </div>
                                </div>
                              </div>

                              <div className="bg-white p-4 rounded-xl border border-[#E8DCCB] space-y-2">
                                <span className="text-[11px] font-semibold text-[#0F766E] block">
                                  Requested Disciplines
                                </span>
                                <p className="text-xs text-[#2C2C2C] font-medium capitalize">
                                  Stage: {sub.stage || 'General'}
                                </p>
                                <p className="text-xs text-[#545454] leading-relaxed">
                                  {(sub.disciplines || []).length > 0
                                    ? sub.disciplines.join(' · ')
                                    : 'No specific disciplines selected'}
                                </p>
                              </div>

                              <div className="bg-white p-4 rounded-xl border border-[#E8DCCB] space-y-2">
                                <span className="text-[11px] font-semibold text-[#0F766E] block">
                                  Attached Client Files
                                </span>
                                {sub.files && sub.files.length > 0 ? (
                                  <div className="space-y-1.5">
                                    {sub.files.map((file, fIdx) => (
                                      <a
                                        key={fIdx}
                                        href={file.url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex items-center justify-between text-[#0F766E] hover:underline bg-[#F7F4EE] rounded-lg px-2.5 py-1.5 border border-[#E8DCCB]"
                                      >
                                        <span className="truncate max-w-[180px]">{file.originalName}</span>
                                        <ExternalLink className="w-3 h-3 ml-1 shrink-0" />
                                      </a>
                                    ))}
                                  </div>
                                ) : (
                                  <p className="text-[#545454] italic">No files uploaded with this submission.</p>
                                )}
                              </div>
                            </div>

                            <div className="bg-white p-4 rounded-xl border border-[#E8DCCB]">
                              <span className="text-[11px] font-semibold text-[#545454] block mb-1.5">
                                Client Brief &amp; Message
                              </span>
                              <p className="text-sm text-[#2C2C2C] whitespace-pre-wrap leading-relaxed">
                                {sub.brief || 'No extra brief provided.'}
                              </p>
                            </div>

                            <div className="bg-white p-4 rounded-xl border border-[#E8DCCB] space-y-2.5">
                              <div className="flex items-center justify-between">
                                <span className="text-[11px] font-semibold text-[#0F766E]">
                                  Internal Team Notes
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleSaveSubmissionDetails(sub.id)}
                                  disabled={savingSubId === sub.id}
                                  className="px-3.5 py-1.5 rounded-lg bg-[#0F766E] hover:bg-[#0A4E49] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                                >
                                  <Save className="w-3.5 h-3.5" />
                                  {savingSubId === sub.id ? 'Saving...' : 'Save Changes'}
                                </button>
                              </div>
                              <textarea
                                value={draft.notes}
                                onChange={(e) =>
                                  setSubmissionDraftEdits((prev) => ({
                                    ...prev,
                                    [sub.id]: { ...draft, notes: e.target.value },
                                  }))
                                }
                                placeholder="Add call notes, follow-up dates, or quote details..."
                                rows={2}
                                className="w-full p-2.5 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg text-xs text-[#2C2C2C] focus:outline-none focus:border-[#0F766E]"
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ================= TAB 2: BLOG POSTS CMS & SEO STUDIO ================= */}
          {activeTab === 'insights' && !isBlogEditorOpen && (
            <div className="space-y-5">
              {/* Blog CMS Toolbar */}
              <div className="bg-white border border-[#E8DCCB] rounded-xl p-4 flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
                <div className="flex flex-wrap items-center gap-2.5 flex-1">
                  <div className="relative flex-1 min-w-[200px] max-w-xs">
                    <input
                      type="text"
                      value={blogSearch}
                      onChange={(e) => setBlogSearch(e.target.value)}
                      placeholder="Search post title, slug, meta title..."
                      className="w-full pl-9 pr-3 py-2 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg text-xs text-[#2C2C2C] focus:outline-none focus:border-[#0F766E]"
                    />
                    <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-2.5" />
                  </div>

                  <select
                    value={blogStatusFilter}
                    onChange={(e) => setBlogStatusFilter(e.target.value as any)}
                    className="px-3 py-2 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg text-xs text-[#2C2C2C] focus:outline-none focus:border-[#0F766E]"
                  >
                    <option value="all">All Statuses</option>
                    <option value="published">Published</option>
                    <option value="draft">Drafts</option>
                  </select>

                  <select
                    value={blogCategoryFilter}
                    onChange={(e) => setBlogCategoryFilter(e.target.value)}
                    className="px-3 py-2 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg text-xs text-[#2C2C2C] focus:outline-none focus:border-[#0F766E]"
                  >
                    <option value="all">All Categories</option>
                    {BLOG_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    onClick={() => onNavigate('insights')}
                    className="px-3.5 py-2 rounded-lg bg-white hover:bg-[#F7F4EE] text-[#0F766E] border border-[#0F766E] text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" /> View Blog Page
                  </button>
                  <button
                    onClick={openNewBlogPostEditor}
                    className="px-4 py-2 rounded-lg bg-[#0F766E] hover:bg-[#0A4E49] text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> New Blog Post
                  </button>
                </div>
              </div>

              {/* Blog Posts List */}
              {filteredInsights.length === 0 ? (
                <div className="bg-white border border-[#E8DCCB] rounded-xl p-12 text-center">
                  <FileText className="w-10 h-10 text-neutral-300 mx-auto mb-3" />
                  <h3 className="font-['Playfair_Display'] text-lg font-semibold text-[#2C2C2C] mb-1">
                    No blog posts found
                  </h3>
                  <p className="text-xs text-[#545454] mb-4">
                    Create your first post with full SEO meta title, meta description, and editorial content.
                  </p>
                  <button
                    onClick={openNewBlogPostEditor}
                    className="px-4 py-2 rounded-lg bg-[#0F766E] text-white text-xs font-semibold cursor-pointer"
                  >
                    Create First Blog Post
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredInsights.map((article) => {
                    const isDraft = article.status === 'draft';
                    const hasSeoMeta = Boolean(article.metaTitle?.trim() && article.metaDescription?.trim());
                    return (
                      <div
                        key={article.id}
                        className="bg-white border border-[#E8DCCB] rounded-xl overflow-hidden flex flex-col justify-between"
                      >
                        <div>
                          {/* Thumbnail */}
                          <div className="aspect-[16/9] bg-[#E8DCCB]/40 relative overflow-hidden">
                            {article.coverImage ? (
                              <img
                                src={article.coverImage}
                                alt={article.title}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full bg-gradient-to-br from-[#F7F4EE] to-[#E8DCCB] flex items-center justify-center text-[#0F766E]/40">
                                <FileText className="w-8 h-8" />
                              </div>
                            )}
                          </div>

                          <div className="p-5 space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#545454]">
                              <div className="flex items-center gap-1.5">
                                <span className="font-semibold text-[#0F766E]">{article.category}</span>
                                <span aria-hidden="true">·</span>
                                <span className="tabular-nums">{article.readTime} min read</span>
                                {article.featured && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span className="text-[#E67E22] font-semibold inline-flex items-center gap-1">
                                      <Star className="w-3 h-3 fill-current" /> Featured
                                    </span>
                                  </>
                                )}
                              </div>
                              <button
                                onClick={() => handleTogglePostStatus(article)}
                                className={`text-xs font-semibold cursor-pointer ${
                                  isDraft ? 'text-amber-700 hover:underline' : 'text-emerald-700 hover:underline'
                                }`}
                                title="Click to toggle Published / Draft"
                              >
                                {isDraft ? 'Draft' : 'Published'}
                              </button>
                            </div>

                            <h4 className="font-['Playfair_Display'] font-bold text-lg text-[#2C2C2C] leading-snug">
                              {article.title}
                            </h4>

                            <p className="text-xs text-[#545454] line-clamp-2 leading-relaxed">
                              {article.excerpt}
                            </p>

                            {/* SEO Metadata Summary */}
                            <div className="pt-2 border-t border-[#E8DCCB]/70 text-[11px] space-y-1">
                              <div className="flex items-center justify-between">
                                <span className="text-[#545454] font-mono truncate max-w-[70%]">
                                  /blog/{article.slug || article.id}
                                </span>
                                <span className={hasSeoMeta ? 'text-[#0F766E] font-semibold' : 'text-amber-700 font-semibold'}>
                                  {hasSeoMeta ? 'SEO Meta Set' : 'Default SEO'}
                                </span>
                              </div>
                              {article.metaTitle && (
                                <p className="text-[#2C2C2C] truncate">
                                  <span className="text-[#545454]">Meta Title:</span> {article.metaTitle}
                                </p>
                              )}
                              {article.metaDescription && (
                                <p className="text-[#545454] line-clamp-1">
                                  <span>Meta Desc:</span> {article.metaDescription}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="px-5 py-3.5 bg-[#FCF9F8] border-t border-[#E8DCCB] flex items-center justify-between gap-2">
                          <span className="text-xs text-[#545454] truncate">
                            {article.author?.name} · {article.date}
                          </span>
                          <div className="flex items-center gap-2 shrink-0">
                            {!isDraft && (
                              <button
                                onClick={() => onNavigate('insights', { slug: article.slug || article.id })}
                                className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#0F766E] hover:bg-[#E6F2F0] border border-[#E8DCCB] flex items-center gap-1 cursor-pointer"
                                title="View live post on Blog page"
                              >
                                <ExternalLink className="w-3.5 h-3.5" /> View
                              </button>
                            )}
                            <button
                              onClick={() => openEditBlogPostEditor(article)}
                              className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#2C2C2C] hover:bg-[#F7F4EE] border border-[#E8DCCB] flex items-center gap-1 cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5" /> Edit
                            </button>

                            {confirmDeleteId?.type === 'insight' && confirmDeleteId.id === article.id ? (
                              <div className="flex items-center gap-1">
                                <button
                                  onClick={() => handleDeleteInsight(article.id)}
                                  className="px-2 py-1.5 rounded-lg bg-red-600 text-white text-xs font-semibold cursor-pointer"
                                >
                                  Confirm
                                </button>
                                <button
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="px-2 py-1.5 rounded-lg bg-neutral-200 text-neutral-700 text-xs font-semibold cursor-pointer"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => setConfirmDeleteId({ type: 'insight', id: article.id })}
                                className="p-1.5 rounded-lg text-neutral-400 hover:text-red-600 hover:bg-red-50 border border-[#E8DCCB] cursor-pointer"
                                title="Delete blog post"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ================= BLOG POST FULL WORKSPACE EDITOR ================= */}
          {activeTab === 'insights' && isBlogEditorOpen && editingInsight && (
            <div className="space-y-6">
              {/* Editor Top Controls */}
              <div className="bg-white border border-[#E8DCCB] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setIsBlogEditorOpen(false)}
                    className="p-2 rounded-lg border border-[#E8DCCB] hover:bg-[#F7F4EE] text-[#545454] cursor-pointer"
                    title="Back to all posts"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <div>
                    <h2 className="font-['Playfair_Display'] text-xl font-bold text-[#2C2C2C]">
                      {editingInsight.id ? 'Edit Blog Post' : 'Create New Blog Post'}
                    </h2>
                    <p className="text-xs text-[#545454] tabular-nums">
                      {estimatedWords} words · ~{Math.max(1, Math.ceil(estimatedWords / 200))} min read
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setIsBlogEditorOpen(false)}
                    className="px-4 py-2 rounded-lg border border-[#E8DCCB] text-xs font-semibold text-[#545454] hover:bg-[#F7F4EE] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    disabled={isSavingPost}
                    onClick={() => handleSaveBlogPost('draft')}
                    className="px-4 py-2 rounded-lg border border-[#0F766E] text-[#0F766E] hover:bg-[#E6F2F0] text-xs font-semibold cursor-pointer disabled:opacity-60"
                  >
                    Save as Draft
                  </button>
                  <button
                    type="button"
                    disabled={isSavingPost}
                    onClick={() => handleSaveBlogPost('published')}
                    className="px-5 py-2 rounded-lg bg-[#0F766E] hover:bg-[#0A4E49] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                  >
                    <Save className="w-3.5 h-3.5" />
                    {isSavingPost ? 'Saving...' : editingInsight.id ? 'Update & Publish' : 'Publish Blog Post'}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left Column: Main Writing Canvas (7 cols) */}
                <div className="lg:col-span-7 space-y-5">
                  <div className="bg-white border border-[#E8DCCB] rounded-xl p-6 space-y-5">
                    <div>
                      <label className="block text-xs font-semibold text-[#2C2C2C] mb-1.5">
                        Blog Post Title *
                      </label>
                      <input
                        type="text"
                        required
                        value={editingInsight.title || ''}
                        onChange={(e) => handleTitleChange(e.target.value)}
                        placeholder="e.g. Designing Category-Defining Brand Architecture"
                        className="w-full px-3.5 py-2.5 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg text-base font-['Playfair_Display'] font-semibold text-[#2C2C2C] focus:outline-none focus:border-[#0F766E]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#2C2C2C] mb-1.5">
                        Short Excerpt / Summary *
                      </label>
                      <textarea
                        rows={2}
                        required
                        value={editingInsight.excerpt || ''}
                        onChange={(e) => setEditingInsight({ ...editingInsight, excerpt: e.target.value })}
                        placeholder="A crisp 1-2 sentence summary displayed on the Blog index cards..."
                        className="w-full px-3.5 py-2.5 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg text-sm text-[#2C2C2C] focus:outline-none focus:border-[#0F766E]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#2C2C2C] mb-1.5">
                        Highlight Pull Quote (Optional)
                      </label>
                      <input
                        type="text"
                        value={editingInsight.pullQuote || ''}
                        onChange={(e) => setEditingInsight({ ...editingInsight, pullQuote: e.target.value })}
                        placeholder="A memorable key takeaway quote featured inside the article..."
                        className="w-full px-3.5 py-2.5 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg text-sm text-[#2C2C2C] focus:outline-none focus:border-[#0F766E]"
                      />
                    </div>

                    {/* Complete Blog Post Content Editor with Write / Preview */}
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label className="text-xs font-semibold text-[#2C2C2C]">
                          Complete Blog Post Content *
                        </label>
                        <div className="flex items-center gap-1 p-1 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg">
                          <button
                            type="button"
                            onClick={() => setEditorMode('write')}
                            className={`px-3 py-1 rounded text-xs font-semibold cursor-pointer ${
                              editorMode === 'write'
                                ? 'bg-white text-[#2C2C2C] shadow-sm'
                                : 'text-[#545454]'
                            }`}
                          >
                            Write
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditorMode('preview')}
                            className={`px-3 py-1 rounded text-xs font-semibold cursor-pointer ${
                              editorMode === 'preview'
                                ? 'bg-white text-[#2C2C2C] shadow-sm'
                                : 'text-[#545454]'
                            }`}
                          >
                            Live Preview
                          </button>
                        </div>
                      </div>

                      {/* Formatting Toolbar */}
                      <div className="flex flex-wrap items-center gap-2 pb-1">
                        <button
                          type="button"
                          onClick={() => insertMarkdownBlock('## Section Heading')}
                          className="px-2.5 py-1 rounded bg-[#F7F4EE] hover:bg-[#E8DCCB] text-xs font-medium text-[#2C2C2C] border border-[#E8DCCB] flex items-center gap-1 cursor-pointer"
                        >
                          <Heading2 className="w-3.5 h-3.5" /> Add Heading
                        </button>
                        <button
                          type="button"
                          onClick={() => insertMarkdownBlock('- Key point one\n- Key point two')}
                          className="px-2.5 py-1 rounded bg-[#F7F4EE] hover:bg-[#E8DCCB] text-xs font-medium text-[#2C2C2C] border border-[#E8DCCB] flex items-center gap-1 cursor-pointer"
                        >
                          <List className="w-3.5 h-3.5" /> Add Bullet List
                        </button>
                        <button
                          type="button"
                          onClick={() => insertMarkdownBlock('> Notable editorial insight or quote.')}
                          className="px-2.5 py-1 rounded bg-[#F7F4EE] hover:bg-[#E8DCCB] text-xs font-medium text-[#2C2C2C] border border-[#E8DCCB] flex items-center gap-1 cursor-pointer"
                        >
                          <Quote className="w-3.5 h-3.5" /> Add Quote
                        </button>
                      </div>

                      {editorMode === 'write' ? (
                        <textarea
                          rows={14}
                          value={rawBlogContent}
                          onChange={(e) => setRawBlogContent(e.target.value)}
                          placeholder={
                            'Write your complete blog post here.\n\nSeparate paragraphs with a blank line.\n\n## Use ## for Section Headings\n\n- Use - for bullet points'
                          }
                          className="w-full p-4 bg-[#F7F4EE] border border-[#E8DCCB] rounded-xl text-sm text-[#2C2C2C] focus:outline-none focus:border-[#0F766E] leading-relaxed font-sans"
                        />
                      ) : (
                        <div className="p-6 bg-[#FCF9F8] border border-[#E8DCCB] rounded-xl min-h-[320px] space-y-4">
                          {rawBlogContent.trim() ? (
                            rawBlogContent
                              .split(/\n{2,}/)
                              .map((b) => b.trim())
                              .filter(Boolean)
                              .map((block, idx) => {
                                if (block.startsWith('## ')) {
                                  return (
                                    <h3
                                      key={idx}
                                      className="font-['Playfair_Display'] text-xl font-bold text-[#2C2C2C] pt-2"
                                    >
                                      {block.replace(/^##\s+/, '')}
                                    </h3>
                                  );
                                }
                                if (block.startsWith('> ')) {
                                  return (
                                    <blockquote
                                      key={idx}
                                      className="p-4 rounded-xl bg-[#E6F2F0] font-['Playfair_Display'] italic text-[#0F766E] text-base"
                                    >
                                      {block.replace(/^>\s+/, '')}
                                    </blockquote>
                                  );
                                }
                                if (block.startsWith('- ')) {
                                  return (
                                    <ul key={idx} className="list-disc pl-5 space-y-1.5 text-sm text-[#2C2C2C]/85">
                                      {block
                                        .split('\n')
                                        .filter((l) => l.trim().startsWith('- '))
                                        .map((l, lIdx) => (
                                          <li key={lIdx}>{l.replace(/^-\s+/, '')}</li>
                                        ))}
                                    </ul>
                                  );
                                }
                                return (
                                  <p key={idx} className="text-sm text-[#2C2C2C]/85 leading-relaxed">
                                    {block}
                                  </p>
                                );
                              })
                          ) : (
                            <p className="text-xs text-[#545454] italic">
                              Start writing in the Write tab to preview formatted headings, lists, and prose.
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right Column: SEO Meta, Cover & Publishing Settings (5 cols) */}
                <div className="lg:col-span-5 space-y-5">
                  {/* SEO Metadata & Live SERP Card */}
                  <div className="bg-white border border-[#E8DCCB] rounded-xl p-5 space-y-4">
                    <div className="flex items-center justify-between border-b border-[#E8DCCB] pb-3">
                      <h3 className="font-['Playfair_Display'] text-base font-bold text-[#2C2C2C]">
                        SEO Metadata
                      </h3>
                      <span className="text-xs text-[#0F766E] font-medium">Search Preview</span>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-xs font-semibold text-[#2C2C2C]">Meta Title</label>
                        <span
                          className={`text-[11px] tabular-nums ${
                            (editingInsight.metaTitle || '').length > 60
                              ? 'text-amber-700 font-semibold'
                              : 'text-[#545454]'
                          }`}
                        >
                          {(editingInsight.metaTitle || '').length} / 60
                        </span>
                      </div>
                      <input
                        type="text"
                        value={editingInsight.metaTitle || ''}
                        onChange={(e) => setEditingInsight({ ...editingInsight, metaTitle: e.target.value })}
                        placeholder={
                          editingInsight.title
                            ? `${editingInsight.title} | Orange Kite Studio`
                            : 'SEO page title shown in Google results...'
                        }
                        className="w-full px-3 py-2 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg text-xs text-[#2C2C2C] focus:outline-none focus:border-[#0F766E]"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-xs font-semibold text-[#2C2C2C]">Meta Description</label>
                        <span
                          className={`text-[11px] tabular-nums ${
                            (editingInsight.metaDescription || '').length > 160
                              ? 'text-amber-700 font-semibold'
                              : 'text-[#545454]'
                          }`}
                        >
                          {(editingInsight.metaDescription || '').length} / 160
                        </span>
                      </div>
                      <textarea
                        rows={3}
                        value={editingInsight.metaDescription || ''}
                        onChange={(e) =>
                          setEditingInsight({ ...editingInsight, metaDescription: e.target.value })
                        }
                        placeholder="Compelling search snippet description (140–160 characters recommended)..."
                        className="w-full px-3 py-2 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg text-xs text-[#2C2C2C] focus:outline-none focus:border-[#0F766E]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#2C2C2C] mb-1">
                        URL Slug
                      </label>
                      <div className="flex items-center bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg overflow-hidden">
                        <span className="px-2.5 py-2 text-xs text-[#545454] border-r border-[#E8DCCB] font-mono">
                          /blog/
                        </span>
                        <input
                          type="text"
                          value={editingInsight.slug || ''}
                          onChange={(e) => {
                            setSlugManuallyEdited(true);
                            setEditingInsight({ ...editingInsight, slug: slugify(e.target.value) });
                          }}
                          placeholder="your-post-slug"
                          className="w-full px-2.5 py-2 bg-transparent text-xs font-mono text-[#2C2C2C] focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Google SERP Preview */}
                    <div className="p-3.5 rounded-lg bg-[#FCF9F8] border border-[#E8DCCB] space-y-1">
                      <span className="text-[11px] text-[#545454] block">Google Search Preview</span>
                      <p className="text-xs text-[#0F766E] font-mono truncate">
                        https://okites.com/blog/{editingInsight.slug || slugify(editingInsight.title || '') || 'post-slug'}
                      </p>
                      <p className="text-sm font-semibold text-[#1a0dab] leading-snug line-clamp-1">
                        {editingInsight.metaTitle?.trim() ||
                          (editingInsight.title ? `${editingInsight.title} | Orange Kite Studio` : 'Your Blog Post Meta Title')}
                      </p>
                      <p className="text-xs text-[#545454] line-clamp-2 leading-relaxed">
                        {editingInsight.metaDescription?.trim() ||
                          editingInsight.excerpt?.trim() ||
                          'Your custom meta description will appear here to summarize the article for search engines.'}
                      </p>
                    </div>
                  </div>

                  {/* Cover Image & Taxonomy */}
                  <div className="bg-white border border-[#E8DCCB] rounded-xl p-5 space-y-4">
                    <h3 className="font-['Playfair_Display'] text-base font-bold text-[#2C2C2C] border-b border-[#E8DCCB] pb-3">
                      Publishing &amp; Cover Media
                    </h3>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-[#2C2C2C] mb-1">Category</label>
                        <select
                          value={editingInsight.category || 'Brand Strategy'}
                          onChange={(e) =>
                            setEditingInsight({ ...editingInsight, category: e.target.value as any })
                          }
                          className="w-full px-3 py-2 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg text-xs text-[#2C2C2C]"
                        >
                          {BLOG_CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#2C2C2C] mb-1">Visibility</label>
                        <select
                          value={editingInsight.status || 'published'}
                          onChange={(e) =>
                            setEditingInsight({
                              ...editingInsight,
                              status: e.target.value as 'published' | 'draft',
                            })
                          }
                          className="w-full px-3 py-2 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg text-xs text-[#2C2C2C]"
                        >
                          <option value="published">Published (Live)</option>
                          <option value="draft">Draft (Hidden)</option>
                        </select>
                      </div>
                    </div>

                    <label className="flex items-center gap-2.5 text-xs text-[#2C2C2C] font-medium cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(editingInsight.featured)}
                        onChange={(e) =>
                          setEditingInsight({ ...editingInsight, featured: e.target.checked })
                        }
                        className="rounded border-[#E8DCCB] text-[#0F766E] focus:ring-[#0F766E]"
                      />
                      <span>Feature as lead story at the top of the Blog page</span>
                    </label>

                    <div>
                      <label className="block text-xs font-semibold text-[#2C2C2C] mb-1">
                        Tags (comma-separated)
                      </label>
                      <input
                        type="text"
                        value={rawTags}
                        onChange={(e) => setRawTags(e.target.value)}
                        placeholder="Brand Positioning, Growth, AI"
                        className="w-full px-3 py-2 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg text-xs text-[#2C2C2C]"
                      />
                    </div>

                    {/* Cover Image */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-semibold text-[#2C2C2C]">Cover Image</label>
                        <label className="text-xs font-semibold text-[#0F766E] hover:underline cursor-pointer flex items-center gap-1">
                          <ImageIcon className="w-3.5 h-3.5" />
                          <span>{isUploadingCover ? 'Uploading...' : 'Upload Image'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleCoverUpload}
                            className="hidden"
                            disabled={isUploadingCover}
                          />
                        </label>
                      </div>
                      <input
                        type="text"
                        value={editingInsight.coverImage || ''}
                        onChange={(e) => setEditingInsight({ ...editingInsight, coverImage: e.target.value })}
                        placeholder="/src/assets/images/... or https://..."
                        className="w-full px-3 py-2 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg text-xs text-[#2C2C2C]"
                      />
                      <div className="grid grid-cols-4 gap-1.5">
                        {COVER_PRESETS.map((preset) => (
                          <button
                            key={preset.url}
                            type="button"
                            onClick={() => setEditingInsight({ ...editingInsight, coverImage: preset.url })}
                            className={`rounded-lg overflow-hidden border-2 aspect-[4/3] cursor-pointer ${
                              editingInsight.coverImage === preset.url
                                ? 'border-[#0F766E]'
                                : 'border-transparent opacity-75 hover:opacity-100'
                            }`}
                            title={preset.label}
                          >
                            <img src={preset.url} alt={preset.label} className="w-full h-full object-cover" />
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Author & Date */}
                    <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#E8DCCB]">
                      <div>
                        <label className="block text-xs font-semibold text-[#2C2C2C] mb-1">Author</label>
                        <select
                          value={editingInsight.author?.name || TEAM_MEMBERS[0].name}
                          onChange={(e) => {
                            const found = TEAM_MEMBERS.find((m) => m.name === e.target.value);
                            if (found) {
                              setEditingInsight({
                                ...editingInsight,
                                author: { name: found.name, role: found.role, avatar: found.imageUrl },
                              });
                            }
                          }}
                          className="w-full px-3 py-2 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg text-xs text-[#2C2C2C]"
                        >
                          {TEAM_MEMBERS.map((member) => (
                            <option key={member.name} value={member.name}>
                              {member.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#2C2C2C] mb-1">Publish Date</label>
                        <input
                          type="text"
                          value={editingInsight.date || ''}
                          onChange={(e) => setEditingInsight({ ...editingInsight, date: e.target.value })}
                          placeholder="December 2026"
                          className="w-full px-3 py-2 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg text-xs text-[#2C2C2C]"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================= TAB 3: CASE STUDIES CMS ================= */}
          {activeTab === 'casestudies' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 bg-white border border-[#E8DCCB] rounded-xl p-4">
                <div>
                  <h3 className="font-['Playfair_Display'] font-bold text-lg text-[#2C2C2C]">
                    Case Studies &amp; Work
                  </h3>
                  <p className="text-xs text-[#545454]">
                    Manage portfolio projects, metrics, and client stories on the Work page.
                  </p>
                </div>

                <button
                  onClick={() => {
                    setEditingCaseStudy({
                      number: `0${caseStudies.length + 1}`,
                      client: '',
                      industry: 'Retail & E-Commerce',
                      tagline: '',
                      description: '',
                      challenge: '',
                      solution: '',
                      results: [''],
                      tags: ['Brand Identity', 'E-Commerce'],
                      imageUrl: '/src/assets/images/blog_brand_systems_1797017945447.jpg',
                      metrics: [{ label: 'Revenue Growth', value: '+140%' }],
                    });
                    setIsCaseStudyModalOpen(true);
                  }}
                  className="px-4 py-2.5 rounded-lg bg-[#0F766E] text-white text-xs font-semibold hover:bg-[#0A4E49] transition-colors flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
                >
                  <Plus className="w-4 h-4" /> Add Case Study
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {caseStudies.map((cs) => (
                  <div key={cs.id} className="bg-white border border-[#E8DCCB] rounded-xl overflow-hidden flex flex-col">
                    <div className="h-44 bg-neutral-100 relative">
                      <img src={cs.imageUrl} alt={cs.client} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-xs text-[#0F766E] font-semibold block mb-1">
                          {cs.number} · {cs.industry}
                        </span>
                        <h4 className="font-['Playfair_Display'] font-bold text-lg text-[#2C2C2C] mb-1">
                          {cs.client}
                        </h4>
                        <p className="text-xs text-[#545454] font-medium mb-3">{cs.tagline}</p>
                        <p className="text-xs text-neutral-600 line-clamp-3 mb-4 leading-relaxed">{cs.description}</p>
                      </div>

                      <div className="pt-3 border-t border-[#E8DCCB] flex items-center justify-between gap-2">
                        <div className="flex gap-3 text-xs tabular-nums">
                          {cs.metrics?.slice(0, 2).map((m, mIdx) => (
                            <div key={mIdx}>
                              <span className="font-bold text-[#0F766E]">{m.value}</span>{' '}
                              <span className="text-[11px] text-[#545454]">{m.label}</span>
                            </div>
                          ))}
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              setEditingCaseStudy(cs);
                              setIsCaseStudyModalOpen(true);
                            }}
                            className="px-3 py-1.5 rounded-lg bg-[#F7F4EE] hover:bg-[#E8DCCB] text-xs font-semibold text-neutral-700 flex items-center gap-1 border border-[#E8DCCB] cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" /> Edit
                          </button>

                          {confirmDeleteId?.type === 'casestudy' && confirmDeleteId.id === cs.id ? (
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => handleDeleteCaseStudy(cs.id)}
                                className="px-2 py-1 rounded bg-red-600 text-white text-xs font-semibold cursor-pointer"
                              >
                                Delete
                              </button>
                              <button
                                onClick={() => setConfirmDeleteId(null)}
                                className="px-2 py-1 rounded bg-neutral-200 text-neutral-700 text-xs font-semibold cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setConfirmDeleteId({ type: 'casestudy', id: cs.id })}
                              className="p-1.5 rounded-lg text-neutral-400 hover:text-red-600 hover:bg-red-50 border border-[#E8DCCB] cursor-pointer"
                              title="Delete case study"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================= TAB 4: CLIENT FILES ================= */}
          {activeTab === 'files' && (
            <div className="space-y-6">
              <div className="bg-white border border-[#E8DCCB] rounded-xl p-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                <div>
                  <h3 className="font-['Playfair_Display'] font-bold text-lg text-[#2C2C2C]">
                    Client Asset Vault
                  </h3>
                  <p className="text-xs text-[#545454]">
                    Logos, brand guidelines, and files uploaded through Client Onboarding.
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#0F766E] tabular-nums">
                  {allUploadedFiles.length} files stored
                </span>
              </div>

              {allUploadedFiles.length === 0 ? (
                <div className="bg-white border border-[#E8DCCB] rounded-xl p-12 text-center">
                  <UploadCloud className="w-10 h-10 text-neutral-300 mx-auto mb-3" />
                  <h3 className="font-['Playfair_Display'] text-lg text-[#2C2C2C] font-semibold mb-1">
                    No files uploaded yet
                  </h3>
                  <p className="text-xs text-[#545454] max-w-md mx-auto">
                    Files uploaded through the Client Onboarding page appear here with direct download links.
                  </p>
                </div>
              ) : (
                <div className="bg-white border border-[#E8DCCB] rounded-xl divide-y divide-[#E8DCCB]">
                  {allUploadedFiles.map((file, idx) => (
                    <div
                      key={idx}
                      className="p-4 flex items-center justify-between hover:bg-[#F7F4EE]/50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-[#0F766E]/10 border border-[#0F766E]/20 flex items-center justify-center text-[#0F766E]">
                          <FileText className="w-5 h-5" />
                        </div>
                        <div>
                          <h5 className="font-bold text-sm text-[#2C2C2C]">{file.originalName}</h5>
                          <p className="text-xs text-[#545454]">
                            Uploaded by <strong>{file.clientName || 'Client'}</strong>{' '}
                            {file.clientCompany ? `(${file.clientCompany})` : ''} ·{' '}
                            {file.size ? `${(file.size / (1024 * 1024)).toFixed(2)} MB` : 'File'}
                          </p>
                        </div>
                      </div>

                      <a
                        href={file.url}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 rounded-lg bg-[#0F766E] text-white text-xs font-semibold hover:bg-[#0A4E49] transition-colors flex items-center gap-1.5"
                      >
                        <Download className="w-3.5 h-3.5" /> Download
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {/* MODAL: Case Study Editor */}
      {isCaseStudyModalOpen && editingCaseStudy && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white max-w-2xl w-full rounded-xl border border-[#E8DCCB] shadow-2xl p-6 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-4 border-b border-[#E8DCCB] mb-6">
              <h3 className="font-['Playfair_Display'] font-bold text-xl text-[#2C2C2C]">
                {editingCaseStudy.id ? 'Edit Case Study' : 'Create Case Study'}
              </h3>
              <button
                onClick={() => setIsCaseStudyModalOpen(false)}
                className="text-neutral-400 hover:text-neutral-700 text-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveCaseStudy} className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">Project #</label>
                  <input
                    type="text"
                    value={editingCaseStudy.number || '01'}
                    onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, number: e.target.value })}
                    className="w-full px-3 py-2 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg text-xs focus:outline-none"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">Client Name</label>
                  <input
                    type="text"
                    required
                    value={editingCaseStudy.client || ''}
                    onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, client: e.target.value })}
                    placeholder="e.g. Apex Industrial"
                    className="w-full px-3 py-2 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg text-xs focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">Industry</label>
                  <input
                    type="text"
                    value={editingCaseStudy.industry || ''}
                    onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, industry: e.target.value })}
                    placeholder="e.g. Retail & E-Commerce"
                    className="w-full px-3 py-2 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg text-xs focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">Image URL</label>
                  <input
                    type="text"
                    value={editingCaseStudy.imageUrl || ''}
                    onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, imageUrl: e.target.value })}
                    placeholder="/src/assets/images/..."
                    className="w-full px-3 py-2 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg text-xs focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">Headline Result</label>
                <input
                  type="text"
                  value={editingCaseStudy.tagline || ''}
                  onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, tagline: e.target.value })}
                  placeholder="e.g. Doubled export leads in 90 days"
                  className="w-full px-3 py-2 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg text-xs focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">Overview</label>
                <textarea
                  rows={3}
                  value={editingCaseStudy.description || ''}
                  onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, description: e.target.value })}
                  className="w-full px-3 py-2 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg text-xs focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">Challenge</label>
                  <textarea
                    rows={3}
                    value={editingCaseStudy.challenge || ''}
                    onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, challenge: e.target.value })}
                    className="w-full px-3 py-2 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg text-xs focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">Solution</label>
                  <textarea
                    rows={3}
                    value={editingCaseStudy.solution || ''}
                    onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, solution: e.target.value })}
                    className="w-full px-3 py-2 bg-[#F7F4EE] border border-[#E8DCCB] rounded-lg text-xs focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-[#E8DCCB] flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsCaseStudyModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-[#E8DCCB] text-xs font-semibold text-neutral-600 hover:bg-neutral-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#0F766E] text-white text-xs font-semibold hover:bg-[#0A4E49] cursor-pointer"
                >
                  Save Case Study
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
