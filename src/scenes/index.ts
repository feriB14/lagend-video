import React from "react";
import { SeaScene } from "./SeaScene";
import { PalaceScene } from "./PalaceScene";
import { HeroScene } from "./HeroScene";
import { MountainScene } from "./MountainScene";
import { VillageScene } from "./VillageScene";
import { ShipScene } from "./ShipScene";
import { BattleScene } from "./BattleScene";
import { DrinkScene } from "./DrinkScene";
import { CouncilScene } from "./CouncilScene";
import { JourneyScene } from "./JourneyScene";
import { ThroneScene } from "./ThroneScene";
import { TempleScene } from "./TempleScene";
import { MarketScene } from "./MarketScene";
import { StormScene } from "./StormScene";
import { FuneralScene } from "./FuneralScene";
import { CoronationScene } from "./CoronationScene";
import { MapScene } from "./MapScene";
import { SceneData } from "../types";

export const SCENE_MAP: Record<string, React.FC<any>> = {
  sea: SeaScene,
  palace: PalaceScene,
  hero: HeroScene,
  mountain: MountainScene,
  village: VillageScene,
  ship: ShipScene,
  battle: BattleScene,
  drink: DrinkScene,
  council: CouncilScene,
  journey: JourneyScene,
  throne: ThroneScene,
  temple: TempleScene,
  market: MarketScene,
  storm: StormScene,
  funeral: FuneralScene,
  coronation: CoronationScene,
};

export const resolveSceneComponent = (scene: SceneData): React.FC<any> => {
  if (scene.map) {
    return () => React.createElement(MapScene, { coord: scene.map! });
  }
  const key = scene.sceneType ?? "mountain";
  return SCENE_MAP[key] ?? MountainScene;
};
