import React, { useState, useEffect } from 'react';
import { CASE_STUDIES } from '../data/content';
import { CaseStudy } from '../types';
import { api } from '../lib/api';

interface WorkPageProps {
  initialFilter?: string;
  onSelectCaseStudy: (study: CaseStudy) => void;
  onOpenPackageFinder: () => void;
}

export const WorkPage: React.FC<WorkPageProps> = ({
  initialFilter,
  onSelectCaseStudy,
  onOpenPackageFinder,
}) => {
  const [studies, setStudies] = useState<CaseStudy[]>(CASE_STUDIES);
  const [filter, setFilter] = useState<string>(initialFilter || 'All');

  useEffect(() => {
    if (initialFilter) {
      setFilter(initialFilter);
    }
  }, [initialFilter]);

  useEffect(() => {
    api.getCaseStudies().then((data) => {
      if (data && data.length > 0) {
        setStudies(data);
      }
    }).catch((err) => {
      console.warn('Using static case studies fallback', err);
    });
  }, []);

  const tags = ['All', 'Brand Identity', 'E-Commerce', 'Video Production', 'Positioning'];

  const filtered =
    filter === 'All'
      ? studies
      : studies.filter((cs) => cs.tags.includes(filter));

  return (
    <div className="w-full flex flex-col bg-transparent">
      {/* Centered Header Section matching Packages Page */}
      <section className="relative w-full bg-[#FCF9F8]/65 py-16 md:py-24 px-6 lg:px-12 border-b border-[#2C2C2C]/10">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#E6F2F0] text-[#0F766E] text-xs font-semibold uppercase tracking-[0.2em] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E67E22]"></span>
            Selected Work &amp; Case Studies
          </div>

          <h1 className="font-['Playfair_Display'] text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2C2C2C] max-w-4xl tracking-tight mb-6 leading-[1.1]">
            Sharp strategy.<br className="hidden sm:inline" />
            <span className="italic text-[#0F766E] font-normal">Proven results.</span>
          </h1>

          <p className="text-sm sm:text-base text-[#545454] max-w-2xl leading-relaxed mb-10">
            See how we help ambitious businesses earn customer trust, win better clients, and grow revenue across global markets.
          </p>

          {/* Centered Stats Bar */}
          <div className="w-full max-w-5xl bg-[#F0EDED] p-4 rounded-xl shadow-sm mb-10 border border-[#2C2C2C]/5">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="flex items-center justify-center gap-2 py-1">
                <span className="material-symbols-outlined text-[#0F766E] text-[18px]">trending_up</span>
                <span className="text-xs uppercase tracking-wider text-[#2C2C2C] font-semibold">
                  Measurable ROI
                </span>
              </div>
              <div className="flex items-center justify-center gap-2 py-1">
                <span className="material-symbols-outlined text-[#0F766E] text-[18px]">public</span>
                <span className="text-xs uppercase tracking-wider text-[#2C2C2C] font-semibold">
                  Global Export Growth
                </span>
              </div>
              <div className="flex items-center justify-center gap-2 py-1">
                <span className="material-symbols-outlined text-[#0F766E] text-[18px]">shopping_bag</span>
                <span className="text-xs uppercase tracking-wider text-[#2C2C2C] font-semibold">
                  High-Converting Stores
                </span>
              </div>
              <div className="flex items-center justify-center gap-2 py-1">
                <span className="material-symbols-outlined text-[#E67E22] text-[18px]">verified</span>
                <span className="text-xs uppercase tracking-wider text-[#2C2C2C] font-semibold">
                  Verified Client Wins
                </span>
              </div>
            </div>
          </div>

          {/* Centered Filter tags */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {tags.map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`px-4 py-2 rounded text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap cursor-pointer ${
                  filter === t
                    ? 'bg-[#0F766E] text-white shadow-sm'
                    : 'bg-white text-[#545454] border border-[#2C2C2C]/10 hover:border-[#0F766E]/40'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Detailed Grid */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-14 lg:py-20 space-y-12 w-full">
        {filtered.map((study) => (
          <article
            key={study.id}
            className="oks-card-hover bg-white rounded-2xl overflow-hidden border border-[#2C2C2C]/10 shadow-sm flex flex-col"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
              {/* Image Col (7 cols) */}
              <div className="lg:col-span-7 relative aspect-[16/10] bg-[#E8DCCB] overflow-hidden">
                <img
                  src={study.imageUrl}
                  alt={study.client}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-white/95 px-3 py-1 rounded text-xs font-semibold tracking-wider uppercase text-[#2C2C2C]">
                  {study.number} • {study.industry}
                </div>
              </div>

              {/* Content Col (5 cols) */}
              <div className="lg:col-span-5 p-8 lg:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex gap-2 flex-wrap">
                    {study.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-0.5 rounded bg-[#E6F2F0] text-[#0F766E] text-xs font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <h2 className="font-['Playfair_Display'] text-2xl lg:text-3xl font-bold text-[#2C2C2C]">
                    {study.client}
                  </h2>
                  <p className="text-xs text-[#0F766E] font-semibold tracking-wide uppercase">
                    {study.tagline}
                  </p>
                  <p className="text-xs text-[#545454] leading-relaxed">
                    {study.description}
                  </p>

                  {/* Quantitative proof metrics */}
                  <div className="grid grid-cols-3 gap-2 p-3 bg-[#F7F4EE] rounded-lg border border-[#E8DCCB] text-center">
                    {study.metrics.map((m, idx) => (
                      <div key={idx}>
                        <span className="font-['Playfair_Display'] text-base font-bold text-[#E67E22] block">
                          {m.value}
                        </span>
                        <span className="text-[10px] text-[#545454] uppercase tracking-wider block">
                          {m.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#2C2C2C]/10 flex items-center justify-between gap-4">
                  <button
                    onClick={() => onSelectCaseStudy(study)}
                    className="text-xs font-semibold uppercase tracking-wider text-[#0F766E] hover:text-[#E67E22] transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <span>Read Full Breakdown</span>
                    <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                  </button>
                  <button
                    onClick={onOpenPackageFinder}
                    className="oks-btn-hover px-4 py-2 rounded bg-[#E67E22] hover:bg-[#CF6D17] text-white text-xs font-semibold uppercase tracking-wider shadow-sm cursor-pointer whitespace-nowrap"
                  >
                    Discuss Similar Project
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
};
