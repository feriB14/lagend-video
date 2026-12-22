import React, { createContext, useContext } from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { SceneData, MapCoord } from "../types";

const DARK = "#140f24";
const DARK2 = "#1d1633";
const GOLD = "#ffd166";
const CREAM = "#fff6e5";
const SKY_TOP = "#c9a7c7";
const SKY_MID = "#8a78ad";
const SKY_BOT = "#33305a";

const SpeedContext = createContext<number>(0.35);
const useSceneSpeed = () => useContext(SpeedContext);

export const SceneSpeedProvider: React.FC<{ durationSec: number; children: React.ReactNode }> = ({
  durationSec,
  children,
}) => {
  const speed = Math.min(0.65, Math.max(0.22, durationSec * 0.06));
  return <SpeedContext.Provider value={speed}>{children}</SpeedContext.Provider>;
};

const SkyDefs: React.FC<{ id: string }> = ({ id }) => (
  <defs>
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor={SKY_TOP} />
      <stop offset="50%" stopColor={SKY_MID} />
      <stop offset="100%" stopColor={SKY_BOT} />
    </linearGradient>
  </defs>
);

const Birds: React.FC<{ y: number }> = ({ y }) => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const x = ((frame * speed * 2) % 1300) - 150;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <path d="M0,0 Q15,-12 30,0 Q15,-4 0,0" fill={DARK} opacity="0.55" />
      <path d="M20,10 Q32,0 44,10 Q32,6 20,10" fill={DARK} opacity="0.45" />
    </g>
  );
};

const KenBurns: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scale = interpolate(frame, [0, fps * 14], [1.04, 1.12], { extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ transform: `scale(${scale})` }}>{children}</AbsoluteFill>;
};

export const SeaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const w1 = frame * speed * 1.4;
  const w2 = frame * speed * 2.1;
  const boatY = Math.sin(frame * speed * 0.12) * 10;
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="seaSky" />
          <rect width="1080" height="1920" fill="url(#seaSky)" />
          <circle cx="760" cy={520 + Math.sin(frame * speed * 0.05) * 8} r="110" fill="#fff3c4" opacity="0.85" />
          <circle cx="760" cy="520" r="175" fill={GOLD} opacity="0.25" />
          <Birds y={420} />
          <rect x="0" y="1080" width="1080" height="840" fill="#1b2a4d" />
          {[0, 1, 2, 3].map((i) => (
            <path
              key={i}
              d={`M-200,${1120 + i * 90} Q240,${1060 + i * 90} 540,${1120 + i * 90} T1280,${1120 + i * 90} L1280,1920 L-200,1920 Z`}
              fill={i === 0 ? "#182746" : i === 1 ? "#13203a" : i === 2 ? "#0e182e" : "#0a1223"}
              transform={`translate(${i % 2 === 0 ? w1 % 400 : -(w2 % 400)},0)`}
            />
          ))}
          <g transform={`translate(0, ${boatY})`}>
            <path d="M140,1200 L340,1200 L300,1260 L180,1260 Z" fill={DARK} />
            <line x1="240" y1="1200" x2="240" y2="1080" stroke={GOLD} strokeWidth="5" />
            <path d="M240,1090 Q310,1120 240,1170 Z" fill={CREAM} />
          </g>
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};

export const PalaceScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const flag = Math.sin(frame * speed * 0.35) * 14;
  const flag2 = Math.cos(frame * speed * 0.3) * 12;
  const glow = 0.35 + Math.sin(frame * speed * 0.15) * 0.12;
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="palSky" />
          <rect width="1080" height="1920" fill="url(#palSky)" />
          <circle cx="300" cy="460" r="95" fill="#fff6d6" opacity="0.85" />
          <Birds y={300} />
          <rect x="0" y="1540" width="1080" height="380" fill={DARK2} />
          <rect x="140" y="1120" width="800" height="420" fill={DARK} />
          {[240, 840].map((x, i) => (
            <g key={i}>
              <rect x={x - 45} y="880" width="90" height="240" fill={DARK} />
              <polygon points={`${x - 65},880 ${x},770 ${x + 65},880`} fill={DARK} />
              <line x1={x} y1="770" x2={x} y2="710" stroke={GOLD} strokeWidth="4" />
              <path d={`M${x},710 Q${x + 25 + (i === 0 ? flag : flag2)},695 ${x + 58 + (i === 0 ? flag : flag2)},705 L${x},725 Z`} fill={GOLD} />
            </g>
          ))}
          <path d="M420,1120 Q540,920 660,1120 Z" fill={DARK} />
          <circle cx="540" cy="940" r="18" fill={GOLD} />
          <path d="M480,1540 L480,1380 Q540,1310 600,1380 L600,1540 Z" fill="#3a2a55" />
          <circle cx="540" cy="1440" r="140" fill="#ffe29a" opacity={glow} />
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};

