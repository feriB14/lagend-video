import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";

const GOLD = "#c9a96e";

export const SeaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const wave1 = (frame * 0.4) % 100;
  const wave2 = (frame * 0.7) % 100;
  const moonY = interpolate(frame, [0, 180], [420, 440]);
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" style={{ width: "100%", height: "100%" }}>
        <defs>
          <radialGradient id="skySea" cx="50%" cy="30%" r="80%">
            <stop offset="0%" stopColor="#2a1f45" />
            <stop offset="100%" stopColor="#07070f" />
          </radialGradient>
          <linearGradient id="seaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1a1230" />
            <stop offset="100%" stopColor="#050510" />
          </linearGradient>
        </defs>
        <rect width="1080" height="1920" fill="url(#skySea)" />
        {/* bulan */}
        <circle cx="780" cy={moonY} r="90" fill={GOLD} opacity="0.25" />
        <circle cx="780" cy={moonY} r="60" fill={GOLD} opacity="0.6" />
        {/* laut */}
        <rect x="0" y="1050" width="1080" height="870" fill="url(#seaGrad)" />
        {/* ombak berlapis */}
        {[0, 1, 2].map((i) => {
          const y = 1080 + i * 60;
          const shift = i % 2 === 0 ? wave1 : -wave2;
          return (
            <path
              key={i}
              d={`M0,${y} Q270,${y - 30} 540,${y} T1080,${y} L1080,1300 L0,1300 Z`}
              fill={i === 0 ? "#120d22" : i === 1 ? "#0c0817" : "#080510"}
              opacity={0.9}
              transform={`translate(${shift}, 0)`}
            />
          );
        })}
        {/* pantulan bulan */}
        {[0, 1, 2, 3, 4].map((i) => (
          <rect
            key={i}
            x={780 - 20}
            y={1140 + i * 70}
            width={40}
            height={12}
            fill={GOLD}
            opacity={0.35 - i * 0.05}
            transform={`translate(${Math.sin(frame * 0.05 + i) * 10}, 0)`}
          />
        ))}
      </svg>
    </AbsoluteFill>
  );
};
