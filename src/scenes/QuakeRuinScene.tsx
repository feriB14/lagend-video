import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DARK, GOLD, useSceneSpeed } from "./shared";

export const QuakeRuinScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const t = frame * speed;

  const shakeX = Math.sin(t * 1.4) * 14;
  const tilt = Math.sin(t * 0.25) * 4;

  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <linearGradient id="quakeRuinSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1D1214" />
            <stop offset="100%" stopColor="#5D2419" />
          </linearGradient>
        </defs>

        <rect width="1080" height="1920" fill="url(#quakeRuinSky)" />

        <g transform={`translate(${540 + shakeX}, 1120) rotate(${tilt}) translate(-540, -1120)`}>
          <rect x="180" y="760" width="150" height="440" fill="#2F2220" />
          <rect x="465" y="640" width="150" height="560" fill="#3B2B28" />
          <rect x="750" y="810" width="150" height="390" fill="#291E1C" />

          <rect x="0" y="1200" width="1080" height="720" fill={DARK} />
          <path d="M540,1200 L420,1480 L610,1700 L480,1920" stroke={GOLD} strokeWidth="9" fill="none" />

          {[0, 1, 2, 3, 4, 5].map((i) => (
            <circle
              key={i}
              cx={260 + i * 115 + Math.sin(t * 0.1 + i) * 28}
              cy={1180 - ((t * 2.5 + i * 80) % 340)}
              r={36 + (i % 3) * 18}
              fill="#8D7563"
              opacity={0.35}
            />
          ))}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
