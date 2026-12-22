import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { MapCoord } from "../types";

const GOLD = "#c9a96e";

// Proyeksi equirectangular: lon -180..180 -> x 0..W, lat 90..-90 -> y 0..H
const W = 1080;
const H = 540;

function project(lat: number, lon: number, zoom: number) {
  const x = ((lon + 180) / 360) * W;
  const y = ((90 - lat) / 180) * H;
  return { x, y, zoom };
}

export const MapScene: React.FC<{ coord: MapCoord }> = ({ coord }) => {
  const frame = useCurrentFrame();
  const zoom = coord.zoom ?? 1;
  const pulse = 1 + Math.sin(frame * 0.15) * 0.25;
  const reveal = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  const { x, y } = project(coord.lat, coord.lon, zoom);

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 40%, #1a1430 0%, #06060f 85%)",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          position: "relative",
          width: W,
          height: H,
          transform: `scale(${zoom})`,
          transformOrigin: `${x}px ${y}px`,
        }}
      >
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          {/* grid garis lintang/bujur */}
          {Array.from({ length: 7 }).map((_, i) => (
            <line
              key={`h${i}`}
              x1={0}
              y1={(i * H) / 6}
              x2={W}
              y2={(i * H) / 6}
              stroke={GOLD}
              strokeWidth="0.5"
              opacity="0.15"
            />
          ))}
          {Array.from({ length: 13 }).map((_, i) => (
            <line
              key={`v${i}`}
              x1={(i * W) / 12}
              y1={0}
              x2={(i * W) / 12}
              y2={H}
              stroke={GOLD}
              strokeWidth="0.5"
              opacity="0.15"
            />
          ))}

          {/* daratan disederhanakan (generik, bukan Nusantara) */}
          {/* Amerika Utara */}
          <path
            d="M120,120 Q200,90 280,130 Q300,190 240,230 Q180,240 140,200 Z"
            fill="#15102a"
            opacity={reveal}
          />
          {/* Amerika Selatan */}
          <path
            d="M260,280 Q310,260 330,310 Q320,380 280,410 Q250,380 250,330 Z"
            fill="#15102a"
            opacity={reveal}
          />
          {/* Eropa */}
          <path
            d="M500,120 Q560,100 600,140 Q610,180 560,200 Q510,190 500,160 Z"
            fill="#15102a"
            opacity={reveal}
          />
          {/* Afrika */}
          <path
            d="M520,220 Q580,200 620,250 Q620,330 570,390 Q530,360 520,300 Z"
            fill="#15102a"
            opacity={reveal}
          />
          {/* Asia */}
          <path
            d="M640,120 Q760,90 880,130 Q920,190 850,240 Q760,250 700,220 Q640,200 620,160 Z"
            fill="#15102a"
            opacity={reveal}
          />
          {/* Australia */}
          <path
            d="M860,340 Q940,330 980,370 Q960,420 900,420 Q850,400 860,340 Z"
            fill="#15102a"
            opacity={reveal}
          />

          {/* Penanda lokasi */}
          <circle
            cx={x}
            cy={y}
            r={14 * pulse}
            fill="none"
            stroke={GOLD}
            strokeWidth="2"
            opacity="0.7"
          />
          <circle cx={x} cy={y} r="6" fill={GOLD} />
          {coord.label && (
            <text
              x={x + 16}
              y={y - 12}
              fill={GOLD}
              fontSize="20"
              fontFamily="Georgia, serif"
            >
              {coord.label}
            </text>
          )}
        </svg>
      </div>
    </AbsoluteFill>
  );
};
