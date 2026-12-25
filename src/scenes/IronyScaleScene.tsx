import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CREAM, DARK, DARK2, GOLD, KenBurns, useSceneSpeed } from "./shared";

export const IronyScaleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const t = frame * speed;

  const tilt = interpolate(t, [0, 90, 150], [4, 19, 16], { extrapolateRight: "clamp" });
  const glowPulse = 0.25 + Math.sin(t * 0.12) * 0.1;

  const embers = Array.from({ length: 28 }, (_, i) => {
    const p = ((t * 0.016 + i * 0.07) % 1);
    return {
      x: 110 + ((i * 89) % 860) + Math.sin(t * 0.07 + i) * 24,
      y: 1740 - p * 1450,
      r: 3 + (i % 3) * 2.5,
      op: (1 - p) * 0.75,
    };
  });

  return (
    <AbsoluteFill>
      <KenBurns preset="pullOut" zoom={1.05}>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <defs>
            <linearGradient id="ironyScaleGrad1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1b1418" />
              <stop offset="100%" stopColor={DARK} />
            </linearGradient>
            <radialGradient id="ironyScaleGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={GOLD} stopOpacity={glowPulse} />
              <stop offset="100%" stopColor={GOLD} stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect x="0" y="0" width="1080" height="1920" fill="url(#ironyScaleGrad1)" />
          <circle cx="540" cy="920" r="560" fill="url(#ironyScaleGlow)" />

          <g transform="translate(540, 1460)">
            <polygon points="-170,0 170,0 0,-960" fill={DARK2} stroke={GOLD} strokeWidth="5" />
          </g>

          <g transform={`translate(540, 520) rotate(${tilt})`}>
            <rect x="-410" y="-14" width="820" height="28" rx="14" fill={GOLD} />

            <g transform="translate(-340, 0)">
              <line x1="0" y1="0" x2="-90" y2="280" stroke={CREAM} strokeWidth="6" />
              <line x1="0" y1="0" x2="90" y2="280" stroke={CREAM} strokeWidth="6" />
              <ellipse cx="0" cy="290" rx="145" ry="30" fill="#2f855a" stroke={CREAM} strokeWidth="4" />
              <rect x="-78" y="210" width="156" height="72" rx="16" fill="#38a169" />
            </g>

            <g transform="translate(340, 0)">
              <line x1="0" y1="0" x2="-90" y2="410" stroke={CREAM} strokeWidth="6" />
              <line x1="0" y1="0" x2="90" y2="410" stroke={CREAM} strokeWidth="6" />
              <ellipse cx="0" cy="420" rx="145" ry="30" fill="#742a2a" stroke="#ff6b6b" strokeWidth="4" />
              <rect x="-72" y="346" width="144" height="66" rx="14" fill="#9b2c2c" />
            </g>
          </g>

          {embers.map((e, i) => (
            <circle key={i} cx={e.x} cy={e.y} r={e.r} fill={GOLD} opacity={e.op} />
          ))}
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
