import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DARK, CREAM, SkyDefs, Birds, KenBurns, useSceneSpeed } from "./shared";

export const MountainScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const fog1 = (frame * speed * 1.5) % 1400;
  const fog2 = (frame * speed * 1.0) % 1400;
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="mtnSky" />
          <rect width="1080" height="1920" fill="url(#mtnSky)" />
          <circle cx="780" cy="480" r="95" fill="#fff7d6" opacity="0.85" />
          <Birds y={320} />
          <polygon points="0,1320 340,820 660,1320" fill="#3b315c" />
          <polygon points="420,1320 780,760 1080,1320" fill="#2b2447" />
          <polygon points="-60,1540 500,960 1060,1540" fill={DARK} />
          <polygon points="455,1020 500,960 545,1020 500,1045" fill={CREAM} opacity="0.85" />
          <ellipse cx={fog1 - 200} cy="1400" rx="460" ry="60" fill={CREAM} opacity="0.28" />
          <ellipse cx={1200 - fog2} cy="1500" rx="420" ry="55" fill={CREAM} opacity="0.22" />
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
