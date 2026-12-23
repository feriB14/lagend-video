import React from "react";
import { Composition } from "remotion";
import { StoryVideo } from "./StoryVideo";
import storyData from "../story.json";
import { StoryData } from "./types";

const story = storyData as unknown as StoryData;
const fps = 30;

const ctaDurationSec = (story as any).ctaDuration as number | undefined;
const ctaDuration = story.cta
  ? Math.round((ctaDurationSec ?? 3) * fps + fps * 1.2)
  : 0;

const totalDuration =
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
