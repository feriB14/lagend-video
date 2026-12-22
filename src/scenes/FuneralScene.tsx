import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

const GOLD = "#c9a96e";

export const FuneralScene: React.FC = () => {
  const frame = useCurrentFrame();
  const smoke = (frame * 0.6) % 120;
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" style={{ width: "100%", height: "100%" }}>
        <rect width="1080" height="1920" fill="#06060f" />
        {/* bulan pucat */}
        <circle cx="540" cy="360" r="110" fill="#aaa" opacity="0.2" />
        {/* perapian */}
        <ellipse cx="540" cy="1320" rx="260" ry="40" fill="#15102a" />
        {[0, 1, 2, 3].map((i) => (
          <rect
            key={i}
            x={400 + i * 80}
            y={1280}
            width="40"
            height="140"
            fill="#0b0b18"
            transform={`rotate(${i % 2 === 0 ? -12 : 12}, ${420 + i * 80}, 1320)`}
          />
        ))}
        {/* api */}
        <path
          d="M480,1280 Q540,1140 600,1280 Z"
          fill={GOLD}
          opacity="0.6"
        />
        {/* asap membubung */}
        {[0, 1, 2, 3].map((i) => (
          <circle
            key={i}
            cx={540 + Math.sin(frame * 0.05 + i) * 30}
            cy={1120 - ((smoke + i * 30) % 400)}
            r={40 + i * 8}
            fill="#2a1f45"
            opacity={0.35 - i * 0.07}
          />
        ))}
        {/* pepohonan gelap */}
        {[120, 960].map((x, i) => (
          <polygon
            key={i}
            points={`${x - 60},1500 ${x},900 ${x + 60},1500`}
            fill="#0a0a14"
          />
        ))}
      </svg>
    </AbsoluteFill>
  );
};
