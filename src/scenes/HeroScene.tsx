import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { DARK, DARK2, GOLD, SkyDefs, Birds, KenBurns, useSceneSpeed } from "./shared";

export const HeroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const { fps } = useVideoConfig();
  const cape = Math.sin(frame * speed * 0.22) * 20;
  const flag = Math.sin(frame * speed * 0.3) * 16;
  const heroScale = interpolate(spring({ frame, fps, config: { damping: 16 } }), [0, 1], [0.9, 1]);
  const spearSway = Math.sin(frame * speed * 0.18) * 3;
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="heroSky" />
          <rect width="1080" height="1920" fill="url(#heroSky)" />
          <circle cx="540" cy="980" r="230" fill="#ffe29a" opacity="0.35" />
          <Birds y={360} />
          <path d="M0,1320 Q540,1240 1080,1320 L1080,1920 L0,1920 Z" fill={DARK2} />
          <g transform={`translate(540, 1320) scale(${heroScale}) translate(-540, -1320)`}>
            <path d={`M460,1320 Q360,1160 ${410 + cape},980 L630,980 Q650,1160 620,1320 Z`} fill={DARK} />
            <rect x="480" y="880" width="120" height="340" rx="28" fill={DARK} />
            <circle cx="540" cy="820" r="56" fill={DARK} />
            <path d="M485,800 Q540,748 595,800 Z" fill={GOLD} />
            <g transform={`rotate(${spearSway}, 660, 1000)`}>
              <line x1="660" y1="640" x2="660" y2="1340" stroke={GOLD} strokeWidth="8" />
              <polygon points="660,590 640,650 680,650" fill="#fff1b8" />
              <path d={`M660,650 Q${720 + flag},630 ${795 + flag},670 L660,710 Z`} fill="#d94f4f" />
            </g>
          </g>
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
