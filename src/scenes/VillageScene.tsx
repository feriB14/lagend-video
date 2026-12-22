import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

const GOLD = "#c9a96e";

export const VillageScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" style={{ width: "100%", height: "100%" }}>
        <rect width="1080" height="1920" fill="#080812" />
        <circle cx="200" cy="380" r="70" fill={GOLD} opacity="0.25" />
        {/* tanah */}
        <path d="M0,1280 Q540,1220 1080,1280 L1080,1920 L0,1920 Z" fill="#050510" />
        {/* deretan rumah */}
        {[160, 420, 680, 900].map((x, i) => (
          <g key={i}>
            <rect x={x - 70} y="1120" width="140" height="160" fill="#0b0b18" />
            <polygon points={`${x - 90},1120 ${x},1040 ${x + 90},1120`} fill="#0f0b1c" />
            <rect x={x - 20} y="1200" width="40" height="60" fill={GOLD} opacity="0.35" />
            {/* asap */}
            {[0, 1, 2].map((s) => (
              <circle
                key={s}
                cx={x + 40}
                cy={1000 - ((frame * 0.8 + s * 40 + i * 20) % 200)}
                r={10 + s * 4}
                fill="#2a1f45"
                opacity={0.35 - s * 0.08}
              />
            ))}
          </g>
        ))}
      </svg>
    </AbsoluteFill>
  );
};