export const HeroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const { fps } = useVideoConfig();
  const cape = Math.sin(frame * speed * 0.22) * 20;
  const flag = Math.sin(frame * speed * 0.3) * 16;
  const heroScale = interpolate(spring({ frame, fps, config: { damping: 16 } }), [0, 1], [0.9, 1]);
  const spearSway = Math.sin(frame * speed * 0.18) * 3;
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="heroSky" />
          <rect width="1080" height="1920" fill="url(#heroSky)" />
          <circle cx="540" cy="980" r="230" fill="#ffe29a" opacity="0.35" />
          <Birds y={360} />
          <path d="M0,1320 Q540,1240 1080,1320 L1080,1920 L0,1920 Z" fill={DARK2} />
          <g transform={`translate(540, 1320) scale(${heroScale}) translate(-540, -1320)`}>
            <path d={`M460,1320 Q360,1160 ${410 + cape},980 L630,980 Q650,1160 620,1320 Z`} fill={DARK} />
            <rect x="480" y="880" width="120" height="340" rx="28" fill={DARK} />
            <circle cx="540" cy="820" r="56" fill={DARK} />
            <path d="M485,800 Q540,748 595,800 Z" fill={GOLD} />
            <g transform={`rotate(${spearSway}, 660, 1000)`}>
              <line x1="660" y1="640" x2="660" y2="1340" stroke={GOLD} strokeWidth="8" />
              <polygon points="660,590 640,650 680,650" fill="#fff1b8" />
              <path d={`M660,650 Q${720 + flag},630 ${795 + flag},670 L660,710 Z`} fill="#d94f4f" />
            </g>
          </g>
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};

export const MountainScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const fog1 = (frame * speed * 1.5) % 1400;
  const fog2 = (frame * speed * 1.0) % 1400;
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="mtnSky" />
          <rect width="1080" height="1920" fill="url(#mtnSky)" />
          <circle cx="780" cy="480" r="95" fill="#fff7d6" opacity="0.85" />
          <Birds y={320} />
          <polygon points="0,1320 340,820 660,1320" fill="#3b315c" />
          <polygon points="420,1320 780,760 1080,1320" fill="#2b2447" />
          <polygon points="-60,1540 500,960 1060,1540" fill={DARK} />
          <polygon points="455,1020 500,960 545,1020 500,1045" fill={CREAM} opacity="0.85" />
          <ellipse cx={fog1 - 200} cy="1400" rx="460" ry="60" fill={CREAM} opacity="0.28" />
          <ellipse cx={1200 - fog2} cy="1500" rx="420" ry="55" fill={CREAM} opacity="0.22" />
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};

export const VillageScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="vilSky" />
          <rect width="1080" height="1920" fill="url(#vilSky)" />
          <circle cx="220" cy="420" r="90" fill="#fff6d1" opacity="0.85" />
          <Birds y={280} />
          <path d="M0,1260 Q540,1180 1080,1260 L1080,1920 L0,1920 Z" fill={DARK2} />
          {[160, 420, 680, 900].map((x, i) => (
            <g key={i}>
              <rect x={x - 75} y="1100" width="150" height="170" fill={DARK} />
              <polygon points={`${x - 95},1100 ${x},1010 ${x + 95},1100`} fill="#2c2045" />
              <rect x={x - 20} y="1180" width="40" height="60" fill={GOLD} opacity={0.7 + Math.sin(frame * speed * 0.2 + i) * 0.2} />
              {[0, 1, 2].map((s) => (
                <circle
                  key={s}
                  cx={x + 40 + Math.sin(frame * speed * 0.1 + s) * 8}
                  cy={970 - ((frame * speed * 1.8 + s * 40) % 200)}
                  r={10 + s * 5}
                  fill={CREAM}
                  opacity={0.4 - s * 0.1}
                />
              ))}
            </g>
          ))}
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};

