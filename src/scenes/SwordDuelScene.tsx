import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CREAM, DARK, DARK2, GOLD, useSceneSpeed } from "./shared";

export const SwordDuelScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const t = frame * speed;

  const leftSwing = interpolate(Math.sin(t * 0.14), [-1, 1], [-38, 28]);
  const rightSwing = interpolate(Math.cos(t * 0.14), [-1, 1], [-24, 42]);
  const sparkOpacity = interpolate(Math.abs(Math.sin(t * 0.28)), [0.75, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: DARK }}>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <radialGradient id="duelGlow" cx="50%" cy="55%" r="55%">
            <stop offset="0%" stopColor={GOLD} stopOpacity="0.28" />
            <stop offset="65%" stopColor={DARK2} stopOpacity="0.85" />
            <stop offset="100%" stopColor={DARK} stopOpacity="1" />
          </radialGradient>
        </defs>

        <rect width="1080" height="1920" fill="url(#duelGlow)" />

        <ellipse cx="540" cy="1260" rx="430" ry="90" fill={DARK2} opacity="0.9" />

        <g transform={`translate(340, 1120) rotate(${leftSwing})`}>
          <circle cx="0" cy="-160" r="46" fill={CREAM} />
          <rect x="-42" y="-110" width="84" height="220" rx="22" fill={CREAM} opacity="0.9" />
          <rect x="35" y="-60" width="230" height="14" rx="6" fill={GOLD} />
          <rect x="25" y="-82" width="18" height="58" rx="4" fill={CREAM} />
        </g>

        <g transform={`translate(740, 1120) rotate(${rightSwing})`}>
          <circle cx="0" cy="-160" r="46" fill={CREAM} />
          <rect x="-42" y="-110" width="84" height="220" rx="22" fill={CREAM} opacity="0.9" />
          <rect x="-265" y="-60" width="230" height="14" rx="6" fill={GOLD} />
          <rect x="-43" y="-82" width="18" height="58" rx="4" fill={CREAM} />
        </g>

        <g opacity={sparkOpacity} transform="translate(540, 1055)">
          {Array.from({ length: 12 }).map((_, idx) => {
            const angle = (idx / 12) * Math.PI * 2;
            const x2 = Math.cos(angle) * 140;
            const y2 = Math.sin(angle) * 140;
            return (
              <line
                key={idx}
                x1={0}
                y1={0}
                x2={x2}
                y2={y2}
                stroke={GOLD}
                strokeWidth="7"
                strokeLinecap="round"
              />
            );
          })}
          <circle cx="0" cy="0" r="24" fill={CREAM} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
