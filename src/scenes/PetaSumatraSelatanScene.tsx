import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CREAM, DARK, DARK2, GOLD, KenBurns, useSceneSpeed } from "./shared";

export const PetaSumatraSelatanScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const t = frame * speed;
  const pulse = interpolate(Math.sin(t * 0.12), [-1, 1], [16, 46]);

  return (
    <AbsoluteFill style={{ backgroundColor: DARK }}>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <rect width="1080" height="1920" fill={DARK2} />
          <path
            d="M230 560 L430 670 L660 930 L850 1240 L760 1350 L540 1120 L320 820 Z"
            fill="#24302c"
            stroke={GOLD}
            strokeWidth="3"
          />
          <path d="M515 1010 Q640 1035 765 1085" fill="none" stroke="#5aa9c7" strokeWidth="8" />
          <circle cx="615" cy="1030" r={pulse} fill="none" stroke={GOLD} strokeWidth="3" opacity="0.7" />
          <circle cx="615" cy="1030" r="14" fill={GOLD} />
          <text x="615" y="965" textAnchor="middle" fill={CREAM} fontSize="42" fontFamily="sans-serif">
            PALEMBANG
          </text>
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
