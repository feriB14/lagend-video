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
  | "saifullahSeal"
  | "swordDuel"
  | "yarmukCharge"
;

export type MapPoint = { lat: number; lon: number; label?: string };
export type MapCoord = {
  lat: number;
  lon: number;
  label?: string;
  zoom?: number;
  route?: MapPoint[];
};

export type WordData = { text: string; start: number; end: number };
export type ChunkData = { start: number; end: number; words: WordData[] };

export type CharacterWho = "pria" | "wanita" | "anakLaki" | "anakPerempuan";
export type CharacterAction =
  | "jalan" | "berlari" | "melompat" | "duduk" | "bicara" | "diam" | "melambai";
export type CharacterFacing = "kiri" | "kanan" | "depan";

export type CharacterData = {
  who: CharacterWho;
  action: CharacterAction;
  x: number;
  y: number;
  scale?: number;
  facing?: CharacterFacing;
  shirt?: string;
  hair?: string;
  skin?: string;
};

export type ObjectLayerName = "sky" | "far" | "back" | "mid" | "front" | "fore";

export type ObjectKind =
  // langit
  | "moon" | "sun" | "cloud" | "star" | "rainbow"
  // alam
  | "tree" | "palm" | "pine" | "bush" | "grass" | "rock" | "hill" | "mountain"
  // bangunan
  | "house" | "hut" | "gate" | "bridge" | "fence" | "tower" | "candi" | "statue" | "temple"
  // kendaraan
  | "boat" | "ship" | "cart" | "canoe"
  // hewan
  | "bird" | "fish" | "cat" | "dog" | "horse" | "tiger" | "rooster" | "snake" | "cow" | "goat" | "deer" | "elephant" | "monkey" | "rabbit"
  // api/cahaya
  | "torch" | "fire" | "lamp" | "candle" | "campfire"
  // properti
  | "banner" | "flag" | "spear" | "shield" | "sword" | "drum" | "well" | "jar" | "basket" | "table" | "chair";

export type ObjectAction =
  | "idle"
  | "sway"
  | "spin"
  | "bob"
  | "float"
  | "flicker"
  | "rise"
  | "set"
  | "fly"
  | "swim"
  | "blink"
  | "pulse"
  | "fall";

export type SceneObject = {
  kind: ObjectKind;
  layer?: ObjectLayerName;
  x: number; // 0..1
  y: number; // 0..1 (titik dasar objek)
  scale?: number; // default 1
  action?: ObjectAction;
  tint?: string;
  flip?: boolean;
};

export type EffectKind =
  | "rain" | "snow" | "fog" | "dust" | "smoke" | "spark" | "embers" | "fireflies" | "lightning" | "wind";

export type SceneEffect = {
  kind: EffectKind;
  count?: number;
  opacity?: number;
  area?: [number, number, number, number]; // x1,y1,x2,y2 relatif 0..1
};

export type CameraPreset =
  | "slowZoomIn" | "slowZoomOut" | "panLeft" | "panRight"
  | "tiltUp" | "tiltDown" | "pushIn" | "pullOut" | "static";

export type CameraData = { preset?: CameraPreset; zoom?: number };

export type TransitionKind =
  | "crossfade" | "fadeBlack" | "wipe" | "maskReveal"
  | "zoomBlur" | "cameraMove" | "lightLeak" | "cut";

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
  characters?: CharacterData[];
  objects?: SceneObject[];
  effects?: SceneEffect[];
  camera?: CameraData | null;
  transition?: TransitionKind | null;
};

export type StoryData = {
  title: string;
  kicker?: string;
  hook?: string;
  cta?: string;
  outro?: string;
  scenes: SceneData[];
};
