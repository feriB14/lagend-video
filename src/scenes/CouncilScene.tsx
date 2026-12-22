import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

const GOLD = "#c9a96e";

export const CouncilScene: React.FC = () => {
  const frame = useCurrentFrame();
  const glow = 0.2 + Math.sin(frame * 0.1) * 0.08;
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" style={{ width: "100%", height: "100%" }}>
        <rect width="1080" height="1920" fill="#080812" />
        {/* meja bundar */}
        <ellipse cx="540" cy="1400" rx="420" ry="120" fill="#15102a" />
        <ellipse cx="540" cy="1380" rx="360" ry="90" fill="#0b0b18" />
        {/* lima tokoh */}
        {[300, 420, 540, 660, 780].map((x, i) => (
          <g key={i}>
            <rect x={x - 35} y="1080" width="70" height="280" rx="20" fill="#0b0b18" />
            <circle cx={x} cy="1030" r="40" fill="#0b0b18" />
            {/* topi/sorban */}
            <path d={`M${x - 40},1020 Q${x},980 ${x + 40},1020 Z`} fill={GOLD} opacity="0.5" />
          </g>
        ))}
        {/* lilin tengah */}
        <rect x="530" y="1250" width="20" height="90" fill="#15102a" />
        <ellipse cx="540" cy="1240" rx="14" ry="26" fill={GOLD} opacity={glow + 0.5} />
        <circle cx="540" cy="1240" r="120" fill={GOLD} opacity={glow * 0.4} />
      </svg>
    </AbsoluteFill>
  );
};
