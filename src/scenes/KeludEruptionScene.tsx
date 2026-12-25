import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DARK, GOLD, CREAM, SkyDefs, useSceneSpeed } from "./shared";

export const KeludEruptionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const t = frame * speed;

  const smokeShift = (t * 0.9) % 180;
  const glowPulse = 0.45 + Math.sin(t * 0.08) * 0.25;
  const cloudDrift = Math.sin(t * 0.025) * 35;

  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <SkyDefs id="keludEruptionSky" />
          <radialGradient id="keludEruptionGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={GOLD} stopOpacity="0.85" />
            <stop offset="60%" stopColor="#E65100" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#E65100" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="1080" height="1920" fill="url(#keludEruptionSky)" />

        <ellipse cx="540" cy="860" rx="360" ry="200" fill="url(#keludEruptionGlow)" opacity={glowPulse} />

        <g transform={`translate(${cloudDrift}, 0)`} opacity={0.45}>
          <ellipse cx="260" cy="420" rx="180" ry="52" fill={CREAM} />
          <ellipse cx="820" cy="520" rx="210" ry="58" fill={CREAM} />
        </g>

        <g opacity={0.75}>
          {[0, 1, 2, 3, 4].map((i) => {
            const sy = 840 - ((smokeShift + i * 110) % 520);
            const sr = 60 + ((840 - sy) * 0.28);
            const sx = 540 + Math.sin(t * 0.04 + i) * 48;
            return (
              <circle
                key={i}
                cx={sx}
                cy={sy}
                r={sr}
                fill="#4E4242"
                opacity={Math.max(0.08, 0.65 - (840 - sy) / 620)}
              />
            );
          })}
        </g>

        <path d="M0,1360 L380,860 L700,860 L1080,1360 L1080,1920 L0,1920 Z" fill="#2A2326" />
        <path d="M380,860 Q540,940 700,860 L640,960 Q540,990 440,960 Z" fill="#E65100" opacity={0.7 + Math.sin(t * 0.1) * 0.2} />
        <path d="M0,1480 Q280,1340 540,1460 T1080,1420 L1080,1920 L0,1920 Z" fill={DARK} />

        <rect x="290" y="1560" width="500" height="86" rx="43" fill={DARK} stroke={GOLD} strokeWidth="4" opacity="0.9" />
        <text
          x="540"
          y="1615"
          textAnchor="middle"
          fill={CREAM}
          fontSize="38"
          fontWeight="bold"
          fontFamily="sans-serif"
        >
          Gunung Kelud
        </text>
      </svg>
    </AbsoluteFill>
  );
};
