export type SceneType =
  | "sea" | "palace" | "hero" | "mountain" | "village" | "ship" | "battle"
  | "drink" | "council" | "journey" | "throne" | "temple" | "market"
  | "storm" | "funeral" | "coronation" | "candi" | "candiBuild"
  | "princess" | "king" | "stones" | "rooster" | "fire"
  | "kaabaBuild"
  | "saiHills"
  | "zamzamSpring"
  | "pencuriDikejar"
  | "cageEscape"
  | "farmerDiscover"
  | "forest"
  | "kancilSneak"
  | "kancilTrapped"
  | "trapSetup"
  | "curseVow"
  | "kediriDisaster"
  | "keludAshPlume"
  | "keludEruption"
  | "lembuBuried"
  | "lembuCurse"
  | "mahesaEscape"
  | "quakeRuin"
  | "rockAvalanche"
  | "wellCollapse"
  | "allAroundWorkload"
  | "coworkerBanter"
  | "ironyScale"
  | "morningCommute"
  | "overtimeExcuse"
  | "waBarrage"
;

export type MapPoint = { lat: number; lon: number; label?: string };
export type MapCoord = { lat: number; lon: number; label?: string; zoom?: number; route?: MapPoint[] };

export type WordData = { text: string; start: number; end: number };
export type ChunkData = { start: number; end: number; words: WordData[] };

export type CharacterWho = "pria" | "wanita" | "anakLaki" | "anakPerempuan";
export type CharacterAction = "jalan" | "berlari" | "melompat" | "duduk" | "bicara" | "diam" | "melambai";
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
  | "moon" | "sun" | "cloud" | "star" | "rainbow" | "aurora"
  // alam
  | "tree" | "palm" | "pine" | "bush" | "grass" | "rock" | "hill" | "mountain"
  | "volcano" | "waterfall" | "river" | "pond" | "bamboo" | "flower" | "mushroom"
  // bangunan
  | "house" | "hut" | "gate" | "bridge" | "fence" | "tower" | "candi" | "statue" | "temple"
  | "monument" | "altar" | "camp" | "tent" | "stall" | "ladder" | "well"
  // kendaraan
  | "boat" | "ship" | "cart" | "canoe" | "chariot" | "raft"
  // hewan
  | "bird" | "fish" | "cat" | "dog" | "horse" | "tiger" | "rooster" | "snake"
  | "cow" | "goat" | "deer" | "elephant" | "monkey" | "rabbit" | "rhino"
  | "crocodile" | "owl" | "bat" | "crow" | "butterfly" | "dragonfly" | "firefly"
  // api/cahaya
  | "torch" | "fire" | "lamp" | "candle" | "campfire" | "brazier"
  // properti
  | "banner" | "flag" | "spear" | "shield" | "sword" | "drum" | "jar" | "basket"
  | "table" | "chair" | "bucket" | "pot" | "rope" | "arrow" | "bow" | "hammer"
  | "axe" | "hoe" | "net" | "hook" | "chest" | "key" | "book" | "scroll";

export type ObjectAction =
  | "idle" | "sway" | "spin" | "bob" | "float" | "flicker"
  | "rise" | "set" | "fly" | "swim" | "blink" | "pulse" | "fall" | "drip";

export type SceneObject = {
  kind: ObjectKind;
  layer?: ObjectLayerName;
  x: number;
  y: number;
  scale?: number;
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
  area?: [number, number, number, number];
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
