import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

const GOLD = "#c9a96e";

export const MountainScene: React.FC = () => {
  const frame = useCurrentFrame();
  const fogShift = (frame * 0.3) % 1080;
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" style={{ width: "100%", height: "100%" }}>
        <defs>
          <linearGradient id="skyMtn" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#221433" />
            <stop offset="100%" stopColor="#07070f" />
          </linearGradient>
        </defs>
        <rect width="1080" height="1920" fill="url(#skyMtn)" />
        <circle cx="760" cy="520" r="80" fill={GOLD} opacity="0.3" />
        {/* gunung jauh */}
        <polygon points="0,1300 320,880 640,1300" fill="#0f0b1c" />
        <polygon points="420,1300 760,800 1080,1300" fill="#0c0917" />
        {/* gunung dekat */}
        <polygon points="-80,1500 480,1000 1040,1500" fill="#06060f" />
        {/* salju di puncak */}
        <polygon points="440,1040 480,1000 520,1040 480,1060" fill={GOLD} opacity="0.25" />
        {/* kabut bergerak */}
        <ellipse cx={fogShift - 200} cy="1380" rx="420" ry="60" fill="#2a1f45" opacity="0.35" />
        <ellipse cx={1080 - fogShift + 200} cy="1480" rx="380" ry="50" fill="#2a1f45" opacity="0.25" />
      </svg>
    </AbsoluteFill>
  );
};
