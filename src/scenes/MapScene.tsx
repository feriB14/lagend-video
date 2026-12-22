import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { MapCoord, MapPoint } from "../types";
import { DARK, GOLD, useSceneSpeed } from "./shared";

const MAP_W = 2160;
const MAP_H = 1080;

const project = (lat: number, lon: number) => {
  const x = ((lon + 180) / 360) * MAP_W;
  const y = ((90 - lat) / 180) * MAP_H;
  return { x, y };
};

// Interpolasi sepanjang polyline rute berdasarkan t (0..1)
const pointAlongRoute = (points: MapPoint[], t: number) => {
  if (points.length === 0) return { x: 0, y: 0 };
  if (points.length === 1) {
    const p = project(points[0].lat, points[0].lon);
    return { x: p.x, y: p.y };
  }
  // hitung panjang tiap segmen
  const pts = points.map((p) => project(p.lat, p.lon));
  const segLen: number[] = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const dx = pts[i + 1].x - pts[i].x;
    const dy = pts[i + 1].y - pts[i].y;
    const len = Math.hypot(dx, dy);
    segLen.push(len);
    total += len;
  }
  if (total === 0) return pts[0];
  let target = Math.max(0, Math.min(1, t)) * total;
  for (let i = 0; i < segLen.length; i++) {
    if (target <= segLen[i] || i === segLen.length - 1) {
      const localT = segLen[i] === 0 ? 0 : target / segLen[i];
      const x = pts[i].x + (pts[i + 1].x - pts[i].x) * localT;
      const y = pts[i].y + (pts[i + 1].y - pts[i].y) * localT;
      return { x, y };
    }
    target -= segLen[i];
  }
  return pts[pts.length - 1];
};

export const MapScene: React.FC<{ coord: MapCoord }> = ({ coord }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const speed = useSceneSpeed();
  const zoomBase = coord.zoom ?? 2.2;
  const zoom = zoomBase + Math.sin(frame * speed * 0.05) * 0.05;
  const pulse = 1 + Math.sin(frame * speed * 0.25) * 0.25;

  const W = 1080;
  const H = 1920;
  const x = ((coord.lon + 180) / 360) * MAP_W;
  const y = ((90 - coord.lat) / 180) * MAP_H;
  const waveX = W / 2 - x * zoom + Math.sin(frame * speed * 0.08) * 10;
  const waveY = H / 2 - y * zoom + Math.cos(frame * speed * 0.07) * 8;

  const route = coord.route ?? [];
  const routePts = route.map((p) => project(p.lat, p.lon));

  // progres kapal: dari 0 ke 1 selama adegan, mulai sedikit tertunda
  const t = Math.min(1, Math.max(0, frame / (durationInFrames - 4)));
  const ship = routePts.length >= 2 ? pointAlongRoute(route, t) : null;

  // arah kapal (derajat) berdasar segmen terdekat
  let heading = 0;
  if (ship && routePts.length >= 2) {
    const eps = 0.01;
    const a = pointAlongRoute(route, Math.max(0, t - eps));
    const b = pointAlongRoute(route, Math.min(1, t + eps));
    heading = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
  }

  const routePath = routePts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const dashOffset = -(frame * speed * 8) % 1000;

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

          {/* rute perjalanan */}
          {routePts.length >= 2 && (
            <path
              d={routePath}
              stroke="#2b1d0e"
              strokeWidth="6"
              strokeDasharray="18 14"
              strokeDashoffset={dashOffset}
              fill="none"
              opacity="0.75"
            />
          )}

          {/* marker titik rute */}
          {routePts.map((p, i) => {
            const isEnd = i === 0 || i === routePts.length - 1;
            const isStart = i === 0;
            const r = isEnd ? 16 : 10;
            const color = isStart ? "#1f7a3a" : i === routePts.length - 1 ? "#d90429" : "#2b1d0e";
            return (
              <g key={i}>
                {isEnd && <circle cx={p.x} cy={p.y} r={r + 14 * pulse} fill="none" stroke={color} strokeWidth="4" opacity="0.5" />}
                <circle cx={p.x} cy={p.y} r={r} fill={color} stroke="#fff" strokeWidth="3" />
                {route[i]?.label && (
                  <text
                    x={p.x + 22}
                    y={p.y - 18}
                    fill="#2b1d0e"
                    fontSize="34"
                    fontWeight="bold"
                    fontFamily="Georgia, serif"
                  >
                    {route[i].label}
                  </text>
                )}
              </g>
            );
          })}

          {/* kapal bergerak sepanjang rute */}
          {ship && (
            <g transform={`translate(${ship.x}, ${ship.y}) rotate(${heading})`}>
              <path d="M-34,8 Q0,26 34,8 L24,-8 L-24,-8 Z" fill={DARK} />
              <line x1="0" y1="-8" x2="0" y2="-46" stroke={GOLD} strokeWidth="4" />
              <path d="M0,-44 Q22,-30 0,-14 Z" fill="#fff6e5" />
              <path d="M0,-40 Q-20,-26 0,-14 Z" fill="#e8cf9b" />
              <circle cx="0" cy="14" r="18" fill="#fff" opacity="0.12" />
            </g>
          )}

          {/* penanda utama jika tidak ada rute */}
          {routePts.length < 2 && (
            <>
              <circle cx={x} cy={y} r={44 * pulse} fill="none" stroke="#d90429" strokeWidth="6" />
              <circle cx={x} cy={y} r={18 * pulse} fill="#d90429" />
              {coord.label && (
                <text x={x + 34} y={y - 28} fill="#2b1d0e" fontSize="42" fontWeight="bold" fontFamily="Georgia, serif">
                  {coord.label}
                </text>
              )}
            </>
          )}
        </svg>
      </div>
    </AbsoluteFill>
  );
};
