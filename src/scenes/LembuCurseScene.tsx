import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DARK, GOLD, CREAM, useSceneSpeed } from "./shared";

export const LembuCurseScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const t = frame * speed;

  const pulse = 1 + Math.sin(t * 0.14) * 0.08;
  const glowOpacity = 0.35 + Math.sin(t * 0.18) * 0.25;
  const auraRadius = 180 + Math.min(180, t * 2.2) + Math.sin(t * 0.12) * 18;
  const boltFlash = t % 48 < 5 ? 0.9 : 0;

  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <radialGradient id="lembuCurseAura" cx="50%" cy="46%" r="55%">
            <stop offset="0%" stopColor="#FF5722" stopOpacity="0.8" />
            <stop offset="45%" stopColor="#8E1C1C" stopOpacity="0.5" />
            <stop offset="100%" stopColor={DARK} stopOpacity="1" />
          </radialGradient>
          <radialGradient id="lembuCurseRing" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={GOLD} stopOpacity="0.65" />
            <stop offset="100%" stopColor="#FF3D00" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="1080" height="1920" fill="url(#lembuCurseAura)" />

        <circle cx="540" cy="880" r={auraRadius} fill="url(#lembuCurseRing)" opacity={glowOpacity} />
        <circle
          cx="540"
          cy="880"
          r={auraRadius * 0.85}
          fill="none"
          stroke={GOLD}
          strokeWidth="6"
          strokeDasharray="24 18"
          transform={`rotate(${t * 0.8}, 540, 880)`}
          opacity={0.7}
        />

        <g transform={`translate(540, 910) scale(${pulse})`}>
          <path d="M-190,140 Q0,30 190,140 L260,520 L-260,520 Z" fill="#2A1614" />
          <ellipse cx="0" cy="0" rx="138" ry="152" fill="#3E2018" stroke={GOLD} strokeWidth="7" />
          <path d="M-105,-75 Q-225,-225 -255,-110 Q-175,-135 -92,-38 Z" fill={CREAM} stroke={GOLD} strokeWidth="4" />
          <path d="M105,-75 Q225,-225 255,-110 Q175,-135 92,-38 Z" fill={CREAM} stroke={GOLD} strokeWidth="4" />
          <ellipse cx="-48" cy="-16" rx="18" ry="12" fill="#FFAB00" />
          <ellipse cx="48" cy="-16" rx="18" ry="12" fill="#FFAB00" />
          <circle cx="-48" cy="-16" r="6" fill="#FFFFFF" />
          <circle cx="48" cy="-16" r="6" fill="#FFFFFF" />
          <path d="M-46,66 Q0,115 46,66" stroke="#FF5722" strokeWidth="14" fill="none" strokeLinecap="round" />
        </g>

        <g opacity={0.85}>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
            const ex = 150 + i * 88 + Math.sin(t * 0.08 + i) * 32;
            const ey = 1650 - ((t * (3.2 + (i % 3)) + i * 160) % 1400);
            return (
              <circle
                key={i}
                cx={ex}
                cy={ey}
                r={5 + (i % 3) * 4}
                fill={i % 2 === 0 ? GOLD : "#FF6E40"}
              />
            );
          })}
        </g>

        <path
          d="M540,120 L480,410 L555,440 L465,710"
          stroke={CREAM}
          strokeWidth="12"
          fill="none"
          opacity={boltFlash}
        />
      </svg>
    </AbsoluteFill>
  );
};
