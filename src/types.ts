export type PageId = 'home' | 'work' | 'services' | 'packages' | 'insights' | 'about' | 'onboarding' | 'admin';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  buttonLabel: string;
  category: 'strategy' | 'digital' | 'media' | 'automation' | 'growth';
  isNew?: boolean;
  timeline: string;
  engagementMode: string;
  deliverables: { title: string; desc: string }[];
  outcomeMetric: string;
  imageUrl: string;
}

export interface CaseStudy {
  id: string;
  number: string;
  client: string;
  industry: string;
  tagline: string;
  description: string;
  challenge: string;
  solution: string;
  results: string[];
  tags: string[];
  imageUrl: string;
  metrics: { label: string; value: string }[];
}

export interface PackageTier {
  id: string;
  name: string;
  serviceCategory: string;
  bestFor: string;
  deliverables: string[];
  investment: string;
  buttonLabel: string;
  featured?: boolean;
}

export interface InsightArticle {
  id: string;
  slug?: string;
  category: 'Brand Strategy' | 'Creative Intelligence' | 'AI & Automation' | 'E-Commerce Growth' | 'Market Perspectives';
  title: string;
  metaTitle?: string;
  metaDescription?: string;
  excerpt: string;
  content: string[];
  coverImage?: string;
  tags?: string[];
  status?: 'published' | 'draft';
  featured?: boolean;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  date: string;
  readTime: string;
  pullQuote?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface TeamMember {
  name: string;
  role: string;
  discipline: string;
  bio: string;
  imageUrl: string;
}

export interface PackageFinderState {
  stage: 'launch' | 'grow' | 'outsource' | 'audit';
  disciplines: string[];
  timeline: string;
  budgetRange: string;
  name: string;
  email: string;
  company: string;
  brief: string;
}
