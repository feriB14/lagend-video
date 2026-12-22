import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DARK2, SkyDefs, KenBurns, useSceneSpeed } from "./shared";

export const FireScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const flick = (frame * speed * 4) % 360;
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="firSky" />
          <rect width="1080" height="1920" fill="url(#firSky)" />
          <rect x="0" y="1460" width="1080" height="460" fill={DARK2} />
          <g transform={`rotate(${Math.sin(frame * speed * 0.2) * 3}, 540, 1500)`}>
            <path d="M540,700 Q620,900 600,1100 Q680,1000 700,1200 Q720,1380 660,1460 L420,1460 Q360,1380 380,1200 Q400,1000 480,1100 Q460,900 540,700 Z" fill="#ff7b00" opacity="0.9" />
            <path d="M540,840 Q590,980 580,1120 Q630,1080 640,1220 Q650,1360 610,1460 L470,1460 Q430,1360 440,1220 Q450,1080 500,1120 Q490,980 540,840 Z" fill="#ffb703" opacity="0.95" />
            <path d="M540,980 Q565,1080 560,1180 Q590,1160 590,1260 Q590,1360 570,1460 L510,1460 Q490,1360 490,1260 Q490,1160 520,1180 Q515,1080 540,980 Z" fill="#fff1b8" opacity="0.9" />
          </g>
          {Array.from({ length: 24 }).map((_, i) => (
            <circle
              key={i}
              cx={300 + (i * 79) % 500}
              cy={700 - ((frame * speed * 4 + i * 60) % 700)}
              r={5 + (i % 4) * 2}
              fill="#ffb703"
              opacity={0.7 - (i % 4) * 0.12}
            />
          ))}
          <circle cx="540" cy="1200" r={300 + Math.sin(flick * 0.02) * 40} fill="#ffb703" opacity="0.12" />
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
