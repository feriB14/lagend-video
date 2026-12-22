import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DARK, GOLD, CREAM, SkyDefs, KenBurns, useSceneSpeed } from "./shared";

export const ShipScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const rock = Math.sin(frame * speed * 0.14) * 8;
  const wave = (frame * speed * 1.8) % 1080;
  const cloud = (frame * speed * 0.8) % 1400;
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="shipSky" />
          <rect width="1080" height="1920" fill="url(#shipSky)" />
          <circle cx="820" cy="460" r="95" fill="#fff6d6" opacity="0.85" />
          {[0, 1].map((i) => (
            <ellipse key={i} cx={(cloud + i * 520) % 1500 - 100} cy={360 + i * 70} rx="190" ry="46" fill={CREAM} opacity="0.4" />
          ))}
          <rect x="0" y="1160" width="1080" height="760" fill="#1a2b52" />
          <g transform={`translate(540, 1140) rotate(${rock}) translate(-540, -1140)`}>
            <path d="M340,1140 Q540,1290 740,1140 L690,1070 L390,1070 Z" fill={DARK} />
            <line x1="540" y1="1070" x2="540" y2="760" stroke={GOLD} strokeWidth="6" />
            <path d="M540,790 Q700,860 540,1020 Z" fill={CREAM} />
            <path d="M540,810 Q400,870 540,1000 Z" fill="#e8cf9b" />
            <path d="M540,760 Q590,730 620,770 L540,790 Z" fill="#d94f4f" />
          </g>
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M-200,${1220 + i * 80} Q270,${1160 + i * 80} 540,${1220 + i * 80} T1280,${1220 + i * 80} L1280,1920 L-200,1920 Z`}
              fill={i === 0 ? "#16284a" : i === 1 ? "#101e38" : "#0a1427"}
              transform={`translate(${i % 2 === 0 ? wave : -wave},0)`}
            />
          ))}
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
