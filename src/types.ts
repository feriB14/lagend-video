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
  start: number; // detik relatif terhadap awal adegan
  end: number;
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
