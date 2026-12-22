import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DARK, DARK2, GOLD, SkyDefs, KenBurns, useSceneSpeed } from "./shared";

export const MarketScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const sway = Math.sin(frame * speed * 0.35) * 10;
  const walk = (frame * speed * 6) % 1600;
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="mktSky" />
          <rect width="1080" height="1920" fill="url(#mktSky)" />
          <rect x="0" y="1460" width="1080" height="460" fill={DARK2} />
          {[140, 400, 660, 920].map((x, i) => (
            <g key={i}>
              <rect x={x - 95} y="1080" width="190" height="90" fill={DARK} />
              <path d={`M${x - 115},1080 L${x + 115},1080 L${x + 95 + sway},990 L${x - 95 + sway},990 Z`} fill={i % 2 === 0 ? "#c94f4f" : "#3a7ca5"} />
              <rect x={x - 85} y="1170" width="32" height="320" fill={DARK} />
              <rect x={x + 53} y="1170" width="32" height="320" fill={DARK} />
              {[0, 1, 2].map((j) => (
                <circle key={j} cx={x - 40 + j * 40} cy="1115" r="18" fill={GOLD} />
              ))}
            </g>
          ))}
          {[0, 1, 2].map((i) => {
            const x = (walk + i * 420) % 1500 - 200;
            return (
              <g key={i} transform={`translate(${x}, 1450)`}>
                <rect x="-22" y="30" width="44" height="150" rx="16" fill={DARK} />
                <circle cx="0" cy="0" r="26" fill={DARK} />
              </g>
            );
          })}
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
