import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DARK, DARK2, GOLD, CREAM, useSceneSpeed } from "./shared";

export const LembuBuriedScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const t = frame * speed;

  const buryProgress = Math.min(1, t / 120);
  const headY = 1040 + buryProgress * 210;
  const rockPileY = 1380 - buryProgress * 190;
  const shake = Math.sin(t * 0.7) * (1 - buryProgress * 0.5) * 6;
  const skyDarken = 0.25 + buryProgress * 0.45;

  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <linearGradient id="lembuBuriedSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1A1215" />
            <stop offset="55%" stopColor="#3E2723" />
            <stop offset="100%" stopColor={DARK} />
          </linearGradient>
          <linearGradient id="lembuBuriedPit" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2A1B14" />
            <stop offset="100%" stopColor="#0E0907" />
          </linearGradient>
        </defs>

        <rect width="1080" height="1920" fill="url(#lembuBuriedSky)" />
        <rect width="1080" height="1920" fill={DARK} opacity={skyDarken} />

        <g transform={`translate(${shake}, 0)`}>
          <rect x="0" y="920" width="1080" height="1000" fill="#2E2018" />
          <path d="M230,920 L850,920 L760,1850 L320,1850 Z" fill="url(#lembuBuriedPit)" stroke={DARK2} strokeWidth="10" />

          <g transform={`translate(540, ${headY})`}>
            <ellipse cx="0" cy="40" rx="78" ry="88" fill="#5D3A22" stroke={DARK} strokeWidth="6" />
            <path d="M-58,-10 Q-120,-85 -135,-30 Q-95,-45 -52,8 Z" fill={CREAM} />
            <path d="M58,-10 Q120,-85 135,-30 Q95,-45 52,8 Z" fill={CREAM} />
            <circle cx="-26" cy="22" r="7" fill={GOLD} />
            <circle cx="26" cy="22" r="7" fill={GOLD} />
            <path d="M-24,62 Q0,48 24,62" stroke={DARK} strokeWidth="7" fill="none" strokeLinecap="round" />
          </g>

          <g>
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
              const bx = 290 + (i * 75) % 500;
              const by = ((t * (6 + (i % 3) * 2) + i * 140) % 720) + 540;
              const br = 24 + (i % 3) * 16;
              return (
                <circle key={i} cx={bx} cy={by} r={br} fill="#4F3B2B" stroke={DARK} strokeWidth="4" />
              );
            })}
          </g>

          <path
            d={`M250,${rockPileY + 120} Q400,${rockPileY - 30} 540,${rockPileY} T830,${rockPileY + 120} L800,1920 L280,1920 Z`}
            fill="#3B2A1E"
            stroke={DARK}
            strokeWidth="8"
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
