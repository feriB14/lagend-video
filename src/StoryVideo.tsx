import React from "react";
import {
  AbsoluteFill,
  Sequence,
  Audio,
  staticFile,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { StoryData, SceneData } from "./types";

const SceneView: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, fps * 0.6], [0, 1], {
    extrapolateRight: "clamp",
  });
  const slideUp = spring({
    frame,
    fps,
    config: { damping: 200 },
  });
  const translateY = interpolate(slideUp, [0, 1], [60, 0]);
  const goldLineWidth = interpolate(frame, [0, fps * 1.2], [0, 300], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 40%, #2a1a3e 0%, #0d0d1a 80%)",
        justifyContent: "center",
        alignItems: "center",
        padding: 60,
        opacity: fadeIn,
      }}
    >
      <div
        style={{
          color: "#c9a96e",
          fontSize: 38,
          fontFamily: "serif",
          letterSpacing: 4,
          textTransform: "uppercase",
          marginBottom: 24,
          opacity: 0.9,
        }}
      >
        {scene.visual}
      </div>

      <div
        style={{
          width: goldLineWidth,
          height: 2,
          backgroundColor: "#c9a96e",
          marginBottom: 40,
        }}
      />

      <div
        style={{
          color: "#ffffff",
          fontSize: 52,
          fontWeight: 700,
          textAlign: "center",
          lineHeight: 1.5,
          transform: `translateY(${translateY}px)`,
          textShadow: "0 4px 24px rgba(0,0,0,0.6)",
        }}
      >
        {scene.subtitle}
      </div>

      <Audio src={staticFile(`audio/scene-${scene.id}.mp3`)} />
    </AbsoluteFill>
  );
};

export const StoryVideo: React.FC<{ story: StoryData }> = ({ story }) => {
  const { fps } = useVideoConfig();
  let offset = 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {story.scenes.map((scene) => {
        const from = offset;
        offset += Math.ceil(scene.duration * fps);
        return (
          <Sequence key={scene.id} from={from} durationInFrames={Math.ceil(scene.duration * fps)}>
            <SceneView scene={scene} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
