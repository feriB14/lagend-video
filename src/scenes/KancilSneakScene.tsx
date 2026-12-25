import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useSceneSpeed } from "./shared";

export const KancilSneakScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const f = frame * speed;
  const hop = Math.abs(Math.sin(f * 0.5)) * 50;
  const creep = (f * 6) % 260;

  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <linearGradient id="kancilSneakSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9fc6ff" />
            <stop offset="60%" stopColor="#c9e3ff" />
            <stop offset="100%" stopColor="#e8f5d0" />
          </linearGradient>
          <radialGradient id="kancilSneakSunGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff3c4" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#fff3c4" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="1080" height="1920" fill="url(#kancilSneakSky)" />
        <circle cx={840} cy={300} r={130} fill="url(#kancilSneakSunGlow)" />
        <circle cx={840} cy={300} r={70} fill="#ffe28a" />

        {[0, 1, 2].map((i) => {
          const x = ((i * 420 + f * 6) % 1400) - 200;
          return (
            <g key={i} opacity={0.5}>
              <ellipse cx={x} cy={240 + i * 70} rx={140} ry={34} fill="#ffffff" />
              <ellipse cx={x + 80} cy={222 + i * 70} rx={90} ry={28} fill="#ffffff" />
            </g>
          );
        })}

        <path d="M0,1180 Q540,1120 1080,1180 L1080,1920 L0,1920 Z" fill="#3a6b3a" />
        {Array.from({ length: 6 }).map((_, i) => (
          <line key={i} x1={i * 200} y1={1300} x2={i * 200 + 1000} y2={1380} stroke="#2c5230" strokeWidth={6} opacity={0.3} />
        ))}

        {Array.from({ length: 12 }).map((_, i) => {
          const x = 80 + i * 84;
          const y = 1260 + (i % 2) * 40;
          return (
            <g key={i}>
              <ellipse cx={x} cy={y} rx={28} ry={18} fill="#2f8a3f" />
              <ellipse cx={x - 16} cy={y - 6} rx={14} ry={10} fill="#38a84a" />
              <ellipse cx={x + 18} cy={y - 2} rx={14} ry={10} fill="#2a7a38" />
              <line x1={x} y1={y} x2={x + 6} y2={y - 26} stroke="#5a3a22" strokeWidth={4} />
            </g>
          );
        })}

        {/* semak tempat Kancil mengintip */}
        <g transform={`translate(80, 1300) rotate(${Math.sin(f * 0.3) * 2})`}>
          <ellipse cx={0} cy={-60} rx={130} ry={90} fill="#1f4a2a" />
          <ellipse cx={-80} cy={-30} rx={90} ry={70} fill="#235a30" />
          <ellipse cx={80} cy={-40} rx={80} ry={62} fill="#1c4326" />
        </g>

        {/* Kancil melompat keluar semak */}
        <g transform={`translate(${180 + creep * 0.6}, ${1260 - hop})`}>
          <ellipse cx={0} cy={0} rx={62} ry={40} fill="#a0703a" />
          <circle cx={58} cy={-30} r={26} fill="#a0703a" />
          <ellipse cx={62} cy={-56} rx={8} ry={20} fill="#a0703a" />
          <ellipse cx={78} cy={-56} rx={8} ry={20} fill="#a0703a" />
          <circle cx={66} cy={-34} r={4} fill="#1a122b" />
          <polygon points="56,-40 82,-34 56,-28" fill="#fff" opacity={0.9} />
          <circle cx={-52} cy={-10} r={16} fill="#e6d2b5" />
          <line x1={-30} y1={34} x2={-40} y2={64} stroke="#a0703a" strokeWidth={12} strokeLinecap="round" />
          <line x1={30} y1={34} x2={40} y2={64} stroke="#a0703a" strokeWidth={12} strokeLinecap="round" />
        </g>

        {/* jejak timun hilang */}
        {Array.from({ length: 4 }).map((_, i) => (
          <ellipse key={i} cx={420 + i * 70} cy={1400} rx={14} ry={6} fill="#1f3a20" opacity={0.6} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};
