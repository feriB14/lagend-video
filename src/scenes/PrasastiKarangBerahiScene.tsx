import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CREAM, DARK, DARK2, GOLD, KenBurns, useSceneSpeed } from "./shared";

export const PrasastiKarangBerahiScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const t = frame * speed;
  const sway = interpolate(Math.sin(t * 0.05), [-1, 1], [-8, 8]);

  return (
    <AbsoluteFill style={{ backgroundColor: DARK }}>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <rect width="1080" height="1920" fill={DARK2} />
          <g transform={`rotate(${sway} 540 1020)`}>
            <rect x="330" y="640" width="420" height="760" rx="56" fill="#2b2724" stroke={GOLD} strokeWidth="4" />
            <circle cx="540" cy="840" r="95" fill="none" stroke={GOLD} strokeWidth="3" />
            <rect x="405" y="1010" width="270" height="280" rx="16" fill="#1f1c1a" />
          </g>
          <text x="540" y="450" textAnchor="middle" fill={CREAM} fontSize="42">
            KARANG BERAHI
          </text>
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
