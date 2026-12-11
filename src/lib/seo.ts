import { InsightArticle, PageId } from '../types';

export const SITE_ORIGIN = 'https://okites.com';
export const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/assets/aistudio/Orange_KITE-1_6cf0e39b.png`;

export interface PageSeoMeta {
  path: string;
  title: string;
  description: string;
  robots: string;
}

export const PAGE_SEO: Record<PageId, PageSeoMeta> = {
  home: {
    path: '/',
    title: 'Orange Kite Studio — Rise Above the Noise',
    description:
      'Orange Kite Studio builds sharp brand systems, fast websites, e-commerce stores, video production, and AI automation for ambitious businesses ready to lead.',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  },
  work: {
    path: '/work',
    title: 'Selected Work & Case Studies | Orange Kite Studio',
    description:
      'Explore measurable brand identity, e-commerce conversion, and video production case studies engineered by Orange Kite Studio for market leaders.',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  },
  services: {
    path: '/services',
    title: 'Services — Brand, Web, AI & Media | Orange Kite Studio',
    description:
      'Discover nine integrated services across brand strategy, custom websites, Shopify & WooCommerce stores, AI virtual assistance, video, and SEO growth.',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  },
  packages: {
    path: '/packages',
    title: 'Packages & Pricing Paths | Orange Kite Studio',
    description:
      'Compare transparent brand identity sprints, monthly growth retainers, e-commerce store builds, and AI automation packages from Orange Kite Studio.',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  },
  insights: {
    path: '/blog',
    title: 'Blog & Strategic Insights | Orange Kite Studio',
    description:
      'Read sharp articles from Orange Kite Studio on brand positioning, conversion-driven e-commerce, practical AI workflows, and calm commercial execution.',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  },
  about: {
    path: '/about',
    title: 'About Orange Kite Studio — Strategy & Heritage',
    description:
      'Meet the leadership core behind Orange Kite Studio—combining strategic intelligence, Sargodha heritage, and disciplined execution from Lahore globally.',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  },
  onboarding: {
    path: '/onboarding',
    title: 'Client Onboarding & Brief | Orange Kite Studio',
    description:
      'Start your engagement with Orange Kite Studio. Submit your project brief, upload brand assets, and kick off structured sprint execution smoothly.',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  },
  admin: {
    path: '/admin',
    title: 'Studio Command Dashboard | Orange Kite Studio',
    description: 'Internal studio management workspace for Orange Kite Studio.',
    robots: 'noindex, nofollow',
  },
};

const VALID_PAGES: PageId[] = [
  'home',
  'work',
  'services',
  'packages',
  'insights',
  'about',
  'onboarding',
  'admin',
];

export function resolvePageFromLocation(): PageId {
  const pathname = window.location.pathname.replace(/\/+$/, '').toLowerCase() || '/';
  if (pathname === '/blog' || pathname.startsWith('/blog/') || pathname === '/insights' || pathname.startsWith('/insights/')) {
    return 'insights';
  }
  const matchByPath = VALID_PAGES.find((page) => {
    const pagePath = PAGE_SEO[page].path;
    return pagePath === pathname;
  });
  if (matchByPath) {
    return matchByPath;
  }

  const hash = window.location.hash.replace('#', '').toLowerCase() as PageId;
  if (hash === ('blog' as PageId)) return 'insights';
  if (VALID_PAGES.includes(hash)) {
    return hash;
  }

  return 'home';
}

export function resolveBlogSlugFromLocation(): string | null {
  const pathname = window.location.pathname.replace(/\/+$/, '');
  const blogMatch = pathname.match(/^\/(?:blog|insights)\/([^/]+)$/i);
  if (blogMatch && blogMatch[1]) {
    return decodeURIComponent(blogMatch[1]);
  }
  return null;
}

function setMetaTag(selector: string, attrs: Record<string, string>, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonicalLink(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function applyPageSeo(page: PageId) {
  const meta = PAGE_SEO[page] || PAGE_SEO.home;
  const canonicalUrl = `${SITE_ORIGIN}${meta.path}`;

  document.title = meta.title;
  setCanonicalLink(canonicalUrl);

  setMetaTag('meta[name="description"]', { name: 'description' }, meta.description);
  setMetaTag('meta[name="robots"]', { name: 'robots' }, meta.robots);

  setMetaTag('meta[property="og:type"]', { property: 'og:type' }, 'website');
  setMetaTag('meta[property="og:site_name"]', { property: 'og:site_name' }, 'Orange Kite Studio');
  setMetaTag('meta[property="og:url"]', { property: 'og:url' }, canonicalUrl);
  setMetaTag('meta[property="og:title"]', { property: 'og:title' }, meta.title);
  setMetaTag('meta[property="og:description"]', { property: 'og:description' }, meta.description);
  setMetaTag('meta[property="og:image"]', { property: 'og:image' }, DEFAULT_OG_IMAGE);

  setMetaTag('meta[name="twitter:card"]', { name: 'twitter:card' }, 'summary_large_image');
  setMetaTag('meta[name="twitter:title"]', { name: 'twitter:title' }, meta.title);
  setMetaTag('meta[name="twitter:description"]', { name: 'twitter:description' }, meta.description);
  setMetaTag('meta[name="twitter:image"]', { name: 'twitter:image' }, DEFAULT_OG_IMAGE);
}

export function applyArticleSeo(article: InsightArticle) {
  const slug = article.slug || article.id;
  const title = article.metaTitle?.trim() || `${article.title} | Orange Kite Studio`;
  const description = article.metaDescription?.trim() || article.excerpt;
  const canonicalUrl = `${SITE_ORIGIN}/blog/${slug}`;
  const ogImage = article.coverImage?.startsWith('http')
    ? article.coverImage
    : article.coverImage
    ? `${SITE_ORIGIN}${article.coverImage}`
    : DEFAULT_OG_IMAGE;

  document.title = title;
  setCanonicalLink(canonicalUrl);

  setMetaTag('meta[name="description"]', { name: 'description' }, description);
  setMetaTag('meta[name="robots"]', { name: 'robots' }, PAGE_SEO.insights.robots);

  setMetaTag('meta[property="og:type"]', { property: 'og:type' }, 'article');
  setMetaTag('meta[property="og:site_name"]', { property: 'og:site_name' }, 'Orange Kite Studio');
  setMetaTag('meta[property="og:url"]', { property: 'og:url' }, canonicalUrl);
  setMetaTag('meta[property="og:title"]', { property: 'og:title' }, title);
  setMetaTag('meta[property="og:description"]', { property: 'og:description' }, description);
  setMetaTag('meta[property="og:image"]', { property: 'og:image' }, ogImage);

  setMetaTag('meta[name="twitter:card"]', { name: 'twitter:card' }, 'summary_large_image');
  setMetaTag('meta[name="twitter:title"]', { name: 'twitter:title' }, title);
  setMetaTag('meta[name="twitter:description"]', { name: 'twitter:description' }, description);
  setMetaTag('meta[name="twitter:image"]', { name: 'twitter:image' }, ogImage);
}
