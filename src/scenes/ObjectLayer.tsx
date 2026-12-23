import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SceneObject } from "../types";
import { useSceneSpeed, DARK, DARK2, GOLD, CREAM } from "./shared";

const W = 1080;
const H = 1920;

// --- helper warna ---
const COLOR = {
  moon: "#fdf6d8",
  sun: "#ffd166",
  cloud: "#e8e2f4",
  star: "#fff7cc",
  rainbow: ["#ff6b6b", "#ffa94d", "#ffd43b", "#69db7c", "#4dabf7", "#9775fa"],
  treeTrunk: "#5a3a22",
  treeLeaf: "#2f6b3a",
  pine: "#1f5a34",
  bush: "#2c5a38",
  grass: "#3f7a45",
  rock: "#5b5b6b",
  hill: "#3a4a5c",
  mountain: "#3b315c",
  houseWall: "#b58b5a",
  houseRoof: "#7a3b2e",
  hutWall: "#a97c50",
  hutRoof: "#6b4226",
  gate: "#7a5c2e",
  bridge: "#8a6a3e",
  fence: "#6b4e2e",
  tower: "#5b4a6b",
  candi: "#4a3f5c",
  statue: "#6a6a7a",
  temple: "#5c4a6e",
  boat: "#6b4a2e",
  ship: "#4a3a2a",
  cart: "#7a5a32",
  bird: "#2a2a3a",
  fish: "#7aa7c7",
  cat: "#8a6a4a",
  dog: "#a0703a",
  horse: "#5a3a22",
  tiger: "#d98a2b",
  rooster: "#c94f4f",
  snake: "#5a7a3a",
  cow: "#e8e2d4",
  goat: "#bfb3a0",
  deer: "#8a5a32",
  elephant: "#7a7a8a",
  monkey: "#7a5a3a",
  rabbit: "#d8cfc0",
  fire: "#ff8a2b",
  fireCore: "#ffe066",
  torchWood: "#5a3a22",
  lamp: "#ffd166",
  candle: "#fff3c4",
  banner: "#c94f4f",
  flag: "#d94f4f",
  spear: "#6b4e2e",
  shield: "#8a8a9a",
  sword: "#cfd4dc",
  drum: "#8a5a32",
  well: "#5a5a6a",
  jar: "#8a6a4a",
  basket: "#a8844e",
  table: "#6b4a2e",
  chair: "#5c4228",
};

type AnimState = {
  rot: number;
  tx: number;
  ty: number;
  scaleX: number;
  scaleY: number;
  opacity: number;
  extra: number; // mis. sudut khusus
};

function animFor(action: SceneObject["action"], f: number, phase: number): AnimState {
  const base: AnimState = { rot: 0, tx: 0, ty: 0, scaleX: 1, scaleY: 1, opacity: 1, extra: 0 };
  switch (action) {
    case "sway":
      return { ...base, rot: Math.sin(f * 0.18 + phase) * 3 };
    case "spin":
      return { ...base, rot: (f * 1.5 + phase * 30) % 360 };
    case "bob":
      return { ...base, ty: Math.sin(f * 0.25 + phase) * 8, rot: Math.sin(f * 0.2 + phase) * 3 };
    case "float":
      return { ...base, tx: Math.sin(f * 0.1 + phase) * 14, ty: Math.cos(f * 0.08 + phase) * 6 };
    case "flicker":
      return { ...base, opacity: 0.75 + Math.sin(f * 0.6 + phase) * 0.2, scaleY: 1 + Math.sin(f * 0.5 + phase) * 0.06 };
    case "rise":
      return { ...base, ty: -Math.min(120, f * 0.5 + phase * 10) };
    case "set":
      return { ...base, ty: Math.min(120, f * 0.5 + phase * 10) };
    case "fly":
      return { ...base, tx: (f * 3 + phase * 100) % 1300 - 150, ty: Math.sin(f * 0.2 + phase) * 18 };
    case "swim":
      return { ...base, tx: (f * 1.4 + phase * 100) % 1300 - 150, ty: Math.sin(f * 0.3 + phase) * 6 };
    case "blink":
      return { ...base, opacity: 0.4 + Math.abs(Math.sin(f * 0.25 + phase)) * 0.6 };
    case "pulse":
      return { ...base, scaleX: 1 + Math.sin(f * 0.22 + phase) * 0.05, scaleY: 1 + Math.sin(f * 0.22 + phase) * 0.05 };
    case "fall":
      return { ...base, ty: (f * 4 + phase * 100) % 600 };
    default:
      return base;
  }
}

