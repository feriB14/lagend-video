import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

const GOLD = "#c9a96e";

export const HeroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const capeWave = Math.sin(frame * 0.12) * 10;
  const flagWave = Math.sin(frame * 0.18) * 8;
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" style={{ width: "100%", height: "100%" }}>
        <defs>
          <radialGradient id="skyHero" cx="50%" cy="40%" r="80%">
            <stop offset="0%" stopColor="#331d3a" />
            <stop offset="100%" stopColor="#06060f" />
          </radialGradient>
        </defs>
        <rect width="1080" height="1920" fill="url(#skyHero)" />
        {/* matahari terbit */}
        <circle cx="540" cy="1050" r="220" fill={GOLD} opacity="0.12" />
        <circle cx="540" cy="1050" r="140" fill={GOLD} opacity="0.18" />
        {/* tanah */}
        <path d="M0,1320 Q540,1260 1080,1320 L1080,1920 L0,1920 Z" fill="#07070f" />
        {/* jubah */}
        <path
          d={`M470,1320 Q400,1200 ${430 + capeWave},980 L620,980 Q640,1200 610,1320 Z`}
          fill="#0b0b18"
        />
        {/* badan */}
        <rect x="480" y="900" width="120" height="320" rx="30" fill="#0b0b18" />
        {/* kepala */}
        <circle cx="540" cy="840" r="55" fill="#0b0b18" />
        {/* mahatma/sorban */}
        <path d="M485,820 Q540,770 595,820 Z" fill={GOLD} opacity="0.85" />
        {/* tombak */}
        <line x1="650" y1="700" x2="650" y2="1350" stroke={GOLD} strokeWidth="6" opacity="0.8" />
        <polygon points="650,660 635,720 665,720" fill={GOLD} />
        {/* bendera */}
        <path
          d={`M650,720 Q${700 + flagWave},700 ${760 + flagWave},730 L650,760 Z`}
          fill={GOLD}
          opacity="0.85"
        />
        {/* partikel debu */}
        {Array.from({ length: 24 }).map((_, i) => (
          <circle
            key={i}
            cx={(i * 97 + frame * 0.6) % 1080}
            cy={1300 - ((i * 53 + frame * 0.4) % 400)}
            r={1 + (i % 3)}
            fill={GOLD}
            opacity={0.15}
          />
        ))}
      </svg>
    </AbsoluteFill>
  );
};
