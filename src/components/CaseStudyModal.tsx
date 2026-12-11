import React from 'react';
import { CaseStudy } from '../types';

interface CaseStudyModalProps {
  caseStudy: CaseStudy | null;
  onClose: () => void;
  onDiscussProject: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  caseStudy,
  onClose,
  onDiscussProject,
}) => {
  if (!caseStudy) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-[#FCF9F8] rounded-2xl shadow-2xl overflow-hidden border border-[#2C2C2C]/10 max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-[#2C2C2C]/10 shrink-0">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#0F766E]">
            <span>Case Study</span>
            <span>•</span>
            <span>{caseStudy.industry}</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#545454] hover:text-[#2C2C2C] hover:bg-[#F0EDED] transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
          <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#E8DCCB] shadow-sm">
            <img
              src={caseStudy.imageUrl}
              alt={caseStudy.client}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {caseStudy.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded bg-[#E6F2F0] text-[#0F766E] text-xs font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h2 className="font-['Playfair_Display'] text-2xl sm:text-3xl font-bold text-[#2C2C2C]">
              {caseStudy.client}
            </h2>
            <p className="text-[#0F766E] font-medium text-base">
              {caseStudy.tagline}
            </p>
            <p className="text-[#545454] text-sm leading-relaxed">
              {caseStudy.description}
            </p>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-4 p-5 bg-white rounded-xl border border-[#2C2C2C]/10">
            {caseStudy.metrics.map((m, idx) => (
              <div key={idx} className="text-center">
                <span className="font-['Playfair_Display'] text-xl sm:text-2xl font-bold text-[#E67E22] block">
                  {m.value}
                </span>
                <span className="text-[11px] text-[#545454] uppercase tracking-wider block mt-0.5">
                  {m.label}
                </span>
              </div>
            ))}
          </div>

          {/* Challenge & Solution */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div className="p-5 bg-white rounded-xl border border-[#2C2C2C]/10 space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2C2C2C] block">
                The Strategic Challenge
              </span>
              <p className="text-xs text-[#545454] leading-relaxed">
                {caseStudy.challenge}
              </p>
            </div>
            <div className="p-5 bg-[#E6F2F0] rounded-xl border border-[#0F766E]/20 space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0F766E] block">
                The OKS Solution
              </span>
              <p className="text-xs text-[#2C2C2C] leading-relaxed">
                {caseStudy.solution}
              </p>
            </div>
          </div>

          {/* Key Results */}
          <div className="space-y-2 pt-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#2C2C2C] block">
              Quantified Outcomes
            </span>
            <ul className="space-y-2">
              {caseStudy.results.map((res, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs text-[#545454]">
                  <span className="material-symbols-outlined text-[#0F766E] text-base shrink-0 mt-0.5">
                    check_circle
                  </span>
                  <span>{res}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Modal Bottom Action */}
        <div className="px-6 py-4 bg-white border-t border-[#2C2C2C]/10 flex items-center justify-between shrink-0">
          <button
            onClick={onClose}
            className="text-xs font-medium text-[#545454] hover:text-[#2C2C2C] transition-colors"
          >
            Back to Overview
          </button>
          <button
            onClick={() => {
              onClose();
              onDiscussProject();
            }}
            className="px-6 py-2.5 rounded bg-[#E67E22] hover:bg-[#CF6D17] text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm"
          >
            Discuss a Similar Project
          </button>
        </div>
      </div>
    </div>
  );
};
