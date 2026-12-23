import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CREAM, DARK, DARK2, GOLD, KenBurns, useSceneSpeed } from "./shared";

export const PetaJambiSungaiScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const t = frame * speed;
  const dashOffset = -(t * 2.5);

  return (
    <AbsoluteFill style={{ backgroundColor: DARK }}>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <rect width="1080" height="1920" fill={DARK2} />
          <path
            d="M210 1120 Q390 960 560 1040 T890 820"
            fill="none"
            stroke="#5aa9c7"
            strokeWidth="18"
            strokeLinecap="round"
          />
          <path
            d="M210 1120 Q390 960 560 1040 T890 820"
            fill="none"
            stroke={GOLD}
            strokeWidth="4"
            strokeDasharray="16 14"
            strokeDashoffset={dashOffset}
          />
          <circle cx="430" cy="1005" r="16" fill={GOLD} />
          <text x="540" y="640" textAnchor="middle" fill={CREAM} fontSize="42">
            HULU BATANGHARI, JAMBI
          </text>
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
