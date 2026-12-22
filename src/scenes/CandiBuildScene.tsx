import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { DARK, DARK2, GOLD, CREAM, SkyDefs, Birds, KenBurns, useSceneSpeed } from "./shared";

export const CandiBuildScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const speed = useSceneSpeed();

  const progress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const totalLayers = 9;
  const baseY = 1480;
  const layerGap = 46;

  const bgCandis = 6;
  const bgReveal = progress;

  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="cbSky" />
          <rect width="1080" height="1920" fill="url(#cbSky)" />
          <circle cx="780" cy="420" r="90" fill="#fff6d6" opacity="0.85" />
          <Birds y={300} />

          <path d="M0,1540 Q540,1460 1080,1540 L1080,1920 L0,1920 Z" fill={DARK2} />

          {Array.from({ length: bgCandis }).map((_, i) => {
            const appearAt = (i + 1) / (bgCandis + 1);
            const op = interpolate(bgReveal, [appearAt - 0.08, appearAt + 0.04], [0, 0.75], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const x = 140 + i * 150 + (i % 2 === 0 ? -20 : 20);
            const s = 0.35 + (i % 3) * 0.08;
            return (
              <g key={i} transform={`translate(${x}, 1500) scale(${s})`} opacity={op}>
                <polygon points="-90,0 0,-150 90,0" fill={DARK} />
                <rect x="-56" y="-90" width="112" height="90" fill={DARK} />
                <polygon points="-70,-90 0,-170 70,-90" fill={DARK} />
                <rect x="-30" y="-140" width="60" height="50" fill={DARK} />
                <polygon points="-40,-140 0,-190 40,-140" fill={DARK} />
                <circle cx="0" cy="-200" r="10" fill={GOLD} opacity="0.9" />
              </g>
            );
          })}

          {Array.from({ length: totalLayers }).map((_, i) => {
            const layerWidth = 420 - i * 34;
            const x = 540 - layerWidth / 2;
            const y = baseY - i * layerGap;
            const layerProgress = Math.max(0, Math.min(1, progress * totalLayers - i));
            if (layerProgress <= 0) return null;
            const appear = interpolate(layerProgress, [0, 1], [0, 1], {
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.cubic),
            });
            const dropOffset = interpolate(appear, [0, 1], [-120, 0]);
            const op = appear;
            return (
              <g key={i} transform={`translate(0, ${dropOffset})`} opacity={op}>
                <rect
                  x={x}
                  y={y - layerGap + 6}
                  width={layerWidth}
                  height={layerGap - 6}
                  rx={8}
                  fill={i % 2 === 0 ? DARK : "#2c2047"}
                  stroke={GOLD}
                  strokeWidth="3"
                />
                <line
                  x1={x + 16}
                  y1={y - layerGap + 20}
                  x2={x + layerWidth - 16}
                  y2={y - layerGap + 20}
                  stroke={GOLD}
                  strokeWidth="2"
                  opacity="0.35"
                />
                {i === totalLayers - 1 && appear > 0.95 && (
                  <g>
                    <circle cx="540" cy={y - layerGap - 26} r="22" fill={GOLD} stroke="#fff" strokeWidth="3" />
                    <rect x="530" y={y - layerGap - 70} width="20" height="30" fill={GOLD} />
                  </g>
                )}
              </g>
            );
          })}

          {Array.from({ length: 20 }).map((_, i) => {
            const px = 300 + ((i * 97 + frame * speed * 6) % 480);
            const py = 1500 - ((i * 53 + frame * speed * 4) % 420);
            return <circle key={i} cx={px} cy={py} r={3 + (i % 3)} fill={CREAM} opacity={0.4} />;
          })}

          <circle
            cx="540"
            cy="1180"
            r={260 + Math.sin(frame * speed * 0.12) * 20}
            fill="#ffe29a"
            opacity={0.12 + progress * 0.1}
          />
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
