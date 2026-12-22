import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

const GOLD = "#c9a96e";

export const MarketScene: React.FC = () => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame * 0.2) * 5;
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" style={{ width: "100%", height: "100%" }}>
        <rect width="1080" height="1920" fill="#080812" />
        {/* deretan lapak */}
        {[140, 400, 660, 920].map((x, i) => (
          <g key={i}>
            <rect x={x - 90} y="1100" width="180" height="80" fill="#15102a" />
            <path
              d={`M${x - 110},1100 L${x + 110},1100 L${x + 90 + sway},1020 L${x - 90 + sway},1020 Z`}
              fill={i % 2 === 0 ? "#3a1e2e" : "#1e2a3a"}
            />
            <rect x={x - 80} y="1180" width="30" height="300" fill="#0b0b18" />
            <rect x={x + 50} y="1180" width="30" height="300" fill="#0b0b18" />
            {/* barang dagangan */}
            {[0, 1, 2].map((j) => (
              <circle key={j} cx={x - 40 + j * 40} cy="1130" r="16" fill={GOLD} opacity="0.4" />
            ))}
          </g>
        ))}
        {/* keramaian */}
        {[220, 520, 820].map((x, i) => (
          <g key={i}>
            <rect x={x - 20} y="1500" width="40" height="140" rx="15" fill="#0b0b18" />
            <circle cx={x} cy="1470" r="24" fill="#0b0b18" />
          </g>
        ))}
      </svg>
    </AbsoluteFill>
  );
};
