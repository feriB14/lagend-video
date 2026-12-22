import React from "react";
import { Composition } from "remotion";
import { StoryVideo } from "./StoryVideo";
import storyData from "../story.json";
import { StoryData } from "./types";

const story = storyData as StoryData;
const fps = 30;

const hookDurationSec = (story as any).hookDuration as number | undefined;
const ctaDurationSec = (story as any).ctaDuration as number | undefined;

const titleDuration = Math.round(
  story.hook
    ? Math.max(fps * 3, (hookDurationSec ?? 0) * fps + fps * 1.2)
    : fps * 3
);

const ctaDuration = story.cta
  ? Math.round((ctaDurationSec ?? 3) * fps + fps * 1.5)
  : 0;

const totalDuration =
  titleDuration +
  story.scenes.reduce((acc, s) => acc + Math.max(1, Math.round(s.duration * fps)), 0) +
  ctaDuration;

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
