import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DARK, DARK2, GOLD, useSceneSpeed } from "./shared";

export const RockAvalancheScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const t = frame * speed;

  const shakeX = Math.sin(t * 1.2) * 11;
  const shakeY = Math.cos(t * 0.95) * 7;
  const dustSurge = 0.3 + Math.min(0.6, t / 90);

  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <linearGradient id="rockAvalancheBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#261B18" />
            <stop offset="60%" stopColor="#4A3224" />
            <stop offset="100%" stopColor={DARK} />
          </linearGradient>
        </defs>

        <rect width="1080" height="1920" fill="url(#rockAvalancheBg)" />

        <g transform={`translate(${shakeX}, ${shakeY})`}>
          <path d="M0,420 L480,960 L1080,680 L1080,1920 L0,1920 Z" fill={DARK2} />

          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
            const p = ((t * (0.014 + (i % 3) * 0.004) + i * 0.14) % 1);
            const rx = 140 + p * 780;
            const ry = 380 + p * 1240;
            const r = 34 + (i % 4) * 22;
            return (
              <g key={i} transform={`translate(${rx}, ${ry}) rotate(${t * 3 + i * 45})`}>
                <polygon
                  points={`${-r},${-r * 0.6} ${r * 0.7},${-r} ${r},${r * 0.5} ${-r * 0.5},${r}`}
                  fill={i % 2 === 0 ? "#5D4635" : "#3E2E24"}
                  stroke={GOLD}
                  strokeWidth="2"
                  opacity={0.9}
                />
              </g>
            );
          })}

          <g opacity={dustSurge}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <circle
                key={i}
                cx={200 + i * 150 + Math.sin(t * 0.07 + i) * 35}
                cy={1520 - ((t * 1.8 + i * 90) % 420)}
                r={70 + (i % 3) * 30}
                fill="#B59B7E"
                opacity={0.28}
              />
            ))}
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
