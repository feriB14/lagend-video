import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

const GOLD = "#c9a96e";

export const TempleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const float = Math.sin(frame * 0.08) * 4;
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" style={{ width: "100%", height: "100%" }}>
        <defs>
          <radialGradient id="skyTemple" cx="50%" cy="30%" r="80%">
            <stop offset="0%" stopColor="#2a2140" />
            <stop offset="100%" stopColor="#06060f" />
          </radialGradient>
        </defs>
        <rect width="1080" height="1920" fill="url(#skyTemple)" />
        {/* menara bertingkat */}
        {[0, 1, 2, 3, 4].map((i) => {
          const w = 500 - i * 80;
          const x = 540 - w / 2;
          const y = 1300 - i * 140;
          return (
            <polygon
              key={i}
              points={`${x},${y} ${540},${y - 130} ${x + w},${y}`}
              fill={i % 2 === 0 ? "#15102a" : "#0b0b18"}
            />
          );
        })}
        {/* puncak */}
        <circle cx="540" cy={1300 - 5 * 140 + float} r="20" fill={GOLD} opacity="0.9" />
        {/* tangga */}
        <polygon points="440,1920 640,1920 580,1400 500,1400" fill="#0b0b18" />
        {/* cahaya */}
        <circle cx="540" cy="500" r="160" fill={GOLD} opacity="0.08" />
      </svg>
    </AbsoluteFill>
  );
};
