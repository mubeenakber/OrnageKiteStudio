import { useEffect, useState } from 'react';
import { AmbientHeritageCanvas } from './components/AmbientHeritageCanvas';
import { CaseStudyModal } from './components/CaseStudyModal';
import { Footer } from './components/Footer';
import { Header, NavigateOptions } from './components/Header';
import { PackageFinderModal } from './components/PackageFinderModal';
import { AboutPage } from './pages/AboutPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { ClientOnboardingPage } from './pages/ClientOnboardingPage';
import { HomePage } from './pages/HomePage';
import { InsightsPage } from './pages/InsightsPage';
import { PackagesPage } from './pages/PackagesPage';
import { ServicesPage } from './pages/ServicesPage';
import { WorkPage } from './pages/WorkPage';
import { applyPageSeo, PAGE_SEO, resolveBlogSlugFromLocation, resolvePageFromLocation } from './lib/seo';
import { CaseStudy, PageId } from './types';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => resolvePageFromLocation());
  const [pageFilter, setPageFilter] = useState<string | undefined>(undefined);
  const [blogSlug, setBlogSlug] = useState<string | null>(() => resolveBlogSlugFromLocation());
  const [isPackageFinderOpen, setIsPackageFinderOpen] = useState(false);
  const [packageFinderStage, setPackageFinderStage] = useState<
    'launch' | 'grow' | 'outsource' | 'audit'
  >('launch');
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);

  // Sync with browser path/hash and update per-page SEO metadata
  useEffect(() => {
    if (currentPage !== 'insights' || !blogSlug) {
      applyPageSeo(currentPage);
    }
  }, [currentPage, blogSlug]);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPage(resolvePageFromLocation());
      setBlogSlug(resolveBlogSlugFromLocation());
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  const handleNavigate = (page: PageId, options?: NavigateOptions) => {
    setCurrentPage(page);
    setPageFilter(options?.filter);
    const nextSlug = page === 'insights' && options?.slug ? options.slug : null;
    setBlogSlug(nextSlug);

    const targetPath = nextSlug
      ? `/blog/${encodeURIComponent(nextSlug)}`
      : PAGE_SEO[page]?.path || '/';
    if (window.location.pathname !== targetPath || window.location.hash) {
      window.history.pushState(null, '', targetPath);
    }

    if (options?.anchor) {
      setTimeout(() => {
        const el = document.getElementById(options.anchor!);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectPostSlug = (slug: string | null) => {
    setBlogSlug(slug);
    const targetPath = slug ? `/blog/${encodeURIComponent(slug)}` : '/blog';
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
  };

  const handleOpenPackageFinder = (stage: 'launch' | 'grow' | 'outsource' | 'audit' = 'launch') => {
    setPackageFinderStage(stage);
    setIsPackageFinderOpen(true);
  };

  if (currentPage === 'admin') {
    return <AdminDashboardPage onNavigate={handleNavigate} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FCF9F8] text-[#2C2C2C] selection:bg-[#E67E22] selection:text-white font-['Inter'] relative overflow-x-clip">
      {/* Ambient Background Canvas: Floating Kites & Circling Orange Slices */}
      <AmbientHeritageCanvas />

      {/* Global Header */}
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenPackageFinder={() => handleOpenPackageFinder('launch')}
      />

      {/* Main Page Canvas */}
      <main className="flex-1 pt-20 relative z-10">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenPackageFinder={handleOpenPackageFinder}
            onSelectCaseStudy={setSelectedCaseStudy}
          />
        )}

        {currentPage === 'work' && (
          <WorkPage
            initialFilter={pageFilter}
            onSelectCaseStudy={setSelectedCaseStudy}
            onOpenPackageFinder={() => handleOpenPackageFinder('launch')}
          />
        )}

        {currentPage === 'services' && (
          <ServicesPage
            initialFilter={pageFilter}
            onOpenPackageFinder={() => handleOpenPackageFinder('launch')}
          />
        )}

        {currentPage === 'packages' && (
          <PackagesPage
            onOpenPackageFinder={() => handleOpenPackageFinder('launch')}
          />
        )}

        {currentPage === 'insights' && (
          <InsightsPage
            initialCategory={pageFilter}
            initialSlug={blogSlug}
            onSelectPostSlug={handleSelectPostSlug}
            onOpenPackageFinder={() => handleOpenPackageFinder('launch')}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage
            onOpenPackageFinder={() => handleOpenPackageFinder('launch')}
            onNavigateToWork={() => handleNavigate('work')}
          />
        )}

        {currentPage === 'onboarding' && (
          <ClientOnboardingPage
            onNavigate={handleNavigate}
          />
        )}
      </main>

      {/* Global Footer */}
      <div className="relative z-10">
        <Footer
          onNavigate={handleNavigate}
          onOpenPackageFinder={() => handleOpenPackageFinder('launch')}
        />
      </div>

      {/* Interactive Multi-step Package Finder */}
      <PackageFinderModal
        isOpen={isPackageFinderOpen}
        onClose={() => setIsPackageFinderOpen(false)}
        initialStage={packageFinderStage}
      />

      {/* Case Study Deep-Dive Modal */}
      <CaseStudyModal
        caseStudy={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
        onDiscussProject={() => handleOpenPackageFinder('grow')}
      />
    </div>
  );
}
