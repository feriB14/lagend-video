import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CREAM, DARK, DARK2, GOLD, KenBurns, SkyDefs, useSceneSpeed } from "./shared";

export const KaabaBuildScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const speed = useSceneSpeed();
  const t = frame * speed;

  const rise = spring({
    frame: Math.floor(t),
    fps,
    config: { damping: 18, stiffness: 90 },
  });

  const cubeY = interpolate(rise, [0, 1], [1160, 920]);
  const glow = 0.25 + Math.sin(t * 0.08) * 0.1;

  return (
    <AbsoluteFill>
      <KenBurns preset="pullOut">
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="kaabaBuildSky" />
          <rect width="1080" height="1920" fill={DARK} />
          <circle cx="540" cy="1080" r="420" fill={GOLD} opacity={glow} />

          <ellipse cx="540" cy="1440" rx="430" ry="120" fill={DARK2} />
          <ellipse
            cx="540"
            cy="1440"
            rx="330"
            ry="86"
            fill="none"
            stroke={GOLD}
            strokeWidth="4"
            opacity={0.7}
          />

          <g transform={`translate(540, ${cubeY})`}>
            <polygon points="-220,-240 0,-340 220,-240 0,-140" fill="#262626" />
            <polygon points="-220,-240 0,-140 0,240 -220,140" fill="#141414" />
            <polygon points="0,-140 220,-240 220,140 0,240" fill="#1b1b1b" />

            <polygon points="-220,-130 0,-30 0,25 -220,-75" fill={GOLD} />
            <polygon points="0,-30 220,-130 220,-75 0,25" fill={GOLD} opacity={0.85} />

            <circle cx="205" cy="115" r="34" fill="#0b0b0b" stroke={GOLD} strokeWidth="6" />
            <rect x="-135" y="45" width="76" height="150" rx="6" fill="#2e2310" stroke={GOLD} strokeWidth="5" />
          </g>

          <text
            x="540"
            y="1700"
            textAnchor="middle"
            fill={CREAM}
            fontSize="40"
            letterSpacing="3"
          >
            BAITULLAH
          </text>
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
