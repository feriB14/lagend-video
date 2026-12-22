import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DARK, DARK2, GOLD, SkyDefs, KenBurns, useSceneSpeed } from "./shared";

export const CouncilScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const glow = 0.45 + Math.sin(frame * speed * 0.2) * 0.15;
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="cncSky" />
          <rect width="1080" height="1920" fill="url(#cncSky)" />
          <ellipse cx="540" cy="1420" rx="430" ry="125" fill={DARK2} />
          <ellipse cx="540" cy="1390" rx="370" ry="95" fill={DARK} />
          {[300, 420, 540, 660, 780].map((x, i) => (
            <g key={i} transform={`translate(0, ${Math.sin(frame * speed * 0.2 + i) * 4})`}>
              <rect x={x - 36} y="1060" width="72" height="300" rx="20" fill={DARK} />
              <circle cx={x} cy="1010" r="42" fill={DARK} />
              <path d={`M${x - 42},1000 Q${x},955 ${x + 42},1000 Z`} fill={GOLD} />
            </g>
          ))}
          <circle cx="540" cy="1230" r={150 + Math.sin(frame * speed * 0.2) * 14} fill="#ffe29a" opacity={glow * 0.5} />
          <ellipse cx="540" cy="1230" rx="18" ry="34" fill="#fff8d6" />
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
