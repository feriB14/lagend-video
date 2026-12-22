import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DARK, GOLD, CREAM, SkyDefs, Birds, KenBurns, useSceneSpeed } from "./shared";

export const JourneyScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const walk = Math.sin(frame * speed * 0.25) * 12;
  const bob = Math.abs(Math.sin(frame * speed * 0.25)) * 8;
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="jrnSky" />
          <rect width="1080" height="1920" fill="url(#jrnSky)" />
          <circle cx="820" cy="860" r="110" fill="#fff6d6" opacity="0.85" />
          <Birds y={340} />
          <path d="M120,1920 Q400,1600 540,1360 Q700,1120 900,960" stroke={CREAM} strokeWidth="55" fill="none" opacity="0.4" />
          {[0, 1, 2].map((i) => {
            const x = 360 + i * 120 + walk * (i === 1 ? -1 : 1);
            const y = 1280 - i * 65 - bob;
            return (
              <g key={i} transform={`translate(${x},${y})`}>
                <rect x="-26" y="0" width="52" height="180" rx="16" fill={DARK} />
                <circle cx="0" cy="-30" r="30" fill={DARK} />
                <line x1="30" y1="-10" x2="95" y2="120" stroke={GOLD} strokeWidth="6" transform={`rotate(${walk * 0.4}, 30, -10)`} />
              </g>
            );
          })}
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
