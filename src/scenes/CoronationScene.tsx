import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DARK, DARK2, GOLD, SkyDefs, KenBurns, useSceneSpeed } from "./shared";

export const CoronationScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const crownY = Math.sin(frame * speed * 0.18) * 14;
  const ray = Math.sin(frame * speed * 0.2) * 24;
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="corSky" />
          <rect width="1080" height="1920" fill="url(#corSky)" />
          <rect x="220" y="1500" width="640" height="45" fill={DARK} />
          <rect x="290" y="1545" width="500" height="320" fill={DARK2} />
          <rect x="495" y="1200" width="90" height="310" rx="22" fill={DARK} />
          <circle cx="540" cy="1160" r="44" fill={DARK} />
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i / 12) * Math.PI * 2;
            const r1 = 140;
            const r2 = 270 + Math.sin(frame * speed * 0.18 + i) * 20 + ray * 0.2;
            return <line key={i} x1={540 + Math.cos(a) * r1} y1={1150 + Math.sin(a) * r1} x2={540 + Math.cos(a) * r2} y2={1150 + Math.sin(a) * r2} stroke={GOLD} strokeWidth="5" opacity="0.65" />;
          })}
          <g transform={`translate(0,${crownY})`}>
            <path d="M490,1110 L515,1055 L540,1080 L565,1055 L590,1110 Z" fill={GOLD} stroke="#fff" strokeWidth="3" />
          </g>
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
