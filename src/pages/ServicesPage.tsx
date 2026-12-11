import React, { useState, useEffect } from 'react';
import { SERVICES } from '../data/content';

interface ServicesPageProps {
  initialFilter?: string;
  onOpenPackageFinder: () => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  initialFilter,
  onOpenPackageFinder,
}) => {
  const [filter, setFilter] = useState<string>(initialFilter || 'all');

  useEffect(() => {
    if (initialFilter) {
      setFilter(initialFilter);
    }
  }, [initialFilter]);

  const filtered =
    filter === 'all' ? SERVICES : SERVICES.filter((s) => s.category === filter);

  return (
    <div className="w-full flex flex-col bg-transparent">
      {/* Centered Header matching Packages Page */}
      <section className="relative w-full bg-[#FCF9F8]/65 py-16 md:py-24 px-6 lg:px-12 border-b border-[#2C2C2C]/10">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#E6F2F0] text-[#0F766E] text-xs font-semibold uppercase tracking-[0.2em] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E67E22]"></span>
            What We Offer
          </div>

          {/* Main Headline */}
          <h1 className="font-['Playfair_Display'] text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2C2C2C] max-w-4xl tracking-tight mb-6 leading-[1.1]">
            Services built to work together.<br className="hidden sm:inline" />
            <span className="italic text-[#0F766E] font-normal">Built to lead.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-[#545454] max-w-2xl leading-relaxed mb-10">
            Start with one focused service or combine strategy, design, video, e-commerce, and smart AI into one coordinated growth plan.
          </p>

          {/* Centered Info Strip */}
          <div className="w-full max-w-5xl bg-[#F0EDED] p-4 rounded-xl shadow-sm mb-10 border border-[#2C2C2C]/5">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="flex items-center justify-center gap-2 py-1">
                <span className="material-symbols-outlined text-[#0F766E] text-[18px]">verified</span>
                <span className="text-xs uppercase tracking-wider text-[#2C2C2C] font-semibold">9 Core Services</span>
              </div>
              <div className="flex items-center justify-center gap-2 py-1">
                <span className="material-symbols-outlined text-[#0F766E] text-[18px]">handshake</span>
                <span className="text-xs uppercase tracking-wider text-[#2C2C2C] font-semibold">Senior Team Lead</span>
              </div>
              <div className="flex items-center justify-center gap-2 py-1">
                <span className="material-symbols-outlined text-[#0F766E] text-[18px]">calendar_today</span>
                <span className="text-xs uppercase tracking-wider text-[#2C2C2C] font-semibold">Clear Timelines</span>
              </div>
              <div className="flex items-center justify-center gap-2 py-1">
                <span className="material-symbols-outlined text-[#E67E22] text-[18px]">bolt</span>
                <span className="text-xs uppercase tracking-wider text-[#2C2C2C] font-semibold">Zero Guesswork</span>
              </div>
            </div>
          </div>

          {/* Centered Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {[
              { id: 'all', label: 'All 9 Core Services' },
              { id: 'strategy', label: 'Brand Strategy & Identity' },
              { id: 'digital', label: 'Websites & E-Commerce (NEW)' },
              { id: 'automation', label: 'AI & Automation (NEW)' },
              { id: 'media', label: 'Video & Animation' },
              { id: 'growth', label: 'Growth & Brand Management' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 rounded text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[#0F766E] text-white shadow-sm'
                    : 'bg-white text-[#545454] border border-[#2C2C2C]/10 hover:border-[#0F766E]/40'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* The 9 Core Capabilities Matrix */}
      <section className="w-full px-6 lg:px-12 py-12 bg-[#F7F4EE]/60">
        <div className="max-w-7xl mx-auto space-y-10">
          {filtered.map((srv) => (
            <article
              key={srv.id}
              className="oks-card-hover bg-white rounded-2xl p-8 lg:p-12 border border-[#2C2C2C]/10 shadow-sm"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Column: Title & Specs */}
                <div className="lg:col-span-4 flex flex-col justify-between h-full space-y-6">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="font-mono text-sm font-bold text-[#E67E22]">
                        {srv.number}
                      </span>
                      <span className="w-8 h-[1px] bg-[#2C2C2C]/20"></span>
                      {srv.isNew ? (
                        <span className="px-2.5 py-0.5 rounded bg-[#E6F2F0] text-[#0F766E] font-semibold text-[10px] uppercase tracking-wider">
                          NEW CAPABILITY
                        </span>
                      ) : (
                        <span className="px-2.5 py-0.5 rounded bg-[#F0EDED] text-[#545454] font-semibold text-[10px] uppercase tracking-wider">
                          CORE PRACTICE
                        </span>
                      )}
                    </div>
                    <h2 className="font-['Playfair_Display'] text-2xl lg:text-3xl font-bold text-[#2C2C2C] mb-3">
                      {srv.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#545454] leading-relaxed">
                      {srv.description}
                    </p>
                  </div>

                  {/* Micro specs */}
                  <div className="pt-4 space-y-2 text-xs text-[#545454] border-t border-[#2C2C2C]/5">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-[#2C2C2C]">Delivery Timeline</span>
                      <span>{srv.timeline}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-[#2C2C2C]">Engagement Mode</span>
                      <span>{srv.engagementMode}</span>
                    </div>
                  </div>
                </div>

                {/* Middle Column: Core Deliverables */}
                <div className="lg:col-span-5 bg-[#F7F4EE] rounded-xl p-6 lg:p-8 space-y-5 border border-[#E8DCCB]">
                  <span className="text-[11px] font-semibold text-[#0F766E] uppercase tracking-widest block">
                    Core Deliverables
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {srv.deliverables.map((del, i) => (
                      <div key={i} className="space-y-1">
                        <p className="text-xs font-semibold text-[#2C2C2C]">
                          {del.title}
                        </p>
                        <p className="text-[11px] text-[#545454] leading-relaxed">
                          {del.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="pt-4 border-t border-[#2C2C2C]/10 flex items-center justify-between text-xs">
                    <span className="text-[10px] text-[#545454] uppercase tracking-wider">
                      Expected Impact
                    </span>
                    <span className="text-xs text-[#0F766E] font-semibold text-right">
                      {srv.outcomeMetric}
                    </span>
                  </div>
                </div>

                {/* Right Column: Visual and CTA */}
                <div className="lg:col-span-3 h-full flex flex-col justify-between space-y-4">
                  <div className="w-full h-48 sm:h-56 rounded-xl overflow-hidden bg-[#E8DCCB] relative shadow-inner">
                    <img
                      src={srv.imageUrl}
                      alt={srv.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <button
                    onClick={onOpenPackageFinder}
                    className="oks-btn-hover group w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded bg-[#E67E22] hover:bg-[#CF6D17] text-white text-xs font-semibold uppercase tracking-wider shadow-sm cursor-pointer"
                  >
                    <span>{srv.buttonLabel}</span>
                    <span className="material-symbols-outlined text-[16px] transition-transform group-hover:translate-x-1">arrow_forward</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
