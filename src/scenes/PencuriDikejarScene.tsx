import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DARK, GOLD, CREAM, useSceneSpeed } from "./shared";

const W = 1080;
const H = 1920;

type CarryItem = "bag" | "torch" | "stick" | null;

const Runner: React.FC<{
  x: number;
  y: number;
  scale: number;
  f: number;
  phase: number;
  shirt: string;
  pants: string;
  skin: string;
  hair: string;
  lean?: number;
  carrying?: CarryItem;
}> = ({ x, y, scale, f, phase, shirt, pants, skin, hair, lean = 0, carrying = null }) => {
  const swing = Math.sin(f * 0.65 + phase);
  const legAngle = swing * 42;
  const armAngle = -swing * 36;
  const bob = Math.abs(Math.sin(f * 0.65 + phase)) * 10;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx={0} cy={4} rx={70} ry={12} fill="#000" opacity={0.35} />
      <g transform={`translate(0, ${-bob}) rotate(${lean}, 0, -140)`}>
        <g transform={`rotate(${armAngle}, 0, -190)`}>
          <line x1={-30} y1={-190} x2={-50} y2={-120} stroke={skin} strokeWidth={18} strokeLinecap="round" />
        </g>
        <path
          d={`M -36,-224 Q ${-70 - swing * 12},-180 ${-52 - swing * 16},-128 L -30,-152 Z`}
          fill={shirt}
          opacity={0.8}
        />
        <g transform={`rotate(${legAngle}, 0, -110)`}>
          <line x1={-10} y1={-110} x2={-34} y2={-8} stroke={pants} strokeWidth={24} strokeLinecap="round" />
        </g>
        <g transform={`rotate(${-legAngle}, 0, -110)`}>
          <line x1={10} y1={-110} x2={34} y2={-8} stroke={pants} strokeWidth={24} strokeLinecap="round" />
        </g>
        <path d="M -46,-110 L -36,-230 Q 0,-244 36,-230 L 46,-110 Z" fill={shirt} />
        <circle cx={0} cy={-270} r={44} fill={skin} />
        <path d="M -44,-270 Q 0,-316 44,-270 L 40,-250 Q 0,-292 -40,-250 Z" fill={hair} />
        <circle cx={22} cy={-266} r={5} fill="#1a122b" />
        <g transform={`rotate(${armAngle * -1}, 0, -200)`}>
          <line x1={30} y1={-200} x2={50} y2={-130} stroke={skin} strokeWidth={18} strokeLinecap="round" />
          {carrying === "torch" && (
            <g transform="translate(50, -130)">
              <rect x={-5} y={-70} width={10} height={80} fill="#5a3a22" />
              <ellipse cx={0} cy={-84} rx={16} ry={26 + Math.sin(f * 0.6 + phase) * 6} fill="#ff8a2b" />
              <ellipse cx={0} cy={-78} rx={8} ry={15} fill="#ffe066" />
              <circle cx={0} cy={-84} r={46} fill="#ffb703" opacity={0.18} />
              {Array.from({ length: 6 }).map((_, i) => {
                const t = (f * 3 + i * 15) % 70;
                return (
                  <circle
                    key={i}
                    cx={Math.sin(f * 0.5 + i) * 12}
                    cy={-100 - t}
                    r={3}
                    fill="#ffd166"
                    opacity={Math.max(0, 1 - t / 70)}
                  />
                );
              })}
            </g>
          )}
          {carrying === "stick" && (
            <line x1={50} y1={-130} x2={104} y2={-206} stroke="#6b4e2e" strokeWidth={12} strokeLinecap="round" />
          )}
          {carrying === "bag" && (
            <g transform="translate(50, -130)">
              <ellipse cx={0} cy={34} rx={44} ry={40} fill="#8a6a3a" />
              <path d="M -30,14 Q 0,-8 30,14" stroke="#5a3a22" strokeWidth={6} fill="none" />
              <circle cx={0} cy={34} r={14} fill={GOLD} />
            </g>
          )}
        </g>
      </g>
    </g>
  );
};

