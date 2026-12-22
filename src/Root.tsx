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
  story.scenes.reduce((acc, s) => {
    if (s.words && s.words.length > 0) {
      return acc + Math.round((s.words.reduce((a, w) => a + w.duration, 0) + 0.35) * fps);
    }
    return acc + Math.round(s.duration * fps);
  }, 0);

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
