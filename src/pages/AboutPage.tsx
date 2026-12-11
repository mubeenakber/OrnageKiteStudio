import React from 'react';
import { TEAM_MEMBERS } from '../data/content';

interface AboutPageProps {
  onOpenPackageFinder: () => void;
  onNavigateToWork?: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onOpenPackageFinder,
  onNavigateToWork,
}) => {
  return (
    <div className="w-full flex flex-col bg-transparent">
      {/* SECTION 1: CENTERED HEADER matching Packages Page */}
      <section id="about-philosophy" className="relative w-full bg-[#FCF9F8]/65 py-16 md:py-24 px-6 lg:px-12 border-b border-[#2C2C2C]/10 scroll-mt-24">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#E6F2F0] text-[#0F766E] text-xs font-semibold uppercase tracking-[0.2em] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E67E22]"></span>
            Who We Are &amp; How We Think
          </div>

          {/* Headline (Alpha copy) */}
          <h1 className="font-['Playfair_Display'] text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2C2C2C] max-w-4xl tracking-tight mb-6 leading-[1.1]">
            Engineered to Outplay.<br className="hidden sm:inline" />
            <span className="italic text-[#0F766E] font-normal">Designed to Lead.</span>
          </h1>

          {/* Concise Lead Paragraph */}
          <p className="text-sm sm:text-base text-[#545454] max-w-2xl leading-relaxed mb-8">
            Orange Kite Studio is a focused team of strategists, designers, filmmakers, and AI builders. We build clear brands, fast websites, and sharp campaigns that help our clients lead their market.
          </p>

          {/* Signature Metric Highlight */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#545454] mb-12">
            <span className="inline-flex items-center gap-1.5 text-[#0F766E] font-medium">
              <span className="material-symbols-outlined text-base">verified</span>
              Custom Strategy
            </span>
            <span className="text-[#2C2C2C]/20">•</span>
            <span className="inline-flex items-center gap-1.5 text-[#E67E22] font-medium">
              <span className="material-symbols-outlined text-base">bolt</span>
              Fast Turnaround
            </span>
            <span className="text-[#2C2C2C]/20">•</span>
            <span className="inline-flex items-center gap-1.5 text-[#2C2C2C] font-medium">
              <span className="material-symbols-outlined text-base">shield</span>
              Direct Partner Access
            </span>
          </div>

          {/* Credibility Bar / Fact Strip */}
          <div className="w-full max-w-5xl rounded-xl bg-[#F0EDED] p-6 lg:p-8 shadow-sm border border-[#2C2C2C]/5">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 items-center divide-y md:divide-y-0 md:divide-x divide-[#2C2C2C]/10 text-center">
              <div className="flex flex-col gap-1">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[#545454]">
                  Founded
                </span>
                <span className="font-['Playfair_Display'] text-2xl sm:text-3xl font-bold text-[#2C2C2C]">
                  2021
                </span>
                <span className="text-xs text-[#545454]">Lahore Studio HQ</span>
              </div>

              <div className="flex flex-col gap-1 pt-4 md:pt-0 md:pl-6">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[#545454]">
                  Our Standard
                </span>
                <span className="font-['Playfair_Display'] text-2xl sm:text-3xl font-bold text-[#0F766E]">
                  Play to Lead.
                </span>
                <span className="text-xs text-[#545454]">Market Command</span>
              </div>

              <div className="flex flex-col gap-1 pt-4 md:pt-0 md:pl-6">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[#545454]">
                  Reach
                </span>
                <span className="font-['Playfair_Display'] text-2xl sm:text-3xl font-bold text-[#E67E22]">
                  14+ Markets
                </span>
                <span className="text-xs text-[#545454]">Global Clients</span>
              </div>

              <div className="flex flex-col gap-1 pt-4 md:pt-0 md:pl-6">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[#545454]">
                  Structure
                </span>
                <span className="font-['Playfair_Display'] text-2xl sm:text-3xl font-bold text-[#2C2C2C]">
                  Partner-Led
                </span>
                <span className="text-xs text-[#545454]">No Middle Layers</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE DUAL ORIGIN STORY */}
      <section id="about-origin" className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24 scroll-mt-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: The Central Metaphor */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E67E22] block">
                Our Roots
              </span>
              <h2 className="font-['Playfair_Display'] text-3xl font-bold text-[#2C2C2C]">
                The Orange and The Kite.
              </h2>
              <p className="text-sm text-[#545454] leading-relaxed">
                Our name brings together two things we grew up with: deep roots on the ground and the drive to fly high.
              </p>
            </div>

            {/* Feature 1: The Orange */}
            <div className="oks-card-hover p-6 sm:p-8 rounded-xl bg-white shadow-sm border border-[#2C2C2C]/10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-[#FDF2E9] flex items-center justify-center shrink-0 text-[#E67E22]">
                  <span className="material-symbols-outlined text-2xl">eco</span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <h3 className="font-['Playfair_Display'] text-lg font-bold text-[#2C2C2C]">
                      The Orange
                    </h3>
                    <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#F0EDED] text-[#545454] font-medium">
                      Grounded Roots
                    </span>
                  </div>
                  <p className="text-xs text-[#545454] leading-relaxed">
                    Inspired by the citrus orchards of Sargodha, the orange stands for warmth, honesty, and steady energy. We keep our feet on the ground and base every decision on real business facts.
                  </p>
                </div>
              </div>
            </div>

            {/* Feature 2: The Kite */}
            <div className="oks-card-hover p-6 sm:p-8 rounded-xl bg-white shadow-sm border border-[#2C2C2C]/10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-[#E6F2F0] flex items-center justify-center shrink-0 text-[#0F766E]">
                  <span className="material-symbols-outlined text-2xl">flight_takeoff</span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <h3 className="font-['Playfair_Display'] text-lg font-bold text-[#2C2C2C]">
                      The Kite
                    </h3>
                    <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#E6F2F0] text-[#0F766E] font-medium">
                      Rise Above
                    </span>
                  </div>
                  <p className="text-xs text-[#545454] leading-relaxed">
                    The kite stands for sharp aim, ambition, and standing out in crowded skies. Blending in gets ignored—so we craft brands built to lead.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Card */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-xl bg-[#E8DCCB] aspect-[4/5] max-h-[600px] w-full">
              <img
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700 ease-out"
                alt="Orange Kite Studio desk"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAERZctgyH0wtcIBvGkVuovwcpaV5LQRdAgiEDkj59PlKQcuYi-EfPWteYZISl7a9zbRsKu02Fo7EqWus8BNOJ8ISISvmzTO0hHUfZ6ZIxu98eVrgNHRcnQ7osJrME4JgL4l-5iSuF5vt_u7w-KWr4H2kiHn9GFFRgK0ptEImp5vzwrAlMndLSlgd9mJmG62UNlR4FS_Ckc-AMq-_zlmfIgIB3sza1gXoa7_mPZ93g"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C2C2C]/90 via-[#2C2C2C]/30 to-transparent"></div>
              <div className="absolute bottom-0 inset-x-0 p-8 text-white space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-white/20 backdrop-blur-md text-white text-[11px] font-semibold tracking-widest uppercase">
                  <span className="material-symbols-outlined text-sm">straighten</span>
                  Craft &amp; Discipline
                </div>
                <blockquote className="font-['Playfair_Display'] text-lg sm:text-xl italic font-normal leading-snug">
                  “A kite with an edge—built with care, driven by clear purpose.”
                </blockquote>
                <p className="text-xs text-white/75 font-light">
                  Every design, film, and website we ship has a clear job to do for your business.
                </p>
              </div>
            </div>
            <div className="hidden sm:flex absolute -bottom-6 -right-6 bg-[#0F766E] text-white p-6 rounded-xl shadow-lg max-w-[220px] flex-col gap-1.5 border border-white/10">
              <span className="text-[10px] tracking-widest uppercase text-[#E8DCCB] font-semibold">
                Studio Standard
              </span>
              <p className="font-['Playfair_Display'] text-base font-bold leading-tight">
                100% Signal.<br />
                <span className="text-[#E67E22]">Zero Noise.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: OPERATING PRINCIPLES */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24 border-t border-[#2C2C2C]/10 w-full">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F766E] block">
              How We Work
            </span>
            <h2 className="font-['Playfair_Display'] text-3xl font-bold text-[#2C2C2C]">
              Smart Creative. Grounded Execution.
            </h2>
            <p className="text-sm text-[#545454]">
              Four simple rules guide every project we take on and protect your results.
            </p>
          </div>
          <div className="hidden lg:block text-xs text-[#545454] uppercase tracking-widest pb-2 font-mono">
            Rules [01 - 04]
          </div>
        </div>

        {/* 4 Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="oks-card-hover group relative rounded-xl bg-white p-8 lg:p-10 shadow-sm flex flex-col justify-between border border-[#2C2C2C]/10">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-['Playfair_Display'] text-2xl font-bold text-[#2C2C2C]/30 group-hover:text-[#0F766E] transition-colors">
                  01
                </span>
                <div className="w-10 h-10 rounded-full bg-[#E6F2F0] flex items-center justify-center text-[#0F766E]">
                  <span className="material-symbols-outlined text-xl">psychology</span>
                </div>
              </div>
              <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#2C2C2C] mb-3">
                Think Before Designing
              </h3>
              <p className="text-xs sm:text-sm text-[#545454] leading-relaxed">
                We don’t chase short-lived design fads. Every page, logo, and video starts with clear positioning so your brand wins more trust and better margins.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-[#2C2C2C]/5 flex items-center gap-2 text-[#0F766E] text-xs uppercase tracking-wider font-semibold">
              <span>Strategy First</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </div>
          </div>

          <div className="oks-card-hover group relative rounded-xl bg-white p-8 lg:p-10 shadow-sm flex flex-col justify-between border border-[#2C2C2C]/10">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-['Playfair_Display'] text-2xl font-bold text-[#2C2C2C]/30 group-hover:text-[#E67E22] transition-colors">
                  02
                </span>
                <div className="w-10 h-10 rounded-full bg-[#FDF2E9] flex items-center justify-center text-[#E67E22]">
                  <span className="material-symbols-outlined text-xl">balance</span>
                </div>
              </div>
              <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#2C2C2C] mb-3">
                Calm Under Pressure
              </h3>
              <p className="text-xs sm:text-sm text-[#545454] leading-relaxed">
                Tight deadlines shouldn’t mean messy work. Clear briefs, structured checkpoints, and one main point of contact keep launches smooth and on time.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-[#2C2C2C]/5 flex items-center gap-2 text-[#E67E22] text-xs uppercase tracking-wider font-semibold">
              <span>Clean Milestones</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </div>
          </div>

          <div className="oks-card-hover group relative rounded-xl bg-white p-8 lg:p-10 shadow-sm flex flex-col justify-between border border-[#2C2C2C]/10">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-['Playfair_Display'] text-2xl font-bold text-[#2C2C2C]/30 group-hover:text-[#0F766E] transition-colors">
                  03
                </span>
                <div className="w-10 h-10 rounded-full bg-[#E6F2F0] flex items-center justify-center text-[#0F766E]">
                  <span className="material-symbols-outlined text-xl">trophy</span>
                </div>
              </div>
              <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#2C2C2C] mb-3">
                Play to Lead
              </h3>
              <p className="text-xs sm:text-sm text-[#545454] leading-relaxed">
                We don’t make noise with empty claims—we let stronger leads, loyal customers, and sharp brand presence prove the work.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-[#2C2C2C]/5 flex items-center gap-2 text-[#0F766E] text-xs uppercase tracking-wider font-semibold">
              <span>Market Leadership</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </div>
          </div>

          <div className="oks-card-hover group relative rounded-xl bg-white p-8 lg:p-10 shadow-sm flex flex-col justify-between border border-[#2C2C2C]/10">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-['Playfair_Display'] text-2xl font-bold text-[#2C2C2C]/30 group-hover:text-[#E67E22] transition-colors">
                  04
                </span>
                <div className="w-10 h-10 rounded-full bg-[#FDF2E9] flex items-center justify-center text-[#E67E22]">
                  <span className="material-symbols-outlined text-xl">tune</span>
                </div>
              </div>
              <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#2C2C2C] mb-3">
                Clear Boundaries
              </h3>
              <p className="text-xs sm:text-sm text-[#545454] leading-relaxed">
                Clear deliverables, honest pricing, and firm dates agreed up front. No surprise bills, no wasted time, and complete respect for your budget.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-[#2C2C2C]/5 flex items-center gap-2 text-[#E67E22] text-xs uppercase tracking-wider font-semibold">
              <span>Fixed Scope &amp; Delivery</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: LEADERSHIP & STRATEGIC CORE */}
      <section id="about-leadership" className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24 border-t border-[#2C2C2C]/10 scroll-mt-24 w-full">
        <div className="max-w-3xl space-y-3 mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F766E] block">
            Leadership Team
          </span>
          <h2 className="font-['Playfair_Display'] text-3xl font-bold text-[#2C2C2C]">
            Work Directly With the Leaders.
          </h2>
          <p className="text-sm text-[#545454] leading-relaxed">
            Your project is never passed down to junior trainees. Senior partners stay hands-on across strategy, design, video, and AI buildout.
          </p>
        </div>

        {/* 4 Leaders Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TEAM_MEMBERS.map((leader) => (
            <div key={leader.name} className="flex flex-col space-y-4 group">
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-[#E8DCCB] shadow-sm">
                <img
                  className="w-full h-full object-cover filter grayscale contrast-105 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500 ease-out"
                  alt={`${leader.name} - ${leader.role}`}
                  src={leader.imageUrl}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C2C2C]/80 via-transparent to-transparent opacity-80 group-hover:opacity-40 transition-opacity"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[11px] tracking-widest uppercase text-[#E67E22] font-semibold block">
                    {leader.discipline}
                  </span>
                  <span className="font-['Playfair_Display'] text-lg font-bold">
                    {leader.name}
                  </span>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-wider text-[#0F766E] font-semibold">
                  {leader.role}
                </p>
                <p className="text-xs text-[#545454] leading-relaxed">
                  {leader.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 5: STUDIO PRESENCE & OPERATIONAL SUPERIORITY (BEIGE STATS BOXES AT BOTTOM) */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24 border-t border-[#2C2C2C]/10 w-full">
        <div className="rounded-2xl bg-[#E8DCCB] p-8 lg:p-16 shadow-sm border border-[#2C2C2C]/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F766E] block">
                  Where We Work
                </span>
                <h2 className="font-['Playfair_Display'] text-3xl font-bold text-[#2C2C2C]">
                  Focused Craft. Real Accountability.
                </h2>
                <p className="text-sm text-[#545454] leading-relaxed max-w-xl">
                  From our studio in Lahore to our roots in Sargodha, we work closely in person and serve growth-focused clients around the world.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-6 rounded-xl bg-white shadow-sm flex flex-col justify-between space-y-3 border border-[#2C2C2C]/5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] uppercase tracking-widest text-[#545454] font-semibold">
                      Speed Standard
                    </span>
                    <span className="material-symbols-outlined text-[#0F766E] text-xl">speed</span>
                  </div>
                  <div>
                    <span className="font-['Playfair_Display'] text-3xl font-bold text-[#0F766E] block leading-none mb-1">
                      95+
                    </span>
                    <span className="text-xs text-[#545454] font-medium">Google PageSpeed Target</span>
                  </div>
                </div>

                <div className="p-6 rounded-xl bg-white shadow-sm flex flex-col justify-between space-y-3 border border-[#2C2C2C]/5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] uppercase tracking-widest text-[#545454] font-semibold">
                      Home Roots
                    </span>
                    <span className="material-symbols-outlined text-[#E67E22] text-xl">nature</span>
                  </div>
                  <div>
                    <span className="font-['Playfair_Display'] text-2xl font-bold text-[#2C2C2C] block mb-1">
                      Sargodha
                    </span>
                    <span className="text-xs text-[#545454]">Origin &amp; Grounding</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="p-8 sm:p-10 rounded-2xl bg-white shadow-md space-y-6 relative overflow-hidden border border-[#2C2C2C]/10">
                <div className="space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#545454] block">
                    Operational Superiority
                  </span>
                  <h3 className="font-['Playfair_Display'] text-2xl sm:text-3xl font-bold text-[#0F766E]">
                    Play to Lead.
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#E67E22]">
                    Market Command
                  </p>
                </div>
                <div className="w-12 h-0.5 bg-[#E8DCCB]"></div>
                <p className="text-xs sm:text-sm text-[#545454] leading-relaxed">
                  We bring our best thinking to help our clients lead their category through clear strategy, sharp craft, and reliable delivery.
                </p>
                <div className="pt-2 flex items-center gap-2 text-[#0F766E] text-xs uppercase tracking-wider font-semibold">
                  <span className="material-symbols-outlined text-base">verified</span>
                  <span>Built to Lead</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: CLIENT PHILOSOPHY PULL-QUOTE */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-20 w-full">
        <div className="relative rounded-2xl bg-[#0F766E] p-10 lg:p-20 text-white shadow-xl overflow-hidden">
          <div className="absolute -right-12 -bottom-16 w-80 h-80 opacity-10 pointer-events-none">
            <svg className="w-full h-full" fill="currentColor" viewBox="0 0 100 100">
              <polygon points="50,5 95,50 50,95 5,50"></polygon>
            </svg>
          </div>
          <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
            <div className="w-12 h-12 mx-auto rounded-full bg-[#0A4E49] flex items-center justify-center text-[#E67E22]">
              <span className="material-symbols-outlined text-2xl">format_quote</span>
            </div>
            <blockquote className="font-['Playfair_Display'] text-2xl sm:text-3xl lg:text-4xl italic font-normal tracking-tight leading-snug">
              “The goal is not to shout the loudest. It is to speak with such clear focus, quality, and steady confidence that your market naturally listens.”
            </blockquote>
            <div className="space-y-1">
              <div className="font-['Playfair_Display'] text-lg font-bold tracking-wide text-[#E8DCCB]">
                Mati Baloch
              </div>
              <div className="text-xs uppercase tracking-[0.2em] text-white/80">
                Founder &amp; Strategy Lead
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: FINAL CALL TO ACTION */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pt-12 pb-24 lg:pb-32 w-full">
        <div className="rounded-2xl bg-white p-10 lg:p-16 shadow-md text-center max-w-4xl mx-auto space-y-8 border border-[#2C2C2C]/10">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#E67E22]"></span>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#545454]">
                Next Steps
              </span>
            </div>
            <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl font-bold text-[#2C2C2C]">
              Ready to find your edge?
            </h2>
            <p className="text-sm text-[#545454] max-w-xl mx-auto leading-relaxed">
              Let’s put together a clear brand, web, and growth plan built to move your business forward.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={onOpenPackageFinder}
              className="oks-btn-hover w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded bg-[#E67E22] text-white text-xs font-semibold uppercase tracking-wider shadow-md hover:bg-[#CF6D17] cursor-pointer"
            >
              <span>Start a Project</span>
              <span className="material-symbols-outlined text-base ml-2">arrow_forward</span>
            </button>
            {onNavigateToWork && (
              <button
                onClick={onNavigateToWork}
                className="oks-btn-teal-hover w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded bg-[#F0EDED] text-[#2C2C2C] text-xs font-semibold uppercase tracking-wider hover:bg-[#0F766E] hover:text-white cursor-pointer"
              >
                Explore Our Work
              </button>
            )}
          </div>

          {/* Location & Direct Email Reassurance */}
          <div className="pt-6 text-[#545454] text-xs flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-[#2C2C2C]/5">
            <a
              href="mailto:studio@okites.com"
              className="flex items-center gap-1.5 font-semibold text-[#0F766E] hover:text-[#E67E22] transition-colors"
            >
              <span className="material-symbols-outlined text-base">mail</span>
              studio@okites.com
            </a>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-base text-[#0F766E]">apartment</span>
              Lahore Studio HQ
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-base text-[#0F766E]">verified_user</span>
              NDA Protected
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
