import { SceneState } from "../core/SceneStateMachine.js";

export const sceneConfig = [
  { id: SceneState.INTRO_CARD, title: "烫金邀请函", durationMs: 1800, transition: "scale-fade" },
  { id: SceneState.COUNTDOWN, title: "新年倒计时", durationMs: 10000, transition: "number-pulse" },
  { id: SceneState.LANTERN_2027, title: "2027 孔明灯", durationMs: 9000, transition: "rise-and-glow" },
  { id: SceneState.CRYSTAL_ALBUM, title: "水晶回忆相册", durationMs: 12000, transition: "crystal-reveal" },
  { id: SceneState.MAGIC_RINGS, title: "魔法星环与流星", durationMs: 8000, transition: "ring-expansion" },
  { id: SceneState.WATCH_STAGE, title: "Hello 2027 怀表", durationMs: 7000, transition: "stage-dissolve" },
  { id: SceneState.FINALE, title: "城堡烟花收尾", durationMs: 8000, transition: "firework-finale" },
];
