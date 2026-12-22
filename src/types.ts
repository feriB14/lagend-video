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
  | "coronation"
  | "candi"
  | "princess"
  | "king"
  | "stones"
  | "rooster"
  | "fire";

export type MapPoint = {
  lat: number;
  lon: number;
  label?: string;
};

export type MapCoord = {
  lat: number;
  lon: number;
  label?: string;
  zoom?: number;
  route?: MapPoint[];
};

export type WordData = {
  text: string;
  start: number;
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
  kicker?: string;
  hook?: string;
  cta?: string;
  outro?: string;
  scenes: SceneData[];
};
