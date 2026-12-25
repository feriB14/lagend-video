import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DARK, GOLD, CREAM, useSceneSpeed } from "./shared";

export const CurseVowScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const t = frame * speed;

  const rot = t * 0.6;
  const beamOpacity = 0.25 + Math.sin(t * 0.12) * 0.18;

  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <radialGradient id="curseVowGrad" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#B71C1C" stopOpacity="0.7" />
            <stop offset="100%" stopColor={DARK} stopOpacity="1" />
          </radialGradient>
        </defs>

        <rect width="1080" height="1920" fill="url(#curseVowGrad)" />

        <g transform={`translate(540, 920) rotate(${rot})`}>
          <circle r="330" fill="none" stroke={GOLD} strokeWidth="6" strokeDasharray="36 22" opacity="0.75" />
          <circle r="240" fill="none" stroke="#FF6E40" strokeWidth="4" opacity="0.6" />
          <polygon points="0,-290 250,145 -250,145" fill="none" stroke={CREAM} strokeWidth="5" opacity="0.55" />
        </g>

        <polygon
          points="440,0 640,0 780,1920 300,1920"
          fill={GOLD}
          opacity={beamOpacity * 0.35}
        />

        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const angle = (i / 8) * Math.PI * 2 + t * 0.02;
          const dist = 160 + Math.sin(t * 0.06 + i) * 45;
          return (
            <circle
              key={i}
              cx={540 + Math.cos(angle) * dist}
              cy={920 + Math.sin(angle) * dist}
              r={8 + (i % 3) * 4}
              fill={GOLD}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
