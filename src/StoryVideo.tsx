import React from "react";
import {
  AbsoluteFill,
  Sequence,
  Audio,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { StoryData, SceneData } from "./types";
import { resolveSceneComponent } from "./scenes";

const GOLD = "#c9a96e";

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
      <div
        style={{
          color: GOLD,
          fontSize: 28,
          letterSpacing: 8,
          fontFamily: "Georgia, serif",
          marginBottom: 24,
        }}
      >
        SEJARAH & LEGENDA
      </div>
      <div
        style={{
          color: "#fff",
          fontSize: 96,
          fontWeight: 800,
          fontFamily: "Georgia, serif",
          textAlign: "center",
          transform: `scale(${scale})`,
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
  const SceneComp = resolveSceneComponent(scene);

  return (
    <AbsoluteFill style={{ backgroundColor: "#000", opacity: fadeIn * fadeOut }}>
      <SceneComp />
      {/* overlay gelap agar teks terbaca */}
      <AbsoluteFill style={{ backgroundColor: "rgba(0,0,0,0.35)" }} />

      <AbsoluteFill
        style={{
          justifyContent: "flex-end",
          alignItems: "center",
          paddingBottom: 220,
          paddingLeft: 80,
          paddingRight: 80,
        }}
      >
        <div
          style={{
            color: GOLD,
            fontSize: 30,
            fontFamily: "Georgia, serif",
            letterSpacing: 6,
            textTransform: "uppercase",
            marginBottom: 16,
            textAlign: "center",
          }}
        >
          {scene.visual}
        </div>
        <div
          style={{
            color: "#ffffff",
            fontSize: 52,
            fontWeight: 700,
            fontFamily: "Georgia, serif",
            textAlign: "center",
            lineHeight: 1.5,
            textShadow: "0 6px 30px rgba(0,0,0,0.9)",
          }}
        >
          {scene.subtitle}
        </div>
      </AbsoluteFill>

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
