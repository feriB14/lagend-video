import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DARK, GOLD, CREAM, useSceneSpeed } from "./shared";

export const KeludAshPlumeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const t = frame * speed;

  const spread = Math.min(1, t / 120);
  const glow = 0.4 + Math.sin(t * 0.09) * 0.2;

  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <linearGradient id="keludAshSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1B191D" />
            <stop offset="65%" stopColor="#3B2B2B" />
            <stop offset="100%" stopColor="#8D3B18" />
          </linearGradient>
        </defs>

        <rect width="1080" height="1920" fill="url(#keludAshSky)" />

        <ellipse
          cx="540"
          cy="440"
          rx={240 + spread * 260}
          ry={120 + spread * 120}
          fill={CREAM}
          opacity={0.28 + Math.sin(t * 0.04) * 0.06}
        />

        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const y = 1040 - ((t * 2.2 + i * 110) % 720);
          const x = 540 + Math.sin(t * 0.05 + i) * (40 + i * 12);
          return (
            <circle key={i} cx={x} cy={y} r={45 + (i % 3) * 28} fill="#5A4D4D" opacity={0.55} />
          );
        })}

        <path d="M0,1480 L420,1040 L660,1040 L1080,1480 L1080,1920 L0,1920 Z" fill={DARK} />
        <ellipse cx="540" cy="1050" rx="135" ry="38" fill={GOLD} opacity={glow} />
      </svg>
    </AbsoluteFill>
  );
};
