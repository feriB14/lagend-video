import React, { createContext, useContext } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, Easing } from "remotion";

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

export type KenBurnsPreset =
  | "slowZoomIn" | "slowZoomOut" | "panLeft" | "panRight"
  | "tiltUp" | "tiltDown" | "pushIn" | "pullOut" | "static";

export const KenBurns: React.FC<{
  children: React.ReactNode;
  preset?: KenBurnsPreset;
  zoom?: number;
}> = ({ children, preset = "slowZoomIn", zoom }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = Math.max(0, Math.min(1, frame / Math.max(1, durationInFrames - 1)));
  const e = Easing.inOut(Easing.cubic)(t);

  let scale = 1;
  let tx = 0;
  let ty = 0;

  switch (preset) {
    case "slowZoomIn": scale = 1 + e * 0.08; break;
    case "slowZoomOut": scale = 1.08 - e * 0.08; break;
    case "panLeft": scale = 1.04; tx = (0.5 - e) * 40; break;
    case "panRight": scale = 1.04; tx = (e - 0.5) * 40; break;
    case "tiltUp": scale = 1.04; ty = (0.5 - e) * 30; break;
    case "tiltDown": scale = 1.04; ty = (e - 0.5) * 30; break;
    case "pushIn": scale = 1 + e * 0.12; break;
    case "pullOut": scale = 1.12 - e * 0.12; break;
    case "static":
    default: break;
  }

  if (typeof zoom === "number" && zoom > 0) {
    // gunakan zoom sebagai target akhir; mulai sedikit lebih dekat/jauh sesuai preset
    if (preset === "slowZoomOut" || preset === "pullOut") {
      scale = zoom * (1.12 - e * 0.12);
    } else {
      scale = zoom * (1 + e * 0.06);
    }
  }

  return (
    <AbsoluteFill style={{ transform: `translate(${tx}px, ${ty}px) scale(${scale})`, transformOrigin: "50% 50%" }}>
      {children}
    </AbsoluteFill>
  );
};

export const LAYER_PARALLAX: Record<string, number> = {
  sky: 0.15,
  far: 0.3,
  back: 0.5,
  mid: 0.8,
  front: 1.0,
  fore: 1.2,
};
