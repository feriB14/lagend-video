import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DARK, DARK2, GOLD, CREAM, SkyDefs, KenBurns, useSceneSpeed } from "./shared";

export const ThroneScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const shineX = ((frame * speed * 6) % 1400) - 200;
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="thrSky" />
          <rect width="1080" height="1920" fill="url(#thrSky)" />
          {[160, 920].map((x, i) => (
            <rect key={i} x={x - 32} y="280" width="64" height="1320" fill={DARK2} />
          ))}
          <rect x="360" y="880" width="360" height="540" fill={DARK} />
          <path d="M360,880 Q540,660 720,880 Z" fill="#2e214d" />
          <circle cx="540" cy="730" r="34" fill={GOLD} />
          <rect x="470" y="960" width="140" height="320" rx="24" fill={DARK2} />
          <circle cx="540" cy="920" r="45" fill={DARK2} />
          <path d="M495,900 Q540,850 585,900 Z" fill={GOLD} />
          <polygon points="280,1920 800,1920 670,1420 410,1420" fill="#c94f4f" opacity="0.75" />
          <rect x={shineX} y="700" width="60" height="800" fill={CREAM} opacity="0.1" />
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
