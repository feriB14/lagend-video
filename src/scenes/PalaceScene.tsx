import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DARK, DARK2, GOLD, SkyDefs, Birds, KenBurns, useSceneSpeed } from "./shared";

export const PalaceScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const flag = Math.sin(frame * speed * 0.35) * 14;
  const flag2 = Math.cos(frame * speed * 0.3) * 12;
  const glow = 0.35 + Math.sin(frame * speed * 0.15) * 0.12;
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="palSky" />
          <rect width="1080" height="1920" fill="url(#palSky)" />
          <circle cx="300" cy="460" r="95" fill="#fff6d6" opacity="0.85" />
          <Birds y={300} />
          <rect x="0" y="1540" width="1080" height="380" fill={DARK2} />
          <rect x="140" y="1120" width="800" height="420" fill={DARK} />
          {[240, 840].map((x, i) => (
            <g key={i}>
              <rect x={x - 45} y="880" width="90" height="240" fill={DARK} />
              <polygon points={`${x - 65},880 ${x},770 ${x + 65},880`} fill={DARK} />
              <line x1={x} y1="770" x2={x} y2="710" stroke={GOLD} strokeWidth="4" />
              <path d={`M${x},710 Q${x + 25 + (i === 0 ? flag : flag2)},695 ${x + 58 + (i === 0 ? flag : flag2)},705 L${x},725 Z`} fill={GOLD} />
            </g>
          ))}
          <path d="M420,1120 Q540,920 660,1120 Z" fill={DARK} />
          <circle cx="540" cy="940" r="18" fill={GOLD} />
          <path d="M480,1540 L480,1380 Q540,1310 600,1380 L600,1540 Z" fill="#3a2a55" />
          <circle cx="540" cy="1440" r="140" fill="#ffe29a" opacity={glow} />
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
