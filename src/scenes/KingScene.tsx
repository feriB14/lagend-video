import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DARK, DARK2, GOLD, SkyDefs, Birds, KenBurns, useSceneSpeed } from "./shared";

export const KingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const cape = Math.sin(frame * speed * 0.2) * 20;
  const staff = Math.sin(frame * speed * 0.16) * 3;
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="kngSky" />
          <rect width="1080" height="1920" fill="url(#kngSky)" />
          <circle cx="540" cy="960" r="250" fill="#ffe29a" opacity="0.32" />
          <Birds y={340} />
          <path d="M0,1420 Q540,1340 1080,1420 L1080,1920 L0,1920 Z" fill={DARK2} />
          <path d={`M400,1440 Q320,1240 ${370 + cape},1000 L710,1000 Q740,1240 690,1440 Z`} fill="#5a1e2e" opacity="0.9" />
          <rect x="470" y="960" width="140" height="380" rx="30" fill={DARK} />
          <circle cx="540" cy="890" r="56" fill={DARK} />
          <path d="M490,870 L510,810 L540,845 L570,810 L590,870 Z" fill={GOLD} stroke="#fff" strokeWidth="3" />
          <g transform={`rotate(${staff}, 660, 1000)`}>
            <line x1="660" y1="760" x2="660" y2="1440" stroke={GOLD} strokeWidth="8" />
            <circle cx="660" cy="730" r="22" fill={GOLD} stroke="#fff" strokeWidth="3" />
          </g>
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
