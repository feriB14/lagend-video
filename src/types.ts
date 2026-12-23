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
  | "filologMembacaBatu"
  | "petaBangkaBelitung"
  | "petaJambiSungai"
  | "petaSumatraSelatan"
  | "prasastiKarangBerahi"
  | "prasastiKotaKapur"
  | "prasastiTelagaBatu"
  | "sanksiPengkhianatAir"
  | "ukiranSumpahSetia"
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

export type CharacterWho = "pria" | "wanita" | "anakLaki" | "anakPerempuan";
export type CharacterAction =
  | "jalan"
  | "berlari"
  | "melompat"
  | "duduk"
  | "bicara"
  | "diam"
  | "melambai";
export type CharacterFacing = "kiri" | "kanan" | "depan";

export type CharacterData = {
  who: CharacterWho;
  action: CharacterAction;
  x: number;      // 0..1 posisi horizontal
  y: number;      // 0..1 posisi kaki (bawah karakter)
  scale?: number; // 0.3..0.8 (default 0.5)
  facing?: CharacterFacing;
  shirt?: string;
  hair?: string;
  skin?: string;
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
  characters?: CharacterData[];
};

export type StoryData = {
  title: string;
  kicker?: string;
  hook?: string;
  cta?: string;
  outro?: string;
  scenes: SceneData[];
};
