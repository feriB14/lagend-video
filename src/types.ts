export type SceneType =
  | "sea"
  | "palace"
  | "hero"
  | "mountain"
  | "village"
  | "ship"
  | "battle"
  | "drink"
  | "council"
  | "journey"
  | "throne"
  | "temple"
  | "market"
  | "storm"
  | "funeral"
  | "coronation";

export type MapCoord = {
  lat: number;
  lon: number;
  label?: string;
  zoom?: number;
};

export type WordData = {
  text: string;
  audio: string; // path relatif di public, mis. "audio/scene-1-word-0.mp3"
  duration: number; // detik
};

export type SceneData = {
  id: number;
  narration: string;
  subtitle: string;
  visual: string;
  duration: number;
  sceneType?: SceneType;
  map?: MapCoord | null;
  words?: WordData[];
};

export type StoryData = {
  title: string;
  scenes: SceneData[];
};