export const ShipScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const rock = Math.sin(frame * speed * 0.14) * 8;
  const wave = (frame * speed * 1.8) % 1080;
  const cloud = (frame * speed * 0.8) % 1400;
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="shipSky" />
          <rect width="1080" height="1920" fill="url(#shipSky)" />
          <circle cx="820" cy="460" r="95" fill="#fff6d6" opacity="0.85" />
          {[0, 1].map((i) => (
            <ellipse key={i} cx={(cloud + i * 520) % 1500 - 100} cy={360 + i * 70} rx="190" ry="46" fill={CREAM} opacity="0.4" />
          ))}
          <rect x="0" y="1160" width="1080" height="760" fill="#1a2b52" />
          <g transform={`translate(540, 1140) rotate(${rock}) translate(-540, -1140)`}>
            <path d="M340,1140 Q540,1290 740,1140 L690,1070 L390,1070 Z" fill={DARK} />
            <line x1="540" y1="1070" x2="540" y2="760" stroke={GOLD} strokeWidth="6" />
            <path d="M540,790 Q700,860 540,1020 Z" fill={CREAM} />
            <path d="M540,810 Q400,870 540,1000 Z" fill="#e8cf9b" />
            <path d="M540,760 Q590,730 620,770 L540,790 Z" fill="#d94f4f" />
          </g>
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M-200,${1220 + i * 80} Q270,${1160 + i * 80} 540,${1220 + i * 80} T1280,${1220 + i * 80} L1280,1920 L-200,1920 Z`}
              fill={i === 0 ? "#16284a" : i === 1 ? "#101e38" : "#0a1427"}
              transform={`translate(${i % 2 === 0 ? wave : -wave},0)`}
            />
          ))}
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};

export const BattleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const clash = Math.sin(frame * speed * 0.5) * 14;
  const soldierL = Math.sin(frame * speed * 0.3) * 6;
  const soldierR = Math.cos(frame * speed * 0.35) * 6;
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="batSky" />
          <rect width="1080" height="1920" fill="url(#batSky)" />
          <circle cx="540" cy="520" r="180" fill="#fff1bf" opacity="0.4" />
          <path d="M0,1380 Q540,1300 1080,1380 L1080,1920 L0,1920 Z" fill={DARK2} />
          <g transform={`translate(${soldierL},0)`}>
            <rect x="300" y="1020" width="90" height="330" fill={DARK} />
            <circle cx="345" cy="960" r="46" fill={DARK} />
            <line x1="390" y1="1040" x2="500" y2="780" stroke={GOLD} strokeWidth="7" />
          </g>
          <g transform={`translate(${soldierR},0)`}>
            <rect x="690" y="1020" width="90" height="330" fill={DARK} />
            <circle cx="735" cy="960" r="46" fill={DARK} />
            <line x1="690" y1="1040" x2="580" y2="780" stroke={GOLD} strokeWidth="7" />
          </g>
          <g transform={`translate(${540 + clash}, 810)`}>
            {Array.from({ length: 12 }).map((_, i) => {
              const a = (i / 12) * Math.PI * 2;
              const r = 36 + (frame % 30) * 2;
              return <line key={i} x1={0} y1={0} x2={Math.cos(a) * r} y2={Math.sin(a) * r} stroke="#fff1b8" strokeWidth="4" opacity={0.8 - (frame % 30) / 40} />;
            })}
          </g>
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};

export const DrinkScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const tilt = Math.sin(frame * speed * 0.2) * 5;
  const steam = (frame * speed * 2) % 90;
  const candle = 0.55 + Math.sin(frame * speed * 0.3) * 0.2;
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="drkSky" />
          <rect width="1080" height="1920" fill="url(#drkSky)" />
          <rect x="180" y="1300" width="720" height="45" fill={DARK} />
          <rect x="240" y="1345" width="45" height="300" fill={DARK} />
          <rect x="800" y="1345" width="45" height="300" fill={DARK} />
          <g transform={`rotate(${tilt}, 540, 1280)`}>
            <path d="M460,1020 L620,1020 L585,1300 L495,1300 Z" fill={DARK} stroke={GOLD} strokeWidth="5" />
            <path d="M485,1070 L595,1070 L570,1275 L510,1275 Z" fill={GOLD} opacity="0.75" />
          </g>
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M${500 + i * 40},980 Q${520 + i * 40},${930 - steam} ${500 + i * 40},${870 - steam}`}
              stroke={CREAM}
              strokeWidth="5"
              fill="none"
              opacity="0.7"
            />
          ))}
          <circle cx="300" cy="1200" r={80 + Math.sin(frame * speed * 0.25) * 10} fill={GOLD} opacity={candle * 0.4} />
          <ellipse cx="300" cy="1190" rx="12" ry="26" fill="#fff" />
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};

