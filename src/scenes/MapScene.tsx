import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { MapCoord } from "../types";

const GOLD = "#c9a96e";

const W = 1080;
const H = 1920;

// Proyeksi equirectangular: lat -90..90 -> y 0..1080; lon -180..180 -> x 0..2160
const MAP_W = 2160;
const MAP_H = 1080;

function project(lat: number, lon: number) {
  const x = ((lon + 180) / 360) * MAP_W;
  const y = ((90 - lat) / 180) * MAP_H;
  return { x, y };
}

export const MapScene: React.FC<{ coord: MapCoord }> = ({ coord }) => {
  const frame = useCurrentFrame();
  const zoom = coord.zoom ?? 2;
  const pulse = 1 + Math.sin(frame * 0.15) * 0.25;
  const reveal = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  const { x, y } = project(coord.lat, coord.lon);

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 40%, #1a1430 0%, #06060f 85%)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: MAP_W,
          height: MAP_H,
          left: W / 2 - x * zoom,
          top: H / 2 - y * zoom,
          transform: `scale(${zoom})`,
          transformOrigin: "0 0",
        }}
      >
        <svg width={MAP_W} height={MAP_H} viewBox={`0 0 ${MAP_W} ${MAP_H}`}>
          {Array.from({ length: 7 }).map((_, i) => (
            <line
              key={`h${i}`}
              x1={0}
              y1={(i * MAP_H) / 6}
              x2={MAP_W}
              y2={(i * MAP_H) / 6}
              stroke={GOLD}
              strokeWidth="1"
              opacity="0.15"
            />
          ))}
          {Array.from({ length: 13 }).map((_, i) => (
            <line
              key={`v${i}`}
              x1={(i * MAP_W) / 12}
              y1={0}
              x2={(i * MAP_W) / 12}
              y2={MAP_H}
              stroke={GOLD}
              strokeWidth="1"
              opacity="0.15"
            />
          ))}

          {/* benua generik */}
          <path d="M240,240 Q400,180 560,260 Q600,380 480,460 Q360,480 280,400 Z" fill="#15102a" opacity={reveal} />
          <path d="M520,560 Q620,520 660,620 Q640,760 560,820 Q500,760 500,660 Z" fill="#15102a" opacity={reveal} />
          <path d="M1000,240 Q1120,200 1200,280 Q1220,360 1120,400 Q1020,380 1000,320 Z" fill="#15102a" opacity={reveal} />
          <path d="M1040,440 Q1160,400 1240,500 Q1240,660 1140,780 Q1060,720 1040,600 Z" fill="#15102a" opacity={reveal} />
          <path d="M1280,240 Q1520,180 1760,260 Q1840,380 1700,480 Q1520,500 1400,440 Q1280,400 1240,320 Z" fill="#15102a" opacity={reveal} />
          <path d="M1720,680 Q1880,660 1960,740 Q1920,840 1800,840 Q1700,800 1720,680 Z" fill="#15102a" opacity={reveal} />

          {/* penanda */}
          <circle cx={x} cy={y} r={40 * pulse} fill="none" stroke={GOLD} strokeWidth="4" opacity="0.7" />
          <circle cx={x} cy={y} r="14" fill={GOLD} />
          {coord.label && (
            <text
              x={x + 30}
              y={y - 24}
              fill={GOLD}
              fontSize="36"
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
