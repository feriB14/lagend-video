import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CREAM, DARK, GOLD, KenBurns, useSceneSpeed } from "./shared";

export const SanksiPengkhianatAirScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const t = frame * speed;
  const dropY = interpolate(t % 45, [0, 45], [560, 1280]);

  return (
    <AbsoluteFill style={{ backgroundColor: DARK }}>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <path d="M260 520 L820 520 L740 620 L340 620 Z" fill="#2c2825" stroke={GOLD} strokeWidth="4" />
          <line x1="540" y1="620" x2="540" y2={dropY} stroke="#63b3ed" strokeWidth="10" strokeLinecap="round" />
          <ellipse cx="540" cy="1340" rx="280" ry="52" fill="#1b3a4b" stroke={GOLD} strokeWidth="3" />
          <text x="540" y="420" textAnchor="middle" fill={CREAM} fontSize="42">
            AIR SUMPAH KUNO
          </text>
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
