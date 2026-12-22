import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { DARK, DARK2, GOLD, CREAM, useSceneSpeed } from "./shared";

export const CatfishPondScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const t = frame * speed;

  const ripple1 = (t * 0.025) % 1;
  const ripple2 = ((t * 0.025) + 0.5) % 1;
  const swimX1 = interpolate(Math.sin(t * 0.04), [-1, 1], [-80, 80]);
  const swimY1 = interpolate(Math.cos(t * 0.03), [-1, 1], [-20, 20]);
  const swimX2 = interpolate(Math.cos(t * 0.035), [-1, 1], [70, -70]);
  const swimY2 = interpolate(Math.sin(t * 0.045), [-1, 1], [-25, 25]);
  const moonGlow = interpolate(Math.sin(t * 0.02), [-1, 1], [0.55, 0.85]);

  return (
    <AbsoluteFill style={{ backgroundColor: DARK }}>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <linearGradient id="pondSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={DARK} />
            <stop offset="55%" stopColor={DARK2} />
            <stop offset="100%" stopColor="#0d1b2a" />
          </linearGradient>
          <radialGradient id="waterGlow" cx="50%" cy="62%" r="45%">
            <stop offset="0%" stopColor={GOLD} stopOpacity="0.28" />
            <stop offset="60%" stopColor="#1b3a4b" stopOpacity="0.4" />
            <stop offset="100%" stopColor={DARK} stopOpacity="0.95" />
          </radialGradient>
        </defs>

        <rect width="1080" height="1920" fill="url(#pondSky)" />

        <circle cx="540" cy="430" r="110" fill={CREAM} opacity={moonGlow} />
        <circle cx="540" cy="430" r="185" fill={GOLD} opacity="0.1" />

        <path d="M0 980 Q270 920 540 960 T1080 940 L1080 1920 L0 1920 Z" fill="#0b1d26" />
        <ellipse cx="540" cy="1260" rx="460" ry="340" fill="url(#waterGlow)" />

        <ellipse
          cx="540"
          cy="1260"
          rx={120 + ripple1 * 320}
          ry={70 + ripple1 * 180}
          fill="none"
          stroke={GOLD}
          strokeWidth="3"
          opacity={1 - ripple1}
        />
        <ellipse
          cx="540"
          cy="1260"
          rx={120 + ripple2 * 320}
          ry={70 + ripple2 * 180}
          fill="none"
          stroke={CREAM}
          strokeWidth="2"
          opacity={(1 - ripple2) * 0.7}
        />

        <g transform={`translate(${540 + swimX1}, ${1180 + swimY1})`}>
          <ellipse cx="0" cy="0" rx="95" ry="26" fill={GOLD} opacity="0.88" />
          <polygon points="-90,0 -150,-28 -140,0 -150,28" fill={GOLD} opacity="0.8" />
          <path d="M88,-8 Q135,-30 165,-14" stroke={CREAM} strokeWidth="3" fill="none" />
          <path d="M88,8 Q135,30 165,14" stroke={CREAM} strokeWidth="3" fill="none" />
          <circle cx="62" cy="-7" r="4" fill={DARK} />
        </g>

        <g transform={`translate(${520 + swimX2}, ${1340 + swimY2}) scale(-1, 1)`}>
          <ellipse cx="0" cy="0" rx="115" ry="32" fill={CREAM} opacity="0.82" />
          <polygon points="-108,0 -175,-34 -162,0 -175,34" fill={CREAM} opacity="0.72" />
          <path d="M105,-10 Q160,-34 192,-16" stroke={GOLD} strokeWidth="3.5" fill="none" />
          <path d="M105,10 Q160,34 192,16" stroke={GOLD} strokeWidth="3.5" fill="none" />
          <circle cx="75" cy="-9" r="4.5" fill={DARK} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
