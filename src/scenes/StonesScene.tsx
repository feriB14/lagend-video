import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DARK, DARK2, GOLD, CREAM, SkyDefs, Birds, KenBurns, useSceneSpeed } from "./shared";

export const StonesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const count = Math.min(9, Math.floor(frame / (8 / Math.max(0.25, speed))) + 1);
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="stnSky" />
          <rect width="1080" height="1920" fill="url(#stnSky)" />
          <circle cx="780" cy="460" r="95" fill="#fff6d6" opacity="0.85" />
          <Birds y={300} />
          <path d="M0,1460 Q540,1380 1080,1460 L1080,1920 L0,1920 Z" fill={DARK2} />
          {Array.from({ length: count }).map((_, i) => {
            const w = 260 - i * 16;
            const x = 540 - w / 2 + (i % 2 === 0 ? -6 : 6);
            const y = 1440 - i * 78;
            return (
              <g key={i}>
                <rect x={x} y={y} width={w} height={70} rx={12} fill={i % 2 === 0 ? DARK : "#2c2047"} stroke={GOLD} strokeWidth="3" opacity="0.95" />
                <line x1={x + 20} y1={y + 22} x2={x + w - 20} y2={y + 22} stroke={GOLD} strokeWidth="2" opacity="0.3" />
              </g>
            );
          })}
          {Array.from({ length: 12 }).map((_, i) => (
            <circle
              key={i}
              cx={300 + (i * 97) % 500}
              cy={1500 - ((frame * speed * 3 + i * 50) % 300)}
              r={4 + (i % 3)}
              fill={CREAM}
              opacity={0.5}
            />
          ))}
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
