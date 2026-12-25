import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CREAM, DARK, DARK2, GOLD, KenBurns, useSceneSpeed } from "./shared";

export const AllAroundWorkloadScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const t = frame * speed;

  const shrink = interpolate(t, [0, 140], [1, 0.84], { extrapolateRight: "clamp" });
  const lightDim = interpolate(t, [0, 140], [0.1, 0.52], { extrapolateRight: "clamp" });

  const items = [
    { angle: 0, label: "ADMIN", color: "#4da3ff", r: 310 },
    { angle: 2.09, label: "GUDANG", color: GOLD, r: 335 },
    { angle: 4.18, label: "PRODUKSI", color: "#ff7b54", r: 310 },
  ];

  const dust = Array.from({ length: 20 }, (_, i) => {
    const p = ((t * 0.015 + i * 0.08) % 1);
    return {
      x: 120 + ((i * 97) % 840) + Math.sin(t * 0.06 + i) * 18,
      y: 1560 - p * 1120,
      size: 5 + (i % 3) * 3,
      op: (1 - p) * 0.45,
    };
  });

  return (
    <AbsoluteFill>
      <KenBurns preset="slowZoomIn" zoom={1.08}>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <defs>
            <linearGradient id="allAroundWorkloadGrad1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#252c3a" />
              <stop offset="100%" stopColor={DARK} />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="1080" height="1920" fill="url(#allAroundWorkloadGrad1)" />
          <rect x="0" y="1420" width="1080" height="500" fill={DARK2} />

          <g transform="translate(540, 960)">
            {items.map((it, idx) => {
              const ang = it.angle + t * 0.045;
              const x = Math.cos(ang) * it.r;
              const y = Math.sin(ang) * (it.r * 0.58) - 80;
              const rot = Math.sin(t * 0.08 + idx) * 16;
              return (
                <g key={idx} transform={`translate(${x}, ${y}) rotate(${rot})`}>
                  <rect
                    x="-115"
                    y="-62"
                    width="230"
                    height="124"
                    rx="18"
                    fill={DARK2}
                    stroke={it.color}
                    strokeWidth="4"
                  />
                  <rect x="-82" y="-22" width="164" height="18" rx="9" fill={CREAM} opacity="0.85" />
                  <rect x="-56" y="14" width="112" height="14" rx="7" fill={it.color} />
                </g>
              );
            })}

            <g transform={`translate(0, 290) scale(${shrink})`}>
              <ellipse cx="0" cy="215" rx="120" ry="26" fill="#05070a" opacity="0.55" />
              <rect x="-54" y="-85" width="108" height="210" rx="26" fill="#3b6e8c" />
              <circle cx="0" cy="-145" r="54" fill="#d6a17c" />
              <path d="M-48 -160 Q0 -220 48 -160 Z" fill="#1f242d" />
              <path
                d="M-54 -55 L-175 -165 M54 -55 L175 -165"
                stroke="#d6a17c"
                strokeWidth="24"
                strokeLinecap="round"
              />
              <rect x="-42" y="120" width="34" height="95" rx="12" fill="#1d2b3a" />
              <rect x="8" y="120" width="34" height="95" rx="12" fill="#1d2b3a" />
            </g>
          </g>

          {dust.map((d, i) => (
            <circle key={i} cx={d.x} cy={d.y} r={d.size} fill={GOLD} opacity={d.op} />
          ))}

          <rect x="0" y="0" width="1080" height="1920" fill="#06080c" opacity={lightDim} />
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
