import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CREAM, DARK, DARK2, GOLD, useSceneSpeed } from "./shared";

export const YarmukChargeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const t = frame * speed;

  const waveOffset = interpolate(t, [0, 120], [-240, 260]);
  const rows = [0, 1, 2, 3];

  return (
    <AbsoluteFill style={{ backgroundColor: DARK }}>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <linearGradient id="yarmukSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={DARK} />
            <stop offset="55%" stopColor={DARK2} />
            <stop offset="100%" stopColor="#3b2c12" />
          </linearGradient>
        </defs>

        <rect width="1080" height="1920" fill="url(#yarmukSky)" />

        <path
          d="M0 1120 Q320 960 620 1080 T1080 1020 L1080 1920 L0 1920 Z"
          fill={DARK2}
          opacity="0.95"
        />

        {rows.map((row) => {
          const yBase = 860 + row * 155;
          const xShift = ((waveOffset + row * 75) % 420) - 180;
          return (
            <g key={row} transform={`translate(${xShift}, ${yBase})`}>
              {[0, 1, 2, 3, 4].map((col) => {
                const bob = Math.sin(t * 0.25 + row + col) * 14;
                const x = col * 190;
                return (
                  <g key={col} transform={`translate(${x}, ${bob})`}>
                    <ellipse cx="0" cy="40" rx="66" ry="26" fill={GOLD} opacity="0.22" />
                    <path
                      d="M-50 28 L42 28 L66 6 L44 -14 L-30 -8 Z"
                      fill={row === 1 && col === 2 ? GOLD : CREAM}
                    />
                    <line
                      x1="28"
                      y1="-14"
                      x2="130"
                      y2="-95"
                      stroke={GOLD}
                      strokeWidth="8"
                      strokeLinecap="round"
                    />
                    <polygon points="130,-95 162,-108 136,-76" fill={CREAM} />
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
