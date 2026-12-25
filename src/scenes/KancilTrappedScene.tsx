import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CREAM, useSceneSpeed } from "./shared";

export const KancilTrappedScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const f = frame * speed;
  const struggle = Math.sin(f * 0.9) * 6;
  const wiggle = Math.sin(f * 0.7) * 4;

  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <linearGradient id="kancilTrappedSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0b1026" />
            <stop offset="55%" stopColor="#1b2450" />
            <stop offset="100%" stopColor="#2a3a6b" />
          </linearGradient>
          <radialGradient id="kancilTrappedMoon" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff6c4" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#fff6c4" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1080" height="1920" fill="url(#kancilTrappedSky)" />
        {Array.from({ length: 26 }).map((_, i) => (
          <circle key={i} cx={(i * 149 + 30) % 1080} cy={(i * 83) % 760} r={2 + (i % 3)} fill={CREAM} opacity={0.4 + Math.abs(Math.sin(f * 0.25 + i)) * 0.6} />
        ))}
        <circle cx={840} cy={300} r={160} fill="url(#kancilTrappedMoon)" />
        <circle cx={840} cy={300} r={70} fill="#fff3c4" />

        <path d="M0,1250 Q540,1180 1080,1250 L1080,1920 L0,1920 Z" fill="#1a2a22" />
        {Array.from({ length: 12 }).map((_, i) => (
          <g key={i}>
            <ellipse cx={60 + i * 86} cy={1360} rx={24} ry={16} fill="#1f4a2a" />
          </g>
        ))}

        {/* patung getah */}
        <g transform={`translate(700, 1380)`}>
          <rect x={-10} y={-400} width={20} height={400} fill="#3a2a1e" />
          <rect x={-140} y={-340} width={280} height={20} fill="#3a2a1e" />
          <ellipse cx={0} cy={-350} rx={50} ry={60} fill="#c9b98a" />
          <circle cx={-15} cy={-364} r={5} fill="#1a122b" />
          <circle cx={15} cy={-364} r={5} fill="#1a122b" />
          <polygon points="-60,-396 0,-460 60,-396" fill="#8a6a3e" />
          {Array.from({ length: 5 }).map((_, i) => (
            <ellipse key={i} cx={-70 + i * 35} cy={-280 + Math.sin(f * 0.4 + i) * 6} rx={6} ry={10} fill="#c8a84a" opacity={0.8} />
          ))}
        </g>

        {/* Kancil menempel */}
        <g transform={`translate(${380 + struggle}, ${1300 + wiggle})`}>
          <ellipse cx={0} cy={0} rx={62} ry={40} fill="#a0703a" />
          <circle cx={58} cy={-30} r={26} fill="#a0703a" />
          <ellipse cx={62} cy={-56} rx={8} ry={20} fill="#a0703a" />
          <ellipse cx={78} cy={-56} rx={8} ry={20} fill="#a0703a" />
          <circle cx={66} cy={-34} r={4 + struggle * 0.2} fill="#1a122b" />
          <polygon points="56,-40 82,-34 56,-28" fill="#fff" opacity={0.9} />
          {/* kaki menempel ke patung */}
          <line x1={40} y1={20} x2={160} y2={40} stroke="#a0703a" strokeWidth={12} strokeLinecap="round" />
          <ellipse cx={160} cy={42} rx={14} ry={10} fill="#c8a84a" />
        </g>

        {/* debu gerak */}
        {Array.from({ length: 10 }).map((_, i) => (
          <circle key={i} cx={300 + ((i * 53 + f * 5) % 400)} cy={1400} r={4} fill="#a0a0b0" opacity={0.3} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};
