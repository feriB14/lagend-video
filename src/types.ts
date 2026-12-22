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
  | "candiBuild"
  | "princess"
  | "king"
  | "stones"
  | "rooster"
  | "fire"
  | "catfishPond"
  | "lamonganGate"
  | "oathScroll"
;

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

export type ChunkData = {
  start: number;
  end: number;
  words: WordData[];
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
  chunks?: ChunkData[];
};

export type StoryData = {
  title: string;
  kicker?: string;
  hook?: string;
  cta?: string;
  outro?: string;
  scenes: SceneData[];
};
