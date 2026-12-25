import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DARK, GOLD, CREAM, useSceneSpeed } from "./shared";

export const KediriDisasterScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const t = frame * speed;

  const shakeX = Math.sin(t * 1.1) * 10;
  const shakeY = Math.cos(t * 0.9) * 6;
  const lavaRise = Math.min(1, t / 90);
  const plumeH = 260 + lavaRise * 420 + Math.sin(t * 0.14) * 30;
  const flash = t % 55 < 6 ? 0.55 : 0;

  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <linearGradient id="kediriDisasterSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1B0E12" />
            <stop offset="50%" stopColor="#6D1B1B" />
            <stop offset="100%" stopColor="#D84315" />
          </linearGradient>
          <linearGradient id="kediriDisasterLava" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={GOLD} />
            <stop offset="100%" stopColor="#BF360C" />
          </linearGradient>
        </defs>

        <rect width="1080" height="1920" fill="url(#kediriDisasterSky)" />
        <rect width="1080" height="1920" fill={CREAM} opacity={flash * 0.25} />

        <g transform={`translate(${shakeX}, ${shakeY})`}>
          <ellipse
            cx="540"
            cy={940 - plumeH * 0.45}
            rx={160 + lavaRise * 190}
            ry={plumeH * 0.55}
            fill="#2B1D1D"
            opacity={0.78}
          />

          <path
            d={`M540,940 Q480,${940 - plumeH * 0.6} ${460 - lavaRise * 40},${940 - plumeH} Q540,${910 - plumeH} ${620 + lavaRise * 40},${940 - plumeH} Q600,${940 - plumeH * 0.6} 540,940 Z`}
            fill="url(#kediriDisasterLava)"
          />

          <path d="M80,1480 L470,920 L610,920 L1000,1480 Z" fill="#2A1D1B" stroke={DARK} strokeWidth="8" />
          <path
            d={`M505,920 Q470,1150 ${430 - lavaRise * 40},1480 L545,1480 Q530,1150 560,920 Z`}
            fill="url(#kediriDisasterLava)"
          />

          <rect x="0" y="1440" width="1080" height="480" fill="#1F1514" />
          <path
            d={`M180,1440 L310,1620 L250,1920 M760,1440 L670,1660 L740,1920`}
            stroke="#FF6E40"
            strokeWidth={8 + lavaRise * 14}
            fill="none"
          />

          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const ang = (i / 8) * Math.PI - Math.PI;
            const dist = ((t * 5.2 + i * 70) % 520);
            const rx = 540 + Math.cos(ang) * dist;
            const ry = 920 + Math.sin(ang) * dist + dist * dist * 0.0012;
            return (
              <circle
                key={i}
                cx={rx}
                cy={ry}
                r={10 + (i % 3) * 6}
                fill={i % 2 === 0 ? GOLD : "#FF5722"}
              />
            );
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
