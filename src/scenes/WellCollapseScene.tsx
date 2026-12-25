import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DARK, GOLD, useSceneSpeed } from "./shared";

export const WellCollapseScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const t = frame * speed;

  const fillRatio = Math.min(1, t / 130);
  const soilTopY = 1660 - fillRatio * 740;
  const echoRadius = 40 + ((t * 2.5) % 240);
  const echoOpacity = Math.max(0, 0.65 - echoRadius / 320);

  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <linearGradient id="wellCollapseGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4A3222" />
            <stop offset="100%" stopColor="#140D0A" />
          </linearGradient>
        </defs>

        <rect width="1080" height="1920" fill={DARK} />
        <path d="M220,380 L860,380 L760,1860 L320,1860 Z" fill="#1A1210" stroke="#3E2A1E" strokeWidth="14" />

        <circle
          cx="540"
          cy={soilTopY - 40}
          r={echoRadius}
          fill="none"
          stroke={GOLD}
          strokeWidth="4"
          opacity={echoOpacity}
        />

        <path
          d={`M250,${soilTopY} Q540,${soilTopY - 55 + Math.sin(t * 0.1) * 18} 830,${soilTopY} L760,1860 L320,1860 Z`}
          fill="url(#wellCollapseGrad)"
        />

        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <circle
            key={i}
            cx={320 + i * 72 + Math.sin(t * 0.12 + i) * 14}
            cy={((t * 7 + i * 110) % (soilTopY - 380)) + 380}
            r={12 + (i % 3) * 8}
            fill="#6D4C35"
          />
        ))}
      </svg>
    </AbsoluteFill>
  );
};
