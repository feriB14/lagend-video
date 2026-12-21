import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { StoryData, SceneData } from "./types";

const SceneView: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [0, fps * 0.5], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#1a1a2e",
        justifyContent: "center",
        alignItems: "center",
        padding: 60,
        opacity,
      }}
    >
      <div
        style={{
          color: "#f5e6c8",
          fontSize: 42,
          fontFamily: "serif",
          textAlign: "center",
          marginBottom: 40,
        }}
      >
        {scene.visual}
      </div>
      <div
        style={{
          color: "#ffffff",
          fontSize: 56,
          fontWeight: "bold",
          textAlign: "center",
          lineHeight: 1.4,
        }}
      >
        {scene.subtitle}
      </div>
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
        offset += scene.duration * fps;
        return (
          <Sequence key={scene.id} from={from} durationInFrames={scene.duration * fps}>
            <SceneView scene={scene} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
