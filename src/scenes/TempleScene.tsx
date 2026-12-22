import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DARK, DARK2, SkyDefs, Birds, KenBurns, useSceneSpeed } from "./shared";

export const TempleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const float = Math.sin(frame * speed * 0.15) * 8;
  const shimmer = 0.8 + Math.sin(frame * speed * 0.3) * 0.15;
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="tmpSky" />
          <rect width="1080" height="1920" fill="url(#tmpSky)" />
          <Birds y={300} />
          {[0, 1, 2, 3, 4].map((i) => {
            const w = 520 - i * 85;
            const x = 540 - w / 2;
            const y = 1320 - i * 145;
            return <polygon key={i} points={`${x},${y} 540,${y - 140} ${x + w},${y}`} fill={i % 2 === 0 ? DARK : "#2c2047"} />;
          })}
          <circle cx="540" cy={1320 - 5 * 145 + float} r="26" fill="#fff1b8" opacity={shimmer} />
          <polygon points="430,1920 650,1920 585,1400 495,1400" fill={DARK2} />
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
