import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CREAM, DARK, DARK2, GOLD, KenBurns, useSceneSpeed } from "./shared";

export const PetaBangkaBelitungScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const t = frame * speed;
  const ring = interpolate(t % 60, [0, 60], [14, 58]);

  return (
    <AbsoluteFill style={{ backgroundColor: DARK }}>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <rect width="1080" height="1920" fill="#13222b" />
          <path
            d="M360 720 L590 660 L690 830 L560 1120 L400 1060 Z"
            fill={DARK2}
            stroke={GOLD}
            strokeWidth="4"
          />
          <circle cx="445" cy="795" r={ring} fill="none" stroke={GOLD} strokeWidth="3" opacity="0.65" />
          <circle cx="445" cy="795" r="14" fill={GOLD} />
          <text x="540" y="590" textAnchor="middle" fill={CREAM} fontSize="44">
            PULAU BANGKA
          </text>
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
