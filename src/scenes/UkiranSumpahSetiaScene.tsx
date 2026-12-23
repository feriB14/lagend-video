import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CREAM, DARK, GOLD, KenBurns, useSceneSpeed } from "./shared";

export const UkiranSumpahSetiaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const t = frame * speed;
  const scanY = interpolate(t % 120, [0, 120], [420, 1480]);

  return (
    <AbsoluteFill style={{ backgroundColor: DARK }}>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <defs>
            <linearGradient id="beamGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={GOLD} stopOpacity="0" />
              <stop offset="50%" stopColor={GOLD} stopOpacity="0.45" />
              <stop offset="100%" stopColor={GOLD} stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x="140" y="380" width="800" height="1160" rx="28" fill="#1e1c1a" stroke={GOLD} strokeWidth="3" />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
            <text
              key={i}
              x="540"
              y={490 + i * 98}
              textAnchor="middle"
              fill={CREAM}
              fontSize="48"
              letterSpacing="14"
              opacity="0.88"
            >
              ᮊᮥᮒᮥᮊᮔ᮪ ᮞᮨᮒᮤᮃ
            </text>
          ))}
          <rect x="140" y={scanY - 40} width="800" height="80" fill="url(#beamGrad)" />
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
