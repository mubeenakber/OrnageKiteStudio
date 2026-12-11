import React, { useState } from 'react';
import { HEADER_LOGO_URL } from '../data/content';
import { PageId } from '../types';

export interface NavigateOptions {
  filter?: string;
  anchor?: string;
  slug?: string;
}

interface SubPageLink {
  label: string;
  desc: string;
  page: PageId;
  filter?: string;
  anchor?: string;
  badge?: string;
}

interface NavItem {
  id: PageId;
  label: string;
  subpages?: SubPageLink[];
}

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId, options?: NavigateOptions) => void;
  onOpenPackageFinder: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  onOpenPackageFinder,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobileMenu, setExpandedMobileMenu] = useState<PageId | null>(null);

  const navLinks: NavItem[] = [
    { id: 'home', label: 'Home' },
    {
      id: 'work',
      label: 'Work',
      subpages: [
        {
          label: 'All Case Studies',
          desc: 'Complete commercial transformation archive',
          page: 'work',
          filter: 'All',
        },
        {
          label: 'Brand Identity',
          desc: 'Visual systems & category repositioning',
          page: 'work',
          filter: 'Brand Identity',
        },
        {
          label: 'E-Commerce',
          desc: 'Direct-to-consumer flagship storefronts',
          page: 'work',
          filter: 'E-Commerce',
        },
        {
          label: 'Video Production',
          desc: 'Cinematic brand storytelling & launch films',
          page: 'work',
          filter: 'Video Production',
        },
      ],
    },
    {
      id: 'services',
      label: 'Services',
      subpages: [
        {
          label: 'All 9 Core Services',
          desc: 'Integrated creative & engineering capabilities',
          page: 'services',
          filter: 'all',
        },
        {
          label: 'Brand Strategy & Identity',
          desc: 'Positioning, brand books & visual marks',
          page: 'services',
          filter: 'strategy',
        },
        {
          label: 'Websites & E-Commerce',
          desc: 'High-speed flagships & Shopify/Woo stores',
          page: 'services',
          filter: 'digital',
          badge: 'NEW',
        },
        {
          label: 'AI Virtual Assistance',
          desc: 'Custom AI agents & workflow automation',
          page: 'services',
          filter: 'automation',
          badge: 'NEW',
        },
        {
          label: 'Cinematic Media & VFX',
          desc: 'Film direction, 2D motion & post-production',
          page: 'services',
          filter: 'media',
        },
        {
          label: 'Growth & Brand Management',
          desc: 'SEO visibility, social & advisory retainers',
          page: 'services',
          filter: 'growth',
        },
      ],
    },
    {
      id: 'packages',
      label: 'Packages',
      subpages: [
        {
          label: 'Three Commercial Paths',
          desc: 'Focused sprint, monthly retainer & Skyward',
          page: 'packages',
          anchor: 'commercial-paths',
        },
        {
          label: 'Brand Identity Packages',
          desc: 'Brand Sprint, Category Leader & Global Authority',
          page: 'packages',
          anchor: 'brand-packages',
        },
        {
          label: 'AI Assistance Packages',
          desc: 'Spark, Lift & Alpha automation tiers',
          page: 'packages',
          anchor: 'ai-packages',
          badge: 'NEW',
        },
        {
          label: 'E-Commerce Packages',
          desc: 'Foundations, Momentum & Horizon store builds',
          page: 'packages',
          anchor: 'ecom-packages',
          badge: 'NEW',
        },
        {
          label: 'Client Onboarding Portal',
          desc: 'Securely submit brand assets & project specs',
          page: 'onboarding',
        },
      ],
    },
    {
      id: 'insights',
      label: 'Blog',
      subpages: [
        {
          label: 'All Blog Posts',
          desc: 'Complete archive of studio articles & notes',
          page: 'insights',
          filter: 'all',
        },
        {
          label: 'Brand Strategy',
          desc: 'Market positioning & category leadership',
          page: 'insights',
          filter: 'Brand Strategy',
        },
        {
          label: 'Creative Intelligence',
          desc: 'Craft, art direction & editorial precision',
          page: 'insights',
          filter: 'Creative Intelligence',
        },
        {
          label: 'AI & Automation',
          desc: 'Enterprise AI copilots & leverage models',
          page: 'insights',
          filter: 'AI & Automation',
        },
        {
          label: 'E-Commerce Growth',
          desc: 'Conversion speed & digital storefronts',
          page: 'insights',
          filter: 'E-Commerce Growth',
        },
      ],
    },
    {
      id: 'about',
      label: 'About',
      subpages: [
        {
          label: 'Studio Philosophy',
          desc: 'Engineered to Outplay. Designed to Lead.',
          page: 'about',
          anchor: 'about-philosophy',
        },
        {
          label: 'The Orange & The Kite',
          desc: 'Sargodha orchard heritage & Punjab kite lift',
          page: 'about',
          anchor: 'about-origin',
        },
        {
          label: 'Leadership Core',
          desc: 'Senior partners at the drafting table',
          page: 'about',
          anchor: 'about-leadership',
        },
        {
          label: 'Client Onboarding',
          desc: 'Upload brand assets & material specs',
          page: 'onboarding',
        },
        {
          label: 'Studio Command Portal',
          desc: 'Internal briefs, asset vault & CMS',
          page: 'admin',
        },
      ],
    },
    { id: 'admin', label: 'Admin' },
  ];

  const handleLinkClick = (page: PageId, options?: NavigateOptions) => {
    onNavigate(page, options);
    setMobileMenuOpen(false);
    setExpandedMobileMenu(null);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#FCF9F8]/92 backdrop-blur-md border-b border-[#2C2C2C]/10 shadow-[0_1px_8px_rgba(0,0,0,0.03)]">
      <div className="h-20 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 xl:px-12 flex items-center justify-between gap-4 xl:gap-8">
        {/* Zone 1: Brand Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="flex items-center group shrink-0"
          aria-label="Orange Kite Studio Home"
        >
          <img
            alt="Orange Kite Studio"
            className="h-10 sm:h-11 xl:h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
            src={HEADER_LOGO_URL}
          />
        </a>

        {/* Zone 2: Navigation Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-1.5 xl:gap-3">
          {navLinks.map((link) => {
            const isActive = currentPage === link.id;
            const hasSubpages = Boolean(link.subpages && link.subpages.length > 0);

            return (
              <div key={link.id} className="relative group py-2">
                <button
                  onClick={() => handleLinkClick(link.id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 xl:px-3.5 py-2 rounded-lg text-sm font-medium tracking-wide transition-all duration-200 whitespace-nowrap relative cursor-pointer ${
                    isActive
                      ? 'text-[#0F766E] font-semibold bg-[#E6F2F0]/75 shadow-[inset_0_0_0_1px_rgba(15,118,110,0.18)]'
                      : hasSubpages
                      ? 'text-[#545454] group-hover:text-[#0F766E] group-hover:bg-[#FDF2E9]/90 group-hover:shadow-[0_4px_14px_-4px_rgba(230,126,34,0.25),inset_0_0_0_1px_rgba(230,126,34,0.28)]'
                      : 'text-[#545454] hover:text-[#0F766E] hover:bg-[#E6F2F0]/55'
                  }`}
                >
                  <span>{link.label}</span>
                  {hasSubpages && (
                    <span className="material-symbols-outlined text-[16px] text-[#E67E22]/80 transition-transform duration-200 group-hover:rotate-180 group-hover:text-[#E67E22]">
                      expand_more
                    </span>
                  )}
                  {isActive && (
                    <span className="absolute bottom-0.5 left-3.5 right-3.5 h-0.5 bg-[#0F766E] rounded-full" />
                  )}
                </button>

                {/* Hover Dropdown Menu for Pages with Subpages */}
                {hasSubpages && link.subpages && (
                  <div className="absolute left-0 top-full pt-1.5 w-72 opacity-0 invisible translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200 z-50">
                    <div className="bg-white/98 backdrop-blur-md rounded-xl shadow-[0_20px_44px_-12px_rgba(44,44,44,0.18),0_0_0_1px_rgba(230,126,34,0.18)] border border-[#E8DCCB] p-2.5 space-y-1">
                      <div className="px-3 py-1.5 border-b border-[#2C2C2C]/8 mb-1 flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#0F766E]">
                          {link.label} Sections
                        </span>
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E67E22]"></span>
                      </div>
                      {link.subpages.map((sub) => (
                        <button
                          key={sub.label}
                          onClick={() =>
                            handleLinkClick(sub.page, {
                              filter: sub.filter,
                              anchor: sub.anchor,
                            })
                          }
                          className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-[#FDF2E9] transition-all duration-150 flex items-start justify-between gap-2 group/sub cursor-pointer border border-transparent hover:border-[#E67E22]/30"
                        >
                          <div className="space-y-0.5">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-semibold text-[#2C2C2C] group-hover/sub:text-[#0F766E] transition-colors">
                                {sub.label}
                              </span>
                              {sub.badge && (
                                <span className="px-1.5 py-0.5 rounded bg-[#E67E22] text-white text-[9px] font-bold uppercase tracking-wider">
                                  {sub.badge}
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-[#545454] leading-snug">
                              {sub.desc}
                            </p>
                          </div>
                          <span className="material-symbols-outlined text-[16px] text-[#545454]/40 group-hover/sub:text-[#E67E22] group-hover/sub:translate-x-0.5 transition-all shrink-0 mt-0.5">
                            arrow_forward
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action */}
        <div className="flex items-center gap-4 shrink-0">
          <button
            onClick={onOpenPackageFinder}
            className="oks-btn-hover inline-flex items-center justify-center px-6 py-2.5 rounded bg-[#E67E22] hover:bg-[#CF6D17] text-white text-xs font-semibold tracking-wider uppercase shadow-[0_2px_10px_rgba(230,126,34,0.25)] cursor-pointer whitespace-nowrap"
          >
            Start a Project
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#2C2C2C] hover:text-[#0F766E] transition-colors"
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined text-2xl">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FCF9F8] border-b border-[#2C2C2C]/10 px-6 py-6 shadow-xl max-h-[82vh] overflow-y-auto animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => {
              const isActive = currentPage === link.id;
              const hasSubpages = Boolean(link.subpages && link.subpages.length > 0);
              const isExpanded = expandedMobileMenu === link.id;

              return (
                <div key={link.id} className="border-b border-[#2C2C2C]/5 pb-2">
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => handleLinkClick(link.id)}
                      className={`text-left text-base font-medium py-2 transition-colors flex items-center gap-2 ${
                        isActive
                          ? 'text-[#0F766E] font-semibold'
                          : 'text-[#545454] hover:text-[#2C2C2C]'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E]"></span>
                      )}
                    </button>
                    {hasSubpages && (
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedMobileMenu(isExpanded ? null : link.id)
                        }
                        className="p-2 text-[#545454] hover:text-[#E67E22]"
                        aria-label={`Toggle ${link.label} subpages`}
                      >
                        <span className="material-symbols-outlined text-lg">
                          {isExpanded ? 'expand_less' : 'expand_more'}
                        </span>
                      </button>
                    )}
                  </div>

                  {hasSubpages && isExpanded && link.subpages && (
                    <div className="pl-3 mt-1 space-y-1 border-l-2 border-[#E67E22]/30">
                      {link.subpages.map((sub) => (
                        <button
                          key={sub.label}
                          onClick={() =>
                            handleLinkClick(sub.page, {
                              filter: sub.filter,
                              anchor: sub.anchor,
                            })
                          }
                          className="w-full text-left py-2 px-3 rounded-lg hover:bg-[#FDF2E9] text-xs font-medium text-[#2C2C2C] flex items-center justify-between"
                        >
                          <span>{sub.label}</span>
                          {sub.badge && (
                            <span className="px-1.5 py-0.5 rounded bg-[#E67E22] text-white text-[9px] font-bold uppercase">
                              {sub.badge}
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            <div className="pt-4">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenPackageFinder();
                }}
                className="oks-btn-hover w-full py-3 rounded bg-[#E67E22] text-white text-xs font-semibold uppercase tracking-wider text-center"
              >
                Start a Project
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
