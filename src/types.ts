export type SceneType =
  | "sea"
  | "palace"
  | "hero"
  | "mountain"
  | "village"
  | "ship";

export type MapCoord = {
  lat: number;
  lon: number;
  label?: string;
  zoom?: number;
};

export type SceneData = {
  id: number;
  narration: string;
  subtitle: string;
  visual: string;
  duration: number;
  sceneType?: SceneType;
  map?: MapCoord | null;
};

export type StoryData = {
  title: string;
  scenes: SceneData[];
};
