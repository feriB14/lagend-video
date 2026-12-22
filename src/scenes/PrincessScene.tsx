import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DARK, DARK2, GOLD, SkyDefs, Birds, KenBurns, useSceneSpeed } from "./shared";

export const PrincessScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const sway = Math.sin(frame * speed * 0.18) * 14;
  const veil = Math.sin(frame * speed * 0.22) * 20;
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="prnSky" />
          <rect width="1080" height="1920" fill="url(#prnSky)" />
          <circle cx="540" cy="900" r="240" fill="#ffe29a" opacity="0.3" />
          <Birds y={360} />
          <path d="M0,1420 Q540,1340 1080,1420 L1080,1920 L0,1920 Z" fill={DARK2} />
          <g transform={`translate(0, ${Math.sin(frame * speed * 0.15) * 6})`}>
            <path d={`M430,1440 Q380,1240 ${420 + sway},1000 L660,1000 Q700,1240 650,1440 Z`} fill={DARK} />
            <path d={`M420,1040 Q${340 + veil},1120 380,1300`} stroke={GOLD} strokeWidth="8" fill="none" opacity="0.8" />
            <path d={`M660,1040 Q${740 - veil},1120 700,1300`} stroke={GOLD} strokeWidth="8" fill="none" opacity="0.8" />
            <rect x="490" y="960" width="100" height="280" rx="30" fill={DARK} />
            <circle cx="540" cy="900" r="52" fill={DARK} />
            <ellipse cx="540" cy="840" rx="40" ry="28" fill={DARK} />
            <circle cx="600" cy="850" r="18" fill={DARK} />
            <path d="M500,860 Q540,820 580,860" stroke={GOLD} strokeWidth="6" fill="none" />
            <circle cx="540" cy="855" r="7" fill={GOLD} />
          </g>
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