export const CouncilScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const glow = 0.45 + Math.sin(frame * speed * 0.2) * 0.15;
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="cncSky" />
          <rect width="1080" height="1920" fill="url(#cncSky)" />
          <ellipse cx="540" cy="1420" rx="430" ry="125" fill={DARK2} />
          <ellipse cx="540" cy="1390" rx="370" ry="95" fill={DARK} />
          {[300, 420, 540, 660, 780].map((x, i) => (
            <g key={i} transform={`translate(0, ${Math.sin(frame * speed * 0.2 + i) * 4})`}>
              <rect x={x - 36} y="1060" width="72" height="300" rx="20" fill={DARK} />
              <circle cx={x} cy="1010" r="42" fill={DARK} />
              <path d={`M${x - 42},1000 Q${x},955 ${x + 42},1000 Z`} fill={GOLD} />
            </g>
          ))}
          <circle cx="540" cy="1230" r={150 + Math.sin(frame * speed * 0.2) * 14} fill="#ffe29a" opacity={glow * 0.5} />
          <ellipse cx="540" cy="1230" rx="18" ry="34" fill="#fff8d6" />
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};

export const JourneyScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const walk = Math.sin(frame * speed * 0.25) * 12;
  const bob = Math.abs(Math.sin(frame * speed * 0.25)) * 8;
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="jrnSky" />
          <rect width="1080" height="1920" fill="url(#jrnSky)" />
          <circle cx="820" cy="860" r="110" fill="#fff6d6" opacity="0.85" />
          <Birds y={340} />
          <path d="M120,1920 Q400,1600 540,1360 Q700,1120 900,960" stroke={CREAM} strokeWidth="55" fill="none" opacity="0.4" />
          {[0, 1, 2].map((i) => {
            const x = 360 + i * 120 + walk * (i === 1 ? -1 : 1);
            const y = 1280 - i * 65 - bob;
            return (
              <g key={i} transform={`translate(${x},${y})`}>
                <rect x="-26" y="0" width="52" height="180" rx="16" fill={DARK} />
                <circle cx="0" cy="-30" r="30" fill={DARK} />
                <line x1="30" y1="-10" x2="95" y2="120" stroke={GOLD} strokeWidth="6" transform={`rotate(${walk * 0.4}, 30, -10)`} />
              </g>
            );
          })}
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};

export const ThroneScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const shineX = ((frame * speed * 6) % 1400) - 200;
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="thrSky" />
          <rect width="1080" height="1920" fill="url(#thrSky)" />
          {[160, 920].map((x, i) => (
            <rect key={i} x={x - 32} y="280" width="64" height="1320" fill={DARK2} />
          ))}
          <rect x="360" y="880" width="360" height="540" fill={DARK} />
          <path d="M360,880 Q540,660 720,880 Z" fill="#2e214d" />
          <circle cx="540" cy="730" r="34" fill={GOLD} />
          <rect x="470" y="960" width="140" height="320" rx="24" fill={DARK2} />
          <circle cx="540" cy="920" r="45" fill={DARK2} />
          <path d="M495,900 Q540,850 585,900 Z" fill={GOLD} />
          <polygon points="280,1920 800,1920 670,1420 410,1420" fill="#c94f4f" opacity="0.75" />
          <rect x={shineX} y="700" width="60" height="800" fill={CREAM} opacity="0.1" />
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};

export const TempleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const float = Math.sin(frame * speed * 0.15) * 8;
  const shimmer = 0.8 + Math.sin(frame * speed * 0.3) * 0.15;
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="tmpSky" />
          <rect width="1080" height="1920" fill="url(#tmpSky)" />
          <Birds y={300} />
          {[0, 1, 2, 3, 4].map((i) => {
            const w = 520 - i * 85;
            const x = 540 - w / 2;
            const y = 1320 - i * 145;
            return <polygon key={i} points={`${x},${y} 540,${y - 140} ${x + w},${y}`} fill={i % 2 === 0 ? DARK : "#2c2047"} />;
          })}
          <circle cx="540" cy={1320 - 5 * 145 + float} r="26" fill="#fff1b8" opacity={shimmer} />
          <polygon points="430,1920 650,1920 585,1400 495,1400" fill={DARK2} />
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};

