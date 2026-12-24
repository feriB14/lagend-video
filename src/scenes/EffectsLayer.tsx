import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SceneEffect } from "../types";
import { useSceneSpeed } from "./shared";

const W = 1080;
const H = 1920;

type EffectProps = { effect: SceneEffect; frame: number; speed: number; index: number };

const Rain: React.FC<EffectProps> = ({ effect, frame, speed }) => {
  const count = Math.min(80, effect.count ?? 50);
  const [x1, y1, x2, y2] = effect.area ?? [0, 0, 1, 1];
  return (
    <>
      {Array.from({ length: count }).map((_, i) => {
        const baseX = (i * 137.5) % W;
        const baseY = (i * 73.3) % H;
        const x = x1 * W + ((baseX / W) % Math.max(0.01, x2 - x1)) * (x2 - x1) * W;
        const y = y1 * H + (((baseY + frame * speed * 40) % H) / H) * (y2 - y1) * H;
        return (
          <line key={i} x1={x} y1={y} x2={x - 8} y2={y + 28} stroke="#bcd4ff" strokeWidth={2.5} opacity={0.55} />
        );
      })}
    </>
  );
};

const Snow: React.FC<EffectProps> = ({ effect, frame, speed }) => {
  const count = Math.min(80, effect.count ?? 40);
  return (
    <>
      {Array.from({ length: count }).map((_, i) => {
        const x = (i * 137.5) % W;
        const y = ((i * 73.3 + frame * speed * 10) % H);
        const drift = Math.sin(frame * 0.05 + i) * 12;
        return <circle key={i} cx={x + drift} cy={y} r={3 + (i % 3)} fill="#eef4ff" opacity={0.75} />;
      })}
    </>
  );
};

const Fog: React.FC<EffectProps> = ({ effect, frame, speed }) => {
  const opacity = effect.opacity ?? 0.22;
  const shift = (frame * speed * 12) % (W + 400);
  return (
    <>
      <ellipse cx={shift - 200} cy={H * 0.75} rx={W * 0.9} ry={H * 0.12} fill="#cfd6e8" opacity={opacity} />
      <ellipse cx={W - shift + 200} cy={H * 0.62} rx={W * 0.8} ry={H * 0.09} fill="#e6e9f5" opacity={opacity * 0.8} />
      <ellipse cx={shift - 200} cy={H * 0.5} rx={W * 0.7} ry={H * 0.07} fill="#d6dced" opacity={opacity * 0.6} />
    </>
  );
};

const Dust: React.FC<EffectProps> = ({ effect, frame, speed }) => {
  const count = Math.min(80, effect.count ?? 40);
  return (
    <>
      {Array.from({ length: count }).map((_, i) => {
        const x = (i * 97 + frame * speed * (2 + (i % 3))) % W;
        const y = (i * 53 + frame * speed * (1 + (i % 2))) % H;
        return <circle key={i} cx={x} cy={y} r={2 + (i % 3)} fill="#ffe7b3" opacity={0.45} />;
      })}
    </>
  );
};

const Smoke: React.FC<EffectProps> = ({ effect, frame, speed }) => {
  const count = Math.min(50, effect.count ?? 24);
  const cx0 = (effect.area ? (effect.area[0] + effect.area[2]) * 0.5 : 0.5) * W;
  return (
    <>
      {Array.from({ length: count }).map((_, i) => {
        const cycle = (frame * speed * 0.6 + i * 40) % 600;
        const x = cx0 + Math.sin(frame * 0.05 + i) * 30;
        const y = H * 0.9 - cycle;
        const r = 20 + (i % 6) * 6 + cycle * 0.06;
        return <circle key={i} cx={x} cy={y} r={r} fill="#9b93ad" opacity={Math.max(0, 0.4 - cycle / 1500)} />;
      })}
    </>
  );
};

