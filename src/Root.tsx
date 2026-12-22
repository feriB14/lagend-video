import React from "react";
import { Composition } from "remotion";
import { StoryVideo } from "./StoryVideo";
import storyData from "../story.json";
import { StoryData } from "./types";

const story = storyData as StoryData;
const fps = 30;
const titleDuration = Math.round(fps * 3);

const totalDuration =
  titleDuration +
  story.scenes.reduce((acc, s) => acc + Math.max(1, Math.round(s.duration * fps)), 0);

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="StoryVideo"
      component={StoryVideo}
      durationInFrames={totalDuration}
      fps={fps}
      width={1080}
      height={1920}
      defaultProps={{ story }}
    />
  );
};