export const MarketScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const sway = Math.sin(frame * speed * 0.35) * 10;
  const walk = (frame * speed * 6) % 1600;
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="mktSky" />
          <rect width="1080" height="1920" fill="url(#mktSky)" />
          <rect x="0" y="1460" width="1080" height="460" fill={DARK2} />
          {[140, 400, 660, 920].map((x, i) => (
            <g key={i}>
              <rect x={x - 95} y="1080" width="190" height="90" fill={DARK} />
              <path d={`M${x - 115},1080 L${x + 115},1080 L${x + 95 + sway},990 L${x - 95 + sway},990 Z`} fill={i % 2 === 0 ? "#c94f4f" : "#3a7ca5"} />
              <rect x={x - 85} y="1170" width="32" height="320" fill={DARK} />
              <rect x={x + 53} y="1170" width="32" height="320" fill={DARK} />
              {[0, 1, 2].map((j) => (
                <circle key={j} cx={x - 40 + j * 40} cy="1115" r="18" fill={GOLD} />
              ))}
            </g>
          ))}
          {[0, 1, 2].map((i) => {
            const x = (walk + i * 420) % 1500 - 200;
            return (
              <g key={i} transform={`translate(${x}, 1450)`}>
                <rect x="-22" y="30" width="44" height="150" rx="16" fill={DARK} />
                <circle cx="0" cy="0" r="26" fill={DARK} />
              </g>
            );
          })}
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};

export const StormScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const flash = frame % 38 < 4 ? 0.9 : 0.12;
  const cloud1 = (frame * speed * 1.6) % 1500;
  const cloud2 = (frame * speed * 1.1) % 1500;
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="stmSky" />
          <rect width="1080" height="1920" fill="url(#stmSky)" />
          <ellipse cx={(cloud1) % 1600 - 200} cy="300" rx="450" ry="170" fill="#3a456e" opacity="0.9" />
          <ellipse cx={(cloud2) % 1600 - 200} cy="480" rx="420" ry="150" fill="#313c64" opacity="0.85" />
          <polyline points="520,520 470,760 550,800 500,1040" stroke="#fff6a1" strokeWidth="10" fill="none" opacity={flash} />
          {Array.from({ length: 50 }).map((_, i) => {
            const x = (i * 71) % 1080;
            const y = (i * 53 + frame * speed * 30) % 1920;
            return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 36} stroke="#e3efff" strokeWidth="2.5" opacity="0.4" />;
          })}
          <rect x="0" y="1620" width="1080" height="300" fill={DARK} />
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};

export const FuneralScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const smoke = (frame * speed * 1.5) % 160;
  const fire = 0.65 + Math.sin(frame * speed * 0.35) * 0.2;
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="fnrSky" />
          <rect width="1080" height="1920" fill="url(#fnrSky)" />
          <circle cx="540" cy="380" r="115" fill="#fff8e7" opacity="0.8" />
          <rect x="0" y="1400" width="1080" height="520" fill={DARK2} />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={400 + i * 80} y={1260} width="44" height="150" fill={DARK} transform={`rotate(${i % 2 === 0 ? -12 : 12}, ${422 + i * 80}, 1320)`} />
          ))}
          <path d={`M470,1280 Q540,${1100 - Math.sin(frame * speed * 0.4) * 20} 610,1280 Z`} fill="#ffb703" opacity={fire} />
          {[0, 1, 2, 3].map((i) => (
            <circle
              key={i}
              cx={540 + Math.sin(frame * speed * 0.12 + i) * 32}
              cy={1060 - ((smoke + i * 45) % 420)}
              r={42 + i * 10}
              fill={CREAM}
              opacity={0.4 - i * 0.07}
            />
          ))}
          {[120, 960].map((x, i) => (
            <polygon key={i} points={`${x - 64},1560 ${x},900 ${x + 64},1560`} fill={DARK} />
          ))}
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};

export const CoronationScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const crownY = Math.sin(frame * speed * 0.18) * 14;
  const ray = Math.sin(frame * speed * 0.2) * 24;
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="corSky" />
          <rect width="1080" height="1920" fill="url(#corSky)" />
          <rect x="220" y="1500" width="640" height="45" fill={DARK} />
          <rect x="290" y="1545" width="500" height="320" fill={DARK2} />
          <rect x="495" y="1200" width="90" height="310" rx="22" fill={DARK} />
          <circle cx="540" cy="1160" r="44" fill={DARK} />
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i / 12) * Math.PI * 2;
            const r1 = 140;
            const r2 = 270 + Math.sin(frame * speed * 0.18 + i) * 20 + ray * 0.2;
            return <line key={i} x1={540 + Math.cos(a) * r1} y1={1150 + Math.sin(a) * r1} x2={540 + Math.cos(a) * r2} y2={1150 + Math.sin(a) * r2} stroke={GOLD} strokeWidth="5" opacity="0.65" />;
          })}
          <g transform={`translate(0,${crownY})`}>
            <path d="M490,1110 L515,1055 L540,1080 L565,1055 L590,1110 Z" fill={GOLD} stroke="#fff" strokeWidth="3" />
          </g>
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};

