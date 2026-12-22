import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

const GOLD = "#c9a96e";

export const JourneyScene: React.FC = () => {
  const frame = useCurrentFrame();
  const walk = Math.sin(frame * 0.1) * 10;
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" style={{ width: "100%", height: "100%" }}>
        <defs>
          <linearGradient id="skyJourney" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#241a3a" />
            <stop offset="100%" stopColor="#07070f" />
          </linearGradient>
        </defs>
        <rect width="1080" height="1920" fill="url(#skyJourney)" />
        {/* jalan berkelok */}
        <path
          d="M200,1920 Q400,1600 540,1400 Q700,1200 840,1000"
          stroke={GOLD}
          strokeWidth="40"
          fill="none"
          opacity="0.15"
        />
        {/* tiga musafir berjalan */}
        {[0, 1, 2].map((i) => {
          const x = 380 + i * 110 + walk * (i === 1 ? -1 : 1);
          const y = 1300 - i * 60;
          return (
            <g key={i} transform={`translate(${x},${y})`}>
              <rect x="-25" y="0" width="50" height="180" rx="15" fill="#0b0b18" />
              <circle cx="0" cy="-30" r="30" fill="#0b0b18" />
              <line x1="30" y1="-10" x2="90" y2="120" stroke={GOLD} strokeWidth="4" opacity="0.7" />
            </g>
          );
        })}
        {/* matahari terbenam */}
        <circle cx="820" cy="900" r="90" fill={GOLD} opacity="0.25" />
      </svg>
    </AbsoluteFill>
  );
};
