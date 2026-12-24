import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SceneObject } from "../types";
import { useSceneSpeed, DARK, DARK2, GOLD, CREAM } from "./shared";
import { useLayerOffset } from "../camera";

const W = 1080;
const H = 1920;

type AnimState = { rot: number; tx: number; ty: number; sx: number; sy: number; op: number };
const base: AnimState = { rot: 0, tx: 0, ty: 0, sx: 1, sy: 1, op: 1 };

function animFor(action: SceneObject["action"], f: number, phase: number): AnimState {
  switch (action) {
    case "sway": return { ...base, rot: Math.sin(f * 0.18 + phase) * 3 };
    case "spin": return { ...base, rot: (f * 1.5 + phase * 30) % 360 };
    case "bob": return { ...base, ty: Math.sin(f * 0.25 + phase) * 8, rot: Math.sin(f * 0.2 + phase) * 3 };
    case "float": return { ...base, tx: Math.sin(f * 0.1 + phase) * 14, ty: Math.cos(f * 0.08 + phase) * 6 };
    case "flicker": return { ...base, op: 0.75 + Math.sin(f * 0.6 + phase) * 0.2, sy: 1 + Math.sin(f * 0.5 + phase) * 0.06 };
    case "rise": return { ...base, ty: -Math.min(120, f * 0.5 + phase * 10) };
    case "set": return { ...base, ty: Math.min(120, f * 0.5 + phase * 10) };
    case "fly": return { ...base, tx: (f * 3 + phase * 100) % 1300 - 150, ty: Math.sin(f * 0.2 + phase) * 18 };
    case "swim": return { ...base, tx: (f * 1.4 + phase * 100) % 1300 - 150, ty: Math.sin(f * 0.3 + phase) * 6 };
    case "blink": return { ...base, op: 0.4 + Math.abs(Math.sin(f * 0.25 + phase)) * 0.6 };
    case "pulse": return { ...base, sx: 1 + Math.sin(f * 0.22 + phase) * 0.05, sy: 1 + Math.sin(f * 0.22 + phase) * 0.05 };
    case "fall": return { ...base, ty: (f * 4 + phase * 100) % 600 };
    case "drip": return { ...base, ty: (f * 2 + phase * 50) % 200 };
    default: return base;
  }
}

const C = {
  moon: "#fdf6d8", sun: "#ffd166", cloud: "#e8e2f4", star: "#fff7cc",
  treeTrunk: "#5a3a22", treeLeaf: "#2f6b3a", pine: "#1f5a34", bush: "#2c5a38", grass: "#3f7a45",
  rock: "#5b5b6b", hill: "#3a4a5c", mountain: "#3b315c", volcano: "#3a2a3a", lava: "#ff6b35",
  water: "#3a6fa5", waterDark: "#1e2d4a", waterfall: "#9ad0f5",
  bamboo: "#6b8a3a", flower: "#e88d67", mushroom: "#c94f4f",
  houseWall: "#b58b5a", houseRoof: "#7a3b2e", hutWall: "#a97c50", hutRoof: "#6b4226",
  gate: "#7a5c2e", bridge: "#8a6a3e", fence: "#6b4e2e", tower: "#5b4a6b",
  candi: "#4a3f5c", statue: "#6a6a7a", temple: "#5c4a6e", monument: "#6a6a7a", altar: "#7a5c2e",
  camp: "#6a6a5a", tent: "#8a6a3e", stall: "#c94f4f", ladder: "#8a6a3e",
  boat: "#6b4a2e", ship: "#4a3a2a", cart: "#7a5a32", chariot: "#6a4a2e", raft: "#8a6a3e",
  bird: "#2a2a3a", fish: "#7aa7c7", cat: "#8a6a4a", dog: "#a0703a", horse: "#5a3a22",
  tiger: "#d98a2b", rooster: "#c94f4f", snake: "#5a7a3a", cow: "#e8e2d4", goat: "#bfb3a0",
  deer: "#8a5a32", elephant: "#7a7a8a", monkey: "#7a5a3a", rabbit: "#d8cfc0", rhino: "#7a7a8a",
  crocodile: "#4a6a4a", owl: "#7a6a4a", bat: "#2a2a3a", crow: "#1a1a2a",
  butterfly: "#ff9ecb", dragonfly: "#4dd0e1", firefly: "#ffd166",
  fire: "#ff8a2b", fireCore: "#ffe066", torchWood: "#5a3a22", lamp: "#ffd166", candle: "#fff3c4",
  banner: "#c94f4f", flag: "#d94f4f", spear: "#6b4e2e", shield: "#8a8a9a", sword: "#cfd4dc",
  drum: "#8a5a32", well: "#5a5a6a", jar: "#8a6a4a", basket: "#a8844e", table: "#6b4a2e", chair: "#5c4228",
  bucket: "#8a6a4a", pot: "#6a5a4a", rope: "#b59b6a", arrow: "#8a6a3e", bow: "#8a6a3e",
  hammer: "#8a6a4a", axe: "#8a6a4a", hoe: "#8a6a4a", net: "#b59b6a", hook: "#8a8a9a",
  chest: "#8a5a32", key: "#ffd166", book: "#7a3b2e", scroll: "#f5e6c8",
};

