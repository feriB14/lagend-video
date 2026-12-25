import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CREAM, DARK, DARK2, GOLD, KenBurns, useSceneSpeed } from "./shared";

export const WaBarrageScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const t = frame * speed;

  const shakeX = Math.sin(t * 1.4) * interpolate(t, [0, 30, 140], [2, 11, 5], {
    extrapolateRight: "clamp",
  });
  const shakeY = Math.cos(t * 1.9) * 5;

  const bubbles = [
    { delay: 8, y: 420, w: 690, label: "07.15 - Cek laporan kemarin, ya." },
    { delay: 36, y: 660, w: 740, label: "07.30 - Sekalian cek stok gudang." },
    { delay: 66, y: 900, w: 780, label: "07.45 - Bantu bagian produksi sebentar." },
    { delay: 98, y: 1140, w: 810, label: "07.50 - Tolong cepat, ya, Bud." },
  ];

  const pulse = 1 + Math.sin(t * 0.25) * 0.06;

  const sparks = Array.from({ length: 24 }, (_, i) => {
    const p = ((t * 0.018 + i * 0.09) % 1);
    const angle = (i / 24) * Math.PI * 2;
    return {
      x: 540 + Math.cos(angle) * (180 + p * 420),
      y: 1460 - p * 980,
      r: 4 + (i % 3) * 2.5,
      op: (1 - p) * 0.7,
    };
  });

  return (
    <AbsoluteFill>
      <KenBurns preset="pushIn" zoom={1.12}>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <defs>
            <linearGradient id="waBarrageGrad1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#122229" />
              <stop offset="50%" stopColor={DARK2} />
              <stop offset="100%" stopColor={DARK} />
            </linearGradient>
            <radialGradient id="waBarrageGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#25d366" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#25d366" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect x="0" y="0" width="1080" height="1920" fill="url(#waBarrageGrad1)" />
          <circle cx="540" cy="860" r="520" fill="url(#waBarrageGlow)" />

          <g transform={`translate(${shakeX}, ${shakeY})`}>
            <rect
              x="90"
              y="220"
              width="900"
              height="1260"
              rx="64"
              fill="#0c151a"
              stroke={GOLD}
              strokeWidth="4"
              opacity="0.92"
            />
            <rect x="390" y="256" width="300" height="26" rx="13" fill="#23333d" />

            {bubbles.map((b, i) => {
              const p = interpolate(t, [b.delay, b.delay + 14], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              const bounce = Math.sin(p * Math.PI) * 14;
              return (
                <g
                  key={i}
                  transform={`translate(${140 + (1 - p) * 260}, ${b.y - bounce}) scale(${0.7 + p * 0.3})`}
                  opacity={p}
                >
                  <rect
                    x="0"
                    y="0"
                    width={b.w}
                    height="156"
                    rx="32"
                    fill={i === 3 ? "#5e222b" : "#1d3d33"}
                    stroke={i === 3 ? "#ff6b6b" : "#34d399"}
                    strokeWidth="3"
                  />
                  <circle cx="64" cy="78" r="24" fill={GOLD} />
                  <rect x="116" y="48" width={b.w - 170} height="22" rx="11" fill={CREAM} />
                  <rect
                    x="116"
                    y="92"
                    width={(b.w - 220) * 0.72}
                    height="18"
                    rx="9"
                    fill={CREAM}
                    opacity="0.6"
                  />
                </g>
              );
            })}

            <g transform={`translate(820, 1340) scale(${pulse})`}>
              <circle cx="0" cy="0" r="68" fill="#d9383a" />
              <rect x="-12" y="-36" width="24" height="46" rx="10" fill={CREAM} />
              <circle cx="0" cy="28" r="13" fill={CREAM} />
            </g>
          </g>

          {sparks.map((s, i) => (
            <circle key={i} cx={s.x} cy={s.y} r={s.r} fill={GOLD} opacity={s.op} />
          ))}
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
