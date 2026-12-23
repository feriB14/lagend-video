import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CREAM, DARK, DARK2, GOLD, KenBurns, useSceneSpeed } from "./shared";

export const FilologMembacaBatuScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const t = frame * speed;
  const lensX = interpolate(Math.sin(t * 0.06), [-1, 1], [380, 700]);

  return (
    <AbsoluteFill style={{ backgroundColor: DARK }}>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <rect width="1080" height="1920" fill={DARK2} />
          <rect x="260" y="540" width="560" height="720" rx="24" fill="#23201e" stroke={GOLD} strokeWidth="3" />
          <g transform={`translate(${lensX}, 890)`}>
            <circle cx="0" cy="0" r="110" fill="none" stroke={GOLD} strokeWidth="10" />
            <line x1="78" y1="78" x2="175" y2="175" stroke={CREAM} strokeWidth="18" strokeLinecap="round" />
          </g>
          <text x="540" y="420" textAnchor="middle" fill={CREAM} fontSize="42">
            KAJIAN EPIGRAFI
          </text>
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
