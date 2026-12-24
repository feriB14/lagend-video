import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CREAM, DARK, DARK2, GOLD, KenBurns, SkyDefs, useSceneSpeed } from "./shared";

export const ZamzamSpringScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const t = frame * speed;

  const ripple1 = interpolate((t * 0.03) % 1, [0, 1], [30, 290]);
  const ripple2 = interpolate((t * 0.03 + 0.5) % 1, [0, 1], [30, 290]);
  const fountainH = 120 + Math.sin(t * 0.14) * 28;

  return (
    <AbsoluteFill>
      <KenBurns preset="pushIn">
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="zamzamSpringSky" />
          <rect width="1080" height="1920" fill={DARK} />
          <rect y="1120" width="1080" height="800" fill={DARK2} />

          <ellipse
            cx="540"
            cy="1320"
            rx={ripple1}
            ry={ripple1 * 0.34}
            fill="none"
            stroke="#6ad3ff"
            strokeWidth="5"
            opacity={interpolate(ripple1, [30, 290], [0.9, 0])}
          />
          <ellipse
            cx="540"
            cy="1320"
            rx={ripple2}
            ry={ripple2 * 0.34}
            fill="none"
            stroke={GOLD}
            strokeWidth="4"
            opacity={interpolate(ripple2, [30, 290], [0.7, 0])}
          />

          <ellipse cx="540" cy="1320" rx="145" ry="52" fill="#1d6fa5" />
          <path
            d={`M540 1320 C485 ${1320 - fountainH * 0.6}, 450 ${1320 - fountainH}, 540 ${1320 - fountainH * 1.15} C630 ${1320 - fountainH}, 595 ${1320 - fountainH * 0.6}, 540 1320 Z`}
            fill="#8fe3ff"
            opacity={0.78}
          />

          <circle cx="540" cy="1130" r="18" fill={GOLD} opacity={0.85} />
          <text
            x="540"
            y="1640"
            textAnchor="middle"
            fill={CREAM}
            fontSize="44"
            letterSpacing="4"
          >
            ZAMZAM
          </text>
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
