import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CREAM, DARK, DARK2, GOLD, KenBurns, SkyDefs, useSceneSpeed } from "./shared";

export const SaiHillsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const t = frame * speed;

  const progress = (Math.sin(t * 0.045) + 1) * 0.5;
  const runnerX = interpolate(progress, [0, 1], [210, 870]);
  const runnerY = interpolate(progress, [0, 0.5, 1], [1260, 1460, 1260]);
  const bob = Math.abs(Math.sin(t * 0.25)) * 18;
  const facingRight = Math.cos(t * 0.045) >= 0;

  return (
    <AbsoluteFill>
      <KenBurns preset="panLeft">
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="saiHillsSky" />
          <rect width="1080" height="1920" fill={DARK} />
          <circle cx="840" cy="360" r="110" fill={GOLD} opacity={0.22} />
          <circle cx="840" cy="360" r="70" fill={GOLD} opacity={0.85} />

          <path
            d="M0 1320 Q220 1040 440 1360 T880 1340 L1080 1240 L1080 1920 L0 1920 Z"
            fill={DARK2}
          />
          <path
            d="M0 1480 Q540 1350 1080 1490 L1080 1920 L0 1920 Z"
            fill="#2b2116"
          />

          <text x="140" y="1140" fill={CREAM} fontSize="42" opacity={0.75}>
            SAFA
          </text>
          <text x="810" y="1140" fill={CREAM} fontSize="42" opacity={0.75}>
            MARWA
          </text>

          <path
            d="M210 1290 Q540 1560 870 1290"
            fill="none"
            stroke={GOLD}
            strokeWidth="5"
            strokeDasharray="18 14"
            opacity={0.65}
          />

          <g
            transform={`translate(${runnerX}, ${runnerY - bob}) scale(${facingRight ? 1 : -1}, 1)`}
          >
            <ellipse cx="0" cy="110" rx="55" ry="14" fill="#000000" opacity={0.35} />
            <circle cx="0" cy="-95" r="34" fill={CREAM} />
            <path d="M-38 -52 L38 -52 L54 96 L-54 96 Z" fill={GOLD} opacity={0.92} />
            <line x1="-22" y1="96" x2="-38" y2="145" stroke={CREAM} strokeWidth="14" strokeLinecap="round" />
            <line x1="22" y1="96" x2="42" y2="138" stroke={CREAM} strokeWidth="14" strokeLinecap="round" />
          </g>
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
