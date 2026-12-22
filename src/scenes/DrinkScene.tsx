import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DARK, GOLD, CREAM, SkyDefs, KenBurns, useSceneSpeed } from "./shared";

export const DrinkScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const tilt = Math.sin(frame * speed * 0.2) * 5;
  const steam = (frame * speed * 2) % 90;
  const candle = 0.55 + Math.sin(frame * speed * 0.3) * 0.2;
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="drkSky" />
          <rect width="1080" height="1920" fill="url(#drkSky)" />
          <rect x="180" y="1300" width="720" height="45" fill={DARK} />
          <rect x="240" y="1345" width="45" height="300" fill={DARK} />
          <rect x="800" y="1345" width="45" height="300" fill={DARK} />
          <g transform={`rotate(${tilt}, 540, 1280)`}>
            <path d="M460,1020 L620,1020 L585,1300 L495,1300 Z" fill={DARK} stroke={GOLD} strokeWidth="5" />
            <path d="M485,1070 L595,1070 L570,1275 L510,1275 Z" fill={GOLD} opacity="0.75" />
          </g>
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M${500 + i * 40},980 Q${520 + i * 40},${930 - steam} ${500 + i * 40},${870 - steam}`}
              stroke={CREAM}
              strokeWidth="5"
              fill="none"
              opacity="0.7"
            />
          ))}
          <circle cx="300" cy="1200" r={80 + Math.sin(frame * speed * 0.25) * 10} fill={GOLD} opacity={candle * 0.4} />
          <ellipse cx="300" cy="1190" rx="12" ry="26" fill="#fff" />
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
