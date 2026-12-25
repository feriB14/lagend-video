import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CREAM, useSceneSpeed } from "./shared";

export const ForestScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const f = frame * speed;

  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <linearGradient id="forestSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2a1a3a" />
            <stop offset="55%" stopColor="#5a2a4a" />
            <stop offset="100%" stopColor="#1f2a20" />
          </linearGradient>
          <radialGradient id="forestMoonGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff6c4" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#fff6c4" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1080" height="1920" fill="url(#forestSky)" />
        {Array.from({ length: 30 }).map((_, i) => (
          <circle key={i} cx={(i * 149 + 20) % 1080} cy={(i * 83) % 700} r={2 + (i % 3)} fill={CREAM} opacity={0.35 + Math.abs(Math.sin(f * 0.25 + i)) * 0.65} />
        ))}
        <circle cx={840} cy={280} r={180} fill="url(#forestMoonGlow)" />
        <circle cx={840} cy={280} r={70} fill="#fff3c4" />

        {/* pepohonan jauh */}
        {[100, 300, 760, 960].map((x, i) => (
          <g key={i} transform={`translate(${x}, 1240) rotate(${Math.sin(f * 0.15 + i) * 2})`}>
            <rect x={-14} y={-260} width={28} height={260} fill="#1e1424" />
            <circle cy={-320} r={90} fill="#1e2a22" />
            <circle cx={-50} cy={-250} r={60} fill="#1e2a22" />
            <circle cx={50} cy={-250} r={60} fill="#1e2a22" />
          </g>
        ))}

        <path d="M0,1240 Q540,1180 1080,1240 L1080,1920 L0,1920 Z" fill="#16201a" />

        {/* rumpun bambu */}
        {Array.from({ length: 6 }).map((_, i) => (
          <rect key={i} x={820 + i * 26} y={900 - (i % 2) * 40} width={14} height={420} fill="#2f6b3a" rx={4} transform={`rotate(${Math.sin(f * 0.2 + i) * 1.5}, ${827 + i * 26}, 1320)`} />
        ))}

        {/* Kancil berlari menjauh */}
        <g transform={`translate(${200 + ((f * 10) % 500)}, ${1300 - Math.abs(Math.sin(f * 0.5)) * 40})`}>
          <ellipse cx={0} cy={0} rx={60} ry={38} fill="#a0703a" />
          <circle cx={54} cy={-30} r={24} fill="#a0703a" />
          <ellipse cx={58} cy={-54} rx={8} ry={18} fill="#a0703a" />
          <ellipse cx={72} cy={-54} rx={8} ry={18} fill="#a0703a" />
          <circle cx={62} cy={-34} r={4} fill="#1a122b" />
          <line x1={-30} y1={32} x2={-40} y2={62} stroke="#a0703a" strokeWidth={12} strokeLinecap="round" />
          <line x1={30} y1={32} x2={40} y2={62} stroke="#a0703a" strokeWidth={12} strokeLinecap="round" />
        </g>

        {/* kunang-kunang */}
        {Array.from({ length: 18 }).map((_, i) => {
          const x = (i * 167 + Math.sin(f * 0.1 + i) * 60) % 1080;
          const y = 900 + ((i * 83) % 500) + Math.sin(f * 0.15 + i) * 30;
          const glow = 0.3 + Math.abs(Math.sin(f * 0.25 + i)) * 0.7;
          return (
            <g key={i}>
              <circle cx={x} cy={y} r={14} fill="#ffe066" opacity={glow * 0.25} />
              <circle cx={x} cy={y} r={4} fill="#fff1b8" opacity={glow} />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
