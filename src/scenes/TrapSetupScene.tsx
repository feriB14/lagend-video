import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useSceneSpeed } from "./shared";

export const TrapSetupScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const f = frame * speed;
  const drip = (f * 5) % 90;

  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <linearGradient id="trapSetupSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffe0a3" />
            <stop offset="55%" stopColor="#ffc070" />
            <stop offset="100%" stopColor="#e9f5c8" />
          </linearGradient>
          <radialGradient id="trapSetupSun" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff3c4" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#fff3c4" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1080" height="1920" fill="url(#trapSetupSky)" />
        <circle cx={300} cy={420} r={180} fill="url(#trapSetupSun)" />
        <circle cx={300} cy={420} r={80} fill="#ffe28a" />

        <path d="M0,1250 Q540,1180 1080,1250 L1080,1920 L0,1920 Z" fill="#3a6b3a" />
        {Array.from({ length: 12 }).map((_, i) => (
          <g key={i}>
            <ellipse cx={60 + i * 86} cy={1360} rx={24} ry={16} fill="#2f8a3f" />
            <line x1={60 + i * 86} y1={1360} x2={60 + i * 86 + 4} y2={1324} stroke="#5a3a22" strokeWidth={4} />
          </g>
        ))}

        {/* orang-orangan sawah bergetah */}
        <g transform={`translate(540, 1380)`}>
          <rect x={-10} y={-420} width={20} height={420} fill="#6b4e2e" />
          <rect x={-160} y={-360} width={320} height={20} fill="#6b4e2e" />
          <ellipse cx={0} cy={-370} rx={60} ry={70} fill="#d9c9a0" />
          <circle cx={-18} cy={-384} r={6} fill="#1a122b" />
          <circle cx={18} cy={-384} r={6} fill="#1a122b" />
          <path d="M -16,-356 Q 0,-346 16,-356" stroke="#5a1e2e" strokeWidth={5} fill="none" />
          <polygon points="-70,-422 0,-500 70,-422" fill="#a8844e" />
          <polygon points="-160,-340 -220,-300 -150,-300" fill="#a8844e" />
          <polygon points="160,-340 220,-300 150,-300" fill="#a8844e" />
          {/* tetesan getah */}
          {Array.from({ length: 6 }).map((_, i) => (
            <ellipse key={i} cx={-80 + i * 32} cy={-300 + ((drip + i * 20) % 90)} rx={5} ry={8} fill="#c8a84a" opacity={0.75} />
          ))}
        </g>

        {[0, 1].map((i) => (
          <ellipse key={i} cx={((i * 520 + f * 8) % 1400) - 150} cy={260 + i * 70} rx={150} ry={36} fill="#ffffff" opacity={0.4} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};