// gambar tiap kind; koordinat lokal (0,0 = titik dasar)
const draw = (o: SceneObject, f: number, phase: number): React.ReactNode => {
  const a = animFor(o.action, f, phase);
  const sc = o.scale ?? 1;
  const tint = o.tint;
  const wrap = (content: React.ReactNode, extraTy = 0) => (
    <g
      transform={`translate(${o.x * W + a.tx}, ${o.y * H + a.ty + extraTy}) rotate(${a.rot}) scale(${sc * a.sx * (o.flip ? -1 : 1)}, ${sc * a.sy})`}
      opacity={a.op}
    >
      {content}
    </g>
  );

  switch (o.kind) {
    // --- langit ---
    case "moon": return wrap(<><circle r={70} fill={tint ?? C.moon} /><circle r={95} fill={tint ?? C.moon} opacity={0.18} /></>);
    case "sun": return wrap(<><circle r={80} fill={tint ?? C.sun} /><circle r={120} fill={tint ?? C.sun} opacity={0.25} />
      {Array.from({ length: 12 }).map((_, i) => { const ang = (i / 12) * Math.PI * 2 + f * 0.02; return <line key={i} x1={Math.cos(ang) * 100} y1={Math.sin(ang) * 100} x2={Math.cos(ang) * 150} y2={Math.sin(ang) * 150} stroke={tint ?? C.sun} strokeWidth={6} opacity={0.6} />; })}</>);
    case "cloud": return wrap(<><ellipse cx={-40} cy={6} rx={50} ry={26} fill={tint ?? C.cloud} opacity={0.92} /><ellipse cx={10} cy={-10} rx={60} ry={32} fill={tint ?? C.cloud} /><ellipse cx={60} cy={8} rx={44} ry={24} fill={tint ?? C.cloud} opacity={0.92} /></>);
    case "star": return wrap(<polygon points={Array.from({ length: 10 }).map((_, i) => { const r = i % 2 === 0 ? 18 : 7; const ang = (i / 10) * Math.PI * 2 - Math.PI / 2; return `${Math.cos(ang) * r},${Math.sin(ang) * r}`; }).join(" ")} fill={tint ?? C.star} />);
    case "rainbow": return wrap(<>{["#ff6b6b","#ffa94d","#ffd43b","#69db7c","#4dabf7","#9775fa"].map((c, i) => <path key={i} d={`M ${-220 + i * 24},80 A ${220 - i * 24} ${220 - i * 24} 0 0 1 ${220 - i * 24},80`} stroke={c} strokeWidth={22} fill="none" opacity={0.7} />)}</>);
    case "aurora": return wrap(<>{[0, 1, 2].map((i) => <path key={i} d={`M -300,${-40 - i * 30} Q -100,${-120 - i * 20} 0,${-60 - i * 30} T 300,${-100 - i * 10}`} stroke={i === 0 ? "#69db7c" : i === 1 ? "#4dabf7" : "#9775fa"} strokeWidth={28} fill="none" opacity={0.35} />)}</>);

    // --- alam ---
    case "tree": return wrap(<><rect x={-12} y={-110} width={24} height={110} fill={C.treeTrunk} /><circle cy={-150} r={60} fill={C.treeLeaf} /><circle cx={-35} cy={-120} r={40} fill={C.treeLeaf} /><circle cx={35} cy={-120} r={40} fill={C.treeLeaf} /></>);
    case "palm": return wrap(<><path d="M -6,-130 Q 8,-60 12,0 L -8,0 Q -8,-70 -14,-130 Z" fill={C.treeTrunk} />{[ -60, -30, 0, 30, 60 ].map((deg, i) => <path key={i} d="M0,-130 Q60,-150 110,-110" stroke={C.treeLeaf} strokeWidth={14} fill="none" transform={`rotate(${deg}, 0, -130)`} />)}</>);
    case "pine": return wrap(<><rect x={-10} y={-40} width={20} height={40} fill={C.treeTrunk} /><polygon points="-55,-40 55,-40 0,-130" fill={C.pine} /><polygon points="-45,-90 45,-90 0,-170" fill={C.pine} /><polygon points="-35,-140 35,-140 0,-210" fill={C.pine} /></>);
    case "bush": return wrap(<><ellipse cx={-30} cy={-16} rx={40} ry={26} fill={C.bush} /><ellipse cx={25} cy={-20} rx={44} ry={28} fill={C.bush} /><ellipse cy={-34} rx={36} ry={24} fill={C.bush} /></>);
    case "grass": return wrap(<>{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M ${-45 + i * 10},0 Q ${-40 + i * 10},-30 ${-45 + i * 10 + (i % 2 === 0 ? -4 : 4)},-50`} stroke={C.grass} strokeWidth={5} fill="none" />)}</>);
    case "rock": return wrap(<polygon points="-50,0 -30,-40 20,-46 55,0" fill={C.rock} />);
    case "hill": return wrap(<path d="M -150,0 Q -80,-90 0,-70 Q 80,-90 150,0 Z" fill={C.hill} />);
    case "mountain": return wrap(<><polygon points="-200,0 0,-220 200,0" fill={C.mountain} /><polygon points="-40,-170 0,-220 40,-170 0,-160" fill={CREAM} opacity={0.85} /></>);
    case "volcano": return wrap(<><polygon points="-160,0 0,-200 160,0" fill={C.volcano} /><polygon points="-30,-170 0,-200 30,-170 0,-150" fill={C.lava} /><path d={`M 0,-180 Q ${-10 + Math.sin(f * 0.4) * 6},${-120} -20,${-80}`} stroke={C.lava} strokeWidth={8} fill="none" /><circle cy={-220} r={30 + Math.sin(f * 0.5) * 10} fill={C.lava} opacity={0.4} /></>);
    case "waterfall": return wrap(<><rect x={-80} y={-300} width={160} height={40} fill={C.rock} />{[0, 1, 2, 3].map((i) => <rect key={i} x={-60 + i * 30} y={-260} width={20} height={260} fill={C.waterfall} opacity={0.7 + 0.1 * Math.sin(f * 0.3 + i)} />)}<ellipse cy={0} rx={100} ry={16} fill={C.water} /></>);
    case "river": return wrap(<path d="M -400,0 Q -200,-30 0,0 T 400,0" stroke={C.water} strokeWidth={40} fill="none" opacity={0.7} />);
    case "pond": return wrap(<><ellipse rx={200} ry={60} fill={C.waterDark} /><ellipse rx={180} ry={48} fill={C.water} opacity={0.8} /><ellipse cx={-40} cy={-6} rx={30} ry={6} fill={CREAM} opacity={0.3} /></>);
    case "bamboo": return wrap(<>{Array.from({ length: 6 }).map((_, i) => <rect key={i} x={-50 + i * 18} y={-280 + (i % 2) * 20} width={12} height={280 - (i % 2) * 20} fill={C.bamboo} />)}</>);
    case "flower": return wrap(<><line x1={0} y1={0} x2={0} y2={-40} stroke={C.treeLeaf} strokeWidth={4} /><circle cy={-44} r={12} fill={tint ?? C.flower} /><circle cy={-44} r={5} fill={GOLD} /></>);
    case "mushroom": return wrap(<><rect x={-8} y={-30} width={16} height={30} fill={CREAM} /><ellipse cy={-34} rx={30} ry={18} fill={tint ?? C.mushroom} /><circle cx={-8} cy={-40} r={4} fill={CREAM} /><circle cx={8} cy={-36} r={3} fill={CREAM} /></>);

    // --- bangunan ---
    case "house": return wrap(<><rect x={-70} y={-120} width={140} height={120} fill={C.houseWall} /><polygon points="-90,-120 0,-200 90,-120" fill={C.houseRoof} /><rect x={-18} y={-60} width={36} height={60} fill={DARK} /><rect x={30} y={-100} width={26} height={26} fill={GOLD} /></>);
    case "hut": return wrap(<><rect x={-60} y={-100} width={120} height={100} fill={C.hutWall} /><polygon points="-80,-100 0,-190 80,-100" fill={C.hutRoof} /></>);
    case "gate": return wrap(<><rect x={-70} y={-160} width={22} height={160} fill={C.gate} /><rect x={48} y={-160} width={22} height={160} fill={C.gate} /><rect x={-90} y={-180} width={180} height={22} fill={C.gate} /></>);
    case "bridge": return wrap(<><path d="M -160,0 Q 0,-80 160,0" stroke={C.bridge} strokeWidth={22} fill="none" />{[ -120, -60, 0, 60, 120 ].map((x, i) => <line key={i} x1={x} y1={0} x2={x} y2={-60 - Math.abs(x) * 0.15} stroke={C.bridge} strokeWidth={8} />)}</>);
    case "fence": return wrap(<><rect x={-100} y={-80} width={200} height={10} fill={C.fence} /><rect x={-100} y={-40} width={200} height={10} fill={C.fence} />{Array.from({ length: 9 }).map((_, i) => <rect key={i} x={-100 + i * 24} y={-90} width={12} height={90} fill={C.fence} />)}</>);
    case "tower": return wrap(<><rect x={-50} y={-180} width={100} height={180} fill={C.tower} /><polygon points="-60,-180 0,-260 60,-180" fill={C.tower} /><rect x={-12} y={-120} width={24} height={40} fill={GOLD} /></>);
    case "candi": return wrap(<><rect x={-110} y={-80} width={220} height={80} fill={C.candi} /><rect x={-85} y={-160} width={170} height={80} fill={C.candi} /><rect x={-55} y={-230} width={110} height={70} fill={C.candi} /><circle cy={-260} r={20} fill={GOLD} /></>);
    case "statue": return wrap(<><rect x={-50} y={-40} width={100} height={40} fill={C.statue} /><rect x={-30} y={-160} width={60} height={120} rx={12} fill={C.statue} /><circle cy={-180} r={28} fill={C.statue} /></>);
    case "temple": return wrap(<><rect x={-100} y={-100} width={200} height={100} fill={C.temple} /><polygon points="-130,-100 0,-220 130,-100" fill={C.temple} /><circle cy={-240} r={16} fill={GOLD} /></>);
    case "monument": return wrap(<><rect x={-40} y={-200} width={80} height={200} fill={C.monument} /><polygon points="-60,-200 0,-280 60,-200" fill={C.monument} /></>);
    case "altar": return wrap(<><rect x={-60} y={-60} width={120} height={60} fill={C.altar} /><rect x={-80} y={-70} width={160} height={14} fill={C.altar} /><circle cy={-86} r={10} fill={GOLD} /></>);
    case "camp": return wrap(<><polygon points="-80,0 0,-70 80,0" fill={C.tent} /><rect x={-10} y={-60} width={20} height={60} fill={DARK} /></>);
    case "tent": return wrap(<polygon points="-70,0 0,-90 70,0" fill={C.tent} />);
    case "stall": return wrap(<><rect x={-90} y={-90} width={180} height={90} fill={DARK} /><polygon points="-100,-90 100,-90 90,-140 -90,-140" fill={C.stall} /><rect x={-80} y={-70} width={40} height={20} fill={GOLD} /><rect x={20} y={-70} width={40} height={20} fill={GOLD} /></>);
    case "ladder": return wrap(<><line x1={-20} y1={0} x2={-20} y2={-200} stroke={C.ladder} strokeWidth={8} /><line x1={20} y1={0} x2={20} y2={-200} stroke={C.ladder} strokeWidth={8} />{Array.from({ length: 6 }).map((_, i) => <line key={i} x1={-20} y1={-30 - i * 32} x2={20} y2={-30 - i * 32} stroke={C.ladder} strokeWidth={6} />)}</>);
    case "well": return wrap(<><rect x={-70} y={-80} width={140} height={80} fill={C.well} /><rect x={-80} y={-96} width={160} height={18} fill={DARK2} /><line x1={-60} y1={-96} x2={-60} y2={-160} stroke={C.torchWood} strokeWidth={6} /><line x1={60} y1={-96} x2={60} y2={-160} stroke={C.torchWood} strokeWidth={6} /><line x1={-70} y1={-160} x2={70} y2={-160} stroke={C.torchWood} strokeWidth={8} /></>);

    // --- kendaraan ---
    case "boat": case "canoe": return wrap(<><path d="M -110,0 Q 0,40 110,0 L 90,-25 L -90,-25 Z" fill={C.boat} /><line x1={0} y1={-25} x2={0} y2={-120} stroke={GOLD} strokeWidth={5} /><path d="M 0,-120 Q 60,-80 0,-30 Z" fill={CREAM} /></>);
    case "ship": return wrap(<><path d="M -170,0 Q 0,60 170,0 L 140,-40 L -140,-40 Z" fill={C.ship} /><line x1={0} y1={-40} x2={0} y2={-220} stroke={GOLD} strokeWidth={6} /><path d="M 0,-220 Q 90,-150 0,-50 Z" fill={CREAM} /><path d="M 0,-200 Q -80,-140 0,-50 Z" fill="#e8cf9b" /></>);
    case "cart": return wrap(<><rect x={-110} y={-80} width={220} height={60} fill={C.cart} /><circle cx={-70} cy={-10} r={26} fill={DARK2} /><circle cx={70} cy={-10} r={26} fill={DARK2} /></>);
    case "chariot": return wrap(<><rect x={-90} y={-80} width={180} height={60} fill={C.chariot} /><circle cx={-60} cy={-10} r={26} fill={DARK2} /><circle cx={60} cy={-10} r={26} fill={DARK2} /><line x1={-90} y1={-40} x2={-160} y2={-40} stroke={C.chariot} strokeWidth={6} /></>);
    case "raft": return wrap(<>{[0, 1, 2, 3].map((i) => <rect key={i} x={-100} y={-10 - i * 12} width={200} height={10} fill={C.raft} />)}<line x1={0} y1={-50} x2={0} y2={-140} stroke={GOLD} strokeWidth={5} /></>);

    // --- hewan ---
    case "bird": return wrap(<><path d="M 0,0 Q 20,-24 44,-6 Q 20,-10 0,0" fill={C.bird} /><path d="M 10,8 Q 26,-4 42,8 Q 26,4 10,8" fill={C.bird} opacity={0.8} /></>);
    case "fish": return wrap(<><ellipse rx={50} ry={24} fill={tint ?? C.fish} /><polygon points="46,0 70,-18 70,18" fill={tint ?? C.fish} /><circle cx={-24} cy={-6} r={4} fill="#111" /></>);
    case "cat": return wrap(<><ellipse cy={-30} rx={36} ry={26} fill={tint ?? C.cat} /><circle cx={30} cy={-64} r={22} fill={tint ?? C.cat} /><polygon points="24,-82 30,-96 38,-82" fill={tint ?? C.cat} /><polygon points="40,-82 46,-96 52,-80" fill={tint ?? C.cat} /><path d="M -32,-40 Q -70,-60 -50,-20" stroke={tint ?? C.cat} strokeWidth={8} fill="none" /></>);
    case "dog": return wrap(<><ellipse cy={-36} rx={48} ry={28} fill={tint ?? C.dog} /><circle cx={42} cy={-72} r={24} fill={tint ?? C.dog} /><polygon points="34,-92 42,-70 50,-92" fill={tint ?? C.dog} /><path d="M -44,-46 Q -84,-64 -60,-24" stroke={tint ?? C.dog} strokeWidth={10} fill="none" /></>);
    case "horse": return wrap(<><ellipse cy={-80} rx={100} ry={42} fill={tint ?? C.horse} /><rect x={60} y={-160} width={36} height={90} rx={18} fill={tint ?? C.horse} transform="rotate(25, 78, -120)" /><circle cx={95} cy={-172} r={26} fill={tint ?? C.horse} />{[ -70, -30, 30, 70 ].map((x, i) => <rect key={i} x={x} y={-50} width={14} height={56} fill={tint ?? C.horse} />)}</>);
    case "tiger": return wrap(<><ellipse cy={-60} rx={95} ry={38} fill={tint ?? C.tiger} /><circle cx={86} cy={-96} r={30} fill={tint ?? C.tiger} />{[ -60, -20, 20, 60 ].map((x, i) => <rect key={i} x={x} y={-86} width={10} height={40} fill="#1a122b" opacity={0.7} />)}</>);
    case "rooster": return wrap(<><ellipse cy={-40} rx={40} ry={32} fill={tint ?? C.rooster} /><circle cx={34} cy={-76} r={20} fill={tint ?? C.rooster} /><path d="M 28,-96 Q 40,-110 52,-96 Q 44,-88 38,-94 Z" fill="#d94f4f" /><polygon points="50,-76 74,-70 50,-64" fill={GOLD} /><path d="M -36,-44 Q -70,-64 -76,-20 Q -50,-20 -30,-32" fill={tint ?? C.rooster} /></>);
    case "snake": return wrap(<path d="M -90,0 Q -40,-30 0,0 T 90,0" stroke={tint ?? C.snake} strokeWidth={16} fill="none" strokeLinecap="round" />);
    case "cow": return wrap(<><ellipse cy={-70} rx={95} ry={42} fill={tint ?? C.cow} /><circle cx={88} cy={-96} r={28} fill={tint ?? C.cow} />{[ -70, -30, 30, 70 ].map((x, i) => <rect key={i} x={x} y={-40} width={16} height={50} fill={tint ?? C.cow} />)}</>);
    case "goat": return wrap(<><ellipse cy={-56} rx={70} ry={32} fill={tint ?? C.goat} /><circle cx={62} cy={-82} r={22} fill={tint ?? C.goat} /><path d="M 56,-102 Q 46,-126 62,-118" stroke="#1a122b" strokeWidth={6} fill="none" />{[ -50, -20, 20, 50 ].map((x, i) => <rect key={i} x={x} y={-30} width={12} height={40} fill={tint ?? C.goat} />)}</>);
    case "deer": return wrap(<><ellipse cy={-70} rx={78} ry={34} fill={tint ?? C.deer} /><rect x={42} y={-140} width={28} height={80} rx={12} fill={tint ?? C.deer} /><circle cx={66} cy={-156} r={22} fill={tint ?? C.deer} /><path d="M 62,-176 L 50,-210 M 62,-176 L 78,-210" stroke="#5a3a22" strokeWidth={6} />{[ -52, -20, 20, 52 ].map((x, i) => <rect key={i} x={x} y={-40} width={12} height={50} fill={tint ?? C.deer} />)}</>);
    case "elephant": return wrap(<><ellipse cy={-100} rx={120} ry={70} fill={tint ?? C.elephant} /><circle cx={104} cy={-130} r={42} fill={tint ?? C.elephant} /><path d="M 126,-110 Q 150,-30 120,10" stroke={tint ?? C.elephant} strokeWidth={22} fill="none" />{[ -80, -30, 30, 80 ].map((x, i) => <rect key={i} x={x} y={-40} width={26} height={60} fill={tint ?? C.elephant} />)}</>);
    case "monkey": return wrap(<><circle cy={-70} r={46} fill={tint ?? C.monkey} /><circle cy={-110} r={32} fill={tint ?? C.monkey} /><circle cx={-32} cy={-112} r={12} fill={tint ?? C.monkey} /><circle cx={32} cy={-112} r={12} fill={tint ?? C.monkey} /><path d="M 30,-70 Q 90,-40 60,-10" stroke={tint ?? C.monkey} strokeWidth={12} fill="none" /></>);
    case "rabbit": return wrap(<><ellipse cy={-30} rx={38} ry={28} fill={tint ?? C.rabbit} /><circle cx={26} cy={-60} r={22} fill={tint ?? C.rabbit} /><ellipse cx={20} cy={-96} rx={8} ry={24} fill={tint ?? C.rabbit} /><ellipse cx={38} cy={-96} rx={8} ry={24} fill={tint ?? C.rabbit} /><circle cx={-30} cy={-26} r={10} fill={tint ?? C.rabbit} /></>);
    case "rhino": return wrap(<><ellipse cy={-90} rx={110} ry={60} fill={tint ?? C.rhino} /><circle cx={96} cy={-116} r={38} fill={tint ?? C.rhino} /><polygon points="128,-116 160,-132 132,-100" fill={CREAM} />{[ -70, -20, 30, 80 ].map((x, i) => <rect key={i} x={x} y={-40} width={22} height={56} fill={tint ?? C.rhino} />)}</>);
    case "crocodile": return wrap(<><ellipse cy={-24} rx={110} ry={24} fill={tint ?? C.crocodile} /><polygon points="100,-24 180,-16 100,-6" fill={tint ?? C.crocodile} />{[ -60, -20, 20, 60 ].map((x, i) => <polygon key={i} points={`${x},-30 ${x + 10},-54 ${x + 20},-30`} fill={tint ?? C.crocodile} />)}</>);
    case "owl": return wrap(<><ellipse cy={-50} rx={38} ry={44} fill={tint ?? C.owl} /><circle cx={-14} cy={-70} r={12} fill={CREAM} /><circle cx={14} cy={-70} r={12} fill={CREAM} /><circle cx={-14} cy={-70} r={5} fill="#111" /><circle cx={14} cy={-70} r={5} fill="#111" /><polygon points="0,-58 8,-46 -8,-46" fill={GOLD} /></>);
    case "bat": return wrap(<><path d="M 0,0 Q -40,-30 -80,-10 Q -50,-6 -40,10 Q -20,0 0,10 Q 20,0 40,10 Q 50,-6 80,-10 Q 40,-30 0,0" fill={tint ?? C.bat} /></>);
    case "crow": return wrap(<><ellipse cy={-30} rx={34} ry={24} fill={tint ?? C.crow} /><circle cx={26} cy={-56} r={16} fill={tint ?? C.crow} /><polygon points="40,-56 64,-52 40,-46" fill="#444" /><path d="M -30,-30 Q -64,-40 -46,-10" stroke={tint ?? C.crow} strokeWidth={8} fill="none" /></>);
    case "butterfly": return wrap(<><ellipse cx={-18} cy={-30} rx={18} ry={22} fill={tint ?? C.butterfly} /><ellipse cx={18} cy={-30} rx={18} ry={22} fill={tint ?? C.butterfly} /><ellipse cx={-14} cy={-8} rx={12} ry={16} fill={tint ?? C.butterfly} opacity={0.8} /><ellipse cx={14} cy={-8} rx={12} ry={16} fill={tint ?? C.butterfly} opacity={0.8} /><rect x={-2} y={-40} width={4} height={40} fill={DARK} /></>);
    case "dragonfly": return wrap(<><ellipse cy={-30} rx={6} ry={26} fill={tint ?? C.dragonfly} /><ellipse cx={-26} cy={-40} rx={30} ry={8} fill={CREAM} opacity={0.6} /><ellipse cx={26} cy={-40} rx={30} ry={8} fill={CREAM} opacity={0.6} /><circle cy={-58} r={8} fill={tint ?? C.dragonfly} /></>);
    case "firefly": return wrap(<><circle cy={-20} r={8} fill={tint ?? C.firefly} /><circle cy={-20} r={26} fill={tint ?? C.firefly} opacity={0.25 + Math.abs(Math.sin(f * 0.4 + phase)) * 0.3} /></>);

    // --- api/cahaya ---
    case "torch": return wrap(<><rect x={-6} y={-90} width={12} height={90} fill={C.torchWood} /><ellipse cy={-110} rx={16} ry={28} fill={C.fire} /><ellipse cy={-104} rx={8} ry={16} fill={C.fireCore} /><circle cy={-110} r={50} fill={C.fire} opacity={0.18} /></>);
    case "fire": case "campfire": return wrap(<><polygon points="-70,0 70,0 40,-20 -40,-20" fill={C.torchWood} /><path d="M 0,-140 Q 40,-70 30,0 Q -10,20 -30,0 Q -50,-70 0,-140 Z" fill={C.fire} /><path d="M 0,-110 Q 22,-60 16,0 Q 0,10 -16,0 Q -28,-60 0,-110 Z" fill={C.fireCore} /></>);
    case "brazier": return wrap(<><rect x={-40} y={-40} width={80} height={40} fill={DARK2} /><path d="M 0,-110 Q 40,-50 30,0 Q -10,10 -30,0 Q -50,-50 0,-110 Z" fill={C.fire} /></>);
    case "lamp": return wrap(<><rect x={-4} y={-60} width={8} height={60} fill={DARK2} /><ellipse cy={-76} rx={20} ry={26} fill={tint ?? C.lamp} /><circle cy={-76} r={46} fill={tint ?? C.lamp} opacity={0.18} /></>);
    case "candle": return wrap(<><rect x={-10} y={-40} width={20} height={40} fill={CREAM} /><ellipse cy={-54} rx={6} ry={12} fill={C.candle} /></>);

    // --- properti ---
    case "banner": return wrap(<><rect x={-4} y={-180} width={8} height={180} fill={C.spear} /><path d="M 4,-170 Q 80,-150 60,-100 Q 50,-120 4,-130 Z" fill={tint ?? C.banner} /></>);
    case "flag": return wrap(<><rect x={-4} y={-180} width={8} height={180} fill={C.spear} /><path d="M 4,-170 Q 90,-150 4,-110 Z" fill={tint ?? C.flag} /></>);
    case "spear": return wrap(<><line x1={0} y1={0} x2={0} y2={-200} stroke={C.spear} strokeWidth={8} /><polygon points="0,-230 -14,-190 14,-190" fill={GOLD} /></>);
    case "shield": return wrap(<path d="M -60,-40 Q -60,-120 0,-140 Q 60,-120 60,-40 Q 40,10 0,20 Q -40,10 -60,-40 Z" fill={C.shield} stroke={GOLD} strokeWidth={4} />);
    case "sword": return wrap(<><rect x={-6} y={-160} width={12} height={140} fill={C.sword} /><rect x={-40} y={-30} width={80} height={10} fill={GOLD} /><rect x={-8} y={-20} width={16} height={30} fill={C.torchWood} /></>);
    case "drum": return wrap(<><rect x={-70} y={-90} width={140} height={80} rx={10} fill={C.drum} /><ellipse cy={-90} rx={70} ry={16} fill={CREAM} /></>);
    case "jar": return wrap(<><path d="M -40,-80 Q -60,-40 -40,0 L 40,0 Q 60,-40 40,-80 Z" fill={C.jar} /><ellipse cy={-80} rx={36} ry={12} fill={DARK2} /></>);
    case "basket": return wrap(<><path d="M -50,-60 Q -60,0 -40,0 L 40,0 Q 60,0 50,-60 Z" fill={C.basket} /><path d="M -40,-60 Q 0,-110 40,-60" stroke={C.basket} strokeWidth={6} fill="none" /></>);
    case "table": return wrap(<><rect x={-90} y={-60} width={180} height={14} fill={C.table} /><rect x={-80} y={-50} width={12} height={50} fill={C.table} /><rect x={68} y={-50} width={12} height={50} fill={C.table} /></>);
    case "chair": return wrap(<><rect x={-40} y={-80} width={12} height={80} fill={C.chair} /><rect x={28} y={-80} width={12} height={80} fill={C.chair} /><rect x={-46} y={-30} width={92} height={12} fill={C.chair} /><rect x={-40} y={-130} width={12} height={54} fill={C.chair} /></>);
    case "bucket": return wrap(<><path d="M -34,-50 L -26,0 L 26,0 L 34,-50 Z" fill={C.bucket} /><path d="M -34,-50 Q 0,-80 34,-50" stroke={DARK2} strokeWidth={4} fill="none" /></>);
    case "pot": return wrap(<><path d="M -44,-60 Q -50,0 -30,0 L 30,0 Q 50,0 44,-60 Z" fill={C.pot} /><ellipse cy={-60} rx={44} ry={10} fill={DARK2} /></>);
    case "rope": return wrap(<path d="M -80,0 Q 0,-80 80,0" stroke={C.rope} strokeWidth={8} fill="none" strokeDasharray="14 8" />);
    case "arrow": return wrap(<><line x1={-80} y1={-20} x2={70} y2={-20} stroke={C.arrow} strokeWidth={6} /><polygon points="90,-20 66,-32 66,-8" fill={GOLD} /></>);
    case "bow": return wrap(<path d="M -40,0 Q 0,-90 40,0" stroke={C.bow} strokeWidth={6} fill="none" />);
    case "hammer": return wrap(<><line x1={0} y1={0} x2={0} y2={-100} stroke={C.hammer} strokeWidth={8} /><rect x={-30} y={-120} width={60} height={26} fill={C.hammer} /></>);
    case "axe": return wrap(<><line x1={0} y1={0} x2={0} y2={-100} stroke={C.axe} strokeWidth={8} /><polygon points="-30,-110 30,-90 0,-70" fill={C.axe} /></>);
    case "hoe": return wrap(<><line x1={0} y1={0} x2={0} y2={-100} stroke={C.hoe} strokeWidth={6} /><rect x={-26} y={-110} width={40} height={10} fill={C.hoe} /></>);
    case "net": return wrap(<g>{Array.from({ length: 6 }).map((_, i) => <line key={i} x1={-80 + i * 32} y1={-80} x2={-80 + i * 32} y2={0} stroke={C.net} strokeWidth={3} />)}{Array.from({ length: 4 }).map((_, i) => <line key={`h${i}`} x1={-80} y1={-80 + i * 24} x2={80} y2={-80 + i * 24} stroke={C.net} strokeWidth={3} />)}</g>);
    case "hook": return wrap(<path d="M 0,-80 L 0,-20 Q 0,10 20,10 Q 40,10 40,-10" stroke={C.hook} strokeWidth={6} fill="none" />);
    case "chest": return wrap(<><rect x={-60} y={-60} width={120} height={60} fill={C.chest} /><path d="M -60,-60 Q 0,-100 60,-60" fill={C.chest} stroke={GOLD} strokeWidth={4} /><rect x={-8} y={-30} width={16} height={16} fill={GOLD} /></>);
    case "key": return wrap(<><circle cx={0} cy={-50} r={20} fill="none" stroke={C.key} strokeWidth={6} /><line x1={0} y1={-30} x2={0} y2={20} stroke={C.key} strokeWidth={6} /><line x1={0} y1={10} x2={16} y2={10} stroke={C.key} strokeWidth={5} /></>);
    case "book": return wrap(<><rect x={-40} y={-90} width={80} height={90} fill={C.book} /><rect x={-30} y={-80} width={60} height={70} fill={CREAM} opacity={0.7} /></>);
    case "scroll": return wrap(<><rect x={-50} y={-70} width={100} height={60} fill={C.scroll} /><rect x={-60} y={-76} width={120} height={10} rx={5} fill={DARK2} /><rect x={-60} y={-14} width={120} height={10} rx={5} fill={DARK2} /></>);
    default:
      return wrap(<><circle cy={-40} r={40} fill={GOLD} opacity={0.6} /></>);
  }
};

export const ObjectLayer: React.FC<{
  objects: SceneObject[];
  layer: "sky" | "far" | "back" | "mid" | "front" | "fore";
}> = ({ objects, layer }) => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const f = frame * speed;
  const offset = useLayerOffset(layer);

  const filtered = objects.filter((o) => (o.layer ?? "mid") === layer);
  if (filtered.length === 0) return null;
  const sorted = [...filtered].sort((a, b) => b.y - a.y);

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        transform: `translate(${offset.dx}px, ${offset.dy}px) scale(${1 + offset.zoomExtra})`,
        transformOrigin: "50% 50%",
      }}
    >
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        {sorted.map((o, i) => (
          <React.Fragment key={i}>{draw(o, f, i * 1.3)}</React.Fragment>
        ))}
      </svg>
    </AbsoluteFill>
  );
};
