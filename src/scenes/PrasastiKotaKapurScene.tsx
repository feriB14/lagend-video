import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CREAM, DARK, DARK2, GOLD, KenBurns, useSceneSpeed } from "./shared";

export const PrasastiKotaKapurScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const t = frame * speed;
  const crackOpacity = interpolate(Math.sin(t * 0.08), [-1, 1], [0.4, 1]);

  return (
    <AbsoluteFill style={{ backgroundColor: DARK }}>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <rect width="1080" height="1920" fill={DARK2} />
          <polygon
            points="310,1440 350,590 540,470 730,590 770,1440"
            fill="#34302c"
            stroke={GOLD}
            strokeWidth="4"
          />
          <polyline
            points="540,510 505,760 565,980 520,1260 555,1420"
            fill="none"
            stroke={GOLD}
            strokeWidth="4"
            opacity={crackOpacity}
          />
          <text x="540" y="370" textAnchor="middle" fill={CREAM} fontSize="44" fontFamily="serif">
            KOTA KAPUR
          </text>
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
