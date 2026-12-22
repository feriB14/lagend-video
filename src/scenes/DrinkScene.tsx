import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

const GOLD = "#c9a96e";

export const DrinkScene: React.FC = () => {
  const frame = useCurrentFrame();
  const tilt = Math.sin(frame * 0.12) * 4;
  const steam = (frame * 0.5) % 60;
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" style={{ width: "100%", height: "100%" }}>
        <defs>
          <radialGradient id="skyDrink" cx="50%" cy="40%" r="80%">
            <stop offset="0%" stopColor="#2a1f35" />
            <stop offset="100%" stopColor="#07070f" />
          </radialGradient>
        </defs>
        <rect width="1080" height="1920" fill="url(#skyDrink)" />
        {/* meja */}
        <rect x="180" y="1300" width="720" height="40" fill="#0b0b18" />
        <rect x="240" y="1340" width="40" height="300" fill="#0b0b18" />
        <rect x="800" y="1340" width="40" height="300" fill="#0b0b18" />
        {/* gelas */}
        <g transform={`rotate(${tilt}, 540, 1280)`}>
          <path d="M470,1040 L610,1040 L580,1300 L500,1300 Z" fill="#15102a" stroke={GOLD} strokeWidth="3" />
          <path d="M490,1080 L590,1080 L570,1280 L510,1280 Z" fill={GOLD} opacity="0.35" />
        </g>
        {/* uap */}
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            d={`M${500 + i * 40},1020 Q${510 + i * 40},${980 - steam} ${500 + i * 40},${940 - steam}`}
            stroke={GOLD}
            strokeWidth="2"
            fill="none"
            opacity={0.4 - i * 0.1}
          />
        ))}
        {/* cahaya lilin */}
        <circle cx="300" cy="1240" r="60" fill={GOLD} opacity="0.15" />
        <rect x="292" y="1200" width="16" height="100" fill="#2a1f35" />
        <ellipse cx="300" cy="1190" rx="8" ry="16" fill={GOLD} opacity="0.9" />
      </svg>
    </AbsoluteFill>
  );
};
