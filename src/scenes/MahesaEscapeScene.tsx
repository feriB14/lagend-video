import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DARK, DARK2, GOLD, CREAM, SkyDefs, useSceneSpeed } from "./shared";

export const MahesaEscapeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const t = frame * speed;

  const progress = Math.min(1, t / 150);
  const heroX = 180 + progress * 640;
  const jumpPhase = t < 40 ? 0 : Math.sin(Math.min(1, (t - 40) / 65) * Math.PI);
  const heroY = 1220 - jumpPhase * 240;
  const legSwing = Math.sin(t * 0.36) * 30;
  const bodyLean = 20 + Math.sin(t * 0.18) * 6;
  const shakeX = Math.sin(t * 0.95) * (t < 100 ? 8 : 2.5);
  const dustAlpha = 0.25 + Math.min(0.65, t / 75);

  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <SkyDefs id="mahesaEscapeSky" />
          <linearGradient id="mahesaEscapeGround" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B2A1E" />
            <stop offset="100%" stopColor={DARK} />
          </linearGradient>
          <radialGradient id="mahesaEscapeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={GOLD} stopOpacity="0.45" />
            <stop offset="100%" stopColor={GOLD} stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="1080" height="1920" fill="url(#mahesaEscapeSky)" />

        <g transform={`translate(${shakeX}, 0)`}>
          <ellipse cx="540" cy="580" rx="540" ry="290" fill="url(#mahesaEscapeGlow)" opacity={0.38 + Math.sin(t * 0.05) * 0.15} />

          <path
            d={`M0,1150 Q280,${1040 + Math.sin(t * 0.04) * 14} 540,1140 T1080,1100 L1080,1920 L0,1920 Z`}
            fill={DARK2}
          />
          <rect x="0" y="1280" width="1080" height="640" fill="url(#mahesaEscapeGround)" />

          <g opacity={0.9}>
            {[0, 1, 2, 3, 4, 5, 6].map((i) => {
              const rockX = 90 + i * 75 + Math.sin(t * 0.08 + i) * 18;
              const rockY = 1240 + ((t * (3.6 + i * 0.45) + i * 85) % 440);
              return (
                <circle
                  key={i}
                  cx={rockX}
                  cy={rockY}
                  r={18 + (i % 3) * 12}
                  fill="#4E3B2B"
                />
              );
            })}
          </g>

          <g transform={`translate(${heroX}, ${heroY}) rotate(${bodyLean})`}>
            <line x1="-10" y1="20" x2={-45 + legSwing} y2="115" stroke={DARK} strokeWidth="22" strokeLinecap="round" />
            <line x1="15" y1="20" x2={45 - legSwing} y2="115" stroke={DARK} strokeWidth="22" strokeLinecap="round" />
            <ellipse cx="0" cy="-25" rx="46" ry="72" fill="#5A3921" stroke={DARK} strokeWidth="6" />
            <circle cx="10" cy="-115" r="36" fill="#7D4F2D" stroke={DARK} strokeWidth="6" />
            <path d="M-16,-132 Q-48,-178 -62,-142 Q-38,-148 -14,-120 Z" fill={CREAM} />
            <path d="M28,-132 Q62,-180 78,-142 Q48,-148 26,-120 Z" fill={CREAM} />
            <circle cx="24" cy="-118" r="5" fill={GOLD} />
            <line x1="18" y1="-50" x2={75 + Math.cos(t * 0.35) * 18} y2="-20" stroke="#7D4F2D" strokeWidth="18" strokeLinecap="round" />
          </g>

          <g opacity={dustAlpha}>
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
              const dx = heroX - 80 - i * 46 - ((t * 2.2) % 65);
              const dy = 1320 - (i % 3) * 32 - Math.sin(t * 0.1 + i) * 18;
              return (
                <circle
                  key={i}
                  cx={dx}
                  cy={dy}
                  r={26 + (i % 4) * 14}
                  fill="#B89F82"
                  opacity={0.36 - i * 0.035}
                />
              );
            })}
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
