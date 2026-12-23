import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CREAM, DARK, DARK2, GOLD, useSceneSpeed } from "./shared";

export const SaifullahSealScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const speed = useSceneSpeed();
  const localFrame = frame * speed;

  const reveal = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 110 },
  });

  const ringRotate = interpolate(localFrame, [0, 180], [0, 360]);
  const bladeScale = interpolate(reveal, [0, 1], [0.2, 1]);

  return (
    <AbsoluteFill style={{ backgroundColor: DARK }}>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <radialGradient id="saifGlow" cx="50%" cy="48%" r="48%">
            <stop offset="0%" stopColor={GOLD} stopOpacity="0.45" />
            <stop offset="70%" stopColor={DARK2} stopOpacity="0.8" />
            <stop offset="100%" stopColor={DARK} stopOpacity="1" />
          </radialGradient>
        </defs>

        <rect width="1080" height="1920" fill="url(#saifGlow)" />

        <g transform={`translate(540, 920) rotate(${ringRotate})`}>
          <circle
            cx="0"
            cy="0"
            r="310"
            fill="none"
            stroke={GOLD}
            strokeWidth="5"
            strokeDasharray="26 18"
            opacity="0.85"
          />
          <circle
            cx="0"
            cy="0"
            r="265"
            fill="none"
            stroke={CREAM}
            strokeWidth="2.5"
            opacity="0.45"
          />
        </g>

        <g transform={`translate(540, 920) scale(${bladeScale})`}>
          <polygon points="0,-360 36,150 -36,150" fill={CREAM} />
          <polygon points="0,-360 36,150 0,150" fill={GOLD} opacity="0.65" />
          <rect x="-140" y="140" width="280" height="28" rx="10" fill={GOLD} />
          <rect x="-24" y="168" width="48" height="150" rx="12" fill={DARK2} stroke={GOLD} strokeWidth="6" />
          <circle cx="0" cy="336" r="26" fill={GOLD} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
