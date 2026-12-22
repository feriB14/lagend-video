import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

const GOLD = "#c9a96e";

export const StormScene: React.FC = () => {
  const frame = useCurrentFrame();
  const flash = frame % 45 < 3 ? 0.6 : 0.05;
  const cloudShift = (frame * 0.4) % 1080;
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" style={{ width: "100%", height: "100%" }}>
        <rect width="1080" height="1920" fill="#06060f" />
        <rect width="1080" height="1920" fill="#aaccff" opacity={flash * 0.2} />
        {/* awan tebal */}
        {[0, 1, 2].map((i) => (
          <ellipse
            key={i}
            cx={(cloudShift + i * 400) % 1400 - 100}
            cy={300 + i * 80}
            rx="420"
            ry="160"
            fill="#15102a"
            opacity="0.9"
          />
        ))}
        {/* kilat */}
        <polyline
          points="520,500 480,720 540,760 500,980"
          stroke={GOLD}
          strokeWidth="6"
          fill="none"
          opacity={flash}
        />
        {/* hujan */}
        {Array.from({ length: 40 }).map((_, i) => {
          const x = (i * 71) % 1080;
          const y = (i * 53 + frame * 18) % 1920;
          return (
            <line
              key={i}
              x1={x}
              y1={y}
              x2={x - 8}
              y2={y + 28}
              stroke="#8899bb"
              strokeWidth="1.5"
              opacity="0.35"
            />
          );
        })}
        {/* tanah basah */}
        <rect x="0" y="1600" width="1080" height="320" fill="#0a0a14" />
      </svg>
    </AbsoluteFill>
  );
};
