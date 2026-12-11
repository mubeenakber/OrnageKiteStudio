import React, { useState } from 'react';
import { CASE_STUDIES, FAQS, FULL_LOGO_URL, SERVICES } from '../data/content';
import { CaseStudy, PageId } from '../types';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenPackageFinder: (stage?: 'launch' | 'grow' | 'outsource' | 'audit') => void;
  onSelectCaseStudy: (study: CaseStudy) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenPackageFinder,
  onSelectCaseStudy,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeServiceTab, setActiveServiceTab] = useState<string>('all');

  const filteredServices =
    activeServiceTab === 'all'
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeServiceTab);

  return (
    <div className="w-full flex flex-col">
      {/* 4.1 HERO SECTION */}
      <section className="relative w-full overflow-hidden bg-[#FCF9F8]/60 py-16 lg:py-24 border-b border-[#2C2C2C]/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Text Column */}
            <div className="lg:col-span-7 flex flex-col space-y-6">
              <div className="inline-flex items-center gap-3">
                <span className="w-2.5 h-2.5 bg-[#E67E22] rotate-45 inline-block"></span>
                <span className="text-xs font-semibold text-[#0F766E] tracking-[0.2em] uppercase">
                  Play to Lead
                </span>
              </div>

              <h1 className="font-['Playfair_Display'] text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2C2C2C] tracking-tight leading-[1.08]">
                Rise Above <span className="italic text-[#0F766E] font-normal">the Noise</span>
              </h1>

              <p className="text-base sm:text-lg text-[#545454] max-w-xl leading-relaxed">
                Strategy, design, websites, video, and smart AI under one focused team—built to help serious businesses stand out and lead their market.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  onClick={() => onOpenPackageFinder('launch')}
                  className="oks-btn-hover inline-flex items-center justify-center px-8 py-3.5 rounded bg-[#E67E22] hover:bg-[#CF6D17] text-white text-xs font-semibold tracking-wider uppercase shadow-[0_4px_16px_rgba(230,126,34,0.28)] cursor-pointer"
                >
                  Find Your Edge
                </button>
                <button
                  onClick={() => onNavigate('work')}
                  className="oks-btn-teal-hover inline-flex items-center justify-center px-7 py-3.5 rounded bg-white hover:bg-[#0F766E] hover:text-white text-[#0F766E] border border-[#0F766E]/25 text-xs font-semibold tracking-wider uppercase cursor-pointer"
                >
                  View Selected Work
                </button>
              </div>

              {/* Micro-copy reassurance */}
              <div className="pt-2 flex flex-wrap items-center gap-y-2 gap-x-4 text-[#545454] text-xs">
                <span className="inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#E67E22] rounded-full"></span>
                  5-minute brief
                </span>
                <span className="text-[#2C2C2C]/20">•</span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#0F766E] rounded-full"></span>
                  Clear scope
                </span>
                <span className="text-[#2C2C2C]/20">•</span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#0F766E] rounded-full"></span>
                  Fixed timelines
                </span>
                <span className="text-[#2C2C2C]/20">•</span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#E67E22] rounded-full"></span>
                  Direct team access
                </span>
              </div>
            </div>

            {/* Visual Anchor with Original Logo Inside Picture (no extra text/banners) */}
            <div className="lg:col-span-5 relative">
              <div className="relative w-full max-w-md mx-auto aspect-[16/11]">
                <div className="absolute -top-3 -right-3 w-full h-full bg-[#E8DCCB] rounded-2xl rotate-2 opacity-80"></div>
                <div className="absolute inset-0 bg-[#0F766E] rounded-2xl -rotate-1 opacity-90 overflow-hidden shadow-xl">
                  <svg
                    className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
                    fill="none"
                    viewBox="0 0 400 500"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M0 250 L200 0 L400 250 L200 500 Z" stroke="white" strokeWidth="1.5" />
                    <line stroke="white" strokeDasharray="4 4" strokeWidth="1" x1="200" x2="200" y1="0" y2="500" />
                    <line stroke="white" strokeDasharray="4 4" strokeWidth="1" x1="0" x2="400" y1="250" y2="250" />
                  </svg>
                </div>

                {/* Clean Foreground Image Card with Only Official Orange Kite Studio Logo Inside */}
                <div className="relative z-10 w-full h-full rounded-xl overflow-hidden shadow-2xl bg-white p-2.5">
                  <div className="relative w-full h-full rounded-lg overflow-hidden">
                    <img
                      alt="Orange Kite Studio"
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDH9i8DLduRk-6EfQ-f901zx14HmWz93HWtAV_qjFfqeCd53haQl9zrbjl0cRk3EXzcHtf4JN2OVMx0YZoIBamCkA6ytuXYq9_2qalekIOfrS81xjm83bmAGUjZyrbA4kNQCXWBy3Mb4HDKtBCsuIcvitAaWd3_Q1QmLvqSIJIeAOxWzxx4nm9guVhFkCV-dL4tGY6DxKnw9Ad4Bm_rUTk-6ahKt-l2tTL3KidglYk"
                    />
                    <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-2.5 rounded-xl shadow-lg border border-[#2C2C2C]/10 flex items-center justify-center">
                      <img
                        src={FULL_LOGO_URL}
                        alt="Orange Kite Studio"
                        className="h-12 sm:h-14 w-auto object-contain"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE BRAND STRIP */}
      <section className="w-full border-b border-[#2C2C2C]/10 bg-white overflow-hidden py-5">
        <div className="relative w-full overflow-hidden">
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10"></div>
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10"></div>
          <div className="animate-marquee items-center gap-16 text-sm font-semibold tracking-wider uppercase text-[#2C2C2C]/70">
            <span>Booking.com</span>
            <span>Boston Consulting Group</span>
            <span>Coinbase</span>
            <span>Colgate-Palmolive</span>
            <span>Databricks</span>
            <span>DoorDash</span>
            <span>Figma</span>
            <span>Grammarly</span>
            {/* Duplicated for infinite continuous scroll */}
            <span>Booking.com</span>
            <span>Boston Consulting Group</span>
            <span>Coinbase</span>
            <span>Colgate-Palmolive</span>
            <span>Databricks</span>
            <span>DoorDash</span>
            <span>Figma</span>
            <span>Grammarly</span>
          </div>
        </div>
      </section>

      {/* 4.3 “WHICH STAGE ARE YOU AT?” SECTION */}
      <section className="w-full py-20 bg-[#FCF9F8]/65">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F766E] block mb-2">
              Start Here
            </span>
            <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl font-bold text-[#2C2C2C] mb-3">
              WHAT DOES YOUR BRAND NEED NEXT?
            </h2>
            <p className="text-sm sm:text-base text-[#545454] leading-relaxed">
              Pick the stage that matches your business. We’ll match you with the right scope and team.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="oks-card-hover group bg-white p-8 rounded-2xl border border-[#2C2C2C]/10 shadow-sm flex flex-col justify-between relative overflow-hidden">
              <div className="space-y-4">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#E67E22] block">
                  Stage 01
                </span>
                <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#2C2C2C] group-hover:text-[#0F766E] transition-colors">
                  LAUNCH A NEW BRAND
                </h3>
                <p className="text-xs sm:text-sm text-[#545454] leading-relaxed">
                  For new companies that need clear positioning, a sharp identity, and a strong launch from day one.
                </p>
              </div>
              <div className="pt-8">
                <button
                  onClick={() => onOpenPackageFinder('launch')}
                  className="oks-btn-teal-hover inline-flex items-center justify-between w-full px-5 py-3 rounded bg-[#F0EDED] text-[#0F766E] text-xs font-semibold uppercase tracking-wider group-hover:bg-[#0F766E] group-hover:text-white cursor-pointer"
                >
                  <span>Explore Launch Solutions</span>
                  <span className="material-symbols-outlined text-[16px] transition-transform group-hover:translate-x-1">arrow_forward</span>
                </button>
              </div>
            </div>

            {/* Card 2 */}
            <div className="oks-card-hover group bg-white p-8 rounded-2xl border border-[#2C2C2C]/10 shadow-sm flex flex-col justify-between relative overflow-hidden">
              <div className="space-y-4">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#0F766E] block">
                  Stage 02
                </span>
                <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#2C2C2C] group-hover:text-[#0F766E] transition-colors">
                  GROW AN EXISTING BRAND
                </h3>
                <p className="text-xs sm:text-sm text-[#545454] leading-relaxed">
                  For proven businesses ready for better design, steady content, and higher online sales.
                </p>
              </div>
              <div className="pt-8">
                <button
                  onClick={() => onOpenPackageFinder('grow')}
                  className="oks-btn-teal-hover inline-flex items-center justify-between w-full px-5 py-3 rounded bg-[#F0EDED] text-[#0F766E] text-xs font-semibold uppercase tracking-wider group-hover:bg-[#0F766E] group-hover:text-white cursor-pointer"
                >
                  <span>Explore Growth Solutions</span>
                  <span className="material-symbols-outlined text-[16px] transition-transform group-hover:translate-x-1">arrow_forward</span>
                </button>
              </div>
            </div>

            {/* Card 3 */}
            <div className="oks-card-hover group bg-white p-8 rounded-2xl border border-[#2C2C2C]/10 shadow-sm flex flex-col justify-between relative overflow-hidden">
              <div className="space-y-4">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#2C2C2C] block">
                  Stage 03
                </span>
                <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#2C2C2C] group-hover:text-[#0F766E] transition-colors">
                  OUTSOURCE YOUR MARKETING
                </h3>
                <p className="text-xs sm:text-sm text-[#545454] leading-relaxed">
                  For teams that want one reliable partner to run design, content, AI systems, and campaigns.
                </p>
              </div>
              <div className="pt-8">
                <button
                  onClick={() => onOpenPackageFinder('outsource')}
                  className="oks-btn-teal-hover inline-flex items-center justify-between w-full px-5 py-3 rounded bg-[#F0EDED] text-[#0F766E] text-xs font-semibold uppercase tracking-wider group-hover:bg-[#0F766E] group-hover:text-white cursor-pointer"
                >
                  <span>Explore Skyward Partner</span>
                  <span className="material-symbols-outlined text-[16px] transition-transform group-hover:translate-x-1">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4.4 SELECTED WORK AND CASE STUDIES */}
      <section className="w-full py-20 bg-[#F7F4EE]/75 border-y border-[#2C2C2C]/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E67E22] block mb-2">
                Featured Case Studies
              </span>
              <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl font-bold text-[#2C2C2C] mb-2">
                SELECTED WORK
              </h2>
              <p className="text-sm sm:text-base text-[#545454] leading-relaxed">
                Real brands, clear thinking, and measurable business growth.
              </p>
            </div>
            <button
              onClick={() => onNavigate('work')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0F766E] hover:text-[#E67E22] transition-colors pb-1 cursor-pointer shrink-0"
            >
              <span>Explore All Case Studies</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {CASE_STUDIES.map((study) => (
              <div
                key={study.id}
                onClick={() => onSelectCaseStudy(study)}
                className="oks-card-hover group bg-white rounded-2xl overflow-hidden border border-[#2C2C2C]/10 shadow-sm flex flex-col cursor-pointer"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#E8DCCB]">
                  <img
                    src={study.imageUrl}
                    alt={study.client}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-white/95 px-3 py-1 rounded text-[11px] font-semibold tracking-wider uppercase text-[#2C2C2C]">
                    {study.number} • {study.industry.split('&')[0]}
                  </div>
                </div>

                <div className="p-7 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex gap-2 flex-wrap">
                      {study.tags.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded bg-[#E6F2F0] text-[#0F766E] text-[11px] font-medium"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#2C2C2C] group-hover:text-[#0F766E] transition-colors">
                      {study.client}
                    </h3>
                    <p className="text-xs text-[#545454] leading-relaxed line-clamp-3">
                      {study.description}
                    </p>
                  </div>

                  <div className="pt-2 flex items-center justify-between text-xs font-semibold text-[#0F766E] group-hover:text-[#E67E22] transition-colors">
                    <span className="uppercase tracking-wider">View Case Study</span>
                    <span className="material-symbols-outlined text-[16px] transition-transform group-hover:translate-x-1">chevron_right</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4.5 CORE SERVICES (FEATURING THE 2 NEW SERVICES) */}
      <section className="w-full py-20 bg-[#FCF9F8]/65">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F766E] block mb-2">
              What We Do
            </span>
            <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl font-bold text-[#2C2C2C] mb-3">
              SERVICES BUILT TO WORK TOGETHER
            </h2>
            <p className="text-sm sm:text-base text-[#545454] leading-relaxed">
              Start with one focused service or combine multiple teams into one clear growth plan.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8">
            {[
              { id: 'all', label: 'All 9 Services' },
              { id: 'strategy', label: 'Brand Strategy' },
              { id: 'digital', label: 'Web & E-Commerce' },
              { id: 'automation', label: 'AI & Automation' },
              { id: 'media', label: 'Video & Animation' },
              { id: 'growth', label: 'Growth & Retainers' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveServiceTab(tab.id)}
                className={`px-4 py-2 rounded text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                  activeServiceTab === tab.id
                    ? 'bg-[#0F766E] text-white shadow-sm'
                    : 'bg-white text-[#545454] border border-[#2C2C2C]/10 hover:border-[#E67E22]/50 hover:text-[#0F766E]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((srv) => (
              <div
                key={srv.id}
                className="oks-card-hover group bg-white p-7 rounded-xl border border-[#2C2C2C]/10 shadow-sm flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#E67E22]">
                      {srv.number}
                    </span>
                    {srv.isNew && (
                      <span className="px-2 py-0.5 rounded bg-[#E6F2F0] text-[#0F766E] text-[10px] font-bold uppercase tracking-wider">
                        NEW SERVICE
                      </span>
                    )}
                  </div>
                  <h3 className="font-['Playfair_Display'] text-lg font-bold text-[#2C2C2C] group-hover:text-[#0F766E] transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-xs text-[#545454] leading-relaxed">
                    {srv.tagline}
                  </p>
                </div>

                <div className="pt-6 border-t border-[#2C2C2C]/5 mt-6">
                  <button
                    onClick={() => onOpenPackageFinder()}
                    className="inline-flex items-center justify-between w-full px-3.5 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider text-[#0F766E] group-hover:text-white group-hover:bg-[#E67E22] transition-all cursor-pointer"
                  >
                    <span>{srv.buttonLabel}</span>
                    <span className="material-symbols-outlined text-[16px] transition-transform group-hover:translate-x-1">arrow_forward</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4.6 PACKAGE ENTRY POINTS */}
      <section className="w-full py-20 bg-[#F7F4EE]/75 border-y border-[#2C2C2C]/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F766E] block mb-2">
              Ways to Work With Us
            </span>
            <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl font-bold text-[#2C2C2C] mb-3">
              CHOOSE HOW YOU WANT TO WORK
            </h2>
            <p className="text-sm sm:text-base text-[#545454] leading-relaxed">
              Every project begins with a clear price, fixed milestones, and transparent deliverables.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Path 1 */}
            <div className="oks-card-hover bg-white p-8 rounded-2xl border border-[#2C2C2C]/10 shadow-sm flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#0F766E] block">
                  Path 1
                </span>
                <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[#2C2C2C]">
                  FOCUSED PROJECT
                </h3>
                <p className="text-xs text-[#545454] leading-relaxed">
                  One clear branding, website, video, AI, or store launch project with fixed milestones.
                </p>
                <div className="p-3 bg-[#FCF9F8] rounded-lg border border-[#2C2C2C]/5 text-xs">
                  <span className="text-[#545454] block">Starting From:</span>
                  <span className="font-semibold text-[#2C2C2C]">PKR 125,000</span>
                </div>
              </div>
              <button
                onClick={() => onNavigate('packages')}
                className="oks-btn-teal-hover w-full py-3 rounded bg-[#0F766E] hover:bg-[#0A4E49] text-white text-xs font-semibold uppercase tracking-wider cursor-pointer"
              >
                View Project Packages
              </button>
            </div>

            {/* Path 2 */}
            <div className="oks-card-hover bg-white p-8 rounded-2xl border-2 border-[#E67E22] shadow-md flex flex-col justify-between space-y-6 relative">
              <span className="absolute -top-3 right-6 px-3 py-1 bg-[#E67E22] text-white text-[10px] font-bold uppercase tracking-widest rounded">
                Most Popular
              </span>
              <div className="space-y-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#E67E22] block">
                  Path 2
                </span>
                <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[#2C2C2C]">
                  MONTHLY GROWTH RETAINER
                </h3>
                <p className="text-xs text-[#545454] leading-relaxed">
                  Ongoing social media, SEO, content, and design support built to drive steady growth.
                </p>
                <div className="p-3 bg-[#FDF2E9] rounded-lg border border-[#E67E22]/20 text-xs">
                  <span className="text-[#545454] block">Starting From:</span>
                  <span className="font-semibold text-[#E67E22]">PKR 250,000 / mo</span>
                </div>
              </div>
              <button
                onClick={() => onNavigate('packages')}
                className="oks-btn-hover w-full py-3 rounded bg-[#E67E22] hover:bg-[#CF6D17] text-white text-xs font-semibold uppercase tracking-wider cursor-pointer"
              >
                View Monthly Packages
              </button>
            </div>

            {/* Path 3 */}
            <div className="oks-card-hover bg-white p-8 rounded-2xl border border-[#2C2C2C]/10 shadow-sm flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#0F766E] block">
                  Path 3
                </span>
                <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[#2C2C2C]">
                  SKYWARD PARTNER
                </h3>
                <p className="text-xs text-[#545454] leading-relaxed">
                  Your full outsourced marketing team—strategy, media, and automation handled under one roof.
                </p>
                <div className="p-3 bg-[#FCF9F8] rounded-lg border border-[#2C2C2C]/5 text-xs">
                  <span className="text-[#545454] block">Custom Scope:</span>
                  <span className="font-semibold text-[#2C2C2C]">From PKR 450,000 / mo</span>
                </div>
              </div>
              <button
                onClick={() => onOpenPackageFinder('outsource')}
                className="oks-btn-hover w-full py-3 rounded bg-[#2C2C2C] hover:bg-black text-white text-xs font-semibold uppercase tracking-wider cursor-pointer"
              >
                Explore Skyward Partner
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4.7 WORKING PROCESS */}
      <section className="w-full py-20 bg-[#FCF9F8]/65">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F766E] block mb-2">
              How We Work
            </span>
            <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl font-bold text-[#2C2C2C] mb-3">
              SIMPLE PROCESS. FROM BRIEF TO LAUNCH.
            </h2>
            <p className="text-sm sm:text-base text-[#545454] leading-relaxed">
              Clear briefs, set milestones, and fast check-ins keep your project moving without wasted meetings.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                num: '01',
                title: 'SHARE YOUR BRIEF',
                desc: 'Tell us what you’re building, your goals, and your ideal timeline.',
              },
              {
                num: '02',
                title: 'GET A CLEAR PLAN',
                desc: 'We send back the best package, timeline, and fixed investment.',
              },
              {
                num: '03',
                title: 'APPROVE & START',
                desc: 'Confirm the scope, sign off, and reserve your start date.',
              },
              {
                num: '04',
                title: 'UPLOAD YOUR FILES',
                desc: 'Send logos, brand assets, and notes through one secure portal.',
              },
              {
                num: '05',
                title: 'REVIEW MILESTONES',
                desc: 'Review deliverables at each step with clear feedback rounds.',
              },
              {
                num: '06',
                title: 'TRACK RESULTS',
                desc: 'Monthly clients get clear reports and practical next steps.',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="oks-card-hover p-6 rounded-xl bg-white border border-[#2C2C2C]/10 shadow-sm space-y-3"
              >
                <span className="font-mono text-sm font-bold text-[#E67E22] block">
                  {step.num}.
                </span>
                <h3 className="font-['Playfair_Display'] text-base font-bold text-[#2C2C2C]">
                  {step.title}
                </h3>
                <p className="text-xs text-[#545454] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4.8 PAID ENTRY PRODUCT: AUDIT */}
      <section className="w-full py-16 bg-[#0F766E] text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="bg-[#0A4E49] rounded-2xl p-8 lg:p-12 border border-white/10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8DCCB] block">
                Brand Audit
              </span>
              <h2 className="font-['Playfair_Display'] text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
                NOT SURE WHERE TO START? FIND YOUR EDGE.
              </h2>
              <p className="text-white/80 text-sm leading-relaxed">
                Get an honest review of your brand, website, social channels, and search visibility—plus a clear 90-day growth plan.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-white/90 pt-2">
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#E67E22] text-base">check</span>
                  <span>Brand & Messaging Review</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#E67E22] text-base">check</span>
                  <span>Website Speed & Conversion Check</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#E67E22] text-base">check</span>
                  <span>Search & Social Presence Audit</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#E67E22] text-base">check</span>
                  <span>90-Day Action Plan</span>
                </li>
              </ul>
            </div>
            <div className="shrink-0 text-center lg:text-right">
              <button
                onClick={() => onOpenPackageFinder('audit')}
                className="oks-btn-hover px-8 py-3.5 rounded bg-[#E67E22] hover:bg-[#CF6D17] text-white text-xs font-semibold uppercase tracking-wider shadow-lg cursor-pointer whitespace-nowrap"
              >
                Book My Brand Growth Audit
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4.9 WHY ORANGE KITE STUDIO */}
      <section className="w-full py-20 bg-[#FCF9F8]/65">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F766E] block mb-2">
              Why Orange Kite Studio
            </span>
            <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl font-bold text-[#2C2C2C] mb-3">
              SHARP STRATEGY. CALM EXECUTION.
            </h2>
            <p className="text-sm sm:text-base text-[#545454] leading-relaxed">
              Great creative work comes from clear thinking, clean standards, and a team you can count on.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'ONE ACCOUNTABLE TEAM',
                desc: 'Strategy, design, content, web, and AI managed smoothly under one roof.',
              },
              {
                title: 'WORK THAT CONNECTS',
                desc: 'We craft ideas tailored to your market and customers, never copy-paste templates.',
              },
              {
                title: 'CLEAR SCOPE & TIMELINES',
                desc: 'You know what you get, when it arrives, and what it costs before we begin.',
              },
              {
                title: 'GUIDED BY REAL DATA',
                desc: 'Every monthly campaign is measured on real leads, traffic, and sales impact.',
              },
              {
                title: 'BUILT FOR LONG-TERM TRUST',
                desc: 'Every site, reel, and campaign builds lasting strength for your brand.',
              },
              {
                title: 'STEADY UNDER PRESSURE',
                desc: 'We replace last-minute agency panic with disciplined schedules and clear updates.',
              },
            ].map((pillar, idx) => (
              <div
                key={idx}
                className="oks-card-hover p-7 rounded-xl bg-white border border-[#2C2C2C]/10 space-y-3 shadow-sm"
              >
                <div className="w-8 h-8 rounded-lg bg-[#E6F2F0] text-[#0F766E] flex items-center justify-center">
                  <span className="material-symbols-outlined text-lg">verified</span>
                </div>
                <h3 className="font-['Playfair_Display'] text-base font-bold text-[#2C2C2C]">
                  {pillar.title}
                </h3>
                <p className="text-xs text-[#545454] leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4.11 SHORT BRAND STORY */}
      <section className="w-full py-20 bg-[#F7F4EE]/75 border-t border-[#2C2C2C]/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E67E22] block">
                Our Story
              </span>
              <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl font-bold text-[#2C2C2C] leading-tight">
                ROOTED IN CULTURE. <br />
                <span className="text-[#0F766E] italic font-normal">BUILT TO LEAD.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#545454] leading-relaxed">
                Orange Kite Studio began with two symbols close to home: the oranges of Sargodha and the kites filling Punjab’s spring skies. The orange reflects energy, optimism, and solid roots. The kite reflects our drive to rise above the crowd. Together, they guide a studio built to help serious businesses think clearly and lead boldly.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => onNavigate('about')}
                  className="oks-btn-hover px-6 py-3 rounded bg-[#2C2C2C] hover:bg-[#0F766E] text-white text-xs font-semibold uppercase tracking-wider cursor-pointer"
                >
                  Read Our Story
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="oks-card-hover aspect-[4/3] rounded-2xl overflow-hidden bg-[#E8DCCB] shadow-xl relative border border-[#2C2C2C]/10">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAERZctgyH0wtcIBvGkVuovwcpaV5LQRdAgiEDkj59PlKQcuYi-EfPWteYZISl7a9zbRsKu02Fo7EqWus8BNOJ8ISISvmzTO0hHUfZ6ZIxu98eVrgNHRcnQ7osJrME4JgL4l-5iSuF5vt_u7w-KWr4H2kiHn9GFFRgK0ptEImp5vzwrAlMndLSlgd9mJmG62UNlR4FS_Ckc-AMq-_zlmfIgIB3sza1gXoa7_mPZ93g"
                  alt="Orange Kite Studio heritage"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm p-3 rounded-xl shadow-lg border border-[#2C2C2C]/10">
                  <img
                    src={FULL_LOGO_URL}
                    alt="Orange Kite Studio"
                    className="h-14 sm:h-16 w-auto object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4.12 FREQUENTLY ASKED QUESTIONS */}
      <section className="w-full py-20 bg-[#FCF9F8]/65">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-12 space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F766E] block">
              Governance & Policies
            </span>
            <h2 className="font-['Playfair_Display'] text-3xl font-bold text-[#2C2C2C]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="oks-card-hover bg-white rounded-xl border border-[#2C2C2C]/10 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-['Playfair_Display'] text-sm sm:text-base font-bold text-[#2C2C2C]">
                      {faq.q}
                    </span>
                    <span className="material-symbols-outlined text-[#0F766E] text-xl shrink-0 transition-transform">
                      {isOpen ? 'expand_less' : 'expand_more'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-[#545454] leading-relaxed border-t border-[#2C2C2C]/5 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
