import React from "react";
import { SeaScene } from "./SeaScene";
import { PalaceScene } from "./PalaceScene";
import { HeroScene } from "./HeroScene";
import { MountainScene } from "./MountainScene";
import { VillageScene } from "./VillageScene";
import { ShipScene } from "./ShipScene";
import { MapScene } from "./MapScene";
import { SceneData } from "../types";

export const SCENE_MAP: Record<string, React.FC<any>> = {
  sea: SeaScene,
  palace: PalaceScene,
  hero: HeroScene,
  mountain: MountainScene,
  village: VillageScene,
  ship: ShipScene,
};

export const resolveSceneComponent = (scene: SceneData): React.FC<any> => {
  if (scene.map) {
    return () => React.createElement(MapScene, { coord: scene.map });
  }
  const key = scene.sceneType ?? "mountain";
  return SCENE_MAP[key] ?? MountainScene;
};
