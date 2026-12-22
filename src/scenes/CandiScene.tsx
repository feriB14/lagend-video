import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DARK, DARK2, GOLD, SkyDefs, Birds, KenBurns, useSceneSpeed } from "./shared";

export const CandiScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const glow = 0.4 + Math.sin(frame * speed * 0.15) * 0.12;
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="cndSky" />
          <rect width="1080" height="1920" fill="url(#cndSky)" />
          <circle cx="780" cy="420" r="90" fill="#fff6d6" opacity="0.85" />
          <Birds y={300} />
          <rect x="0" y="1560" width="1080" height="360" fill={DARK2} />
          {[0, 1, 2, 3, 4].map((i) => {
            const w = 600 - i * 95;
            const x = 540 - w / 2;
            const y = 1420 - i * 130;
            return <polygon key={i} points={`${x},${y} 540,${y - 130} ${x + w},${y}`} fill={i % 2 === 0 ? DARK : "#2c2047"} />;
          })}
          <rect x="480" y="860" width="120" height="140" fill={DARK} />
          <path d="M470,860 Q540,760 610,860 Z" fill={DARK} />
          <circle cx="540" cy="740" r="20" fill={GOLD} opacity={0.85} />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={500} y={1480 - i * 90} width={80} height={12} fill={GOLD} opacity="0.4" />
          ))}
          <circle cx="540" cy="1200" r={260 + Math.sin(frame * speed * 0.12) * 20} fill="#ffe29a" opacity={glow * 0.25} />
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
