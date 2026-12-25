import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import {
  CREAM,
  DARK,
  DARK2,
  GOLD,
  KenBurns,
  SkyDefs,
  useSceneSpeed,
} from "./shared";

export const MorningCommuteScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const t = frame * speed;

  const phase1 = interpolate(t, [0, 45], [0, 1], { extrapolateRight: "clamp" });
  const phase2 = interpolate(t, [45, 110], [0, 1], { extrapolateRight: "clamp" });

  const sunY = interpolate(t, [0, 150], [420, 290], { extrapolateRight: "clamp" });
  const sunGlow = 0.28 + Math.sin(t * 0.06) * 0.06;

  const budiX = interpolate(t, [0, 150], [150, 620], { extrapolateRight: "clamp" });
  const stepCycle = t * 0.22;
  const legSwing = Math.sin(stepCycle) * 24 * (0.4 + 0.6 * phase1);
  const armSwing = Math.cos(stepCycle) * 18;
  const torsoBob = Math.abs(Math.sin(stepCycle)) * 7;
  const lean = 4 + phase2 * 4;

  const skyShift = interpolate(t, [0, 150], [0.15, 0.65], { extrapolateRight: "clamp" });
  const shadowSkew = interpolate(t, [0, 150], [-28, 18], { extrapolateRight: "clamp" });

  const clouds = [0, 1, 2].map((i) => ({
    x: ((i * 380 + t * (0.45 + i * 0.12)) % 1320) - 220,
    y: 230 + i * 85,
    scale: 0.8 + i * 0.2,
  }));

  const dustDots = Array.from({ length: 18 }, (_, i) => {
    const progress = ((t * (0.014 + (i % 4) * 0.003) + i * 0.11) % 1);
    return {
      x: budiX - 40 - progress * 240 + Math.sin(t * 0.05 + i) * 14,
      y: 1380 - progress * 170 + Math.cos(t * 0.07 + i) * 10,
      r: 3 + (i % 3) * 2.2,
      op: (1 - progress) * 0.55,
    };
  });

  return (
    <AbsoluteFill>
      <KenBurns preset="panRight" zoom={1.05}>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <defs>
            <SkyDefs id="morningCommuteSky" />
            <linearGradient id="morningCommuteGrad1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={DARK2} />
              <stop offset="55%" stopColor="#3b4d63" />
              <stop offset="100%" stopColor="#c98a5b" />
            </linearGradient>
            <radialGradient id="morningCommuteGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={GOLD} stopOpacity={sunGlow} />
              <stop offset="100%" stopColor={GOLD} stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect x="0" y="0" width="1080" height="1920" fill="url(#morningCommuteGrad1)" />
          <rect
            x="0"
            y="0"
            width="1080"
            height="1200"
            fill="url(#morningCommuteSky)"
            opacity={0.35 + skyShift * 0.35}
          />

          <circle cx="840" cy={sunY} r="280" fill="url(#morningCommuteGlow)" />
          <circle cx="840" cy={sunY} r="78" fill={GOLD} opacity="0.92" />

          {clouds.map((c, idx) => (
            <g key={idx} transform={`translate(${c.x}, ${c.y}) scale(${c.scale})`} opacity="0.22">
              <ellipse cx="0" cy="0" rx="110" ry="30" fill={CREAM} />
              <ellipse cx="-45" cy="-14" rx="58" ry="24" fill={CREAM} />
              <ellipse cx="48" cy="-10" rx="64" ry="26" fill={CREAM} />
            </g>
          ))}

          <path
            d="M0 1090 Q270 960 540 1050 T1080 1010 L1080 1440 L0 1440 Z"
            fill="#233042"
            opacity="0.72"
          />

          <g opacity="0.55">
            <rect x="740" y="760" width="110" height="630" fill={DARK2} />
            <rect x="870" y="650" width="140" height="740" fill="#182230" />
            <rect x="640" y="880" width="85" height="510" fill="#1d2838" />
          </g>

          <rect x="0" y="1380" width="1080" height="540" fill={DARK} />
          <line x1="0" y1="1380" x2="1080" y2="1380" stroke={GOLD} strokeWidth="3" opacity="0.45" />

          <g
            transform={`translate(${budiX}, 1405) skewX(${shadowSkew}) scale(1, 0.22)`}
            opacity="0.45"
          >
            <ellipse cx="0" cy="0" rx="95" ry="44" fill="#05070a" />
          </g>

          <g transform={`translate(${budiX}, ${1390 - torsoBob}) rotate(${lean})`}>
            <line
              x1="0"
              y1="-145"
              x2={legSwing}
              y2="-15"
              stroke="#243447"
              strokeWidth="24"
              strokeLinecap="round"
            />
            <line
              x1="0"
              y1="-145"
              x2={-legSwing}
              y2="-15"
              stroke="#192533"
              strokeWidth="24"
              strokeLinecap="round"
            />
            <line
              x1="0"
              y1="-255"
              x2={-armSwing}
              y2="-150"
              stroke="#3b6e8c"
              strokeWidth="20"
              strokeLinecap="round"
            />
            <rect x="-42" y="-295" width="84" height="162" rx="22" fill="#3b6e8c" />
            <rect x="-56" y="-275" width="22" height="110" rx="8" fill={GOLD} opacity="0.85" />
            <line
              x1="4"
              y1="-255"
              x2={armSwing + 18}
              y2="-155"
              stroke="#4d85a6"
              strokeWidth="20"
              strokeLinecap="round"
            />
            <circle cx="8" cy="-348" r="46" fill="#d6a17c" />
            <path d="M-38 -362 Q8 -415 54 -360 Q28 -384 -38 -362 Z" fill="#1f242d" />
            <rect x="-12" y="-312" width="28" height="22" fill="#c7926d" />
          </g>

          {dustDots.map((d, i) => (
            <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={CREAM} opacity={d.op} />
          ))}

          <rect
            x="0"
            y="0"
            width="1080"
            height="1920"
            fill={GOLD}
            opacity={Math.max(0, 0.22 - t * 0.004)}
          />
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
