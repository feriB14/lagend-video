export type SceneData = {
  id: number;
  narration: string;
  subtitle: string;
  visual: string;
  duration: number;
};

export type StoryData = {
  title: string;
  scenes: SceneData[];
};
