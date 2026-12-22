import React, { createContext, useContext } from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, useVideoConfig } from "remotion";

export const DARK = "#140f24";
export const DARK2 = "#1d1633";
export const GOLD = "#ffd166";
export const CREAM = "#fff6e5";
export const SKY_TOP = "#c9a7c7";
export const SKY_MID = "#8a78ad";
export const SKY_BOT = "#33305a";

const SpeedContext = createContext<number>(0.35);
export const useSceneSpeed = () => useContext(SpeedContext);

export const SceneSpeedProvider: React.FC<{ durationSec: number; children: React.ReactNode }> = ({
  durationSec,
  children,
}) => {
  const speed = Math.min(0.65, Math.max(0.22, durationSec * 0.06));
  return <SpeedContext.Provider value={speed}>{children}</SpeedContext.Provider>;
};

// Meta untuk peta berurutan
export type SceneMeta = { continuingMap: boolean };
const SceneMetaContext = createContext<SceneMeta>({ continuingMap: false });
export const useSceneMeta = () => useContext(SceneMetaContext);
export const SceneMetaProvider: React.FC<{ meta: SceneMeta; children: React.ReactNode }> = ({
  meta,
  children,
}) => <SceneMetaContext.Provider value={meta}>{children}</SceneMetaContext.Provider>;

export const SkyDefs: React.FC<{ id: string }> = ({ id }) => (
  <defs>
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor={SKY_TOP} />
      <stop offset="50%" stopColor={SKY_MID} />
      <stop offset="100%" stopColor={SKY_BOT} />
    </linearGradient>
  </defs>
);

export const Birds: React.FC<{ y: number }> = ({ y }) => {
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

export const KenBurns: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scale = interpolate(frame, [0, fps * 14], [1.04, 1.12], { extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ transform: `scale(${scale})` }}>{children}</AbsoluteFill>;
};
