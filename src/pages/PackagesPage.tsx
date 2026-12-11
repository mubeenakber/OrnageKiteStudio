import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

interface PackagesPageProps {
  onOpenPackageFinder: () => void;
}

export const PackagesPage: React.FC<PackagesPageProps> = ({ onOpenPackageFinder }) => {
  const { userProfile, updatePreferredCurrency } = useAuth();
  const [currency, setCurrency] = useState<'PKR' | 'USD'>('PKR');

  useEffect(() => {
    if (userProfile?.preferredCurrency) {
      setCurrency(userProfile.preferredCurrency);
    }
  }, [userProfile?.preferredCurrency]);

  const handleCurrencyChange = (nextCurrency: 'PKR' | 'USD') => {
    setCurrency(nextCurrency);
    updatePreferredCurrency(nextCurrency);
  };

  const formatPrice = (pkr: number, usd: number, suffix: string = '') => {
    if (currency === 'PKR') {
      return `PKR ${pkr.toLocaleString()}${suffix}`;
    }
    return `$${usd.toLocaleString()}${suffix}`;
  };

  return (
    <div className="w-full flex flex-col bg-transparent">
      {/* Top Editorial Header & Commercial Posture */}
      <section className="relative w-full bg-[#FCF9F8]/65 py-16 md:py-24 px-6 lg:px-12 border-b border-[#2C2C2C]/10">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          {/* Eyebrow Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#E6F2F0] text-[#0F766E] text-xs font-semibold uppercase tracking-[0.2em] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E67E22]"></span>
            Packages &amp; Pricing
          </div>

          {/* Main Headline */}
          <h1 className="font-['Playfair_Display'] text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2C2C2C] max-w-4xl tracking-tight mb-6 leading-[1.1]">
            Transparent pricing.<br className="hidden sm:inline" />
            <span className="italic font-normal text-[#0F766E]">Clear scope.</span> Zero ambiguity.
          </h1>

          {/* Executive Subtitle */}
          <p className="text-sm sm:text-base text-[#545454] max-w-2xl leading-relaxed mb-10">
            Pick a fixed-scope project, a monthly growth retainer, or full outsourced support—every plan comes with clear deliverables and fixed timelines.
          </p>

          {/* Trust Badges Strip */}
          <div className="w-full max-w-5xl bg-[#F0EDED] p-4 rounded-xl shadow-sm mb-10 border border-[#2C2C2C]/5">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="flex items-center justify-center gap-2 py-1">
                <span className="material-symbols-outlined text-[#0F766E] text-[18px]">verified</span>
                <span className="text-xs uppercase tracking-wider text-[#2C2C2C] font-semibold">
                  No Hidden Retainers
                </span>
              </div>
              <div className="flex items-center justify-center gap-2 py-1">
                <span className="material-symbols-outlined text-[#0F766E] text-[18px]">calendar_today</span>
                <span className="text-xs uppercase tracking-wider text-[#2C2C2C] font-semibold">
                  Fixed Sprint Milestones
                </span>
              </div>
              <div className="flex items-center justify-center gap-2 py-1">
                <span className="material-symbols-outlined text-[#0F766E] text-[18px]">rule</span>
                <span className="text-xs uppercase tracking-wider text-[#2C2C2C] font-semibold">
                  Defined Revision Protocols
                </span>
              </div>
              <div className="flex items-center justify-center gap-2 py-1">
                <span className="material-symbols-outlined text-[#0F766E] text-[18px]">handshake</span>
                <span className="text-xs uppercase tracking-wider text-[#2C2C2C] font-semibold">
                  Direct Partner Accountability
                </span>
              </div>
            </div>
          </div>

          {/* Currency Switcher */}
          <div className="flex flex-col sm:flex-row items-center gap-4 bg-[#E8DCCB]/50 p-1.5 rounded-lg border border-[#2C2C2C]/10">
            <div className="flex items-center gap-1">
              <button
                onClick={() => handleCurrencyChange('PKR')}
                className={`px-4 py-2 rounded text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  currency === 'PKR'
                    ? 'bg-white text-[#2C2C2C] shadow-sm'
                    : 'text-[#545454] hover:text-[#2C2C2C]'
                }`}
              >
                PKR (₨)
              </button>
              <button
                onClick={() => handleCurrencyChange('USD')}
                className={`px-4 py-2 rounded text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  currency === 'USD'
                    ? 'bg-white text-[#2C2C2C] shadow-sm'
                    : 'text-[#545454] hover:text-[#2C2C2C]'
                }`}
              >
                USD ($)
              </button>
            </div>
            <div className="hidden sm:block w-px h-5 bg-[#2C2C2C]/20"></div>
            <div className="flex items-center gap-2 text-xs text-[#545454] px-2 font-medium">
              <span className="w-2 h-2 rounded-full bg-[#E67E22]"></span>
              <span>Fiscal Year 2026 Standard Rates • Guaranteed Fixed Scope</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Core Commercial Paths (Tier Cards) */}
      <section id="commercial-paths" className="w-full bg-[#F7F4EE]/70 py-16 lg:py-24 px-6 lg:px-12 border-b border-[#2C2C2C]/10 scroll-mt-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#0F766E] block mb-2">
                Architectural Frameworks
              </span>
              <h2 className="font-['Playfair_Display'] text-3xl font-bold text-[#2C2C2C]">
                The Three Commercial Paths
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#545454] max-w-md">
              Select the operating cadence that mirrors your business velocity: defined sprint milestones, ongoing team agility, or full executive partnership.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* PATH 01: FOCUSED PROJECT */}
            <div className="oks-card-hover bg-white rounded-xl p-8 lg:p-10 shadow-sm flex flex-col justify-between border border-[#2C2C2C]/10">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#545454]">
                    Path 01
                  </span>
                  <span className="px-2.5 py-1 rounded bg-[#F0EDED] text-xs text-[#2C2C2C] font-semibold">
                    Fixed Delivery
                  </span>
                </div>
                <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[#2C2C2C] mb-2">
                  Focused Project
                </h3>
                <p className="text-xs text-[#545454] mb-6 leading-relaxed">
                  Ideal for defined branding, flagship digital engineering, or cinematic category launches with clear parameters and guaranteed launch dates.
                </p>
                <div className="bg-[#FCF9F8] p-5 rounded-lg mb-6 border border-[#2C2C2C]/5">
                  <div className="text-[#545454] text-[11px] uppercase tracking-wider mb-1 font-semibold">
                    Starting Investment
                  </div>
                  <div className="font-['Playfair_Display'] text-2xl font-bold text-[#2C2C2C]">
                    {formatPrice(250000, 1200)}
                    <span className="text-xs text-[#545454] font-normal font-sans ml-1">/ milestone</span>
                  </div>
                  <p className="text-[11px] text-[#0F766E] mt-1.5 font-medium">
                    50% commencement • 50% approval milestone
                  </p>
                </div>
                <ul className="space-y-3 mb-8 text-xs text-[#2C2C2C]">
                  <li className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-[#0F766E] text-base shrink-0">check_circle</span>
                    <span>Single concurrent deliverable stream</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-[#0F766E] text-base shrink-0">check_circle</span>
                    <span>2 structured revision rounds per sprint</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-[#0F766E] text-base shrink-0">check_circle</span>
                    <span>Senior Project Manager single point-of-contact</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-[#0F766E] text-base shrink-0">check_circle</span>
                    <span>Strict 3–8 week delivery timeline</span>
                  </li>
                </ul>
              </div>
              <button
                onClick={onOpenPackageFinder}
                className="oks-btn-teal-hover w-full py-3.5 px-6 rounded bg-[#F0EDED] text-[#2C2C2C] text-xs font-semibold tracking-wider uppercase text-center hover:bg-[#0F766E] hover:text-white cursor-pointer"
              >
                View Project Scopes
              </button>
            </div>

            {/* PATH 02: MONTHLY GROWTH RETAINER */}
            <div className="oks-card-hover relative bg-white rounded-xl p-8 lg:p-10 shadow-xl flex flex-col justify-between transform lg:-translate-y-2 border-2 border-[#E67E22]">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded bg-[#0F766E] text-white text-[10px] font-bold uppercase tracking-widest shadow-sm">
                Most Selected by Scaleups
              </div>
              <div>
                <div className="flex items-center justify-between mb-4 pt-2">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#E67E22]">
                    Path 02
                  </span>
                  <span className="px-2.5 py-1 rounded bg-[#E6F2F0] text-xs text-[#0F766E] font-semibold">
                    Sprint Agility
                  </span>
                </div>
                <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[#2C2C2C] mb-2">
                  Monthly Growth Retainer
                </h3>
                <p className="text-xs text-[#545454] mb-6 leading-relaxed">
                  Continuous multidisciplinary creative bandwidth, rolling monthly sprints, and dedicated hours across design, motion, and web.
                </p>
                <div className="bg-[#E6F2F0] p-5 rounded-lg mb-6 border border-[#0F766E]/20">
                  <div className="text-[#0F766E] text-[11px] uppercase tracking-wider mb-1 font-semibold">
                    Monthly Bandwidth
                  </div>
                  <div className="font-['Playfair_Display'] text-2xl font-bold text-[#0F766E]">
                    {formatPrice(180000, 850)}
                    <span className="text-xs text-[#545454] font-normal font-sans ml-1">/ month</span>
                  </div>
                  <p className="text-[11px] text-[#0F766E] mt-1.5 font-medium">
                    Billed monthly net-0 • 30-day pause window
                  </p>
                </div>
                <ul className="space-y-3 mb-8 text-xs text-[#2C2C2C]">
                  <li className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-[#E67E22] text-base shrink-0">check_circle</span>
                    <span>2 concurrent deliverables in progress</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-[#E67E22] text-base shrink-0">check_circle</span>
                    <span>Ongoing sprint iterations &amp; adaptive backlog</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-[#E67E22] text-base shrink-0">check_circle</span>
                    <span>Direct asynchronous Slack &amp; weekly sync call</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-[#E67E22] text-base shrink-0">check_circle</span>
                    <span>Rapid 48–72 hour turnaround commitment</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-[#E67E22] text-base shrink-0">check_circle</span>
                    <span>Semi-annual strategic brand audit included</span>
                  </li>
                </ul>
              </div>
              <button
                onClick={onOpenPackageFinder}
                className="oks-btn-hover w-full py-3.5 px-6 rounded bg-[#E67E22] text-white text-xs font-semibold tracking-wider uppercase text-center shadow-md hover:bg-[#CF6D17] cursor-pointer"
              >
                Secure Monthly Bandwidth
              </button>
            </div>

            {/* PATH 03: SKYWARD DEDICATED PARTNER */}
            <div className="oks-card-hover bg-white rounded-xl p-8 lg:p-10 shadow-sm flex flex-col justify-between border border-[#2C2C2C]/10">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#545454]">
                    Path 03
                  </span>
                  <span className="px-2.5 py-1 rounded bg-[#E8DCCB] text-[#2C2C2C] text-xs font-semibold">
                    Executive Tier
                  </span>
                </div>
                <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[#2C2C2C] mb-2">
                  Skyward Dedicated Partner
                </h3>
                <p className="text-xs text-[#545454] mb-6 leading-relaxed">
                  Complete outsourced creative intelligence and marketing executive department. Direct C-suite advisory and multi-disciplinary SLA priority.
                </p>
                <div className="bg-[#FCF9F8] p-5 rounded-lg mb-6 border border-[#2C2C2C]/5">
                  <div className="text-[#545454] text-[11px] uppercase tracking-wider mb-1 font-semibold">
                    Full-Stack Retainer
                  </div>
                  <div className="font-['Playfair_Display'] text-2xl font-bold text-[#2C2C2C]">
                    {formatPrice(450000, 2100)}
                    <span className="text-xs text-[#545454] font-normal font-sans ml-1">/ month</span>
                  </div>
                  <p className="text-[11px] text-[#0F766E] mt-1.5 font-medium">
                    Quarterly commitment • Limited to 4 enterprises
                  </p>
                </div>
                <ul className="space-y-3 mb-8 text-xs text-[#2C2C2C]">
                  <li className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-[#0F766E] text-base shrink-0">check_circle</span>
                    <span>Full discipline parallel execution (Design + Web + AI + Video)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-[#0F766E] text-base shrink-0">check_circle</span>
                    <span>Managing Partner direct strategic stewardship</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-[#0F766E] text-base shrink-0">check_circle</span>
                    <span>24h priority emergency hot-seat turnaround</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-[#0F766E] text-base shrink-0">check_circle</span>
                    <span>Dedicated private Slack channel + daily sync</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-[#0F766E] text-base shrink-0">check_circle</span>
                    <span>Quarterly Executive Intelligence Report</span>
                  </li>
                </ul>
              </div>
              <button
                onClick={onOpenPackageFinder}
                className="oks-btn-hover w-full py-3.5 px-6 rounded bg-[#2C2C2C] hover:bg-black text-white text-xs font-semibold tracking-wider uppercase text-center cursor-pointer"
              >
                Apply for Skyward Partnership
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* PRACTICE CATALOG (SECTION 5 SPECIFIC TIERS) */}
      <section className="w-full bg-[#FCF9F8]/65 py-20 lg:py-28 px-6 lg:px-12 border-b border-[#2C2C2C]/10">
        <div className="max-w-7xl mx-auto space-y-20">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E67E22] block mb-3">
              Service Catalog &amp; Fixed Deliverables
            </span>
            <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl font-bold text-[#2C2C2C] mb-4">
              Dedicated Practice Packages
            </h2>
            <p className="text-sm text-[#545454]">
              Precise deliverable boundaries codified across our core studio practices. Select your required maturity level.
            </p>
          </div>

          {/* Practice 1: BRAND STRATEGY & IDENTITY */}
          <div id="brand-packages" className="scroll-mt-24">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-10 h-10 rounded bg-[#0F766E] text-white flex items-center justify-center font-bold text-base">
                A
              </div>
              <div>
                <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[#2C2C2C]">
                  Brand Strategy &amp; Identity Packages
                </h3>
                <p className="text-xs text-[#545454]">
                  Engineered for enduring market differentiation and visual authority.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Brand Tier 1 */}
              <div className="oks-card-hover bg-white p-7 rounded-xl border border-[#2C2C2C]/10 shadow-sm flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[11px] font-semibold text-[#0F766E] uppercase tracking-widest">
                      Tier 1: Foundations
                    </span>
                    <span className="text-[11px] text-[#545454]">3-Week Delivery</span>
                  </div>
                  <h4 className="font-['Playfair_Display'] text-xl font-bold text-[#2C2C2C] mb-2">
                    Brand Sprint
                  </h4>
                  <p className="text-xs text-[#545454] mb-4">
                    Identity essentials tailored for ambitious early-stage ventures preparing to launch.
                  </p>
                  <div className="font-['Playfair_Display'] text-xl font-bold text-[#0F766E] mb-5">
                    {formatPrice(250000, 1200)}
                  </div>
                  <ul className="space-y-2.5 text-xs text-[#2C2C2C]">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E]"></span>
                      <span>Core logo lockup (Primary &amp; Monogram)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E]"></span>
                      <span>Color palette &amp; typographic hierarchy</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E]"></span>
                      <span>Basic social starter asset kit (3 templates)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E]"></span>
                      <span>12-page Brand Foundations Guideline PDF</span>
                    </li>
                  </ul>
                </div>
                <button
                  onClick={onOpenPackageFinder}
                  className="oks-btn-teal-hover w-full py-2.5 rounded bg-[#F0EDED] hover:bg-[#0F766E] hover:text-white text-[#2C2C2C] text-xs font-semibold uppercase tracking-wider cursor-pointer"
                >
                  Select Brand Sprint
                </button>
              </div>

              {/* Brand Tier 2 */}
              <div className="oks-card-hover bg-[#F7F4EE] p-7 rounded-xl border border-[#E67E22] shadow-sm flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[11px] font-semibold text-[#E67E22] uppercase tracking-widest">
                      Tier 2: Momentum
                    </span>
                    <span className="text-[11px] text-[#545454]">5-Week Delivery</span>
                  </div>
                  <h4 className="font-['Playfair_Display'] text-xl font-bold text-[#2C2C2C] mb-2">
                    Category Leader
                  </h4>
                  <p className="text-xs text-[#545454] mb-4">
                    Comprehensive brand architecture and market repositioning for dominant growth.
                  </p>
                  <div className="font-['Playfair_Display'] text-xl font-bold text-[#E67E22] mb-5">
                    {formatPrice(420000, 1950)}
                  </div>
                  <ul className="space-y-2.5 text-xs text-[#2C2C2C]">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E67E22]"></span>
                      <span>Comprehensive brand strategy &amp; voice architecture</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E67E22]"></span>
                      <span>Full primary &amp; secondary mark system</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E67E22]"></span>
                      <span>Packaging / sales collateral suite (up to 4 items)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E67E22]"></span>
                      <span>38-page exhaustive brand book &amp; guidelines</span>
                    </li>
                  </ul>
                </div>
                <button
                  onClick={onOpenPackageFinder}
                  className="oks-btn-hover w-full py-2.5 rounded bg-[#E67E22] hover:bg-[#CF6D17] text-white text-xs font-semibold uppercase tracking-wider cursor-pointer shadow-sm"
                >
                  Select Category Leader
                </button>
              </div>

              {/* Brand Tier 3 */}
              <div className="oks-card-hover bg-white p-7 rounded-xl border border-[#2C2C2C]/10 shadow-sm flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[11px] font-semibold text-[#0F766E] uppercase tracking-widest">
                      Tier 3: Enterprise
                    </span>
                    <span className="text-[11px] text-[#545454]">8-Week Delivery</span>
                  </div>
                  <h4 className="font-['Playfair_Display'] text-xl font-bold text-[#2C2C2C] mb-2">
                    Global Authority
                  </h4>
                  <p className="text-xs text-[#545454] mb-4">
                    Multimarket transformation, sub-brand governance, and dynamic motion system.
                  </p>
                  <div className="font-['Playfair_Display'] text-xl font-bold text-[#0F766E] mb-5">
                    {formatPrice(750000, 3500)}
                  </div>
                  <ul className="space-y-2.5 text-xs text-[#2C2C2C]">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E]"></span>
                      <span>Multi-brand architecture &amp; sub-product taxonomy</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E]"></span>
                      <span>Bespoke kinetic motion language &amp; 3D marks</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E]"></span>
                      <span>Global asset portal &amp; trademark clearances</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E]"></span>
                      <span>Executive boardroom handover &amp; governance team training</span>
                    </li>
                  </ul>
                </div>
                <button
                  onClick={onOpenPackageFinder}
                  className="oks-btn-teal-hover w-full py-2.5 rounded bg-[#F0EDED] hover:bg-[#0F766E] hover:text-white text-[#2C2C2C] text-xs font-semibold uppercase tracking-wider cursor-pointer"
                >
                  Select Global Authority
                </button>
              </div>
            </div>
          </div>

          {/* Practice 2: AI-POWERED VIRTUAL ASSISTANCE (SECTION 5.8) */}
          <div id="ai-packages" className="scroll-mt-24">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-10 h-10 rounded bg-[#0F766E] text-white flex items-center justify-center font-bold text-base">
                B
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[#2C2C2C]">
                    AI-Powered Virtual Assistance Packages
                  </h3>
                  <span className="px-2 py-0.5 rounded bg-[#E67E22] text-white text-[10px] font-bold uppercase">
                    NEW SERVICE
                  </span>
                </div>
                <p className="text-xs text-[#545454]">
                  Deploy bespoke intelligent assistants and automated operational pipelines (Section 5.8).
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* AI Tier 1 */}
              <div className="oks-card-hover bg-white p-7 rounded-xl border border-[#2C2C2C]/10 shadow-sm flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[11px] font-semibold text-[#0F766E] uppercase tracking-widest">
                      The Spark
                    </span>
                    <span className="text-[11px] text-[#545454]">2-Week Deploy</span>
                  </div>
                  <h4 className="font-['Playfair_Display'] text-xl font-bold text-[#2C2C2C] mb-2">
                    AI Essentials
                  </h4>
                  <p className="text-xs text-[#545454] mb-4">
                    Best for small teams needing basic automation and customer support handling.
                  </p>
                  <div className="font-['Playfair_Display'] text-xl font-bold text-[#0F766E] mb-5">
                    {formatPrice(150000, 700)}
                  </div>
                  <ul className="space-y-2.5 text-xs text-[#2C2C2C]">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E]"></span>
                      <span>Setup of 1 AI chatbot/assistant</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E]"></span>
                      <span>Integration with website and WhatsApp</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E]"></span>
                      <span>Basic FAQ training &amp; guardrails</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E]"></span>
                      <span>Monthly performance check</span>
                    </li>
                  </ul>
                </div>
                <button
                  onClick={onOpenPackageFinder}
                  className="oks-btn-teal-hover w-full py-2.5 rounded bg-[#F0EDED] hover:bg-[#0F766E] hover:text-white text-[#2C2C2C] text-xs font-semibold uppercase tracking-wider cursor-pointer"
                >
                  Request AI Scope
                </button>
              </div>

              {/* AI Tier 2 */}
              <div className="oks-card-hover bg-[#F7F4EE] p-7 rounded-xl border border-[#E67E22] shadow-sm flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[11px] font-semibold text-[#E67E22] uppercase tracking-widest">
                      The Lift
                    </span>
                    <span className="text-[11px] text-[#545454]">3-Week Deploy</span>
                  </div>
                  <h4 className="font-['Playfair_Display'] text-xl font-bold text-[#2C2C2C] mb-2">
                    AI Integration
                  </h4>
                  <p className="text-xs text-[#545454] mb-4">
                    Best for growing businesses needing to automate lead qualification and internal workflows.
                  </p>
                  <div className="font-['Playfair_Display'] text-xl font-bold text-[#E67E22] mb-5">
                    {formatPrice(290000, 1350)}
                  </div>
                  <ul className="space-y-2.5 text-xs text-[#2C2C2C]">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E67E22]"></span>
                      <span>Custom AI assistant development with persona matching</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E67E22]"></span>
                      <span>CRM integration (HubSpot, Salesforce, or custom)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E67E22]"></span>
                      <span>Automated lead qualification &amp; booking logic</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E67E22]"></span>
                      <span>Internal workflow automation; 2 revision rounds</span>
                    </li>
                  </ul>
                </div>
                <button
                  onClick={onOpenPackageFinder}
                  className="oks-btn-hover w-full py-2.5 rounded bg-[#E67E22] hover:bg-[#CF6D17] text-white text-xs font-semibold uppercase tracking-wider cursor-pointer shadow-sm"
                >
                  Request AI Scope
                </button>
              </div>

              {/* AI Tier 3 */}
              <div className="oks-card-hover bg-white p-7 rounded-xl border border-[#2C2C2C]/10 shadow-sm flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[11px] font-semibold text-[#0F766E] uppercase tracking-widest">
                      The Alpha
                    </span>
                    <span className="text-[11px] text-[#545454]">Monthly Retained</span>
                  </div>
                  <h4 className="font-['Playfair_Display'] text-xl font-bold text-[#2C2C2C] mb-2">
                    AI Ecosystem
                  </h4>
                  <p className="text-xs text-[#545454] mb-4">
                    Best for established companies requiring comprehensive AI integration across sales, support, and operations.
                  </p>
                  <div className="font-['Playfair_Display'] text-xl font-bold text-[#0F766E] mb-5">
                    {formatPrice(450000, 2100, ' / mo')}
                  </div>
                  <ul className="space-y-2.5 text-xs text-[#2C2C2C]">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E]"></span>
                      <span>Multi-channel AI deployment (Web, WhatsApp, Slack)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E]"></span>
                      <span>Advanced custom training on proprietary knowledge</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E]"></span>
                      <span>API integrations with ERP &amp; databases</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E]"></span>
                      <span>Ongoing prompt optimization &amp; quarterly strategy review</span>
                    </li>
                  </ul>
                </div>
                <button
                  onClick={onOpenPackageFinder}
                  className="oks-btn-teal-hover w-full py-2.5 rounded bg-[#F0EDED] hover:bg-[#0F766E] hover:text-white text-[#2C2C2C] text-xs font-semibold uppercase tracking-wider cursor-pointer"
                >
                  Request AI Scope
                </button>
              </div>
            </div>
          </div>

          {/* Practice 3: E-COMMERCE STORE SOLUTIONS (SECTION 5.9) */}
          <div id="ecom-packages" className="scroll-mt-24">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-10 h-10 rounded bg-[#0F766E] text-white flex items-center justify-center font-bold text-base">
                C
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[#2C2C2C]">
                    E-Commerce Store Solutions Packages
                  </h3>
                  <span className="px-2 py-0.5 rounded bg-[#E67E22] text-white text-[10px] font-bold uppercase">
                    NEW SERVICE
                  </span>
                </div>
                <p className="text-xs text-[#545454]">
                  Digital storefronts built to convert visitors into loyal customers (Section 5.9).
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* E-Com Tier 1 */}
              <div className="oks-card-hover bg-white p-7 rounded-xl border border-[#2C2C2C]/10 shadow-sm flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[11px] font-semibold text-[#0F766E] uppercase tracking-widest">
                      Foundations
                    </span>
                    <span className="text-[11px] text-[#545454]">4-Week Launch</span>
                  </div>
                  <h4 className="font-['Playfair_Display'] text-xl font-bold text-[#2C2C2C] mb-2">
                    E-Commerce Launch
                  </h4>
                  <p className="text-xs text-[#545454] mb-4">
                    Best for brands ready to launch their first refined digital storefront.
                  </p>
                  <div className="font-['Playfair_Display'] text-xl font-bold text-[#0F766E] mb-5">
                    {formatPrice(280000, 1300)}
                  </div>
                  <ul className="space-y-2.5 text-xs text-[#2C2C2C]">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E]"></span>
                      <span>Platform setup (Shopify or WooCommerce)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E]"></span>
                      <span>Custom theme design and brand styling</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E]"></span>
                      <span>Up to 10 product uploads with SEO copy</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E]"></span>
                      <span>Payment gateway integration &amp; basic SEO</span>
                    </li>
                  </ul>
                </div>
                <button
                  onClick={onOpenPackageFinder}
                  className="oks-btn-teal-hover w-full py-2.5 rounded bg-[#F0EDED] hover:bg-[#0F766E] hover:text-white text-[#2C2C2C] text-xs font-semibold uppercase tracking-wider cursor-pointer"
                >
                  Plan My Store
                </button>
              </div>

              {/* E-Com Tier 2 */}
              <div className="oks-card-hover bg-[#F7F4EE] p-7 rounded-xl border border-[#E67E22] shadow-sm flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[11px] font-semibold text-[#E67E22] uppercase tracking-widest">
                      Momentum
                    </span>
                    <span className="text-[11px] text-[#545454]">6-Week Launch</span>
                  </div>
                  <h4 className="font-['Playfair_Display'] text-xl font-bold text-[#2C2C2C] mb-2">
                    E-Commerce Growth
                  </h4>
                  <p className="text-xs text-[#545454] mb-4">
                    Best for existing stores needing a UX refresh, better conversion rates, and scaled product catalogs.
                  </p>
                  <div className="font-['Playfair_Display'] text-xl font-bold text-[#E67E22] mb-5">
                    {formatPrice(480000, 2250)}
                  </div>
                  <ul className="space-y-2.5 text-xs text-[#2C2C2C]">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E67E22]"></span>
                      <span>Everything in Foundations</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E67E22]"></span>
                      <span>Advanced UX/UI bespoke design system</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E67E22]"></span>
                      <span>Up to 50 product uploads &amp; collection architecture</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E67E22]"></span>
                      <span>Abandoned cart setup &amp; email marketing integration</span>
                    </li>
                  </ul>
                </div>
                <button
                  onClick={onOpenPackageFinder}
                  className="oks-btn-hover w-full py-2.5 rounded bg-[#E67E22] hover:bg-[#CF6D17] text-white text-xs font-semibold uppercase tracking-wider cursor-pointer shadow-sm"
                >
                  Plan My Store
                </button>
              </div>

              {/* E-Com Tier 3 */}
              <div className="oks-card-hover bg-white p-7 rounded-xl border border-[#2C2C2C]/10 shadow-sm flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[11px] font-semibold text-[#0F766E] uppercase tracking-widest">
                      Horizon
                    </span>
                    <span className="text-[11px] text-[#545454]">8-Week Launch</span>
                  </div>
                  <h4 className="font-['Playfair_Display'] text-xl font-bold text-[#2C2C2C] mb-2">
                    E-Commerce Scale
                  </h4>
                  <p className="text-xs text-[#545454] mb-4">
                    Best for high-volume brands requiring custom functionality, multi-currency, and advanced integrations.
                  </p>
                  <div className="font-['Playfair_Display'] text-xl font-bold text-[#0F766E] mb-5">
                    {formatPrice(850000, 3950)}
                  </div>
                  <ul className="space-y-2.5 text-xs text-[#2C2C2C]">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E]"></span>
                      <span>Everything in Momentum</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E]"></span>
                      <span>Custom feature development &amp; tailored micro-interactions</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E]"></span>
                      <span>ERP &amp; inventory management integration</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E]"></span>
                      <span>Multi-currency / language setup &amp; ongoing monthly maintenance / CRO</span>
                    </li>
                  </ul>
                </div>
                <button
                  onClick={onOpenPackageFinder}
                  className="oks-btn-teal-hover w-full py-2.5 rounded bg-[#F0EDED] hover:bg-[#0F766E] hover:text-white text-[#2C2C2C] text-xs font-semibold uppercase tracking-wider cursor-pointer"
                >
                  Plan My Store
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPARATIVE SPECIFICATION TABLE */}
      <section className="w-full bg-[#F7F4EE] py-20 px-6 lg:px-12 border-b border-[#2C2C2C]/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#0F766E] block mb-2">
              Deliverable Limits &amp; SLA
            </span>
            <h2 className="font-['Playfair_Display'] text-3xl font-bold text-[#2C2C2C]">
              Engagement Comparison Matrix
            </h2>
          </div>

          <div className="overflow-x-auto bg-white rounded-xl border border-[#2C2C2C]/10 shadow-sm">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#2C2C2C]/10 bg-[#FCF9F8]">
                  <th className="p-4 font-semibold text-[#545454] uppercase tracking-wider">
                    Feature &amp; Policy
                  </th>
                  <th className="p-4 font-semibold text-[#2C2C2C] uppercase tracking-wider">
                    Focused Project
                  </th>
                  <th className="p-4 font-semibold text-[#E67E22] uppercase tracking-wider bg-[#FDF2E9]/40">
                    Monthly Retainer
                  </th>
                  <th className="p-4 font-semibold text-[#0F766E] uppercase tracking-wider">
                    Skyward Partner
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2C2C2C]/5 text-[#2C2C2C]">
                <tr>
                  <td className="p-4 font-medium text-[#545454]">Active Streams</td>
                  <td className="p-4">1 Concurrent Project</td>
                  <td className="p-4 bg-[#FDF2E9]/20 font-semibold text-[#E67E22]">2 Parallel Streams</td>
                  <td className="p-4">Unlimited Parallel Workflows</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#545454]">Revision Protocol</td>
                  <td className="p-4">2 Structured Rounds</td>
                  <td className="p-4 bg-[#FDF2E9]/20">Continuous Sprint Iterations</td>
                  <td className="p-4">Continuous Real-time Steering</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#545454]">Communication Channel</td>
                  <td className="p-4">Asynchronous Portal + Checkpoints</td>
                  <td className="p-4 bg-[#FDF2E9]/20 font-semibold text-[#E67E22]">Private Slack + Weekly Sync</td>
                  <td className="p-4">Direct Partner Slack + Daily Standups</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#545454]">Turnaround Time SLA</td>
                  <td className="p-4">Agreed Milestone Dates</td>
                  <td className="p-4 bg-[#FDF2E9]/20">48 - 72 Business Hours</td>
                  <td className="p-4">24-Hour Emergency Priority</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#545454]">Executive Reporting</td>
                  <td className="p-4">Project Handover Briefing</td>
                  <td className="p-4 bg-[#FDF2E9]/20">Monthly Strategic Analytics</td>
                  <td className="p-4">Quarterly Boardroom Briefing</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#545454]">Commercial Terms</td>
                  <td className="p-4">50% Advance / 50% Launch</td>
                  <td className="p-4 bg-[#FDF2E9]/20 font-semibold text-[#E67E22]">Billed Monthly Net-0</td>
                  <td className="p-4">Quarterly Advance Retainer</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20 text-center space-y-4">
        <h3 className="font-['Playfair_Display'] text-2xl sm:text-3xl font-bold text-[#2C2C2C]">
          Unsure which path matches your current milestone?
        </h3>
        <p className="text-xs sm:text-sm text-[#545454] max-w-md mx-auto">
          Complete the five-minute Package Finder. We’ll calculate the closest-fit structure based on your commercial objectives and budget.
        </p>
        <div className="pt-2">
          <button
            onClick={onOpenPackageFinder}
            className="oks-btn-hover px-8 py-3.5 rounded bg-[#E67E22] hover:bg-[#CF6D17] text-white text-xs font-semibold uppercase tracking-wider shadow-sm cursor-pointer"
          >
            Launch Package Finder
          </button>
        </div>
      </section>
    </div>
  );
};
