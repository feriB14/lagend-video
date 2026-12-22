import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

const GOLD = "#c9a96e";

export const PalaceScene: React.FC = () => {
  const frame = useCurrentFrame();
  const flagWave = Math.sin(frame * 0.15) * 6;
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" style={{ width: "100%", height: "100%" }}>
        <defs>
          <radialGradient id="skyPalace" cx="50%" cy="35%" r="80%">
            <stop offset="0%" stopColor="#2b1a3d" />
            <stop offset="100%" stopColor="#06060f" />
          </radialGradient>
        </defs>
        <rect width="1080" height="1920" fill="url(#skyPalace)" />
        {/* bulan sabit */}
        <circle cx="260" cy="420" r="70" fill={GOLD} opacity="0.35" />
        <circle cx="290" cy="410" r="70" fill="#2b1a3d" />
        {/* dinding istana */}
        <rect x="120" y="1180" width="840" height="360" fill="#07070f" />
        {/* menara kiri dan kanan */}
        {[220, 860].map((x, i) => (
          <g key={i}>
            <rect x={x - 40} y="920" width="80" height="260" fill="#0b0b18" />
            <polygon points={`${x - 55},920 ${x},820 ${x + 55},920`} fill="#0b0b18" />
            <line x1={x} y1="820" x2={x} y2="760" stroke={GOLD} strokeWidth="3" opacity="0.7" />
            <path
              d={`M${x},760 Q${x + 20 + flagWave},745 ${x + 45},755 L${x},770 Z`}
              fill={GOLD}
              opacity="0.8"
            />
          </g>
        ))}
        {/* kubah tengah */}
        <rect x="420" y="1000" width="240" height="180" fill="#0b0b18" />
        <path d="M420,1000 Q540,860 660,1000 Z" fill="#0b0b18" />
        <circle cx="540" cy="880" r="14" fill={GOLD} opacity="0.8" />
        {/* gerbang */}
        <path d="M480,1540 L480,1400 Q540,1340 600,1400 L600,1540 Z" fill="#1a1230" />
        <line x1="540" y1="1340" x2="540" y2="1540" stroke={GOLD} strokeWidth="2" opacity="0.5" />
        {/* anak tangga */}
        {[0, 1, 2].map((i) => (
          <rect
            key={i}
            x={440 - i * 30}
            y={1540 + i * 30}
            width={200 + i * 60}
            height="30"
            fill="#0b0b18"
          />
        ))}
      </svg>
    </AbsoluteFill>
  );
};
