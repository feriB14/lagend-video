import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

const GOLD = "#c9a96e";

export const ShipScene: React.FC = () => {
  const frame = useCurrentFrame();
  const rock = Math.sin(frame * 0.08) * 6;
  const waveShift = (frame * 0.5) % 1080;
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" style={{ width: "100%", height: "100%" }}>
        <defs>
          <radialGradient id="skyShip" cx="50%" cy="30%" r="80%">
            <stop offset="0%" stopColor="#221b3f" />
            <stop offset="100%" stopColor="#06060f" />
          </radialGradient>
        </defs>
        <rect width="1080" height="1920" fill="url(#skyShip)" />
        <circle cx="820" cy="460" r="80" fill={GOLD} opacity="0.3" />
        {/* laut */}
        <rect x="0" y="1180" width="1080" height="740" fill="#0a0918" />
        {/* kapal bergoyang */}
        <g transform={`rotate(${rock}, 540, 1150)`}>
          <path d="M360,1150 Q540,1280 720,1150 L680,1100 L400,1100 Z" fill="#0b0b18" />
          <line x1="540" y1="1100" x2="540" y2="820" stroke={GOLD} strokeWidth="4" opacity="0.7" />
          <path d="M540,840 Q680,900 540,1030 Z" fill="#0f0b1c" />
          <path d="M540,860 Q420,910 540,1020 Z" fill="#0c0917" />
          <polygon points="540,800 520,840 560,840" fill={GOLD} opacity="0.8" />
        </g>
        {/* ombak */}
        {[0, 1].map((i) => (
          <path
            key={i}
            d={`M0,${1230 + i * 60} Q270,${1200 + i * 60} 540,${1230 + i * 60} T1080,${1230 + i * 60} L1080,1920 L0,1920 Z`}
            fill={i === 0 ? "#0c0817" : "#080510"}
            transform={`translate(${i % 2 === 0 ? waveShift : -waveShift}, 0)`}
          />
        ))}
      </svg>
    </AbsoluteFill>
  );
};