const Spark: React.FC<EffectProps> = ({ effect, frame, speed }) => {
  const count = Math.min(60, effect.count ?? 30);
  const cx0 = (effect.area ? (effect.area[0] + effect.area[2]) * 0.5 : 0.5) * W;
  const cy0 = (effect.area ? (effect.area[1] + effect.area[3]) * 0.5 : 0.7) * H;
  return (
    <>
      {Array.from({ length: count }).map((_, i) => {
        const t = ((frame * speed * 2 + i * 30) % 120) / 120;
        const ang = (i * 2.399) % (Math.PI * 2);
        const r = 30 + t * 180;
        const x = cx0 + Math.cos(ang) * r;
        const y = cy0 + Math.sin(ang) * r * 0.6;
        return <circle key={i} cx={x} cy={y} r={3 + (i % 2)} fill="#ffd166" opacity={Math.max(0, 1 - t)} />;
      })}
    </>
  );
};

const Embers: React.FC<EffectProps> = ({ effect, frame, speed }) => {
  const count = Math.min(60, effect.count ?? 40);
  return (
    <>
      {Array.from({ length: count }).map((_, i) => {
        const x = (i * 131) % W;
        const y = H - ((i * 57 + frame * speed * (6 + (i % 4))) % H);
        const sway = Math.sin(frame * 0.1 + i) * 14;
        return <circle key={i} cx={x + sway} cy={y} r={2 + (i % 3)} fill="#ffb703" opacity={0.7} />;
      })}
    </>
  );
};

const Fireflies: React.FC<EffectProps> = ({ effect, frame, speed }) => {
  const count = Math.min(60, effect.count ?? 36);
  return (
    <>
      {Array.from({ length: count }).map((_, i) => {
        const x = (i * 167 + Math.sin(frame * speed * 0.1 + i) * 60) % W;
        const y = H * 0.4 + ((i * 83) % (H * 0.5)) + Math.sin(frame * speed * 0.15 + i) * 30;
        const glow = 0.3 + Math.abs(Math.sin(frame * speed * 0.25 + i)) * 0.7;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={14} fill="#ffe066" opacity={glow * 0.25} />
            <circle cx={x} cy={y} r={4} fill="#fff1b8" opacity={glow} />
          </g>
        );
      })}
    </>
  );
};

const Lightning: React.FC<EffectProps> = ({ frame, speed }) => {
  // kilat muncul setiap ~60 frame; durasi 4 frame
  const cycle = (frame * speed) % 90;
  if (cycle > 4) return null;
  const x = 200 + (Math.floor(frame / 90) * 137) % 600;
  return (
    <>
      <rect width={W} height={H} fill="#cfe4ff" opacity={0.18} />
      <polyline
        points={`${x},0 ${x - 40},340 ${x + 30},380 ${x - 20},700`}
        stroke="#fff6a1"
        strokeWidth={8}
        fill="none"
        opacity={1 - cycle / 4}
      />
    </>
  );
};

const Wind: React.FC<EffectProps> = ({ effect, frame, speed }) => {
  const count = Math.min(30, effect.count ?? 12);
  return (
    <>
      {Array.from({ length: count }).map((_, i) => {
        const x = ((frame * speed * 30 + i * 240) % (W + 400)) - 200;
        const y = 200 + ((i * 137) % (H - 400));
        return (
          <path
            key={i}
            d={`M ${x},${y} Q ${x + 120},${y - 24} ${x + 240},${y}`}
            stroke="#e6f0ff"
            strokeWidth={3}
            fill="none"
            opacity={0.35}
          />
        );
      })}
    </>
  );
};

const EFFECT_MAP: Record<string, React.FC<EffectProps>> = {
  rain: Rain,
  snow: Snow,
  fog: Fog,
  dust: Dust,
  smoke: Smoke,
  spark: Spark,
  embers: Embers,
  fireflies: Fireflies,
  lightning: Lightning,
  wind: Wind,
};

export const EffectsLayer: React.FC<{ effects: SceneEffect[] }> = ({ effects }) => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  if (!effects || effects.length === 0) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        {effects.map((eff, i) => {
          const Comp = EFFECT_MAP[eff.kind];
          if (!Comp) return null;
          return (
            <g key={i} opacity={eff.opacity ?? 1}>
              <Comp effect={eff} frame={frame} speed={speed} index={i} />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
