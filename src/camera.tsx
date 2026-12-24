import React, { createContext, useContext, useMemo } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { CameraData, CameraPreset } from "./types";
import { LAYER_PARALLAX } from "./scenes/shared";

type CameraState = {
  dx: number;   // geser horizontal (px)
  dy: number;   // geser vertikal (px)
  zoom: number;
  rotate: number;
};

const CameraContext = createContext<CameraState>({ dx: 0, dy: 0, zoom: 1, rotate: 0 });
export const useCameraState = () => useContext(CameraContext);

// offset untuk layer tertentu (parallax)
export const useLayerOffset = (layer: keyof typeof LAYER_PARALLAX) => {
  const cam = useCameraState();
  const k = LAYER_PARALLAX[layer] ?? 1;
  return { dx: cam.dx * k, dy: cam.dy * k, zoomExtra: (cam.zoom - 1) * k };
};

function computeCamera(preset: CameraPreset, t: number, zoomOverride?: number): CameraState {
  // t = 0..1 sepanjang durasi adegan; gunakan easing halus
  const e = Easing.inOut(Easing.cubic)(t);
  const zOverride = zoomOverride ?? 1;

  switch (preset) {
    case "slowZoomIn":
      return { dx: 0, dy: 0, zoom: (1 + e * 0.08) * zOverride, rotate: 0 };
    case "slowZoomOut":
      return { dx: 0, dy: 0, zoom: (1.1 - e * 0.08) * zOverride, rotate: 0 };
    case "panLeft":
      return { dx: (0.5 - e) * 80, dy: 0, zoom: 1.06 * zOverride, rotate: 0 };
    case "panRight":
      return { dx: (e - 0.5) * 80, dy: 0, zoom: 1.06 * zOverride, rotate: 0 };
    case "tiltUp":
      return { dx: 0, dy: (0.5 - e) * 60, zoom: 1.06 * zOverride, rotate: 0 };
    case "tiltDown":
      return { dx: 0, dy: (e - 0.5) * 60, zoom: 1.06 * zOverride, rotate: 0 };
    case "pushIn":
      return { dx: 0, dy: 0, zoom: (1 + e * 0.14) * zOverride, rotate: 0 };
    case "pullOut":
      return { dx: 0, dy: 0, zoom: (1.14 - e * 0.14) * zOverride, rotate: 0 };
    case "static":
    default:
      return { dx: 0, dy: 0, zoom: 1 * zOverride, rotate: 0 };
  }
}

export const VirtualCamera: React.FC<{ camera?: CameraData | null; children: React.ReactNode }> = ({
  camera,
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const preset = camera?.preset ?? "slowZoomIn";
  const t = Math.max(0, Math.min(1, frame / Math.max(1, durationInFrames - 1)));
  const state = useMemo(() => computeCamera(preset, t, camera?.zoom), [preset, t, camera?.zoom]);

  return (
    <CameraContext.Provider value={state}>
      <AbsoluteFill
        style={{
          transform: `translate(${state.dx}px, ${state.dy}px) scale(${state.zoom}) rotate(${state.rotate}deg)`,
          transformOrigin: "50% 50%",
        }}
      >
        {children}
      </AbsoluteFill>
    </CameraContext.Provider>
  );
};
