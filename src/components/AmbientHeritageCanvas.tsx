import React from 'react';

const KiteGlyph: React.FC<{
  color: string;
  accentColor?: string;
  className?: string;
}> = ({ color, accentColor = '#0F766E', className = 'w-24 h-32' }) => (
  <svg
    viewBox="0 0 120 165"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Diamond kite body */}
    <polygon
      points="60,8 104,52 60,112 16,52"
      fill={color}
      fillOpacity="0.16"
      stroke={color}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* Inner facet */}
    <polygon
      points="60,8 104,52 60,52"
      fill={accentColor}
      fillOpacity="0.12"
    />
    {/* Spars */}
    <line x1="60" y1="8" x2="60" y2="112" stroke={color} strokeWidth="1.4" strokeDasharray="3 3" />
    <path d="M16 52 Q60 40 104 52" stroke={color} strokeWidth="1.4" fill="none" />
    {/* Center bridle knot */}
    <circle cx="60" cy="49" r="3" fill={accentColor} />
    {/* Curved kite tail & bows */}
    <path
      d="M60 112 C48 126, 74 138, 56 160"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      fill="none"
    />
    <polygon points="55,127 63,124 61,132" fill={accentColor} fillOpacity="0.65" />
    <polygon points="64,142 56,146 62,150" fill={color} fillOpacity="0.65" />
  </svg>
);

const OrangeSliceGlyph: React.FC<{
  className?: string;
}> = ({ className = 'w-28 h-28' }) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Outer rind ring */}
    <circle
      cx="60"
      cy="60"
      r="54"
      fill="#E67E22"
      fillOpacity="0.10"
      stroke="#E67E22"
      strokeWidth="2.5"
    />
    {/* Pith ring */}
    <circle
      cx="60"
      cy="60"
      r="46"
      fill="#FDF2E9"
      fillOpacity="0.35"
      stroke="#E67E22"
      strokeWidth="1.2"
      strokeOpacity="0.6"
    />
    {/* 8 citrus segments */}
    {Array.from({ length: 8 }).map((_, i) => {
      const angle = (i * 45 * Math.PI) / 180;
      const nextAngle = ((i * 45 + 36) * Math.PI) / 180;
      const startAngle = ((i * 45 + 4.5) * Math.PI) / 180;
      const rOuter = 42;
      const rInner = 8;

      const x1 = 60 + rInner * Math.cos(startAngle);
      const y1 = 60 + rInner * Math.sin(startAngle);
      const x2 = 60 + rOuter * Math.cos(startAngle);
      const y2 = 60 + rOuter * Math.sin(startAngle);
      const x3 = 60 + rOuter * Math.cos(nextAngle);
      const y3 = 60 + rOuter * Math.sin(nextAngle);
      const x4 = 60 + rInner * Math.cos(nextAngle);
      const y4 = 60 + rInner * Math.sin(nextAngle);

      const d = `M ${x1.toFixed(2)} ${y1.toFixed(2)} L ${x2.toFixed(2)} ${y2.toFixed(2)} A ${rOuter} ${rOuter} 0 0 1 ${x3.toFixed(2)} ${y3.toFixed(2)} L ${x4.toFixed(2)} ${y4.toFixed(2)} A ${rInner} ${rInner} 0 0 0 ${x1.toFixed(2)} ${y1.toFixed(2)} Z`;

      return (
        <path
          key={angle}
          d={d}
          fill="#E67E22"
          fillOpacity="0.24"
          stroke="#E67E22"
          strokeWidth="0.9"
          strokeOpacity="0.55"
        />
      );
    })}
    {/* Center core */}
    <circle cx="60" cy="60" r="4.5" fill="#FDF2E9" stroke="#E67E22" strokeWidth="1.2" />
  </svg>
);

export const AmbientHeritageCanvas: React.FC = () => {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Top-Left Circling Orange Slice */}
      <div className="absolute top-24 left-[3%] opacity-55 animate-citrus-orbit-cw">
        <OrangeSliceGlyph className="w-24 h-24 sm:w-32 sm:h-32 animate-citrus-spin" />
      </div>

      {/* Top-Right Floating Kite (Green) */}
      <div className="absolute top-28 right-[4%] opacity-65 animate-kite-a">
        <KiteGlyph
          color="#15803D"
          accentColor="#0F766E"
          className="w-20 h-28 sm:w-28 sm:h-36"
        />
      </div>

      {/* Mid-Left Floating Kite (Green) */}
      <div className="absolute top-[46%] left-[2%] opacity-55 animate-kite-b">
        <KiteGlyph
          color="#16A34A"
          accentColor="#15803D"
          className="w-16 h-24 sm:w-24 sm:h-32"
        />
      </div>

      {/* Mid-Right Circling Orange Slice */}
      <div className="absolute top-[52%] right-[3%] opacity-55 animate-citrus-orbit-ccw">
        <OrangeSliceGlyph className="w-20 h-20 sm:w-28 sm:h-28 animate-citrus-spin" />
      </div>

      {/* Lower-Left Circling Orange Slice */}
      <div className="hidden md:block absolute bottom-20 left-[7%] opacity-45 animate-citrus-orbit-cw">
        <OrangeSliceGlyph className="w-20 h-20 animate-citrus-spin" />
      </div>

      {/* Lower-Right Floating Kite (Green) */}
      <div className="hidden md:block absolute bottom-24 right-[7%] opacity-60 animate-kite-a">
        <KiteGlyph
          color="#15803D"
          accentColor="#0F766E"
          className="w-20 h-28"
        />
      </div>
    </div>
  );
};
