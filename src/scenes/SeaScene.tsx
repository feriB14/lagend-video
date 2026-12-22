import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DARK, GOLD, CREAM, SkyDefs, Birds, KenBurns, useSceneSpeed } from "./shared";

export const SeaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const w1 = frame * speed * 1.4;
  const w2 = frame * speed * 2.1;
  const boatY = Math.sin(frame * speed * 0.12) * 10;
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="seaSky" />
          <rect width="1080" height="1920" fill="url(#seaSky)" />
          <circle cx="760" cy={520 + Math.sin(frame * speed * 0.05) * 8} r="110" fill="#fff3c4" opacity="0.85" />
          <circle cx="760" cy="520" r="175" fill={GOLD} opacity="0.25" />
          <Birds y={420} />
          <rect x="0" y="1080" width="1080" height="840" fill="#1b2a4d" />
          {[0, 1, 2, 3].map((i) => (
            <path
              key={i}
              d={`M-200,${1120 + i * 90} Q240,${1060 + i * 90} 540,${1120 + i * 90} T1280,${1120 + i * 90} L1280,1920 L-200,1920 Z`}
              fill={i === 0 ? "#182746" : i === 1 ? "#13203a" : i === 2 ? "#0e182e" : "#0a1223"}
              transform={`translate(${i % 2 === 0 ? w1 % 400 : -(w2 % 400)},0)`}
            />
          ))}
          <g transform={`translate(0, ${boatY})`}>
            <path d="M140,1200 L340,1200 L300,1260 L180,1260 Z" fill={DARK} />
            <line x1="240" y1="1200" x2="240" y2="1080" stroke={GOLD} strokeWidth="5" />
            <path d="M240,1090 Q310,1120 240,1170 Z" fill={CREAM} />
          </g>
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
