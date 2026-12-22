import React from "react";
import {
  AbsoluteFill,
  Sequence,
  Audio,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { StoryData, SceneData } from "./types";

const GOLD = "#c9a96e";

const Particles: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      {Array.from({ length: 36 }).map((_, i) => {
        const y = (i * 97 + frame * (0.25 + (i % 5) * 0.08)) % 1920;
        const x = (i * 173) % 1080;
        const size = 2 + (i % 4);
        const opacity = 0.04 + (i % 3) * 0.04;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: size,
              height: size,
              borderRadius: "50%",
              backgroundColor: GOLD,
              opacity,
            }}
          />
        );
      })}
    </>
  );
};

const CornerFrame: React.FC = () => {
  const len = 80;
  const pad = 48;
  const s = 3;
  const corners = [
    { top: pad, left: pad, borderTop: `${s}px solid ${GOLD}`, borderLeft: `${s}px solid ${GOLD}` },
    { top: pad, right: pad, borderTop: `${s}px solid ${GOLD}`, borderRight: `${s}px solid ${GOLD}` },
    { bottom: pad, left: pad, borderBottom: `${s}px solid ${GOLD}`, borderLeft: `${s}px solid ${GOLD}` },
    { bottom: pad, right: pad, borderBottom: `${s}px solid ${GOLD}`, borderRight: `${s}px solid ${GOLD}` },
  ];
  return (
    <>
      {corners.map((style, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: len,
            height: len,
            opacity: 0.55,
            ...style,
          }}
        />
      ))}
    </>
  );
};

const TitleCard: React.FC<{ title: string }> = ({ title }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = interpolate(frame, [0, fps * 0.8], [0, 1], {
    extrapolateRight: "clamp",
  });
  const scale = interpolate(frame, [0, fps * 1.8], [1.12, 1], {
    extrapolateRight: "clamp",
  });
  const lineWidth = interpolate(frame, [fps * 0.4, fps * 2], [0, 420], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 50%, #1f1433 0%, #07070f 80%)",
        justifyContent: "center",
        alignItems: "center",
        opacity,
      }}
    >
      <Particles />
      <CornerFrame />
      <div
        style={{
          color: GOLD,
          fontSize: 28,
          letterSpacing: 8,
          fontFamily: "Georgia, 'Times New Roman', serif",
          marginBottom: 24,
          opacity: 0.85,
        }}
      >
        LEGENDA NUSANTARA
      </div>
      <div
        style={{
          color: "#fff",
          fontSize: 96,
          fontWeight: 800,
          fontFamily: "Georgia, 'Times New Roman', serif",
          textAlign: "center",
          transform: `scale(${scale})`,
          textShadow: "0 0 40px rgba(201,169,110,0.45)",
          padding: "0 80px",
          lineHeight: 1.2,
        }}
      >
        {title}
      </div>
      <div
        style={{
          width: lineWidth,
          height: 3,
          backgroundColor: GOLD,
          marginTop: 40,
          boxShadow: "0 0 16px rgba(201,169,110,0.7)",
        }}
      />
    </AbsoluteFill>
  );
};

const SceneView: React.FC<{ scene: SceneData; totalFrames: number }> = ({
  scene,
  totalFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, fps * 0.6], [0, 1], {
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    frame,
    [totalFrames - fps * 0.5, totalFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const slideUp = spring({ frame, fps, config: { damping: 200 } });
  const translateY = interpolate(slideUp, [0, 1], [80, 0]);

  const lineWidth = interpolate(frame, [0, fps * 1.2], [0, 320], {
    extrapolateRight: "clamp",
  });

  const watermarkOpacity = interpolate(frame, [0, fps * 2], [0, 0.08], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 35%, #241638 0%, #080812 85%)",
        justifyContent: "center",
        alignItems: "center",
        padding: 80,
        opacity: fadeIn * fadeOut,
      }}
    >
      <Particles />
      <CornerFrame />

      <div
        style={{
          position: "absolute",
          fontSize: 360,
          fontFamily: "Georgia, 'Times New Roman', serif",
          color: GOLD,
          opacity: watermarkOpacity,
          top: "36%",
          fontWeight: 800,
        }}
      >
        {String(scene.id).padStart(2, "0")}
      </div>

      <div
        style={{
          color: GOLD,
          fontSize: 36,
          fontFamily: "Georgia, 'Times New Roman', serif",
          letterSpacing: 6,
          textTransform: "uppercase",
          marginBottom: 28,
          textAlign: "center",
          opacity: 0.9,
        }}
      >
        {scene.visual}
      </div>

      <div
        style={{
          width: lineWidth,
          height: 2,
          backgroundColor: GOLD,
          marginBottom: 48,
        }}
      />

      <div
        style={{
          color: "#ffffff",
          fontSize: 54,
          fontWeight: 700,
          fontFamily: "Georgia, 'Times New Roman', serif",
          textAlign: "center",
          lineHeight: 1.5,
          transform: `translateY(${translateY}px)`,
          textShadow: "0 6px 30px rgba(0,0,0,0.7)",
          maxWidth: 860,
        }}
      >
        {scene.subtitle}
      </div>

      <Audio src={staticFile(`audio/scene-${scene.id}.mp3`)} />
    </AbsoluteFill>
  );
};

const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = frame / durationInFrames;
  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        height: 6,
        width: `${progress * 100}%`,
        backgroundColor: GOLD,
        boxShadow: "0 0 12px rgba(201,169,110,0.8)",
      }}
    />
  );
};

export const StoryVideo: React.FC<{ story: StoryData }> = ({ story }) => {
  const { fps } = useVideoConfig();
  const titleDuration = Math.round(fps * 3);
  let offset = titleDuration;

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Sequence from={0} durationInFrames={titleDuration}>
        <TitleCard title={story.title} />
      </Sequence>

      {story.scenes.map((scene) => {
        const from = offset;
        const dur = Math.round(scene.duration * fps);
        offset += dur;
        return (
          <Sequence key={scene.id} from={from} durationInFrames={dur}>
            <SceneView scene={scene} totalFrames={dur} />
          </Sequence>
        );
      })}

      <ProgressBar />
    </AbsoluteFill>
  );
};
