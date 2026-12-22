import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DARK, DARK2, GOLD, CREAM, SkyDefs, Birds, KenBurns, useSceneSpeed } from "./shared";

export const VillageScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="vilSky" />
          <rect width="1080" height="1920" fill="url(#vilSky)" />
          <circle cx="220" cy="420" r="90" fill="#fff6d1" opacity="0.85" />
          <Birds y={280} />
          <path d="M0,1260 Q540,1180 1080,1260 L1080,1920 L0,1920 Z" fill={DARK2} />
          {[160, 420, 680, 900].map((x, i) => (
            <g key={i}>
              <rect x={x - 75} y="1100" width="150" height="170" fill={DARK} />
              <polygon points={`${x - 95},1100 ${x},1010 ${x + 95},1100`} fill="#2c2045" />
              <rect x={x - 20} y="1180" width="40" height="60" fill={GOLD} opacity={0.7 + Math.sin(frame * speed * 0.2 + i) * 0.2} />
              {[0, 1, 2].map((s) => (
                <circle
                  key={s}
                  cx={x + 40 + Math.sin(frame * speed * 0.1 + s) * 8}
                  cy={970 - ((frame * speed * 1.8 + s * 40) % 200)}
                  r={10 + s * 5}
                  fill={CREAM}
                  opacity={0.4 - s * 0.1}
                />
              ))}
            </g>
          ))}
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
