import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

const GOLD = "#c9a96e";

export const ThroneScene: React.FC = () => {
  const frame = useCurrentFrame();
  const shine = (frame * 2) % 360;
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" style={{ width: "100%", height: "100%" }}>
        <rect width="1080" height="1920" fill="#080812" />
        {/* tiang kiri kanan */}
        {[160, 920].map((x, i) => (
          <rect key={i} x={x - 30} y="300" width="60" height="1300" fill="#15102a" />
        ))}
        {/* singgasana */}
        <rect x="380" y="900" width="320" height="520" fill="#0b0b18" />
        <rect x="420" y="820" width="240" height="80" fill="#15102a" />
        <path d="M380,900 Q540,700 700,900 Z" fill="#15102a" />
        <circle cx="540" cy="760" r="30" fill={GOLD} opacity="0.7" />
        {/* raja duduk */}
        <rect x="480" y="980" width="120" height="300" rx="20" fill="#0b0b18" />
        <circle cx="540" cy="940" r="42" fill="#0b0b18" />
        <path d="M500,920 Q540,880 580,920 Z" fill={GOLD} opacity="0.6" />
        {/* karpet */}
        <polygon points="300,1920 780,1920 660,1420 420,1420" fill="#1a1230" />
        {/* kilau */}
        <g transform={`rotate(${shine}, 540, 1200)`}>
          <line x1="540" y1="1000" x2="540" y2="1400" stroke={GOLD} strokeWidth="2" opacity="0.2" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
