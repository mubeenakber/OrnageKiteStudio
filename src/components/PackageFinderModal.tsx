import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { PackageFinderState } from '../types';
import { api } from '../lib/api';

interface PackageFinderModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialStage?: 'launch' | 'grow' | 'outsource' | 'audit';
}

export const PackageFinderModal: React.FC<PackageFinderModalProps> = ({
  isOpen,
  onClose,
  initialStage = 'launch',
}) => {
  const { user, saveSubmissionToFirestore } = useAuth();
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const [formData, setFormData] = useState<PackageFinderState>({
    stage: initialStage,
    disciplines: ['Brand Strategy & Identity', 'Website Design & Development'],
    timeline: 'Within 4-8 weeks',
    budgetRange: 'Tier 2 (Growth / Scale)',
    name: '',
    email: '',
    company: '',
    brief: '',
  });

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        name: prev.name || user.displayName || '',
        email: prev.email || user.email || '',
      }));
    }
  }, [user]);

  if (!isOpen) return null;

  const handleStageSelect = (stage: 'launch' | 'grow' | 'outsource' | 'audit') => {
    setFormData((prev) => ({ ...prev, stage }));
  };

  const handleToggleDiscipline = (item: string) => {
    setFormData((prev) => {
      const exists = prev.disciplines.includes(item);
      return {
        ...prev,
        disciplines: exists
          ? prev.disciplines.filter((d) => d !== item)
          : [...prev.disciplines, item],
      };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const rec = getProjectedRecommendation();
      const created = await api.submitBrief({
        type: 'package_finder',
        stage: formData.stage,
        disciplines: formData.disciplines,
        timeline: formData.timeline,
        budgetRange: formData.budgetRange,
        name: formData.name,
        email: formData.email,
        company: formData.company,
        brief: formData.brief,
        recommendedPackage: `${rec.path} (${rec.recommendedPackage})`,
        estimatedBudget: formData.budgetRange,
        turnaround: rec.turnaround,
        files: [],
        notes: ''
      });
      if (user) {
        await saveSubmissionToFirestore({
          id: created?.id,
          type: 'package_finder',
          stage: formData.stage,
          disciplines: formData.disciplines,
          timeline: formData.timeline,
          budgetRange: formData.budgetRange,
          name: formData.name || user.displayName || 'Studio Partner',
          email: formData.email || user.email || '',
          company: formData.company,
          brief: formData.brief,
          recommendedPackage: `${rec.path} (${rec.recommendedPackage})`,
          estimatedBudget: formData.budgetRange,
          turnaround: rec.turnaround,
        });
      }
    } catch (err) {
      console.warn('Backend brief submission error, proceeding with confirmation', err);
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setCurrentStep(1);
    onClose();
  };

  // Projected estimation logic
  const getProjectedRecommendation = () => {
    if (formData.stage === 'launch') {
      return {
        path: 'Focused Project / Launch Sprint',
        recommendedPackage: 'Brand Identity & Digital Flagship',
        turnaround: '4 - 6 Weeks',
        governance: '1 Senior Partner + Sprint Squad',
        reassurance: 'Single consolidated feedback loop • Clear fixed deliverables',
      };
    }
    if (formData.stage === 'grow') {
      return {
        path: 'Growth Accelerator Retainer',
        recommendedPackage: 'Repositioning, E-Com & Conversion UX',
        turnaround: 'Monthly Sprint Cycles',
        governance: 'Dedicated Retained Strategy Squad',
        reassurance: 'Data-informed KPI tracking • Bi-weekly checkpoint reviews',
      };
    }
    if (formData.stage === 'outsource') {
      return {
        path: 'Skyward Partner',
        recommendedPackage: 'Full-Service Outsourced Brand & AI Engine',
        turnaround: 'Quarterly Dedicated Retainer',
        governance: 'Executive Partner Oversight & Dedicated Squad',
        reassurance: 'Unified leadership across branding, AI, video & web',
      };
    }
    return {
      path: 'Brand Growth Audit',
      recommendedPackage: '90-Day Independent Strategic Diagnosis',
      turnaround: '10 Business Days',
      governance: 'Founders Direct Audit',
      reassurance: 'Actionable 90-day roadmap • Credited toward subsequent sprint',
    };
  };

  const recommendation = getProjectedRecommendation();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-[#FCF9F8] rounded-2xl shadow-2xl overflow-hidden border border-[#2C2C2C]/10 max-h-[92vh] flex flex-col">
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-5 bg-white border-b border-[#2C2C2C]/10 shrink-0">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 bg-[#E67E22] rotate-45 inline-block"></span>
            <div>
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#0F766E] block">
                5-Minute Project Brief
              </span>
              <h2 className="text-base sm:text-lg font-bold font-['Playfair_Display'] text-[#2C2C2C]">
                Package Finder &amp; Quote Request
              </h2>
            </div>
          </div>
          <button
            onClick={resetAndClose}
            className="p-1.5 rounded-lg text-[#545454] hover:text-[#2C2C2C] hover:bg-[#F0EDED] transition-colors"
            aria-label="Close"
          >
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8">
          {submitted ? (
            <div className="text-center py-12 space-y-6 max-w-lg mx-auto">
              <div className="w-16 h-16 rounded-full bg-[#E6F2F0] text-[#0F766E] flex items-center justify-center mx-auto shadow-sm">
                <span className="material-symbols-outlined text-3xl">check_circle</span>
              </div>
              <div className="space-y-2">
                <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[#2C2C2C]">
                  Your Inquiry Has Been Sent
                </h3>
                <p className="text-sm text-[#545454] leading-relaxed">
                  Thank you, <span className="font-semibold text-[#2C2C2C]">{formData.name || 'Partner'}</span>. Your project brief was routed directly to{' '}
                  <a href="mailto:studio@okites.com" className="text-[#0F766E] font-semibold underline">
                    studio@okites.com
                  </a>{' '}
                  and our team will respond within 1 business day.
                </p>
              </div>

              <div className="p-5 bg-white rounded-xl border border-[#2C2C2C]/10 text-left space-y-3">
                <div className="flex justify-between text-xs pb-2 border-b border-[#2C2C2C]/5">
                  <span className="text-[#545454]">Recommended Scope</span>
                  <span className="font-semibold text-[#0F766E]">{recommendation.path}</span>
                </div>
                <div className="flex justify-between text-xs pb-2 border-b border-[#2C2C2C]/5">
                  <span className="text-[#545454]">Selected Services</span>
                  <span className="font-medium text-[#2C2C2C] text-right truncate max-w-[200px]">
                    {formData.disciplines.join(', ') || 'General Scope'}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-[#545454]">Reply Time</span>
                  <span className="font-medium text-[#2C2C2C]">Within 1 Business Day</span>
                </div>
              </div>

              <button
                onClick={resetAndClose}
                className="px-8 py-3 rounded bg-[#0F766E] hover:bg-[#0A4E49] text-white text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Return to Studio
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Stepper Form (8 cols) */}
              <div className="lg:col-span-8 space-y-6">
                {/* Stepper Header */}
                <div className="flex items-center justify-between pb-4 border-b border-[#2C2C2C]/10">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#E67E22]">
                      Step 0{currentStep} of 04
                    </span>
                    <h3 className="font-['Playfair_Display'] text-lg font-bold text-[#2C2C2C] mt-0.5">
                      {currentStep === 1 && 'Your Brand Stage & Goal'}
                      {currentStep === 2 && 'Select Services Needed'}
                      {currentStep === 3 && 'Timeline & Engagement Type'}
                      {currentStep === 4 && 'Contact Details & Summary'}
                    </h3>
                  </div>
                  {/* Step indicators */}
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4].map((step) => (
                      <span
                        key={step}
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium transition-colors ${
                          currentStep === step
                            ? 'bg-[#0F766E] text-white'
                            : currentStep > step
                            ? 'bg-[#E6F2F0] text-[#0F766E]'
                            : 'bg-[#F0EDED] text-[#545454]'
                        }`}
                      >
                        {step}
                      </span>
                    ))}
                  </div>
                </div>

                {/* STEP 1: STAGE */}
                {currentStep === 1 && (
                  <div className="space-y-4">
                    <p className="text-xs text-[#545454]">
                      Choose the situation closest to yours. We’ll show you the services and package structure most likely to fit.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {[
                        {
                          id: 'launch',
                          title: 'Launch a New Brand',
                          desc: 'For founders and teams that need strategy, identity, and launch content built in the right order.',
                          icon: 'rocket_launch',
                        },
                        {
                          id: 'grow',
                          title: 'Grow an Existing Brand',
                          desc: 'For businesses that have the offer but need stronger positioning, consistent content, and a sharper competitive edge.',
                          icon: 'trending_up',
                        },
                        {
                          id: 'outsource',
                          title: 'Skyward Partner',
                          desc: 'For companies that need one accountable partner to coordinate strategy, content, AI automation, and campaigns.',
                          icon: 'hub',
                        },
                        {
                          id: 'audit',
                          title: 'Brand Growth Audit',
                          desc: 'Independent diagnostic review of brand, website, social presence, and search visibility with a 90-day action plan.',
                          icon: 'analytics',
                        },
                      ].map((item) => {
                        const isSelected = formData.stage === item.id;
                        return (
                          <div
                            key={item.id}
                            onClick={() => handleStageSelect(item.id as any)}
                            className={`p-4 rounded-xl border text-left cursor-pointer transition-all flex flex-col justify-between ${
                              isSelected
                                ? 'bg-[#E6F2F0] border-[#0F766E] shadow-sm'
                                : 'bg-white border-[#2C2C2C]/10 hover:border-[#0F766E]/40'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-3">
                              <span className="material-symbols-outlined text-[#0F766E] text-2xl">
                                {item.icon}
                              </span>
                              <div
                                className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                                  isSelected
                                    ? 'border-[#0F766E] bg-[#0F766E]'
                                    : 'border-[#545454]'
                                }`}
                              >
                                {isSelected && (
                                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                                )}
                              </div>
                            </div>
                            <h4 className="text-xs font-bold uppercase tracking-wider text-[#2C2C2C] mb-1">
                              {item.title}
                            </h4>
                            <p className="text-[11px] text-[#545454] leading-relaxed">
                              {item.desc}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* STEP 2: DISCIPLINES */}
                {currentStep === 2 && (
                  <div className="space-y-4">
                    <p className="text-xs text-[#545454]">
                      Select all practice areas required for your milestone. Disciplines can be combined into a cohesive engagement.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { name: 'Brand Strategy & Identity', tag: 'Core Foundation' },
                        { name: 'Website Design & Development', tag: 'Digital Flagship' },
                        { name: 'AI-Powered Virtual Assistance', tag: 'NEW: Automation' },
                        { name: 'E-Commerce Store Solutions', tag: 'NEW: Stores' },
                        { name: 'Video Production', tag: 'Cinematic Films' },
                        { name: '2D Animation & VFX', tag: 'Motion Graphics' },
                        { name: 'Social Media Management', tag: 'Monthly Retainer' },
                        { name: 'SEO & Search Visibility', tag: 'Organic Authority' },
                        { name: 'Brand Management', tag: 'Executive Advisory' },
                      ].map((item) => {
                        const checked = formData.disciplines.includes(item.name);
                        return (
                          <div
                            key={item.name}
                            onClick={() => handleToggleDiscipline(item.name)}
                            className={`p-3.5 rounded-lg border text-left cursor-pointer transition-all flex items-center justify-between ${
                              checked
                                ? 'bg-[#E6F2F0] border-[#0F766E]'
                                : 'bg-white border-[#2C2C2C]/10 hover:border-[#0F766E]/40'
                            }`}
                          >
                            <div className="pr-2">
                              <span className="text-xs font-semibold text-[#2C2C2C] block">
                                {item.name}
                              </span>
                              <span className="text-[10px] text-[#0F766E] uppercase tracking-wider font-medium">
                                {item.tag}
                              </span>
                            </div>
                            <div
                              className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                                checked
                                  ? 'bg-[#0F766E] border-[#0F766E] text-white'
                                  : 'border-[#545454]'
                              }`}
                            >
                              {checked && (
                                <span className="material-symbols-outlined text-[14px]">
                                  check
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* STEP 3: TIMELINE & ENGAGEMENT */}
                {currentStep === 3 && (
                  <div className="space-y-5">
                    <div>
                      <label className="text-xs font-semibold uppercase tracking-wider text-[#2C2C2C] block mb-2">
                        Preferred Timeline
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {[
                          'Immediate (Within 2-4 weeks)',
                          'Standard (Within 4-8 weeks)',
                          'Future Quarter Planning',
                        ].map((time) => (
                          <button
                            key={time}
                            type="button"
                            onClick={() =>
                              setFormData((prev) => ({ ...prev, timeline: time }))
                            }
                            className={`p-3 rounded-lg border text-xs text-left transition-all ${
                              formData.timeline === time
                                ? 'bg-[#0F766E] text-white border-[#0F766E] font-medium'
                                : 'bg-white text-[#545454] border-[#2C2C2C]/10 hover:border-[#0F766E]/40'
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-semibold uppercase tracking-wider text-[#2C2C2C] block mb-2">
                        Target Engagement Scale
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {[
                          'Path 1: Focused Sprint Project',
                          'Path 2: Monthly Retainer Squad',
                          'Path 3: Skyward Strategic Partner',
                        ].map((tier) => (
                          <button
                            key={tier}
                            type="button"
                            onClick={() =>
                              setFormData((prev) => ({ ...prev, budgetRange: tier }))
                            }
                            className={`p-3 rounded-lg border text-xs text-left transition-all ${
                              formData.budgetRange === tier
                                ? 'bg-[#E67E22] text-white border-[#E67E22] font-semibold'
                                : 'bg-white text-[#545454] border-[#2C2C2C]/10 hover:border-[#E67E22]/40'
                            }`}
                          >
                            {tier}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 4: CONTACT & BRIEF */}
                {currentStep === 4 && (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-medium text-[#2C2C2C] block mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, name: e.target.value }))
                          }
                          placeholder="e.g. Tariq Mehmood"
                          className="w-full px-3.5 py-2.5 rounded border border-[#2C2C2C]/20 text-xs bg-white focus:outline-none focus:border-[#0F766E]"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-[#2C2C2C] block mb-1">
                          Corporate Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, email: e.target.value }))
                          }
                          placeholder="tariq@enterprise.com"
                          className="w-full px-3.5 py-2.5 rounded border border-[#2C2C2C]/20 text-xs bg-white focus:outline-none focus:border-[#0F766E]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-medium text-[#2C2C2C] block mb-1">
                        Company / Brand Name
                      </label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, company: e.target.value }))
                        }
                        placeholder="e.g. Apex Industrial or Zaytoun"
                        className="w-full px-3.5 py-2.5 rounded border border-[#2C2C2C]/20 text-xs bg-white focus:outline-none focus:border-[#0F766E]"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-medium text-[#2C2C2C] block mb-1">
                        What are you looking to achieve? (Brief summary)
                      </label>
                      <textarea
                        rows={3}
                        value={formData.brief}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, brief: e.target.value }))
                        }
                        placeholder="Tell us what you're building, what success looks like, and any specific constraints..."
                        className="w-full px-3.5 py-2.5 rounded border border-[#2C2C2C]/20 text-xs bg-white focus:outline-none focus:border-[#0F766E] resize-none"
                      />
                    </div>
                  </form>
                )}

                {/* Stepper Navigation Buttons */}
                <div className="pt-4 flex items-center justify-between border-t border-[#2C2C2C]/10">
                  {currentStep > 1 ? (
                    <button
                      type="button"
                      onClick={() => setCurrentStep((prev) => prev - 1)}
                      className="px-4 py-2 rounded text-xs font-semibold text-[#545454] hover:text-[#2C2C2C] transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[16px]">arrow_back</span>
                      <span>Previous</span>
                    </button>
                  ) : (
                    <div></div>
                  )}

                  {currentStep < 4 ? (
                    <button
                      type="button"
                      onClick={() => setCurrentStep((prev) => prev + 1)}
                      className="px-6 py-2.5 rounded bg-[#E67E22] hover:bg-[#CF6D17] text-white text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-1 cursor-pointer shadow-sm"
                    >
                      <span>Continue</span>
                      <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={handleSubmit}
                      className="px-6 py-2.5 rounded bg-[#0F766E] hover:bg-[#0A4E49] disabled:opacity-60 text-white text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-1 cursor-pointer shadow-sm"
                    >
                      <span>{isSubmitting ? 'Transmitting Brief...' : 'Submit My Brief'}</span>
                      <span className="material-symbols-outlined text-[16px]">send</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Live Scope Projection Sidebar (4 cols) */}
              <div className="lg:col-span-4 bg-white p-5 rounded-xl border border-[#2C2C2C]/10 shadow-sm space-y-5">
                <div className="border-b border-[#2C2C2C]/10 pb-3">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-[#E67E22] block">
                    Real-Time Recommendation
                  </span>
                  <h4 className="font-['Playfair_Display'] text-base font-bold text-[#2C2C2C] mt-0.5">
                    {recommendation.path}
                  </h4>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <span className="text-[#545454] block text-[11px]">Primary Configuration:</span>
                    <span className="font-medium text-[#2C2C2C]">
                      {recommendation.recommendedPackage}
                    </span>
                  </div>

                  <div>
                    <span className="text-[#545454] block text-[11px]">Selected Capabilities:</span>
                    <span className="text-[#0F766E] font-medium leading-relaxed block">
                      {formData.disciplines.length > 0
                        ? formData.disciplines.join(', ')
                        : 'None selected yet'}
                    </span>
                  </div>

                  <div>
                    <span className="text-[#545454] block text-[11px]">Estimated Turnaround:</span>
                    <span className="font-medium text-[#2C2C2C]">{recommendation.turnaround}</span>
                  </div>

                  <div>
                    <span className="text-[#545454] block text-[11px]">Studio Governance:</span>
                    <span className="font-medium text-[#2C2C2C]">{recommendation.governance}</span>
                  </div>
                </div>

                <div className="p-3 bg-[#F7F4EE] rounded-lg border border-[#E8DCCB] text-[11px] text-[#545454] leading-relaxed">
                  <div className="flex items-center gap-1.5 text-[#0F766E] font-semibold mb-1">
                    <span className="material-symbols-outlined text-sm">verified</span>
                    <span>Direct Studio Routing</span>
                  </div>
                  {recommendation.reassurance}
                  <div className="mt-2 pt-2 border-t border-[#2C2C2C]/10">
                    Questions? Email{' '}
                    <a href="mailto:studio@okites.com" className="text-[#0F766E] font-semibold underline">
                      studio@okites.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