export const PencuriDikejarScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const f = frame * speed;

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <defs>
          <linearGradient id="pencuriSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0b1026" />
            <stop offset="55%" stopColor="#1b2450" />
            <stop offset="100%" stopColor="#2a3a6b" />
          </linearGradient>
          <radialGradient id="pencuriMoonGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff6c4" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#fff6c4" stopOpacity="0" />
          </radialGradient>
          <mask id="pencuriMoonMask" maskUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}>
            <rect width={W} height={H} fill="#000" />
            <circle cx={840} cy={290} r={70} fill="#fff" />
            <circle cx={868} cy={276} r={62} fill="#000" />
          </mask>
        </defs>

        <rect width={W} height={H} fill="url(#pencuriSky)" />

        {Array.from({ length: 28 }).map((_, i) => {
          const sx = (i * 149 + 30) % W;
          const sy = (i * 83) % 760;
          const twinkle = 0.35 + Math.abs(Math.sin(f * 0.25 + i)) * 0.65;
          return <circle key={i} cx={sx} cy={sy} r={2 + (i % 3)} fill={CREAM} opacity={twinkle} />;
        })}

        <circle cx={840} cy={290} r={150} fill="url(#pencuriMoonGlow)" opacity={0.6} />
        <g mask="url(#pencuriMoonMask)">
          <circle cx={840} cy={290} r={70} fill="#fff3c4" />
        </g>

        {[0, 1, 2].map((i) => {
          const cx = ((i * 520 + f * 0.6) % 1500) - 200;
          const cy = 260 + i * 90;
          return (
            <g key={i} opacity={0.25}>
              <ellipse cx={cx} cy={cy} rx={140} ry={40} fill="#8a93b8" />
              <ellipse cx={cx + 80} cy={cy - 18} rx={90} ry={30} fill="#8a93b8" />
            </g>
          );
        })}

        <path d="M0,1150 Q 270,980 540,1150 T 1080,1150 L1080,1920 L0,1920 Z" fill="#131a38" />

        {[
          { x: 120, w: 230, h: 220, roof: 120 },
          { x: 420, w: 200, h: 180, roof: 100 },
          { x: 830, w: 250, h: 240, roof: 130 },
        ].map((hse, i) => (
          <g key={i} transform={`translate(${hse.x}, 1150)`}>
            <rect x={0} y={-hse.h} width={hse.w} height={hse.h} fill={DARK} />
            <polygon points={`-20,${-hse.h} ${hse.w / 2},${-hse.h - hse.roof} ${hse.w + 20},${-hse.h}`} fill="#2a1a2e" />
            <rect x={hse.w * 0.2} y={-hse.h + 40} width={40} height={50} fill={GOLD} opacity={0.55 + Math.sin(f * 0.3 + i) * 0.25} />
            <rect x={hse.w * 0.65} y={-hse.h + 40} width={40} height={50} fill={GOLD} opacity={0.45 + Math.sin(f * 0.28 + i + 2) * 0.25} />
          </g>
        ))}

        <path d="M0,1150 L1080,1150 L1080,1920 L0,1920 Z" fill="#0e1326" />
        <path d="M0,1160 Q 540,1180 1080,1160" stroke="#2a3350" strokeWidth={6} fill="none" />

        {[{ x: 80, s: 1 }, { x: 1020, s: 1.1 }].map((t, i) => (
          <g key={i} transform={`translate(${t.x}, 1150) scale(${t.s}) rotate(${Math.sin(f * 0.18 + i) * 2}, 0, 0)`}>
            <rect x={-10} y={-120} width={20} height={120} fill="#2a1a12" />
            <circle cy={-170} r={70} fill="#1f3a2a" />
            <circle cx={-40} cy={-130} r={46} fill="#1f3a2a" />
            <circle cx={40} cy={-130} r={46} fill="#1f3a2a" />
          </g>
        ))}

        <Runner x={210} y={1520} scale={0.72} f={f} phase={0.8} shirt="#7a3b2e" pants="#2a2a3a" skin="#f2c9a0" hair="#2a1a12" carrying="torch" />
        <Runner x={390} y={1540} scale={0.74} f={f} phase={1.6} shirt="#3a7ca5" pants="#2a2a3a" skin="#e8b98a" hair="#1a1208" carrying="stick" />
        <Runner x={560} y={1520} scale={0.74} f={f} phase={2.4} shirt="#555555" pants="#2a2a3a" skin="#f2c9a0" hair="#2a1a12" />
        <Runner x={800} y={1500} scale={0.84} f={f} phase={0} shirt="#2b2b2b" pants="#1a1a26" skin="#f2c9a0" hair="#1a1208" lean={10} carrying="bag" />

        {Array.from({ length: 16 }).map((_, i) => {
          const px = 150 + ((i * 53 + f * 6) % 700);
          const py = 1560 + (i % 3) * 12;
          return <circle key={i} cx={px} cy={py} r={6 + (i % 3) * 3} fill="#6b6b80" opacity={0.25} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};
