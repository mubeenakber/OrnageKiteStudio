import React from 'react';
import { FULL_LOGO_URL, SERVICES } from '../data/content';
import { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenPackageFinder: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenPackageFinder }) => {
  const handleNav = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#2C2C2C] text-white pt-20 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-white/10">
          {/* Col 1: Brand & Philosophy */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center">
              <div className="bg-white/95 px-4 py-2.5 rounded-xl shadow-sm shrink-0">
                <img
                  src={FULL_LOGO_URL}
                  alt="Orange Kite Studio"
                  className="h-14 sm:h-16 w-auto object-contain"
                />
              </div>
            </div>

            <p className="text-white/70 text-sm leading-relaxed max-w-sm">
              We pair smart strategy with crisp design and steady delivery so ambitious businesses stand out and lead their market.
            </p>

            <div className="space-y-1.5 text-xs text-white/70">
              <p>
                Direct Inquiries:{' '}
                <a
                  href="mailto:studio@okites.com"
                  className="text-[#E67E22] hover:underline font-semibold"
                >
                  studio@okites.com
                </a>
              </p>
              <p className="text-white/50">Studio HQ: Lahore, Pakistan • Serving Clients Globally</p>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenPackageFinder}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#E67E22] hover:bg-[#CF6D17] text-white text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer"
              >
                <span>Let's Find Your Edge</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </div>
          </div>

          {/* Col 2: Practice Areas */}
          <div className="lg:col-span-4 space-y-4">
            <span className="text-xs font-semibold tracking-[0.2em] text-[#E67E22] uppercase block">
              Core Capabilities
            </span>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-white/70">
              {SERVICES.map((srv) => (
                <li key={srv.id}>
                  <button
                    onClick={() => handleNav('services')}
                    className="hover:text-white transition-colors text-left flex items-center gap-1.5 py-0.5"
                  >
                    <span className="w-1 h-1 bg-[#0F766E] rounded-full"></span>
                    <span>{srv.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Navigation & Governance */}
          <div className="lg:col-span-3 space-y-4">
            <span className="text-xs font-semibold tracking-[0.2em] text-[#E8DCCB] uppercase block">
              Navigation
            </span>
            <div className="flex flex-col space-y-2 text-xs text-white/70">
              <button
                onClick={() => handleNav('home')}
                className="hover:text-white transition-colors text-left"
              >
                Home Overview
              </button>
              <button
                onClick={() => handleNav('work')}
                className="hover:text-white transition-colors text-left"
              >
                Selected Work & Case Studies
              </button>
              <button
                onClick={() => handleNav('services')}
                className="hover:text-white transition-colors text-left"
              >
                All 9 Core Services
              </button>
              <button
                onClick={() => handleNav('packages')}
                className="hover:text-white transition-colors text-left"
              >
                Packages & Pricing
              </button>
              <button
                onClick={() => handleNav('insights')}
                className="hover:text-white transition-colors text-left"
              >
                Blog &amp; Strategic Insights
              </button>
              <button
                onClick={() => handleNav('about')}
                className="hover:text-white transition-colors text-left"
              >
                About Us & Studio Culture
              </button>
              <button
                onClick={() => handleNav('onboarding')}
                className="hover:text-white transition-colors text-left flex items-center gap-1.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#E67E22]" />
                <span>Client Onboarding & Asset Drop</span>
              </button>
              <button
                onClick={() => handleNav('admin')}
                className="hover:text-white transition-colors text-left text-neutral-400 hover:text-neutral-200"
              >
                Admin Dashboard
              </button>
              <button
                onClick={onOpenPackageFinder}
                className="hover:text-[#E67E22] transition-colors text-left font-medium"
              >
                Interactive Package Finder
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {new Date().getFullYear()} Orange Kite Studio. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <a href="mailto:studio@okites.com" className="hover:text-[#E67E22] transition-colors">
              studio@okites.com
            </a>
            <span className="text-white/20">•</span>
            <span>Play to Lead.</span>
            <span className="text-white/20">•</span>
            <span>Clear Scope. Calm Execution.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
