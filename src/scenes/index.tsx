import React from "react";
import { SceneData } from "../types";
import { SceneSpeedProvider, SceneMetaProvider } from "./shared";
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
import { CandiScene } from "./CandiScene";
import { CandiBuildScene } from "./CandiBuildScene";
import { PrincessScene } from "./PrincessScene";
import { KingScene } from "./KingScene";
import { StonesScene } from "./StonesScene";
import { RoosterScene } from "./RoosterScene";
import { FireScene } from "./FireScene";
import { MapScene } from "./MapScene";
import { CatfishPondScene } from "./CatfishPondScene";
import { LamonganGateScene } from "./LamonganGateScene";
import { OathScrollScene } from "./OathScrollScene";
import { FilologMembacaBatuScene } from "./FilologMembacaBatuScene";
import { PetaBangkaBelitungScene } from "./PetaBangkaBelitungScene";
import { PetaJambiSungaiScene } from "./PetaJambiSungaiScene";
import { PetaSumatraSelatanScene } from "./PetaSumatraSelatanScene";
import { PrasastiKarangBerahiScene } from "./PrasastiKarangBerahiScene";
import { PrasastiKotaKapurScene } from "./PrasastiKotaKapurScene";
import { PrasastiTelagaBatuScene } from "./PrasastiTelagaBatuScene";
import { SanksiPengkhianatAirScene } from "./SanksiPengkhianatAirScene";
import { UkiranSumpahSetiaScene } from "./UkiranSumpahSetiaScene";
import { SaifullahSealScene } from "./SaifullahSealScene";
import { SwordDuelScene } from "./SwordDuelScene";
import { YarmukChargeScene } from "./YarmukChargeScene";
import { KaabaBuildScene } from "./KaabaBuildScene";
import { SaiHillsScene } from "./SaiHillsScene";
import { ZamzamSpringScene } from "./ZamzamSpringScene";
import { PencuriDikejarScene } from "./PencuriDikejarScene";
import { CageEscapeScene } from "./CageEscapeScene";
import { FarmerDiscoverScene } from "./FarmerDiscoverScene";
import { ForestScene } from "./ForestScene";
import { KancilSneakScene } from "./KancilSneakScene";
import { KancilTrappedScene } from "./KancilTrappedScene";
import { TrapSetupScene } from "./TrapSetupScene";
import { CurseVowScene } from "./CurseVowScene";
import { KediriDisasterScene } from "./KediriDisasterScene";
import { KeludAshPlumeScene } from "./KeludAshPlumeScene";
import { KeludEruptionScene } from "./KeludEruptionScene";
import { LembuBuriedScene } from "./LembuBuriedScene";
import { LembuCurseScene } from "./LembuCurseScene";
import { MahesaEscapeScene } from "./MahesaEscapeScene";
import { QuakeRuinScene } from "./QuakeRuinScene";
import { RockAvalancheScene } from "./RockAvalancheScene";
import { WellCollapseScene } from "./WellCollapseScene";
import { AllAroundWorkloadScene } from "./AllAroundWorkloadScene";
import { CoworkerBanterScene } from "./CoworkerBanterScene";
import { IronyScaleScene } from "./IronyScaleScene";
import { MorningCommuteScene } from "./MorningCommuteScene";
import { OvertimeExcuseScene } from "./OvertimeExcuseScene";
import { WaBarrageScene } from "./WaBarrageScene";

const SCENE_MAP: Record<string, React.FC<any>> = {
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
  candi: CandiScene,
  candiBuild: CandiBuildScene,
  princess: PrincessScene,
  king: KingScene,
  stones: StonesScene,
  rooster: RoosterScene,
  fire: FireScene,
  catfishPond: CatfishPondScene,
  lamonganGate: LamonganGateScene,
  oathScroll: OathScrollScene,
  filologMembacaBatu: FilologMembacaBatuScene,
  petaBangkaBelitung: PetaBangkaBelitungScene,
  petaJambiSungai: PetaJambiSungaiScene,
  petaSumatraSelatan: PetaSumatraSelatanScene,
  prasastiKarangBerahi: PrasastiKarangBerahiScene,
  prasastiKotaKapur: PrasastiKotaKapurScene,
  prasastiTelagaBatu: PrasastiTelagaBatuScene,
  sanksiPengkhianatAir: SanksiPengkhianatAirScene,
  ukiranSumpahSetia: UkiranSumpahSetiaScene,
  saifullahSeal: SaifullahSealScene,
  swordDuel: SwordDuelScene,
  yarmukCharge: YarmukChargeScene,
  kaabaBuild: KaabaBuildScene,
  saiHills: SaiHillsScene,
  zamzamSpring: ZamzamSpringScene,
  pencuriDikejar: PencuriDikejarScene,
  cageEscape: CageEscapeScene,
  farmerDiscover: FarmerDiscoverScene,
  forest: ForestScene,
  kancilSneak: KancilSneakScene,
  kancilTrapped: KancilTrappedScene,
  trapSetup: TrapSetupScene,
  curseVow: CurseVowScene,
  kediriDisaster: KediriDisasterScene,
  keludAshPlume: KeludAshPlumeScene,
  keludEruption: KeludEruptionScene,
  lembuBuried: LembuBuriedScene,
  lembuCurse: LembuCurseScene,
  mahesaEscape: MahesaEscapeScene,
  quakeRuin: QuakeRuinScene,
  rockAvalanche: RockAvalancheScene,
  wellCollapse: WellCollapseScene,
  allAroundWorkload: AllAroundWorkloadScene,
  coworkerBanter: CoworkerBanterScene,
  ironyScale: IronyScaleScene,
  morningCommute: MorningCommuteScene,
  overtimeExcuse: OvertimeExcuseScene,
  waBarrage: WaBarrageScene,
};

export { SceneSpeedProvider, SceneMetaProvider };

export const resolveSceneComponent = (
  scene: SceneData,
  meta: { continuingMap: boolean }
): React.FC<any> => {
  if (scene.map) {
    const coord = scene.map;
    return () => <MapScene coord={coord} />;
  }
  const key = scene.sceneType ?? "mountain";
  const Comp = SCENE_MAP[key] ?? MountainScene;
  return Comp;
};