export const MapScene: React.FC<{ coord: MapCoord }> = ({ coord }) => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const zoomBase = coord.zoom ?? 2.2;
  const zoom = zoomBase + Math.sin(frame * speed * 0.05) * 0.05;
  const pulse = 1 + Math.sin(frame * speed * 0.25) * 0.25;
  const MAP_W = 2160;
  const MAP_H = 1080;
  const W = 1080;
  const H = 1920;
  const x = ((coord.lon + 180) / 360) * MAP_W;
  const y = ((90 - coord.lat) / 180) * MAP_H;
  const waveX = W / 2 - x * zoom + Math.sin(frame * speed * 0.08) * 10;
  const waveY = H / 2 - y * zoom + Math.cos(frame * speed * 0.07) * 8;

  return (
    <AbsoluteFill style={{ background: "#d9c291", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          width: MAP_W,
          height: MAP_H,
          left: waveX,
          top: waveY,
          transform: `scale(${zoom})`,
          transformOrigin: "0 0",
        }}
      >
        <svg width={MAP_W} height={MAP_H} viewBox={`0 0 ${MAP_W} ${MAP_H}`}>
          <rect width={MAP_W} height={MAP_H} fill="#c8b17f" />
          {Array.from({ length: 7 }).map((_, i) => (
            <line key={`h${i}`} x1={0} y1={(i * MAP_H) / 6} x2={MAP_W} y2={(i * MAP_H) / 6} stroke="#8c6f3e" strokeWidth="1.5" opacity="0.4" />
          ))}
          {Array.from({ length: 13 }).map((_, i) => (
            <line key={`v${i}`} x1={(i * MAP_W) / 12} y1={0} x2={(i * MAP_W) / 12} y2={MAP_H} stroke="#8c6f3e" strokeWidth="1.5" opacity="0.4" />
          ))}
          <path d="M240,240 Q400,180 560,260 Q600,380 480,460 Q360,480 280,400 Z" fill="#5c472c" />
          <path d="M520,560 Q620,520 660,620 Q640,760 560,820 Q500,760 500,660 Z" fill="#5c472c" />
          <path d="M1000,240 Q1120,200 1200,280 Q1220,360 1120,400 Q1020,380 1000,320 Z" fill="#5c472c" />
          <path d="M1040,440 Q1160,400 1240,500 Q1240,660 1140,780 Q1060,720 1040,600 Z" fill="#5c472c" />
          <path d="M1280,240 Q1520,180 1760,260 Q1840,380 1700,480 Q1520,500 1400,440 Q1280,400 1240,320 Z" fill="#5c472c" />
          <path d="M1720,680 Q1880,660 1960,740 Q1920,840 1800,840 Q1700,800 1720,680 Z" fill="#5c472c" />
          <circle cx={x} cy={y} r={44 * pulse} fill="none" stroke="#d90429" strokeWidth="6" />
          <circle cx={x} cy={y} r={18 * pulse} fill="#d90429" />
          {coord.label && (
            <text x={x + 34} y={y - 28} fill="#2b1d0e" fontSize="42" fontWeight="bold" fontFamily="Georgia, serif">
              {coord.label}
            </text>
          )}
        </svg>
      </div>
    </AbsoluteFill>
  );
};

const SCENE_MAP: Record<string, React.FC<any>> = {
  sea: SeaScene,
  palace: PalaceScene,
  hero: HeroScene,
  mountain: MountainScene,
  village: VillageScene,
  ship: ShipScene,
  battle: BattleScene,
  drink: DrinkScene,
  council: CouncilScene,
  journey: JourneyScene,
  throne: ThroneScene,
  temple: TempleScene,
  market: MarketScene,
  storm: StormScene,
  funeral: FuneralScene,
  coronation: CoronationScene,
};

export const resolveSceneComponent = (scene: SceneData): React.FC<any> => {
  if (scene.map) {
    const coord = scene.map;
    return () => <MapScene coord={coord} />;
  }
  const key = scene.sceneType ?? "mountain";
  return SCENE_MAP[key] ?? MountainScene;
};
