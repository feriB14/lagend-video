import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

const GOLD = "#c9a96e";

export const CoronationScene: React.FC = () => {
  const frame = useCurrentFrame();
  const crownY = 900 + Math.sin(frame * 0.08) * 20;
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" style={{ width: "100%", height: "100%" }}>
        <defs>
          <radialGradient id="skyCoro" cx="50%" cy="35%" r="80%">
            <stop offset="0%" stopColor="#3a2a1a" />
            <stop offset="100%" stopColor="#06060f" />
          </radialGradient>
        </defs>
        <rect width="1080" height="1920" fill="url(#skyCoro)" />
        {/* panggung */}
        <rect x="240" y="1500" width="600" height="40" fill="#15102a" />
        <rect x="300" y="1540" width="480" height="300" fill="#0b0b18" />
        {/* tokoh utama */}
        <rect x="500" y="1200" width="80" height="300" rx="20" fill="#0b0b18" />
        <circle cx="540" cy="1160" r="40" fill="#0b0b18" />
        {/* mahkota turun */}
        <g transform={`translate(0, ${crownY - 900})`}>
          <path
            d="M500,1100 L520,1060 L540,1080 L560,1060 L580,1100 Z"
            fill={GOLD}
          />
          <circle cx="540" cy="1050" r="6" fill={GOLD} />
        </g>
        {/* sinar kemuliaan */}
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          const r1 = 140;
          const r2 = 260 + Math.sin(frame * 0.1 + i) * 20;
          return (
            <line
              key={i}
              x1={540 + Math.cos(a) * r1}
              y1={1150 + Math.sin(a) * r1}
              x2={540 + Math.cos(a) * r2}
              y2={1150 + Math.sin(a) * r2}
              stroke={GOLD}
              strokeWidth="3"
              opacity="0.3"
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
