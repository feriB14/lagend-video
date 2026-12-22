import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DARK, DARK2, GOLD, SkyDefs, KenBurns, useSceneSpeed } from "./shared";

export const BattleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const clash = Math.sin(frame * speed * 0.5) * 14;
  const soldierL = Math.sin(frame * speed * 0.3) * 6;
  const soldierR = Math.cos(frame * speed * 0.35) * 6;
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="batSky" />
          <rect width="1080" height="1920" fill="url(#batSky)" />
          <circle cx="540" cy="520" r="180" fill="#fff1bf" opacity="0.4" />
          <path d="M0,1380 Q540,1300 1080,1380 L1080,1920 L0,1920 Z" fill={DARK2} />
          <g transform={`translate(${soldierL},0)`}>
            <rect x="300" y="1020" width="90" height="330" fill={DARK} />
            <circle cx="345" cy="960" r="46" fill={DARK} />
            <line x1="390" y1="1040" x2="500" y2="780" stroke={GOLD} strokeWidth="7" />
          </g>
          <g transform={`translate(${soldierR},0)`}>
            <rect x="690" y="1020" width="90" height="330" fill={DARK} />
            <circle cx="735" cy="960" r="46" fill={DARK} />
            <line x1="690" y1="1040" x2="580" y2="780" stroke={GOLD} strokeWidth="7" />
          </g>
          <g transform={`translate(${540 + clash}, 810)`}>
            {Array.from({ length: 12 }).map((_, i) => {
              const a = (i / 12) * Math.PI * 2;
              const r = 36 + (frame % 30) * 2;
              return <line key={i} x1={0} y1={0} x2={Math.cos(a) * r} y2={Math.sin(a) * r} stroke="#fff1b8" strokeWidth="4" opacity={0.8 - (frame % 30) / 40} />;
            })}
          </g>
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
