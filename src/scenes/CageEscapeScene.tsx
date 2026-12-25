import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { GOLD, CREAM, useSceneSpeed } from "./shared";

export const CageEscapeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const f = frame * speed;
  const sparkle = 0.4 + Math.abs(Math.sin(f * 0.35)) * 0.6;

  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <linearGradient id="cageEscapeSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffd89b" />
            <stop offset="55%" stopColor="#e88d67" />
            <stop offset="100%" stopColor="#463b6e" />
          </linearGradient>
        </defs>
        <rect width="1080" height="1920" fill="url(#cageEscapeSky)" />
        <circle cx={820} cy={420} r={90} fill="#ffe28a" opacity={0.9} />

        <path d="M0,1300 Q540,1240 1080,1300 L1080,1920 L0,1920 Z" fill="#2a2a3a" />

        {/* kandang bambu */}
        <g transform={`translate(540, 1340)`}>
          {Array.from({ length: 9 }).map((_, i) => (
            <rect key={i} x={-220 + i * 54} y={-340} width={14} height={340} fill="#6b8a3a" rx={4} />
          ))}
          <rect x={-230} y={-350} width={460} height={18} fill="#5a7a2e" />
          <rect x={-230} y={-140} width={460} height={14} fill="#5a7a2e" />
          <rect x={-230} y={0} width={460} height={14} fill="#5a7a2e" />
        </g>

        {/* Kancil di dalam kandang, memutar otak */}
        <g transform={`translate(540, 1340 + sway)`}>
          <ellipse cx={0} cy={-40} rx={58} ry={38} fill="#a0703a" />
          <circle cx={50} cy={-70} r={24} fill="#a0703a" />
          <ellipse cx={54} cy={-94} rx={8} ry={18} fill="#a0703a" />
          <ellipse cx={70} cy={-94} rx={8} ry={18} fill="#a0703a" />
          <circle cx={58} cy={-74} r={4} fill="#1a122b" />
          <polygon points="48,-80 74,-74 48,-68" fill="#fff" opacity={0.9} />
          {/* gelembung ide */}
          <circle cx={120} cy={-180} r={10} fill={CREAM} opacity={sparkle} />
          <circle cx={150} cy={-220} r={16} fill={CREAM} opacity={sparkle} />
          <circle cx={190} cy={-260} r={24} fill={GOLD} opacity={sparkle} />
        </g>

        {/* Pak Tani di luar kandang */}
        <g transform={`translate(220, 1380) scale(0.85)`}>
          <ellipse cx={0} cy={6} rx={70} ry={12} fill="#000" opacity={0.25} />
          <line x1={-10} y1={-110} x2={-30} y2={-8} stroke="#2a2a3a" strokeWidth={24} strokeLinecap="round" />
          <line x1={10} y1={-110} x2={30} y2={-8} stroke="#2a2a3a" strokeWidth={24} strokeLinecap="round" />
          <path d="M -46,-110 L -36,-230 Q 0,-244 36,-230 L 46,-110 Z" fill="#8B5A2B" />
          <circle cx={0} cy={-270} r={44} fill="#C68642" />
          <path d="M -44,-270 Q 0,-316 44,-270 L 40,-250 Q 0,-292 -40,-250 Z" fill="#2B2118" />
          <polygon points="-60,-286 60,-286 54,-312 -54,-312" fill="#d9b06c" />
        </g>

        {[0, 1].map((i) => (
          <ellipse key={i} cx={((i * 520 + f * 8) % 1400) - 150} cy={240 + i * 70} rx={150} ry={36} fill="#ffffff" opacity={0.35} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};
