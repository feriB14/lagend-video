import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { MapCoord, MapPoint } from "../types";
import { DARK, GOLD, useSceneSpeed, useSceneMeta } from "./shared";

const MAP_W = 2160;
const MAP_H = 1080;

const MIN_ZOOM = 1.4;
const MAX_ZOOM = 2.4;

const project = (lat: number, lon: number) => {
  const x = ((lon + 180) / 360) * MAP_W;
  const y = ((90 - lat) / 180) * MAP_H;
  return { x, y };
};

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

const pointAlongRoute = (points: MapPoint[], t: number) => {
  if (points.length === 0) return { x: 0, y: 0 };
  if (points.length === 1) {
    const p = project(points[0].lat, points[0].lon);
    return { x: p.x, y: p.y };
  }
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
  let target = clamp(t, 0, 1) * total;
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
  const { durationInFrames } = useVideoConfig();
  const speed = useSceneSpeed();
  const meta = useSceneMeta();

  const rawZoom = coord.zoom ?? 2.0;
  const zoomBase = clamp(rawZoom, MIN_ZOOM, MAX_ZOOM);

  const zoom = meta.continuingMap
    ? interpolate(frame, [0, durationInFrames], [zoomBase * 0.85, zoomBase], {
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      })
    : zoomBase + Math.sin(frame * speed * 0.05) * 0.03;

  const pulse = 1 + Math.sin(frame * speed * 0.25) * 0.22;

  const W = 1080;
  const H = 1920;
  const anchorX = ((coord.lon + 180) / 360) * MAP_W;
  const anchorY = ((90 - coord.lat) / 180) * MAP_H;

  const waveX = W / 2 - anchorX * zoom + Math.sin(frame * speed * 0.06) * 6;
  const waveY = H / 2 - anchorY * zoom + Math.cos(frame * speed * 0.05) * 5;

  const route = coord.route ?? [];
  const routePts = route.map((p) => project(p.lat, p.lon));

  // panjang rute dalam koordinat peta
  let routeLength = 0;
  for (let i = 0; i < routePts.length - 1; i++) {
    routeLength += Math.hypot(routePts[i + 1].x - routePts[i].x, routePts[i + 1].y - routePts[i].y);
  }
  const routeLengthOnScreen = routeLength * zoom;
  const showShip = routePts.length >= 2 && routeLengthOnScreen >= 180;

  const t = clamp(frame / Math.max(1, durationInFrames - 4), 0, 1);
  const ship = showShip ? pointAlongRoute(route, t) : null;

  let heading = 0;
  if (ship && routePts.length >= 2) {
    const eps = 0.01;
    const a = pointAlongRoute(route, clamp(t - eps, 0, 1));
    const b = pointAlongRoute(route, clamp(t + eps, 0, 1));
    heading = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
  }

  const routePath = routePts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const dashOffset = -(frame * speed * 8) % 1000;

  // ukuran adaptif: makin besar zoom, makin kecil ukuran ikon/teks di koordinat peta
  const scaleFactor = 1 / zoom;
  const shipScale = 1.0 * scaleFactor * 1.6;
  const markerR = 14 * scaleFactor * 1.6;
  const fontSize = 30 * scaleFactor * 1.6;

  // hitung apakah dua titik berdekatan (di layar)
  const closePoints = (() => {
    if (routePts.length < 2) return false;
    const a = routePts[0];
    const b = routePts[routePts.length - 1];
    return Math.hypot(b.x - a.x, b.y - a.y) * zoom < 160;
  })();

  return (
    <AbsoluteFill style={{ background: "#0f172a", overflow: "hidden" }}>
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
          {/* laut */}
          <rect width={MAP_W} height={MAP_H} fill="#1e2d4a" />

          {/* grid lintang/bujur */}
          {Array.from({ length: 7 }).map((_, i) => (
            <line key={`h${i}`} x1={0} y1={(i * MAP_H) / 6} x2={MAP_W} y2={(i * MAP_H) / 6} stroke="#4a6fa5" strokeWidth="2" opacity="0.25" />
          ))}
          {Array.from({ length: 13 }).map((_, i) => (
            <line key={`v${i}`} x1={(i * MAP_W) / 12} y1={0} x2={(i * MAP_W) / 12} y2={MAP_H} stroke="#4a6fa5" strokeWidth="2" opacity="0.25" />
          ))}

          {/* daratan */}
          {[
            "M240,240 Q400,180 560,260 Q600,380 480,460 Q360,480 280,400 Z",
            "M520,560 Q620,520 660,620 Q640,760 560,820 Q500,760 500,660 Z",
            "M1000,240 Q1120,200 1200,280 Q1220,360 1120,400 Q1020,380 1000,320 Z",
            "M1040,440 Q1160,400 1240,500 Q1240,660 1140,780 Q1060,720 1040,600 Z",
            "M1280,240 Q1520,180 1760,260 Q1840,380 1700,480 Q1520,500 1400,440 Q1280,400 1240,320 Z",
            "M1720,680 Q1880,660 1960,740 Q1920,840 1800,840 Q1700,800 1720,680 Z",
          ].map((d, i) => (
            <path key={i} d={d} fill="#7a5c2e" stroke={GOLD} strokeWidth="3" opacity="0.95" />
          ))}

          {/* rute */}
          {routePts.length >= 2 && (
            <path
              d={routePath}
              stroke={GOLD}
              strokeWidth={6 * scaleFactor}
              strokeDasharray={`${18 * scaleFactor} ${14 * scaleFactor}`}
              strokeDashoffset={dashOffset * scaleFactor}
              fill="none"
              opacity="0.9"
            />
          )}

          {/* marker rute */}
          {routePts.map((p, i) => {
            const isEnd = i === 0 || i === routePts.length - 1;
            const isStart = i === 0;
            const r = isEnd ? markerR : markerR * 0.65;
            const color = isStart ? "#22a06b" : i === routePts.length - 1 ? "#d90429" : GOLD;
            return (
              <g key={i}>
                {isEnd && (
                  <circle cx={p.x} cy={p.y} r={r + 10 * pulse * scaleFactor} fill="none" stroke={color} strokeWidth={4 * scaleFactor} opacity="0.5" />
                )}
                <circle cx={p.x} cy={p.y} r={r} fill={color} stroke="#fff" strokeWidth={2.5 * scaleFactor} />
              </g>
            );
          })}

          {/* label rute */}
          {route.map((pt, i) => {
            if (!pt.label) return null;
            if (closePoints && i !== route.length - 1) return null; // saat berdekatan, hanya label akhir
            const p = routePts[i];
            const isFirst = i === 0;
            const dx = isFirst ? -1 : 1;
            const dy = isFirst ? -1 : 1;
            return (
              <text
                key={i}
                x={p.x + dx * (markerR + 8 * scaleFactor)}
                y={p.y + dy * (markerR + 4 * scaleFactor)}
                fill="#fff6e5"
                fontSize={fontSize}
                fontWeight="bold"
                fontFamily="Poppins, Georgia, serif"
                textAnchor={isFirst ? "end" : "start"}
                stroke="#0f172a"
                strokeWidth={3 * scaleFactor}
                paintOrder="stroke"
              >
                {pt.label}
              </text>
            );
          })}

          {/* kapal */}
          {ship && (
            <g transform={`translate(${ship.x}, ${ship.y}) rotate(${heading}) scale(${shipScale})`}>
              <path d="M-34,8 Q0,26 34,8 L24,-8 L-24,-8 Z" fill={DARK} />
              <line x1="0" y1="-8" x2="0" y2="-46" stroke={GOLD} strokeWidth="4" />
              <path d="M0,-44 Q22,-30 0,-14 Z" fill="#fff6e5" />
              <path d="M0,-40 Q-20,-26 0,-14 Z" fill="#e8cf9b" />
            </g>
          )}

          {/* penanda tunggal jika tidak ada rute */}
          {routePts.length < 2 && (
            <>
              <circle cx={anchorX} cy={anchorY} r={markerR * 1.6 * pulse} fill="none" stroke="#d90429" strokeWidth={5 * scaleFactor} />
              <circle cx={anchorX} cy={anchorY} r={markerR} fill="#d90429" stroke="#fff" strokeWidth={2.5 * scaleFactor} />
              {coord.label && (
                <text
                  x={anchorX + markerR + 10 * scaleFactor}
                  y={anchorY - markerR}
                  fill="#fff6e5"
                  fontSize={fontSize}
                  fontWeight="bold"
                  fontFamily="Poppins, Georgia, serif"
                  stroke="#0f172a"
                  strokeWidth={3 * scaleFactor}
                  paintOrder="stroke"
                >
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
