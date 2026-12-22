import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DARK, DARK2, GOLD, CREAM, useSceneSpeed } from "./shared";

export const LamonganGateScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const speed = useSceneSpeed();
  const t = frame * speed;

  const rise = spring({
    frame: Math.floor(t),
    fps,
    config: { damping: 18, stiffness: 65 },
  });

  const sunY = interpolate(rise, [0, 1], [1180, 680]);
  const pillarOffset = interpolate(rise, [0, 1], [160, 0]);
  const shimmer = interpolate(Math.sin(t * 0.04), [-1, 1], [0.45, 0.9]);

  return (
    <AbsoluteFill style={{ backgroundColor: DARK }}>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <linearGradient id="gateSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={DARK} />
            <stop offset="65%" stopColor={DARK2} />
            <stop offset="100%" stopColor="#2c2419" />
          </linearGradient>
        </defs>

        <rect width="1080" height="1920" fill="url(#gateSky)" />
        <circle cx="540" cy={sunY} r="220" fill={GOLD} opacity={shimmer * 0.35} />
        <circle cx="540" cy={sunY} r="130" fill={CREAM} opacity={shimmer * 0.7} />

        <g transform={`translate(0, ${pillarOffset})`}>
          <polygon points="170,1520 390,1520 390,980 280,820 220,900 170,980" fill={DARK2} stroke={GOLD} strokeWidth="6" />
          <polygon points="910,1520 690,1520 690,980 800,820 860,900 910,980" fill={DARK2} stroke={GOLD} strokeWidth="6" />
          <rect x="245" y="1080" width="90" height="18" fill={GOLD} />
          <rect x="745" y="1080" width="90" height="18" fill={GOLD} />
          <rect x="210" y="1320" width="140" height="22" fill={GOLD} opacity="0.85" />
          <rect x="730" y="1320" width="140" height="22" fill={GOLD} opacity="0.85" />
          <path d="M120,1520 L960,1520 L960,1590 L120,1590 Z" fill={GOLD} opacity="0.9" />
        </g>

        <rect x="0" y="1590" width="1080" height="330" fill={DARK} />
        <path d="M460,1590 L620,1590 L760,1920 L320,1920 Z" fill={CREAM} opacity="0.18" />
      </svg>
    </AbsoluteFill>
  );
};
