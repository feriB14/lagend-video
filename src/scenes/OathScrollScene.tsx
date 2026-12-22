import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DARK, DARK2, GOLD, CREAM, useSceneSpeed } from "./shared";

export const OathScrollScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const speed = useSceneSpeed();
  const t = frame * speed;

  const reveal = spring({
    frame: Math.floor(t),
    fps,
    config: { damping: 16, stiffness: 80 },
  });

  const scrollHeight = interpolate(reveal, [0, 1], [60, 620]);
  const glowPulse = interpolate(Math.sin(t * 0.05), [-1, 1], [0.2, 0.55]);

  return (
    <AbsoluteFill style={{ backgroundColor: DARK }}>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <linearGradient id="scrollBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={DARK} />
            <stop offset="100%" stopColor={DARK2} />
          </linearGradient>
          <radialGradient id="oathHalo" cx="50%" cy="50%" r="45%">
            <stop offset="0%" stopColor={GOLD} stopOpacity={glowPulse} />
            <stop offset="100%" stopColor={DARK} stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="1080" height="1920" fill="url(#scrollBg)" />
        <circle cx="540" cy="960" r="420" fill="url(#oathHalo)" />

        <rect x="240" y={960 - scrollHeight / 2} width="600" height={scrollHeight} rx="18" fill={CREAM} />

        <rect x="200" y={960 - scrollHeight / 2 - 28} width="680" height="44" rx="22" fill={GOLD} />
        <rect x="200" y={960 + scrollHeight / 2 - 16} width="680" height="44" rx="22" fill={GOLD} />

        {scrollHeight > 300 && (
          <g opacity={interpolate(scrollHeight, [300, 620], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
            <line x1="340" y1="790" x2="740" y2="790" stroke={DARK2} strokeWidth="6" strokeLinecap="round" />
            <line x1="340" y1="860" x2="740" y2="860" stroke={DARK2} strokeWidth="6" strokeLinecap="round" opacity="0.8" />
            <line x1="340" y1="930" x2="680" y2="930" stroke={DARK2} strokeWidth="6" strokeLinecap="round" opacity="0.7" />
            <line x1="340" y1="1000" x2="720" y2="1000" stroke={DARK2} strokeWidth="6" strokeLinecap="round" opacity="0.75" />
            <circle cx="540" cy="1135" r="54" fill={DARK2} />
            <circle cx="540" cy="1135" r="38" fill="none" stroke={GOLD} strokeWidth="4" />
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};
