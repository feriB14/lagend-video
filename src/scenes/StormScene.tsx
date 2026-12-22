import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DARK, SkyDefs, KenBurns, useSceneSpeed } from "./shared";

export const StormScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const flash = frame % 38 < 4 ? 0.9 : 0.12;
  const cloud1 = (frame * speed * 1.6) % 1500;
  const cloud2 = (frame * speed * 1.1) % 1500;
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="stmSky" />
          <rect width="1080" height="1920" fill="url(#stmSky)" />
          <ellipse cx={(cloud1) % 1600 - 200} cy="300" rx="450" ry="170" fill="#3a456e" opacity="0.9" />
          <ellipse cx={(cloud2) % 1600 - 200} cy="480" rx="420" ry="150" fill="#313c64" opacity="0.85" />
          <polyline points="520,520 470,760 550,800 500,1040" stroke="#fff6a1" strokeWidth="10" fill="none" opacity={flash} />
          {Array.from({ length: 50 }).map((_, i) => {
            const x = (i * 71) % 1080;
            const y = (i * 53 + frame * speed * 30) % 1920;
            return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 36} stroke="#e3efff" strokeWidth="2.5" opacity="0.4" />;
          })}
          <rect x="0" y="1620" width="1080" height="300" fill={DARK} />
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
