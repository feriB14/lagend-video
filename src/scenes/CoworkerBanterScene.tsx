import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CREAM, DARK, DARK2, GOLD, KenBurns, useSceneSpeed } from "./shared";

export const CoworkerBanterScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const t = frame * speed;

  const budiTalk = Math.sin(t * 0.25) * 8;
  const friendTalk = Math.cos(t * 0.22) * 8;
  const bonusFade = interpolate(t, [45, 95], [0.2, 0.95], { extrapolateRight: "clamp" });

  const fog = Array.from({ length: 12 }, (_, i) => ({
    x: ((i * 190 + t * 0.8) % 1260) - 180,
    y: 1280 + (i % 3) * 120,
    w: 260 + (i % 2) * 90,
  }));

  return (
    <AbsoluteFill>
      <KenBurns preset="static" zoom={1}>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <defs>
            <linearGradient id="coworkerBanterGrad1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#26221e" />
              <stop offset="100%" stopColor={DARK} />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="1080" height="1920" fill="url(#coworkerBanterGrad1)" />
          <rect x="0" y="1430" width="1080" height="490" fill={DARK2} />

          <g transform="translate(540, 420)" opacity={bonusFade}>
            <circle cx="0" cy="0" r="145" fill="none" stroke={GOLD} strokeWidth="6" strokeDasharray="24 16" />
            <circle cx="0" cy="0" r="105" fill={GOLD} opacity="0.16" />
            <line x1="-110" y1="-110" x2="110" y2="110" stroke="#ff6b6b" strokeWidth="14" strokeLinecap="round" />
            <line x1="110" y1="-110" x2="-110" y2="110" stroke="#ff6b6b" strokeWidth="14" strokeLinecap="round" />
          </g>

          <g transform={`translate(320, ${1430 + budiTalk * 0.4})`}>
            <rect x="-56" y="-270" width="112" height="270" rx="26" fill="#3b6e8c" />
            <circle cx="0" cy="-330" r="54" fill="#d6a17c" />
            <path d="M-46 -345 Q0 -400 46 -345 Z" fill="#1f242d" />
            <rect x="70" y="-440" width="230" height="82" rx="22" fill={CREAM} opacity="0.9" />
            <circle cx="135" cy="-399" r="10" fill={DARK} />
            <circle cx="185" cy="-399" r="10" fill={DARK} />
            <circle cx="235" cy="-399" r="10" fill={DARK} />
          </g>

          <g transform={`translate(760, ${1430 + friendTalk * 0.4})`}>
            <rect x="-56" y="-265" width="112" height="265" rx="26" fill="#7a6a53" />
            <circle cx="0" cy="-325" r="52" fill="#c99672" />
            <path d="M-45 -340 Q0 -395 45 -340 Z" fill="#2d2a26" />
            <rect x="-320" y="-455" width="240" height="84" rx="22" fill={GOLD} opacity="0.92" />
            <rect x="-280" y="-424" width="160" height="20" rx="10" fill={DARK} />
          </g>

          {fog.map((f, i) => (
            <ellipse key={i} cx={f.x} cy={f.y} rx={f.w * 0.5} ry="34" fill={CREAM} opacity="0.08" />
          ))}
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
