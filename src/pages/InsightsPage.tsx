import React, { useState, useEffect, useMemo } from 'react';
import { ArrowLeft, ArrowRight, Search, FileText } from 'lucide-react';
import { INSIGHTS_ARTICLES } from '../data/content';
import { InsightArticle } from '../types';
import { api } from '../lib/api';
import { applyArticleSeo, applyPageSeo } from '../lib/seo';

interface InsightsPageProps {
  initialCategory?: string;
  initialSlug?: string | null;
  onSelectPostSlug?: (slug: string | null) => void;
  onOpenPackageFinder: () => void;
}

export const InsightsPage: React.FC<InsightsPageProps> = ({
  initialCategory,
  initialSlug,
  onSelectPostSlug,
  onOpenPackageFinder,
}) => {
  const [articles, setArticles] = useState<InsightArticle[]>(INSIGHTS_ARTICLES);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeArticle, setActiveArticle] = useState<InsightArticle | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(initialCategory);
      setActiveArticle(null);
    }
  }, [initialCategory]);

  useEffect(() => {
    let mounted = true;
    setIsLoading(true);
    api
      .getInsights()
      .then((data) => {
        if (!mounted) return;
        if (data && data.length > 0) {
          setArticles(data);
        }
      })
      .catch((err) => {
        console.warn('Using static articles fallback', err);
      })
      .finally(() => {
        if (mounted) setIsLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  // Sync URL slug with activeArticle and apply custom SEO metaTitle / metaDescription
  useEffect(() => {
    if (!initialSlug) {
      setActiveArticle(null);
      applyPageSeo('insights');
      return;
    }
    const found = articles.find(
      (a) => (a.slug && a.slug === initialSlug) || a.id === initialSlug
    );
    if (found) {
      setActiveArticle(found);
      applyArticleSeo(found);
    }
  }, [initialSlug, articles]);

  const handleOpenArticle = (article: InsightArticle) => {
    const slug = article.slug || article.id;
    setActiveArticle(article);
    applyArticleSeo(article);
    if (onSelectPostSlug) {
      onSelectPostSlug(slug);
    } else {
      window.history.pushState(null, '', `/blog/${encodeURIComponent(slug)}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCloseArticle = () => {
    setActiveArticle(null);
    applyPageSeo('insights');
    if (onSelectPostSlug) {
      onSelectPostSlug(null);
    } else {
      window.history.pushState(null, '', '/blog');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const categories = [
    { id: 'all', label: 'All Posts' },
    { id: 'Brand Strategy', label: 'Brand Strategy' },
    { id: 'Creative Intelligence', label: 'Creative Intelligence' },
    { id: 'AI & Automation', label: 'AI & Automation' },
    { id: 'E-Commerce Growth', label: 'E-Commerce Growth' },
    { id: 'Market Perspectives', label: 'Market Perspectives' },
  ];

  const publishedArticles = useMemo(
    () => articles.filter((a) => a.status !== 'draft'),
    [articles]
  );

  const filteredArticles = useMemo(() => {
    return publishedArticles.filter((article) => {
      const matchesCategory =
        selectedCategory === 'all' || article.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        (article.tags || []).some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [publishedArticles, selectedCategory, searchQuery]);

  const leadArticle = useMemo(() => {
    return (
      publishedArticles.find((a) => a.featured) ||
      publishedArticles[0] ||
      INSIGHTS_ARTICLES[0]
    );
  }, [publishedArticles]);

  const relatedArticles = useMemo(() => {
    if (!activeArticle) return [];
    return publishedArticles
      .filter((a) => a.id !== activeArticle.id)
      .slice(0, 3);
  }, [publishedArticles, activeArticle]);

  const renderCoverVisual = (article: InsightArticle, className = '') => {
    const imgFailed = failedImages[article.id] || !article.coverImage;
    if (imgFailed) {
      return (
        <div
          className={`w-full h-full bg-gradient-to-br from-[#F7F4EE] via-[#E8DCCB] to-[#E6F2F0] flex flex-col items-center justify-center p-6 text-center ${className}`}
        >
          <FileText className="w-8 h-8 text-[#0F766E]/60 mb-2" />
          <span className="font-['Playfair_Display'] text-sm font-semibold text-[#2C2C2C]/80 line-clamp-2 max-w-[220px]">
            {article.title}
          </span>
        </div>
      );
    }
    return (
      <img
        src={article.coverImage}
        alt={article.title}
        referrerPolicy="no-referrer"
        onError={() => setFailedImages((prev) => ({ ...prev, [article.id]: true }))}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  };

  // ================= FULL BLOG POST READER VIEW ================= //
  if (activeArticle) {
    return (
      <div className="w-full bg-[#FCF9F8]/85 pb-20">
        {/* Top Breadcrumb Bar */}
        <div className="border-b border-[#2C2C2C]/10 bg-white/75 backdrop-blur-sm">
          <div className="max-w-5xl mx-auto px-6 lg:px-12 py-4 flex items-center justify-between gap-4">
            <button
              onClick={handleCloseArticle}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F766E] hover:text-[#E67E22] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Blog Posts</span>
            </button>
            <span className="text-xs text-[#545454] hidden sm:inline">
              {activeArticle.category} · {activeArticle.readTime} min read
            </span>
          </div>
        </div>

        {/* Article Header */}
        <article className="pt-12 md:pt-16">
          <header className="max-w-3xl mx-auto px-6 lg:px-8 text-center space-y-5 mb-10">
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-[#545454]">
              <span className="font-semibold text-[#0F766E]">{activeArticle.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.date}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{activeArticle.readTime} min read</span>
            </div>

            <h1 className="font-['Playfair_Display'] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C2C2C] leading-[1.15] tracking-tight [text-wrap:balance]">
              {activeArticle.title}
            </h1>

            <p className="text-base sm:text-lg text-[#545454] leading-relaxed max-w-2xl mx-auto">
              {activeArticle.excerpt}
            </p>

            {/* Author Lockup */}
            <div className="pt-2 flex items-center justify-center gap-3">
              {activeArticle.author?.avatar && (
                <img
                  src={activeArticle.author.avatar}
                  alt={activeArticle.author.name}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover border border-[#E8DCCB]"
                />
              )}
              <div className="text-left">
                <p className="text-sm font-semibold text-[#2C2C2C] leading-tight">
                  {activeArticle.author?.name || 'Orange Kite Editorial'}
                </p>
                <p className="text-xs text-[#545454]">
                  {activeArticle.author?.role || 'Studio Strategy Core'}
                </p>
              </div>
            </div>
          </header>

          {/* Featured Cover Visual */}
          <div className="max-w-4xl mx-auto px-6 lg:px-8 mb-12">
            <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-[#E8DCCB] bg-[#F7F4EE]">
              {renderCoverVisual(activeArticle)}
            </div>
          </div>

          {/* Editorial Prose Body */}
          <div className="max-w-3xl mx-auto px-6 lg:px-8 space-y-6">
            {activeArticle.pullQuote && (
              <blockquote className="p-6 sm:p-8 rounded-2xl bg-[#E6F2F0] border border-[#0F766E]/15 text-center my-8">
                <p className="font-['Playfair_Display'] text-xl sm:text-2xl italic text-[#0F766E] leading-relaxed">
                  “{activeArticle.pullQuote}”
                </p>
              </blockquote>
            )}

            <div className="space-y-5 text-base text-[#2C2C2C]/85 leading-[1.8]">
              {(activeArticle.content || []).map((block, idx) => {
                const trimmed = block.trim();
                if (trimmed.startsWith('## ')) {
                  return (
                    <h2
                      key={idx}
                      className="font-['Playfair_Display'] text-2xl sm:text-3xl font-bold text-[#2C2C2C] pt-4 pb-1 leading-snug"
                    >
                      {trimmed.replace(/^##\s+/, '')}
                    </h2>
                  );
                }
                if (trimmed.startsWith('### ')) {
                  return (
                    <h3
                      key={idx}
                      className="font-['Playfair_Display'] text-xl font-bold text-[#2C2C2C] pt-3 leading-snug"
                    >
                      {trimmed.replace(/^###\s+/, '')}
                    </h3>
                  );
                }
                if (trimmed.startsWith('> ')) {
                  return (
                    <blockquote
                      key={idx}
                      className="p-6 rounded-xl bg-[#F7F4EE] border border-[#E8DCCB] font-['Playfair_Display'] text-lg italic text-[#2C2C2C] leading-relaxed"
                    >
                      {trimmed.replace(/^>\s+/, '')}
                    </blockquote>
                  );
                }
                if (trimmed.startsWith('- ')) {
                  return (
                    <ul key={idx} className="list-disc pl-6 space-y-2 text-[#2C2C2C]/85">
                      {trimmed
                        .split('\n')
                        .filter((l) => l.trim().startsWith('- '))
                        .map((l, lIdx) => (
                          <li key={lIdx}>{l.replace(/^-\s+/, '')}</li>
                        ))}
                    </ul>
                  );
                }
                return <p key={idx}>{trimmed}</p>;
              })}
            </div>

            {/* Unboxed Topics */}
            {activeArticle.tags && activeArticle.tags.length > 0 && (
              <div className="pt-8 border-t border-[#2C2C2C]/10 flex flex-wrap items-center gap-2 text-xs text-[#545454]">
                <span className="font-semibold text-[#2C2C2C]">Topics:</span>
                {activeArticle.tags.map((tag, tIdx) => (
                  <React.Fragment key={tag}>
                    {tIdx > 0 && <span aria-hidden="true">·</span>}
                    <span>{tag}</span>
                  </React.Fragment>
                ))}
              </div>
            )}

            {/* Author Card */}
            <div className="mt-10 p-6 rounded-2xl bg-[#F7F4EE] border border-[#E8DCCB] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="flex items-center gap-4">
                {activeArticle.author?.avatar && (
                  <img
                    src={activeArticle.author.avatar}
                    alt={activeArticle.author.name}
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 rounded-full object-cover border border-[#E8DCCB] shrink-0"
                  />
                )}
                <div>
                  <p className="font-['Playfair_Display'] text-lg font-bold text-[#2C2C2C]">
                    {activeArticle.author?.name || 'Orange Kite Editorial'}
                  </p>
                  <p className="text-xs text-[#0F766E] font-medium">
                    {activeArticle.author?.role || 'Studio Strategy Core'}
                  </p>
                  <p className="text-xs text-[#545454] mt-1">
                    Orange Kite Studio · Lahore &amp; Global Partners
                  </p>
                </div>
              </div>

              <button
                onClick={onOpenPackageFinder}
                className="oks-btn-hover px-6 py-3 rounded-lg bg-[#E67E22] hover:bg-[#CF6D17] text-white text-xs font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 cursor-pointer"
              >
                Start a Project
              </button>
            </div>
          </div>
        </article>

        {/* Related Blog Posts */}
        {relatedArticles.length > 0 && (
          <section className="max-w-7xl mx-auto px-6 lg:px-12 mt-16 pt-12 border-t border-[#2C2C2C]/10">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-['Playfair_Display'] text-2xl font-bold text-[#2C2C2C]">
                More from the Blog
              </h2>
              <button
                onClick={handleCloseArticle}
                className="text-xs font-semibold text-[#0F766E] hover:underline cursor-pointer"
              >
                View All Posts
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((post) => (
                <article
                  key={post.id}
                  onClick={() => handleOpenArticle(post)}
                  className="oks-card-hover bg-white rounded-xl border border-[#E8DCCB] overflow-hidden flex flex-col cursor-pointer group"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#F7F4EE]">
                    {renderCoverVisual(
                      post,
                      'transition-transform duration-500 group-hover:scale-[1.03]'
                    )}
                  </div>
                  <div className="p-5 space-y-2.5 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="text-xs text-[#545454] flex items-center gap-1.5">
                        <span className="text-[#0F766E] font-semibold">{post.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{post.readTime} min read</span>
                      </div>
                      <h3 className="font-['Playfair_Display'] text-lg font-bold text-[#2C2C2C] group-hover:text-[#0F766E] transition-colors leading-snug">
                        {post.title}
                      </h3>
                    </div>
                    <span className="text-xs font-semibold text-[#E67E22] inline-flex items-center gap-1 pt-2">
                      Read Post <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  // ================= BLOG INDEX PAGE ================= //
  return (
    <div className="w-full flex flex-col bg-transparent">
      {/* SECTION 1: EDITORIAL MASTHEAD & FILTER TOOLBAR */}
      <section className="relative w-full bg-[#FCF9F8]/80 py-14 md:py-20 px-6 lg:px-12 border-b border-[#2C2C2C]/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl space-y-4 mb-10">
            <span className="text-xs font-semibold text-[#0F766E] tracking-[0.2em] uppercase block">
              Orange Kite Journal
            </span>
            <h1 className="font-['Playfair_Display'] text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2C2C2C] tracking-tight leading-[1.08] [text-wrap:balance]">
              Sharp ideas for brands built to lead<span className="text-[#E67E22]">.</span>
            </h1>
            <p className="text-sm sm:text-base text-[#545454] max-w-2xl leading-relaxed">
              Practical playbooks on brand architecture, conversion-focused e-commerce, and applied AI operations from our studio team.
            </p>
          </div>

          {/* Interactive Category Segmented Bar & Search */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-6 border-t border-[#2C2C2C]/10">
            <div className="flex flex-wrap items-center gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-[#0F766E] text-white'
                      : 'bg-white text-[#545454] border border-[#E8DCCB] hover:text-[#0F766E] hover:border-[#0F766E]/40'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-4 h-4 text-[#545454] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search blog posts..."
                className="w-full h-10 pl-10 pr-4 bg-white border border-[#E8DCCB] rounded-lg text-xs text-[#2C2C2C] placeholder:text-[#545454]/60 focus:outline-none focus:border-[#0F766E]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: FEATURED LEAD POST (when unfiltered) */}
      {selectedCategory === 'all' && !searchQuery.trim() && leadArticle && (
        <section className="w-full max-w-7xl mx-auto px-6 lg:px-12 pt-10 pb-6">
          <article
            onClick={() => handleOpenArticle(leadArticle)}
            className="bg-white rounded-2xl border border-[#E8DCCB] overflow-hidden group cursor-pointer hover:border-[#E67E22]/50 transition-colors"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 p-8 lg:p-12 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#545454]">
                    <span className="font-semibold text-[#E67E22]">Featured Post</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#0F766E]">{leadArticle.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadArticle.date}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{leadArticle.readTime} min read</span>
                  </div>

                  <h2 className="font-['Playfair_Display'] text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2C2C2C] leading-tight group-hover:text-[#0F766E] transition-colors [text-wrap:balance]">
                    {leadArticle.title}
                  </h2>

                  <p className="text-sm sm:text-base text-[#545454] leading-relaxed max-w-2xl">
                    {leadArticle.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E8DCCB] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    {leadArticle.author?.avatar && (
                      <img
                        src={leadArticle.author.avatar}
                        alt={leadArticle.author.name}
                        referrerPolicy="no-referrer"
                        className="w-9 h-9 rounded-full object-cover border border-[#E8DCCB]"
                      />
                    )}
                    <div>
                      <p className="text-xs font-semibold text-[#2C2C2C]">
                        {leadArticle.author?.name || 'Mati Baloch'}
                      </p>
                      <p className="text-[11px] text-[#545454]">
                        {leadArticle.author?.role || 'Strategy Lead'}
                      </p>
                    </div>
                  </div>

                  <span className="oks-btn-hover inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#E67E22] text-white text-xs font-semibold uppercase tracking-wider whitespace-nowrap">
                    <span>Read Full Post</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 relative bg-[#F7F4EE] overflow-hidden min-h-[260px] lg:min-h-full">
                {renderCoverVisual(
                  leadArticle,
                  'lg:h-full transition-transform duration-500 group-hover:scale-[1.03]'
                )}
              </div>
            </div>
          </article>
        </section>
      )}

      {/* SECTION 3: ALL BLOG POSTS ARCHIVE GRID */}
      <section className="w-full max-w-7xl mx-auto px-6 lg:px-12 py-10 lg:py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-3">
          <div>
            <span className="text-xs font-semibold text-[#0F766E] tracking-widest uppercase block mb-1">
              All Articles
            </span>
            <h2 className="font-['Playfair_Display'] text-2xl sm:text-3xl font-bold text-[#2C2C2C]">
              {selectedCategory === 'all' ? 'All Blog Posts' : selectedCategory}
            </h2>
          </div>
          <p className="text-xs text-[#545454] tabular-nums">
            {isLoading
              ? 'Loading posts...'
              : `Showing ${filteredArticles.length} ${
                  filteredArticles.length === 1 ? 'post' : 'posts'
                }`}
          </p>
        </div>

        {filteredArticles.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E8DCCB] p-12 text-center space-y-3">
            <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#2C2C2C]">
              No matching blog posts
            </h3>
            <p className="text-xs text-[#545454] max-w-md mx-auto">
              Try clearing your search query or switching to All Posts to browse the full studio library.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 rounded-lg bg-[#0F766E] text-white text-xs font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                onClick={() => handleOpenArticle(article)}
                className="oks-card-hover flex flex-col bg-white rounded-2xl overflow-hidden border border-[#E8DCCB] group cursor-pointer"
              >
                <div className="aspect-[4/3] bg-[#F7F4EE] overflow-hidden">
                  {renderCoverVisual(
                    article,
                    'transition-transform duration-500 group-hover:scale-[1.03]'
                  )}
                </div>

                <div className="p-6 flex flex-col justify-between flex-1 space-y-5">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#545454]">
                      <span className="font-semibold text-[#0F766E]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.date}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{article.readTime} min read</span>
                    </div>

                    <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#2C2C2C] leading-snug group-hover:text-[#0F766E] transition-colors [text-wrap:balance]">
                      {article.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#545454] leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E8DCCB] flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      {article.author?.avatar && (
                        <img
                          src={article.author.avatar}
                          alt={article.author.name}
                          referrerPolicy="no-referrer"
                          className="w-7 h-7 rounded-full object-cover border border-[#E8DCCB] shrink-0"
                        />
                      )}
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#2C2C2C] truncate">
                          {article.author?.name || 'Orange Kite Editorial'}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#E67E22] group-hover:translate-x-0.5 transition-transform shrink-0">
                      Read Post <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* SECTION 4: EDITORIAL CONVERSION CTA */}
      <section className="w-full max-w-7xl mx-auto px-6 lg:px-12 pb-16">
        <div className="bg-[#2C2C2C] text-white rounded-2xl p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="text-xs font-semibold text-[#E67E22] tracking-widest uppercase block">
              Work With Orange Kite Studio
            </span>
            <h2 className="font-['Playfair_Display'] text-2xl sm:text-3xl font-bold leading-snug">
              Ready to put calm strategy and crisp execution to work?
            </h2>
            <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
              Complete our 5-minute Package Finder to get a tailored scope, timeline, and direct response from our studio leads.
            </p>
          </div>
          <button
            onClick={onOpenPackageFinder}
            className="oks-btn-hover px-7 py-3.5 rounded-lg bg-[#E67E22] hover:bg-[#CF6D17] text-white text-xs font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
          >
            Start a Project
          </button>
        </div>
      </section>
    </div>
  );
};
