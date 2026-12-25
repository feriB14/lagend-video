import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CREAM, DARK, DARK2, GOLD, KenBurns, useSceneSpeed } from "./shared";

export const OvertimeExcuseScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const t = frame * speed;

  const handAngle = interpolate(t, [0, 80, 150], [-35, 18, 8], { extrapolateRight: "clamp" });
  const bossLean = interpolate(t, [40, 130], [0, -14], { extrapolateRight: "clamp" });
  const flameFlicker = 1 + Math.sin(t * 0.45) * 0.14;

  const smoke = Array.from({ length: 16 }, (_, i) => {
    const p = ((t * 0.012 + i * 0.1) % 1);
    return {
      x: 540 + Math.sin(t * 0.05 + i) * 70,
      y: 1180 - p * 820,
      r: 18 + p * 46,
      op: (1 - p) * 0.25,
    };
  });

  return (
    <AbsoluteFill>
      <KenBurns preset="pushIn" zoom={1.15}>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <defs>
            <linearGradient id="overtimeExcuseGrad1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#17141f" />
              <stop offset="100%" stopColor={DARK} />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="1080" height="1920" fill="url(#overtimeExcuseGrad1)" />

          <g transform="translate(540, 520)">
            <circle cx="0" cy="0" r="220" fill="none" stroke={GOLD} strokeWidth="14" opacity="0.85" />
            <line x1="0" y1="0" x2="0" y2="-135" stroke={CREAM} strokeWidth="12" strokeLinecap="round" />
            <g transform={`rotate(${handAngle})`}>
              <line x1="0" y1="0" x2="155" y2="0" stroke="#ff6b6b" strokeWidth="12" strokeLinecap="round" />
            </g>
            <circle cx="0" cy="0" r="20" fill={GOLD} />
          </g>

          <rect x="0" y="1440" width="1080" height="480" fill={DARK2} />

          <g transform="translate(290, 1440)">
            <rect x="-58" y="-265" width="116" height="265" rx="26" fill="#3b6e8c" />
            <circle cx="0" cy="-325" r="54" fill="#d6a17c" />
            <path d="M-48 -340 Q0 -395 48 -340 Z" fill="#1f242d" />
          </g>

          <g transform={`translate(790, 1440) rotate(${bossLean})`}>
            <rect x="-64" y="-280" width="128" height="280" rx="28" fill="#8c3b4a" />
            <circle cx="0" cy="-342" r="58" fill="#d9a987" />
            <path d="M-50 -358 Q0 -415 50 -358 Z" fill="#3a3532" />
          </g>

          <g transform={`translate(540, 1250) scale(1, ${flameFlicker})`}>
            <rect x="-26" y="60" width="52" height="130" rx="10" fill={CREAM} />
            <path d="M0 -85 Q42 -15 0 60 Q-42 -15 0 -85 Z" fill={GOLD} />
          </g>

          {smoke.map((s, i) => (
            <circle key={i} cx={s.x} cy={s.y} r={s.r} fill={CREAM} opacity={s.op} />
          ))}
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
