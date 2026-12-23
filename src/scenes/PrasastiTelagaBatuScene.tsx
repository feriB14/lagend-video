import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CREAM, DARK, DARK2, GOLD, KenBurns, SkyDefs, useSceneSpeed } from "./shared";

export const PrasastiTelagaBatuScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const t = frame * speed;
  const glow = interpolate(Math.sin(t * 0.06), [-1, 1], [0.35, 0.9]);
  const lift = interpolate(t, [0, 90], [26, 0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: DARK }}>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="prasastiTelagaBatuSky" />
          <rect width="1080" height="1920" fill="url(#skyGrad)" />
          <ellipse cx="540" cy="1460" rx="340" ry="70" fill={DARK2} opacity="0.85" />
          <g transform={`translate(0, ${lift})`}>
            <path
              d="M270 1440 L310 660 Q540 500 770 660 L810 1440 Z"
              fill="#2d2926"
              stroke={GOLD}
              strokeWidth="4"
            />
            <path d="M340 650 Q540 545 740 650 L720 695 Q540 610 360 695 Z" fill={DARK2} />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((row) => (
              <line
                key={row}
                x1="340"
                y1={760 + row * 72}
                x2="740"
                y2={760 + row * 72}
                stroke={GOLD}
                strokeOpacity={glow * 0.55}
                strokeWidth="2.5"
                strokeDasharray="18 10 8 12"
              />
            ))}
          </g>
          <text
            x="540"
            y="380"
            textAnchor="middle"
            fill={CREAM}
            fontSize="44"
            fontFamily="serif"
            letterSpacing="4"
          >
            TELAGA BATU
          </text>
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
