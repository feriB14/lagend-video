import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CharacterData, CharacterWho, CharacterAction, CharacterFacing } from "../types";
import { useSceneSpeed } from "./shared";

const W = 1080;
const H = 1920;

const DEFAULT_COLORS: Record<CharacterWho, { shirt: string; hair: string; skin: string; pants: string }> = {
  pria: { shirt: "#3a7ca5", hair: "#2a1a12", skin: "#f2c9a0", pants: "#1f2a3a" },
  wanita: { shirt: "#c94f4f", hair: "#2a1a12", skin: "#f6d2b8", pants: "#3a2a4a" },
  anakLaki: { shirt: "#ffd166", hair: "#2a1a12", skin: "#f2c9a0", pants: "#2a3a4a" },
  anakPerempuan: { shirt: "#e88d67", hair: "#2a1a12", skin: "#f6d2b8", pants: "#3a2a4a" },
};


const defaultFacing = (action: CharacterAction): CharacterFacing => {
  if (action === "bicara") return "depan";
  if (action === "melambai") return "depan";
  if (action === "duduk") return "kanan";
  return "kanan";
};

// satu tokoh digambar dalam koordinat lokal: tinggi total 300 px (skala 1)
// titik (0,0) = posisi kaki; badan naik ke atas (y negatif).
const Figure: React.FC<{
  ch: CharacterData;
  frame: number;
  speed: number;
  index: number;
}> = ({ ch, frame, speed, index }) => {
  const who = ch.who;
  const action = ch.action;
  const facing = ch.facing ?? defaultFacing(action);
  const colors = {
    shirt: ch.shirt ?? DEFAULT_COLORS[who].shirt,
    hair: ch.hair ?? DEFAULT_COLORS[who].hair,
    skin: ch.skin ?? DEFAULT_COLORS[who].skin,
    pants: DEFAULT_COLORS[who].pants,
  };

  const isChild = who === "anakLaki" || who === "anakPerempuan";
  const baseScale = ch.scale ?? 0.5;
  const factor = isChild ? 0.72 : 1.0;

  const f = frame * speed;
  const phase = index * 1.7;

  // animasi aksi
  let bob = 0;
  let legSwing = 0;
  let armSwing = 0;
  let lean = 0;
  let mouthOpen = 0;
  let jumpY = 0;
  let headNod = 0;
  let blink = false;

  if (action === "jalan") {
    legSwing = Math.sin(f * 0.35 + phase) * 22;
    armSwing = Math.sin(f * 0.35 + phase) * 18;
    bob = Math.abs(Math.sin(f * 0.35 + phase)) * 6;
  } else if (action === "berlari") {
    legSwing = Math.sin(f * 0.65 + phase) * 40;
    armSwing = Math.sin(f * 0.65 + phase) * 34;
    bob = Math.abs(Math.sin(f * 0.65 + phase)) * 12;
    lean = 12;
  } else if (action === "melompat") {
    const cycle = (f * 0.15 + phase) % 1;
    jumpY = -Math.sin(cycle * Math.PI) * 90;
    legSwing = Math.sin(cycle * Math.PI) * 20;
    armSwing = -Math.sin(cycle * Math.PI) * 30;
  } else if (action === "bicara") {
    mouthOpen = Math.max(0, Math.sin(f * 0.45 + phase)) * 1;
    headNod = Math.sin(f * 0.2 + phase) * 4;
  } else if (action === "diam") {
    bob = Math.sin(f * 0.1 + phase) * 3;
    blink = Math.sin(f * 0.06 + phase) > 0.96;
  } else if (action === "melambai") {
    armSwing = Math.sin(f * 0.4 + phase) * 24;
  } else if (action === "duduk") {
    // tanpa gerak jalan
  }

  // skala koordinat: tinggi ~300 di skala 1
  const s = baseScale * factor;
  // facing kiri -> cermin horizontal
  const mirrorX = facing === "kiri" ? -1 : 1;

  const headR = 38;
  const headCy = -260 + bob + headNod + jumpY;
  const torsoTop = -210 + bob + jumpY;
  const torsoBottom = -110 + bob + jumpY;
  const hipY = torsoBottom;

  // sudut kaki
  const legAngle = (legSwing * Math.PI) / 180;
  const legLen = 110;
  const footL = {
    x: -legLen * Math.sin(legAngle),
    y: hipY + legLen * Math.cos(legAngle),
  };
  const footR = {
    x: legLen * Math.sin(legAngle),
    y: hipY + legLen * Math.cos(legAngle),
  };
  // saat duduk, lipat kaki ke depan
  const sitting = action === "duduk";
  const sitFootL = { x: -60, y: -20 };
  const sitFootR = { x: 70, y: -20 };
  const kneeL = sitting ? { x: -50, y: -70 } : { x: footL.x / 2, y: hipY + (footL.y - hipY) / 2 };
  const kneeR = sitting ? { x: 50, y: -70 } : { x: footR.x / 2, y: hipY + (footR.y - hipY) / 2 };

  // sudut lengan
  const armAngle = (armSwing * Math.PI) / 180;
  const shoulderY = torsoTop + 18;
  const armLen = 90;
  const handL = {
    x: -armLen * Math.sin(armAngle),
    y: shoulderY + armLen * Math.cos(armAngle),
  };
  const handR = {
    x: armLen * Math.sin(armAngle),
    y: shoulderY + armLen * Math.cos(armAngle),
  };

  const wavingHand = action === "melambai"
    ? { x: 70 + Math.sin(f * 0.4 + phase) * 20, y: shoulderY - 120 - Math.abs(Math.sin(f * 0.4 + phase)) * 20 }
    : null;

  const longHair = who === "wanita" || who === "anakPerempuan";
  const twinTail = who === "anakPerempuan";
  const skirt = who === "wanita" || who === "anakPerempuan";

  return (
    <g transform={`translate(${ch.x * W}, ${ch.y * H}) scale(${s * mirrorX}, ${s})`}>
      {/* bayangan di tanah */}
      {!jumpY && <ellipse cx={0} cy={6} rx={70} ry={14} fill="#000" opacity={0.28} />}

      {/* kaki */}
      {sitting ? (
        <>
          <polyline points={`0,${hipY} ${sitFootL.x},${kneeL.y} ${sitFootL.x},${sitFootL.y}`} stroke={colors.pants} strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <polyline points={`0,${hipY} ${sitFootR.x},${kneeR.y} ${sitFootR.x},${sitFootR.y}`} stroke={colors.pants} strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </>
      ) : (
        <>
          <polyline points={`-14,${hipY} ${kneeL.x},${kneeL.y} ${footL.x},${footL.y}`} stroke={colors.pants} strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <polyline points={`14,${hipY} ${kneeR.x},${kneeR.y} ${footR.x},${footR.y}`} stroke={colors.pants} strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </>
      )}

      {/* rok (wanita/anak perempuan) */}
      {skirt && (
        <polygon
          points={`-55,${torsoBottom} 55,${torsoBottom} 80,${hipY + 50} -80,${hipY + 50}`}
          fill={colors.shirt}
          opacity="0.95"
        />
      )}

      {/* badan */}
      <g transform={`rotate(${lean}, 0, ${hipY})`}>
        <path
          d={`M -46,${torsoBottom} L -36,${torsoTop} Q 0,${torsoTop - 14} 36,${torsoTop} L 46,${torsoBottom} Z`}
          fill={colors.shirt}
        />
        {/* lengan */}
        <line x1={-36} y1={shoulderY} x2={handL.x} y2={handL.y} stroke={colors.shirt} strokeWidth="20" strokeLinecap="round" />
        {wavingHand ? (
          <line x1={36} y1={shoulderY} x2={wavingHand.x} y2={wavingHand.y} stroke={colors.shirt} strokeWidth="20" strokeLinecap="round" />
        ) : (
          <line x1={36} y1={shoulderY} x2={handR.x} y2={handR.y} stroke={colors.shirt} strokeWidth="20" strokeLinecap="round" />
        )}

        {/* kepala */}
        <circle cx={0} cy={headCy} r={headR} fill={colors.skin} />
        {/* rambut */}
        {longHair ? (
          <>
            <path d={`M -${headR},${headCy - 4} Q 0,${headCy - headR - 20} ${headR},${headCy - 4} L ${headR + 6},${headCy + 46} Q 0,${headCy + 60} -${headR - 6},${headCy + 46} Z`} fill={colors.hair} />
            <path d={`M -${headR},${headCy - 10} Q 0,${headCy - headR - 26} ${headR},${headCy - 10} L ${headR},${headCy - 4} Q 0,${headCy - headR + 10} -${headR},${headCy - 4} Z`} fill={colors.hair} />
            {twinTail && (
              <>
                <circle cx={-headR - 6} cy={headCy + 10} r={18} fill={colors.hair} />
                <circle cx={headR + 6} cy={headCy + 10} r={18} fill={colors.hair} />
              </>
            )}
          </>
        ) : (
          <path d={`M -${headR},${headCy - 8} Q 0,${headCy - headR - 16} ${headR},${headCy - 8} L ${headR - 4},${headCy + 2} Q 0,${headCy - headR + 6} -${headR + 4},${headCy + 2} Z`} fill={colors.hair} />
        )}

        {/* wajah */}
        {facing === "depan" ? (
          <>
            {blink ? (
              <>
                <line x1={-20} y1={headCy + 2} x2={-10} y2={headCy + 2} stroke="#1a122b" strokeWidth="4" strokeLinecap="round" />
                <line x1={10} y1={headCy + 2} x2={20} y2={headCy + 2} stroke="#1a122b" strokeWidth="4" strokeLinecap="round" />
              </>
            ) : (
              <>
                <circle cx={-15} cy={headCy} r={5} fill="#1a122b" />
                <circle cx={15} cy={headCy} r={5} fill="#1a122b" />
              </>
            )}
            {/* mulut */}
            {action === "bicara" ? (
              <ellipse cx={0} cy={headCy + 22} rx={10} ry={4 + mouthOpen * 8} fill="#5a1e2e" />
            ) : (
              <path d={`M -10,${headCy + 20} Q 0,${headCy + 28} 10,${headCy + 20}`} stroke="#5a1e2e" strokeWidth="4" fill="none" strokeLinecap="round" />
            )}
          </>
        ) : (
          <>
            {/* profil (menghadap kanan secara lokal) */}
            <circle cx={headR * 0.45} cy={headCy} r={5} fill="#1a122b" />
            <path
              d={`M ${headR * 0.55},${headCy + 20} Q ${headR * 0.65},${headCy + 26} ${headR * 0.4},${headCy + 28}`}
              stroke="#5a1e2e"
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
            />
          </>
        )}
      </g>
    </g>
  );
};

export const CharacterLayer: React.FC<{ characters: CharacterData[] }> = ({ characters }) => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();

  // urutkan berdasarkan y (yang lebih kecil digambar lebih depan, yang lebih besar digambar lebih belakang)
  const sorted = [...characters].sort((a, b) => b.y - a.y);

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        {sorted.map((ch, i) => (
          <Figure key={i} ch={ch} frame={frame} speed={speed} index={i} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};
