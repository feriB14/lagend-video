import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DARK, DARK2, GOLD, SkyDefs, KenBurns, useSceneSpeed } from "./shared";

export const RoosterScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const bob = Math.sin(frame * speed * 0.35) * 8;
  const sunY = 900 - ((frame * speed * 1.5) % 400);
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="rstSky" />
          <rect width="1080" height="1920" fill="url(#rstSky)" />
          <circle cx="540" cy={sunY} r="140" fill="#ffe29a" opacity="0.8" />
          <rect x="120" y="1300" width="840" height="30" fill={DARK} />
          {[180, 320, 460, 600, 740, 880].map((x, i) => (
            <rect key={i} x={x} y="1280" width="26" height="300" fill={DARK} />
          ))}
          <rect x="0" y="1580" width="1080" height="340" fill={DARK2} />
          <g transform={`translate(540, ${1200 + bob})`}>
            <ellipse cx="0" cy="0" rx="90" ry="70" fill={DARK} />
            <circle cx="80" cy="-50" r="36" fill={DARK} />
            <polygon points="86,-56 130,-44 86,-32" fill={GOLD} />
            <path d="M70,-86 Q90,-112 110,-86 Q98,-76 90,-84 Z" fill="#d94f4f" />
            <path d="M-70,-10 Q-140,-40 -150,20 Q-100,20 -60,0 Z" fill={DARK} />
            <path d="M-90,40 Q-140,80 -70,90" stroke={DARK} strokeWidth="10" fill="none" />
            <line x1="-20" y1="66" x2="-20" y2="130" stroke={GOLD} strokeWidth="6" />
            <line x1="20" y1="66" x2="20" y2="130" stroke={GOLD} strokeWidth="6" />
          </g>
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
