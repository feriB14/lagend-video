import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useSceneSpeed } from "./shared";

export const FarmerDiscoverScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const f = frame * speed;
  const shock = Math.min(1, f / 18);
  const headTilt = Math.sin(f * 0.25) * 6;
  const handUp = Math.sin(f * 0.4) * 14;

  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <linearGradient id="farmerDiscoverSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c9e3ff" />
            <stop offset="100%" stopColor="#e8f5d0" />
          </linearGradient>
        </defs>
        <rect width="1080" height="1920" fill="url(#farmerDiscoverSky)" />
        <circle cx={860} cy={300} r={80} fill="#ffe28a" />
        <path d="M0,1200 Q540,1140 1080,1200 L1080,1920 L0,1920 Z" fill="#3a6b3a" />
        {Array.from({ length: 10 }).map((_, i) => (
          <g key={i}>
            <ellipse cx={90 + i * 94} cy={1320 + (i % 2) * 30} rx={24} ry={16} fill="#2f8a3f" />
            <ellipse cx={100 + i * 94} cy={1312 + (i % 2) * 30} rx={10} ry={8} fill="#38a84a" />
          </g>
        ))}
        {/* jejak kaki kancil */}
        {Array.from({ length: 6 }).map((_, i) => (
          <ellipse key={i} cx={360 + i * 70} cy={1400 + (i % 2) * 20} rx={16} ry={8} fill="#1f3a20" opacity={0.55} />
        ))}

        {/* Pak Tani terkejut */}
        <g transform={`translate(540, 1420) scale(0.75)`}>
          <ellipse cx={0} cy={6} rx={70} ry={12} fill="#000" opacity={0.25} />
          <g transform={`rotate(${headTilt * 0.4}, 0, -140)`}>
            <line x1={-10} y1={-110} x2={-30} y2={-8} stroke="#2a2a3a" strokeWidth={24} strokeLinecap="round" />
            <line x1={10} y1={-110} x2={30} y2={-8} stroke="#2a2a3a" strokeWidth={24} strokeLinecap="round" />
            <path d="M -46,-110 L -36,-230 Q 0,-244 36,-230 L 46,-110 Z" fill="#8B5A2B" />
            <circle cx={0} cy={-270} r={44} fill="#C68642" />
            <path d="M -44,-270 Q 0,-316 44,-270 L 40,-250 Q 0,-292 -40,-250 Z" fill="#2B2118" />
            <polygon points="-60,-286 60,-286 54,-312 -54,-312" fill="#d9b06c" />
            <circle cx={-14} cy={-268} r={5 + shock * 2} fill="#1a122b" />
            <circle cx={14} cy={-268} r={5 + shock * 2} fill="#1a122b" />
            <ellipse cx={0} cy={-248} rx={10} ry={6 + shock * 8} fill="#5a1e2e" />
            {/* tangan terangkat heran */}
            <g transform={`rotate(${-30 - handUp}, -36, -200)`}>
              <line x1={-36} y1={-200} x2={-80} y2={-160} stroke="#C68642" strokeWidth={18} strokeLinecap="round" />
            </g>
            <g transform={`rotate(${-30 + handUp}, 36, -200)`}>
              <line x1={36} y1={-200} x2={80} y2={-160} stroke="#C68642" strokeWidth={18} strokeLinecap="round" />
            </g>
          </g>
        </g>

        {[0, 1, 2].map((i) => {
          const cx = ((i * 420 + f * 10) % 1300) - 100;
          return (
            <g key={i} opacity={0.4}>
              <ellipse cx={cx} cy={200 + i * 60} rx={130} ry={30} fill="#fff" />
              <ellipse cx={cx + 70} cy={184 + i * 60} rx={80} ry={24} fill="#fff" />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
