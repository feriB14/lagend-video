import React from "react";
import { AbsoluteFill, useCurrentFrame, Easing } from "remotion";
import { TransitionKind } from "./types";

const GOLD = "#ffd166";

type TransitionProps = {
  kind: TransitionKind;
  centerFrame: number; // frame saat pergantian adegan
  fps: number;
  durationSec?: number; // durasi adegan yang akan datang (untuk skala durasi)
};

// durasi transisi adaptif (detik), berdasarkan durasi adegan berikutnya
function transDur(durationSec?: number): number {
  if (!durationSec) return 0.45;
  return Math.min(0.7, Math.max(0.35, durationSec * 0.18));
}

export const AdvancedTransition: React.FC<TransitionProps> = ({ kind, centerFrame, fps, durationSec }) => {
  const frame = useCurrentFrame();
  const dur = transDur(durationSec);
  const half = dur * fps * 0.5;
  const dist = frame - centerFrame;
  if (Math.abs(dist) > half) return null;

  // t: -1 (sebelum) .. 0 (tengah) .. 1 (sesudah)
  const t = dist / half;
  const fade = (v: number) => Easing.inOut(Easing.cubic)(Math.max(0, Math.min(1, v)));

  switch (kind) {
    case "fadeBlack": {
      // memudar ke hitam di tengah
      const opacity = 1 - Math.abs(t);
      return <AbsoluteFill style={{ backgroundColor: "#000", opacity: fade(opacity) * 1, pointerEvents: "none", zIndex: 40 }} />;
    }
    case "wipe": {
      // tirai emas menyapu dari kiri ke kanan
      const x = (t + 1) * 0.5 * 1080; // 0..1080 saat t -1..1
      return (
        <AbsoluteFill style={{ pointerEvents: "none", zIndex: 40 }}>
          <div
            style={{
              position: "absolute",
              left: x - 400,
              top: 0,
              width: 800,
              height: "100%",
              background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`,
              opacity: 0.55 * (1 - Math.abs(t) * 0.4),
              transform: "skewX(-14deg)",
              filter: "blur(4px)",
            }}
          />
        </AbsoluteFill>
      );
    }
    case "maskReveal": {
      // lingkaran membuka di tengah
      const radius = Math.abs(t) * 1000; // 0..1000, di tengah t=0 -> 0
      const r = 1000 - radius;
      return (
        <AbsoluteFill style={{ pointerEvents: "none", zIndex: 40 }}>
          <svg width="100%" height="100%" viewBox="0 0 1080 1920">
            <defs>
              <mask id="maskRevealMask">
                <rect width="1080" height="1920" fill="#fff" />
                <circle cx="540" cy="960" r={Math.max(0, r)} fill="#000" />
              </mask>
            </defs>
            <rect width="1080" height="1920" fill="#000" mask="url(#maskRevealMask)" opacity={0.85} />
          </svg>
        </AbsoluteFill>
      );
    }
    case "zoomBlur": {
      // kilatan cahaya + blur ringan (perkiraan: overlay putih-cahaya)
      const opacity = Math.max(0, 1 - Math.abs(t) * 1.2) * 0.55;
      return (
        <AbsoluteFill style={{ pointerEvents: "none", zIndex: 40 }}>
          <AbsoluteFill style={{ backgroundColor: "#fff3c4", opacity }} />
        </AbsoluteFill>
      );
    }
    case "cameraMove": {
      // dorongan hitam-putih cepat: tirai gelap dari atas dan bawah
      const k = Math.abs(t);
      return (
        <AbsoluteFill style={{ pointerEvents: "none", zIndex: 40 }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: `${k * 30}%`, backgroundColor: "#000", opacity: 0.6 }} />
          <div style={{ position: "absolute", left: 0, bottom: 0, width: "100%", height: `${k * 30}%`, backgroundColor: "#000", opacity: 0.6 }} />
        </AbsoluteFill>
      );
    }
    case "lightLeak": {
      // berkas cahaya hangat dari sudut kanan atas
      const x = 1080 - (t + 1) * 0.5 * 1400;
      const opacity = Math.max(0, 1 - Math.abs(t) * 0.9) * 0.7;
      return (
        <AbsoluteFill style={{ pointerEvents: "none", zIndex: 40 }}>
          <div
            style={{
              position: "absolute",
              left: x,
              top: -200,
              width: 900,
              height: 1200,
              background: "radial-gradient(circle at 30% 30%, rgba(255,209,102,0.85), rgba(255,140,70,0.4), transparent 70%)",
              opacity,
              transform: "rotate(-20deg)",
              filter: "blur(30px)",
            }}
          />
        </AbsoluteFill>
      );
    }
    case "cut": {
      return null; // potongan langsung, tanpa overlay
    }
    case "crossfade":
    default: {
      // veil gelap halus
      const opacity = Math.max(0, 1 - Math.abs(t)) * 0.35;
      return <AbsoluteFill style={{ backgroundColor: "#000", opacity, pointerEvents: "none", zIndex: 40 }} />;
    }
  }
};

// Perencanaan transisi: daftar titik pergantian dengan jenis transisi yang dipilih
export type TransitionPoint = {
  frame: number; // frame tempat transisi berpusat
  kind: TransitionKind;
  durationSec?: number;
};

export const TransitionManager: React.FC<{ points: TransitionPoint[]; fps: number }> = ({ points, fps }) => {
  const frame = useCurrentFrame();
  // cari titik terdekat yang masih dalam jendela transisi
  let chosen: TransitionPoint | null = null;
  for (const p of points) {
    const half = transDur(p.durationSec) * fps * 0.5;
    if (Math.abs(frame - p.frame) <= half) {
      chosen = p;
      break;
    }
  }
  if (!chosen) return null;
  return <AdvancedTransition kind={chosen.kind} centerFrame={chosen.frame} fps={fps} durationSec={chosen.durationSec} />;
};