// --- gambar tiap kind (koordinat lokal, pusat di 0,0) ---
const drawObject = (o: SceneObject, f: number, phase: number): React.ReactNode => {
  const kind = o.kind;
  const a = animFor(o.action, f, phase);
  const tint = o.tint;

  // wrapper transform dasar
  const wrap = (content: React.ReactNode, extraTx = 0, extraTy = 0) => (
    <g
      transform={`translate(${o.x * W + a.tx + extraTx}, ${o.y * H + a.ty + extraTy}) rotate(${a.rot}) scale(${(o.scale ?? 1) * a.scaleX * (o.flip ? -1 : 1)}, ${(o.scale ?? 1) * a.scaleY})`}
      opacity={a.opacity}
    >
      {content}
    </g>
  );

  switch (kind) {
    case "moon":
      return wrap(
        <>
          <circle cx={0} cy={0} r={70} fill={tint ?? COLOR.moon} opacity={0.95} />
          <circle cx={0} cy={0} r={95} fill={tint ?? COLOR.moon} opacity={0.18} />
        </>
      );
    case "sun":
      return wrap(
        <>
          <circle cx={0} cy={0} r={80} fill={tint ?? COLOR.sun} />
          <circle cx={0} cy={0} r={120} fill={tint ?? COLOR.sun} opacity={0.25} />
          {Array.from({ length: 12 }).map((_, i) => {
            const ang = (i / 12) * Math.PI * 2 + f * 0.02;
            return (
              <line
                key={i}
                x1={Math.cos(ang) * 100}
                y1={Math.sin(ang) * 100}
                x2={Math.cos(ang) * 150}
                y2={Math.sin(ang) * 150}
                stroke={tint ?? COLOR.sun}
                strokeWidth={6}
                opacity={0.6}
              />
            );
          })}
        </>
      );
    case "cloud":
      return wrap(
        <>
          <ellipse cx={-40} cy={6} rx={50} ry={26} fill={tint ?? COLOR.cloud} opacity={0.9} />
          <ellipse cx={10} cy={-10} rx={60} ry={32} fill={tint ?? COLOR.cloud} opacity={0.95} />
          <ellipse cx={60} cy={8} rx={44} ry={24} fill={tint ?? COLOR.cloud} opacity={0.9} />
        </>
      );
    case "star":
      return wrap(
        <polygon
          points={Array.from({ length: 10 })
            .map((_, i) => {
              const r = i % 2 === 0 ? 18 : 7;
              const ang = (i / 10) * Math.PI * 2 - Math.PI / 2;
              return `${Math.cos(ang) * r},${Math.sin(ang) * r}`;
            })
            .join(" ")}
          fill={tint ?? COLOR.star}
        />
      );
    case "rainbow":
      return wrap(
        <>
          {COLOR.rainbow.map((c, i) => (
            <path
              key={i}
              d={`M ${-220 + i * 24},80 A ${220 - i * 24} ${220 - i * 24} 0 0 1 ${220 - i * 24},80`}
              stroke={c}
              strokeWidth={22}
              fill="none"
              opacity={0.7}
            />
          ))}
        </>
      );
    case "tree":
      return wrap(
        <>
          <rect x={-12} y={-110} width={24} height={110} fill={COLOR.treeTrunk} />
          <circle cx={0} cy={-150} r={60} fill={COLOR.treeLeaf} />
          <circle cx={-35} cy={-120} r={40} fill={COLOR.treeLeaf} opacity={0.9} />
          <circle cx={35} cy={-120} r={40} fill={COLOR.treeLeaf} opacity={0.9} />
        </>
      );
    case "palm":
      return wrap(
        <>
          <path d="M -6,-130 Q 8,-60 12,0 L -8,0 Q -8,-70 -14,-130 Z" fill={COLOR.treeTrunk} />
          {[-60, -30, 0, 30, 60].map((deg, i) => (
            <path
              key={i}
              d="M0,-130 Q60,-150 110,-110"
              stroke={COLOR.treeLeaf}
              strokeWidth={14}
              fill="none"
              transform={`rotate(${deg}, 0, -130)`}
              opacity={0.95}
            />
          ))}
        </>
      );
    case "pine":
      return wrap(
        <>
          <rect x={-10} y={-40} width={20} height={40} fill={COLOR.treeTrunk} />
          <polygon points="-55,-40 55,-40 0,-130" fill={COLOR.pine} />
          <polygon points="-45,-90 45,-90 0,-170" fill={COLOR.pine} />
          <polygon points="-35,-140 35,-140 0,-210" fill={COLOR.pine} />
        </>
      );
    case "bush":
      return wrap(
        <>
          <ellipse cx={-30} cy={-16} rx={40} ry={26} fill={COLOR.bush} />
          <ellipse cx={25} cy={-20} rx={44} ry={28} fill={COLOR.bush} />
          <ellipse cx={0} cy={-34} rx={36} ry={24} fill={COLOR.bush} />
        </>
      );
    case "grass":
      return wrap(
        <>
          {Array.from({ length: 10 }).map((_, i) => (
            <path
              key={i}
              d={`M ${-45 + i * 10},0 Q ${-40 + i * 10},-30 ${-45 + i * 10 + (i % 2 === 0 ? -4 : 4)},-50`}
              stroke={COLOR.grass}
              strokeWidth={5}
              fill="none"
            />
          ))}
        </>
      );
    case "rock":
      return wrap(
        <polygon points="-50,0 -30,-40 20,-46 55,0" fill={COLOR.rock} />
      );
    case "hill":
      return wrap(
        <path d="M -150,0 Q -80,-90 0,-70 Q 80,-90 150,0 Z" fill={COLOR.hill} />
      );
    case "mountain":
      return wrap(
        <>
          <polygon points="-200,0 0,-220 200,0" fill={COLOR.mountain} />
          <polygon points="-40,-170 0,-220 40,-170 0,-160" fill={CREAM} opacity={0.85} />
        </>
      );
    case "house":
      return wrap(
        <>
          <rect x={-70} y={-120} width={140} height={120} fill={COLOR.houseWall} />
          <polygon points="-90,-120 0,-200 90,-120" fill={COLOR.houseRoof} />
          <rect x={-18} y={-60} width={36} height={60} fill={DARK} />
          <rect x={30} y={-100} width={26} height={26} fill={GOLD} />
        </>
      );
    case "hut":
      return wrap(
        <>
          <rect x={-60} y={-100} width={120} height={100} fill={COLOR.hutWall} />
          <polygon points="-80,-100 0,-190 80,-100" fill={COLOR.hutRoof} />
        </>
      );
    case "gate":
      return wrap(
        <>
          <rect x={-70} y={-160} width={22} height={160} fill={COLOR.gate} />
          <rect x={48} y={-160} width={22} height={160} fill={COLOR.gate} />
          <rect x={-90} y={-180} width={180} height={22} fill={COLOR.gate} />
        </>
      );
    case "bridge":
      return wrap(
        <>
          <path d="M -160,0 Q 0,-80 160,0" stroke={COLOR.bridge} strokeWidth={22} fill="none" />
          {[-120, -60, 0, 60, 120].map((x, i) => (
            <line key={i} x1={x} y1={0} x2={x} y2={-60 - Math.abs(x) * 0.15} stroke={COLOR.bridge} strokeWidth={8} />
          ))}
        </>
      );
    case "fence":
      return wrap(
        <>
          <rect x={-100} y={-80} width={200} height={10} fill={COLOR.fence} />
          <rect x={-100} y={-40} width={200} height={10} fill={COLOR.fence} />
          {Array.from({ length: 9 }).map((_, i) => (
            <rect key={i} x={-100 + i * 24} y={-90} width={12} height={90} fill={COLOR.fence} />
          ))}
        </>
      );
    case "tower":
      return wrap(
        <>
          <rect x={-50} y={-180} width={100} height={180} fill={COLOR.tower} />
          <polygon points="-60,-180 0,-260 60,-180" fill={COLOR.tower} />
          <rect x={-12} y={-120} width={24} height={40} fill={GOLD} opacity={0.8} />
        </>
      );
    case "candi":
      return wrap(
        <>
          <rect x={-110} y={-80} width={220} height={80} fill={COLOR.candi} />
          <rect x={-85} y={-160} width={170} height={80} fill={COLOR.candi} />
          <rect x={-55} y={-230} width={110} height={70} fill={COLOR.candi} />
          <circle cx={0} cy={-260} r={20} fill={GOLD} />
        </>
      );
    case "statue":
      return wrap(
        <>
          <rect x={-50} y={-40} width={100} height={40} fill={COLOR.statue} />
          <rect x={-30} y={-160} width={60} height={120} rx={12} fill={COLOR.statue} />
          <circle cx={0} cy={-180} r={28} fill={COLOR.statue} />
        </>
      );
    case "temple":
      return wrap(
        <>
          <rect x={-100} y={-100} width={200} height={100} fill={COLOR.temple} />
          <polygon points="-130,-100 0,-220 130,-100" fill={COLOR.temple} />
          <circle cx={0} cy={-240} r={16} fill={GOLD} />
        </>
      );
    case "boat":
    case "canoe":
      return wrap(
        <>
          <path d="M -110,0 Q 0,40 110,0 L 90,-25 L -90,-25 Z" fill={COLOR.boat} />
          <line x1={0} y1={-25} x2={0} y2={-120} stroke={GOLD} strokeWidth={5} />
          <path d="M 0,-120 Q 60,-80 0,-30 Z" fill={CREAM} />
        </>
      );
    case "ship":
      return wrap(
        <>
          <path d="M -170,0 Q 0,60 170,0 L 140,-40 L -140,-40 Z" fill={COLOR.ship} />
          <line x1={0} y1={-40} x2={0} y2={-220} stroke={GOLD} strokeWidth={6} />
          <path d="M 0,-220 Q 90,-150 0,-50 Z" fill={CREAM} />
          <path d="M 0,-200 Q -80,-140 0,-50 Z" fill="#e8cf9b" />
        </>
      );
    case "cart":
      return wrap(
        <>
          <rect x={-110} y={-80} width={220} height={60} fill={COLOR.cart} />
          <circle cx={-70} cy={-10} r={26} fill={DARK2} />
          <circle cx={70} cy={-10} r={26} fill={DARK2} />
        </>
      );
    case "bird":
      return wrap(
        <>
          <path d="M 0,0 Q 20,-24 44,-6 Q 20,-10 0,0" fill={COLOR.bird} />
          <path d="M 10,8 Q 26,-4 42,8 Q 26,4 10,8" fill={COLOR.bird} opacity={0.8} />
        </>
      );
    case "fish":
      return wrap(
        <>
          <ellipse cx={0} cy={0} rx={50} ry={24} fill={tint ?? COLOR.fish} />
          <polygon points="46,0 70,-18 70,18" fill={tint ?? COLOR.fish} />
          <circle cx={-24} cy={-6} r={4} fill="#111" />
        </>
      );
    case "cat":
      return wrap(
        <>
          <ellipse cx={0} cy={-30} rx={36} ry={26} fill={tint ?? COLOR.cat} />
          <circle cx={30} cy={-64} r={22} fill={tint ?? COLOR.cat} />
          <polygon points="24,-82 30,-96 38,-82" fill={tint ?? COLOR.cat} />
          <polygon points="40,-82 46,-96 52,-80" fill={tint ?? COLOR.cat} />
          <path d="M -32,-40 Q -70,-60 -50,-20" stroke={tint ?? COLOR.cat} strokeWidth={8} fill="none" />
        </>
      );
    case "dog":
      return wrap(
        <>
          <ellipse cx={0} cy={-36} rx={48} ry={28} fill={tint ?? COLOR.dog} />
          <circle cx={42} cy={-72} r={24} fill={tint ?? COLOR.dog} />
          <polygon points="34,-92 42,-70 50,-92" fill={tint ?? COLOR.dog} />
          <path d="M -44,-46 Q -84,-64 -60,-24" stroke={tint ?? COLOR.dog} strokeWidth={10} fill="none" />
        </>
      );
    case "horse":
      return wrap(
        <>
          <ellipse cx={0} cy={-80} rx={100} ry={42} fill={tint ?? COLOR.horse} />
          <rect x={60} y={-160} width={36} height={90} rx={18} fill={tint ?? COLOR.horse} transform="rotate(25, 78, -120)" />
          <circle cx={95} cy={-172} r={26} fill={tint ?? COLOR.horse} />
          {[-70, -30, 30, 70].map((x, i) => (
            <rect key={i} x={x} y={-50} width={14} height={56} fill={tint ?? COLOR.horse} />
          ))}
        </>
      );
    case "tiger":
      return wrap(
        <>
          <ellipse cx={0} cy={-60} rx={95} ry={38} fill={tint ?? COLOR.tiger} />
          <circle cx={86} cy={-96} r={30} fill={tint ?? COLOR.tiger} />
          {[-60, -20, 20, 60].map((x, i) => (
            <rect key={i} x={x} y={-86} width={10} height={40} fill="#1a122b" opacity={0.7} />
          ))}
          {[-70, -30, 30, 70].map((x, i) => (
            <rect key={i} x={x} y={-30} width={16} height={40} fill={tint ?? COLOR.tiger} />
          ))}
        </>
      );
    case "rooster":
      return wrap(
        <>
          <ellipse cx={0} cy={-40} rx={40} ry={32} fill={tint ?? COLOR.rooster} />
          <circle cx={34} cy={-76} r={20} fill={tint ?? COLOR.rooster} />
          <path d="M 28,-96 Q 40,-110 52,-96 Q 44,-88 38,-94 Z" fill="#d94f4f" />
          <polygon points="50,-76 74,-70 50,-64" fill={GOLD} />
          <path d="M -36,-44 Q -70,-64 -76,-20 Q -50,-20 -30,-32" fill={tint ?? COLOR.rooster} />
        </>
      );
    case "snake":
      return wrap(
        <path
          d={`M -90,0 Q -40,-30 0,0 T 90,0`}
          stroke={tint ?? COLOR.snake}
          strokeWidth={16}
          fill="none"
          strokeLinecap="round"
        />
      );
    case "cow":
      return wrap(
        <>
          <ellipse cx={0} cy={-70} rx={95} ry={42} fill={tint ?? COLOR.cow} />
          <circle cx={88} cy={-96} r={28} fill={tint ?? COLOR.cow} />
          {[-70, -30, 30, 70].map((x, i) => (
            <rect key={i} x={x} y={-40} width={16} height={50} fill={tint ?? COLOR.cow} />
          ))}
        </>
      );
    case "goat":
      return wrap(
        <>
          <ellipse cx={0} cy={-56} rx={70} ry={32} fill={tint ?? COLOR.goat} />
          <circle cx={62} cy={-82} r={22} fill={tint ?? COLOR.goat} />
          <path d="M 56,-102 Q 46,-126 62,-118" stroke="#1a122b" strokeWidth={6} fill="none" />
          {[-50, -20, 20, 50].map((x, i) => (
            <rect key={i} x={x} y={-30} width={12} height={40} fill={tint ?? COLOR.goat} />
          ))}
        </>
      );
    case "deer":
      return wrap(
        <>
          <ellipse cx={0} cy={-70} rx={78} ry={34} fill={tint ?? COLOR.deer} />
          <rect x={42} y={-140} width={28} height={80} rx={12} fill={tint ?? COLOR.deer} />
          <circle cx={66} cy={-156} r={22} fill={tint ?? COLOR.deer} />
          <path d="M 62,-176 L 50,-210 M 62,-176 L 78,-210" stroke="#5a3a22" strokeWidth={6} />
          {[-52, -20, 20, 52].map((x, i) => (
            <rect key={i} x={x} y={-40} width={12} height={50} fill={tint ?? COLOR.deer} />
          ))}
        </>
      );
    case "elephant":
      return wrap(
        <>
          <ellipse cx={0} cy={-100} rx={120} ry={70} fill={tint ?? COLOR.elephant} />
          <circle cx={104} cy={-130} r={42} fill={tint ?? COLOR.elephant} />
          <path d="M 126,-110 Q 150,-30 120,10" stroke={tint ?? COLOR.elephant} strokeWidth={22} fill="none" />
          {[-80, -30, 30, 80].map((x, i) => (
            <rect key={i} x={x} y={-40} width={26} height={60} fill={tint ?? COLOR.elephant} />
          ))}
        </>
      );
    case "monkey":
      return wrap(
        <>
          <circle cx={0} cy={-70} r={46} fill={tint ?? COLOR.monkey} />
          <circle cx={0} cy={-110} r={32} fill={tint ?? COLOR.monkey} />
          <circle cx={-32} cy={-112} r={12} fill={tint ?? COLOR.monkey} />
          <circle cx={32} cy={-112} r={12} fill={tint ?? COLOR.monkey} />
          <path d="M 30,-70 Q 90,-40 60,-10" stroke={tint ?? COLOR.monkey} strokeWidth={12} fill="none" />
        </>
      );
    case "rabbit":
      return wrap(
        <>
          <ellipse cx={0} cy={-30} rx={38} ry={28} fill={tint ?? COLOR.rabbit} />
          <circle cx={26} cy={-60} r={22} fill={tint ?? COLOR.rabbit} />
          <ellipse cx={20} cy={-96} rx={8} ry={24} fill={tint ?? COLOR.rabbit} />
          <ellipse cx={38} cy={-96} rx={8} ry={24} fill={tint ?? COLOR.rabbit} />
          <circle cx={-30} cy={-26} r={10} fill={tint ?? COLOR.rabbit} />
        </>
      );
    case "torch":
      return wrap(
        <>
          <rect x={-6} y={-90} width={12} height={90} fill={COLOR.torchWood} />
          <ellipse cx={0} cy={-110} rx={16} ry={28} fill={COLOR.fire} />
          <ellipse cx={0} cy={-104} rx={8} ry={16} fill={COLOR.fireCore} />
          <circle cx={0} cy={-110} r={50} fill={COLOR.fire} opacity={0.18} />
        </>
      );
    case "fire":
    case "campfire":
      return wrap(
        <>
          <polygon points="-70,0 70,0 40,-20 -40,-20" fill={COLOR.torchWood} />
          <path d="M 0,-140 Q 40,-70 30,0 Q -10,20 -30,0 Q -50,-70 0,-140 Z" fill={COLOR.fire} />
          <path d="M 0,-110 Q 22,-60 16,0 Q 0,10 -16,0 Q -28,-60 0,-110 Z" fill={COLOR.fireCore} />
        </>
      );
    case "lamp":
      return wrap(
        <>
          <rect x={-4} y={-60} width={8} height={60} fill={DARK2} />
          <ellipse cx={0} cy={-76} rx={20} ry={26} fill={tint ?? COLOR.lamp} opacity={0.95} />
          <circle cx={0} cy={-76} r={46} fill={tint ?? COLOR.lamp} opacity={0.18} />
        </>
      );
    case "candle":
      return wrap(
        <>
          <rect x={-10} y={-40} width={20} height={40} fill={CREAM} />
          <ellipse cx={0} cy={-54} rx={6} ry={12} fill={COLOR.candle} />
        </>
      );
    case "banner":
      return wrap(
        <>
          <rect x={-4} y={-180} width={8} height={180} fill={COLOR.spear} />
          <path d="M 4,-170 Q 80,-150 60,-100 Q 50,-120 4,-130 Z" fill={tint ?? COLOR.banner} />
        </>
      );
    case "flag":
      return wrap(
        <>
          <rect x={-4} y={-180} width={8} height={180} fill={COLOR.spear} />
          <path d="M 4,-170 Q 90,-150 4,-110 Z" fill={tint ?? COLOR.flag} />
        </>
      );
    case "spear":
      return wrap(
        <>
          <line x1={0} y1={0} x2={0} y2={-200} stroke={COLOR.spear} strokeWidth={8} />
          <polygon points="0,-230 -14,-190 14,-190" fill={GOLD} />
        </>
      );
    case "shield":
      return wrap(
        <path d="M -60,-40 Q -60,-120 0,-140 Q 60,-120 60,-40 Q 40,10 0,20 Q -40,10 -60,-40 Z" fill={COLOR.shield} stroke={GOLD} strokeWidth={4} />
      );
    case "sword":
      return wrap(
        <>
          <rect x={-6} y={-160} width={12} height={140} fill={COLOR.sword} />
          <rect x={-40} y={-30} width={80} height={10} fill={GOLD} />
          <rect x={-8} y={-20} width={16} height={30} fill={COLOR.torchWood} />
        </>
      );
    case "drum":
      return wrap(
        <>
          <rect x={-70} y={-90} width={140} height={80} rx={10} fill={COLOR.drum} />
          <ellipse cx={0} cy={-90} rx={70} ry={16} fill={CREAM} />
        </>
      );
    case "well":
      return wrap(
        <>
          <rect x={-70} y={-80} width={140} height={80} fill={COLOR.well} />
          <rect x={-80} y={-96} width={160} height={18} fill={DARK2} />
          <line x1={-60} y1={-96} x2={-60} y2={-160} stroke={COLOR.torchWood} strokeWidth={6} />
          <line x1={60} y1={-96} x2={60} y2={-160} stroke={COLOR.torchWood} strokeWidth={6} />
          <line x1={-70} y1={-160} x2={70} y2={-160} stroke={COLOR.torchWood} strokeWidth={8} />
        </>
      );
    case "jar":
      return wrap(
        <>
          <path d="M -40,-80 Q -60,-40 -40,0 L 40,0 Q 60,-40 40,-80 Z" fill={COLOR.jar} />
          <ellipse cx={0} cy={-80} rx={36} ry={12} fill={DARK2} />
        </>
      );
    case "basket":
      return wrap(
        <>
          <path d="M -50,-60 Q -60,0 -40,0 L 40,0 Q 60,0 50,-60 Z" fill={COLOR.basket} />
          <path d="M -40,-60 Q 0,-110 40,-60" stroke={COLOR.basket} strokeWidth={6} fill="none" />
        </>
      );
    case "table":
      return wrap(
        <>
          <rect x={-90} y={-60} width={180} height={14} fill={COLOR.table} />
          <rect x={-80} y={-50} width={12} height={50} fill={COLOR.table} />
          <rect x={68} y={-50} width={12} height={50} fill={COLOR.table} />
        </>
      );
    case "chair":
      return wrap(
        <>
          <rect x={-40} y={-80} width={12} height={80} fill={COLOR.chair} />
          <rect x={28} y={-80} width={12} height={80} fill={COLOR.chair} />
          <rect x={-46} y={-30} width={92} height={12} fill={COLOR.chair} />
          <rect x={-40} y={-130} width={12} height={54} fill={COLOR.chair} />
        </>
      );
    default:
      return wrap(<circle cx={0} cy={-40} r={40} fill={GOLD} opacity={0.6} />);
  }
};

export const ObjectLayer: React.FC<{
  objects: SceneObject[];
  layer: "sky" | "far" | "back" | "mid" | "front" | "fore";
}> = ({ objects, layer }) => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const f = frame * speed;

  const filtered = objects.filter((o) => (o.layer ?? "mid") === layer);
  if (filtered.length === 0) return null;

  // urutkan berdasarkan y (yang y lebih besar digambar lebih belakang/awal)
  const sorted = [...filtered].sort((a, b) => b.y - a.y);

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        {sorted.map((o, i) => (
          <React.Fragment key={i}>{drawObject(o, f, i * 1.3)}</React.Fragment>
        ))}
      </svg>
    </AbsoluteFill>
  );
};
