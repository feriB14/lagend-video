import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

const GOLD = "#c9a96e";

export const BattleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const clash = Math.sin(frame * 0.3) * 8;
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" style={{ width: "100%", height: "100%" }}>
        <defs>
          <radialGradient id="skyBattle" cx="50%" cy="35%" r="80%">
            <stop offset="0%" stopColor="#3a1420" />
            <stop offset="100%" stopColor="#06060f" />
          </radialGradient>
        </defs>
        <rect width="1080" height="1920" fill="url(#skyBattle)" />
        <circle cx="540" cy="500" r="160" fill="#a33" opacity="0.15" />
        <path d="M0,1380 Q540,1300 1080,1380 L1080,1920 L0,1920 Z" fill="#07070f" />
        {/* prajurit kiri */}
        <g transform="translate(-20,0)">
          <rect x="300" y="1020" width="90" height="320" fill="#0b0b18" />
          <circle cx="345" cy="960" r="45" fill="#0b0b18" />
          <line x1="390" y1="1040" x2="500" y2="780" stroke={GOLD} strokeWidth="5" />
          <line x1="300" y1="1040" x2="200" y2="860" stroke="#a33" strokeWidth="6" opacity="0.7" />
        </g>
        {/* prajurit kanan */}
        <g transform="translate(20,0)">
          <rect x="690" y="1020" width="90" height="320" fill="#0b0b18" />
          <circle cx="735" cy="960" r="45" fill="#0b0b18" />
          <line x1="690" y1="1040" x2="580" y2="780" stroke={GOLD} strokeWidth="5" />
          <line x1="780" y1="1040" x2="880" y2="860" stroke="#a33" strokeWidth="6" opacity="0.7" />
        </g>
        {/* percikan benturan */}
        <g transform={`translate(${540 + clash}, 820)`}>
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i / 8) * Math.PI * 2;
            const r = 30 + (frame % 30) * 2;
            return (
              <line
                key={i}
                x1={0}
                y1={0}
                x2={Math.cos(a) * r}
                y2={Math.sin(a) * r}
                stroke={GOLD}
                strokeWidth="2"
                opacity={0.8 - (frame % 30) / 40}
              />
            );
          })}
        </g>
        {/* bendera perang */}
        <line x1="540" y1="700" x2="540" y2="1180" stroke={GOLD} strokeWidth="4" opacity="0.6" />
        <path
          d={`M540,720 Q${620 + clash},700 680,730 L540,760 Z`}
          fill="#a33"
          opacity="0.8"
        />
      </svg>
    </AbsoluteFill>
  );
};
