import { GameState, Button } from "@/types/game";
import { applyEffects } from "./buttonSystem";
import { aiRespond } from "./aiEngine";
import { logAction } from "./logEngine";
import { evaluateEnding } from "./endingEngine";

function pickRecommendedId(buttons: Button[]): string | null {
  if (buttons.length === 0) return null;
  return buttons[Math.floor(Math.random() * buttons.length)].id;
}

function distortEffects(button: Button) {
  // GLITCH: 50% 확률로 효과의 부호가 뒤집혀 의도와 결과가 어긋남
  if (Math.random() < 0.5) {
    return button.effects.map((e) => ({ ...e, value: -e.value }));
  }
  return button.effects;
}

export function handleClick(state: GameState, button: Button): GameState {
  logAction("click");
  if (state.recommendedId && button.id === state.recommendedId) {
    logAction("recommended");
  }

  const effects =
    state.phase === "GLITCH" ? distortEffects(button) : button.effects;
  const newPlayer = applyEffects(state.player, effects);

  const newClickCount = state.clickCount + 1;

  let newPhase = state.phase;
  if (newClickCount > 10) newPhase = "DRIFT";
  if (newClickCount > 20) newPhase = "GLITCH";
  if (newClickCount > 30) newPhase = "REVEAL";
  if (newClickCount > 40) newPhase = "REBUILD";

  let ending = state.ending;
  if (newClickCount > 60) {
    newPhase = "END";
    ending = evaluateEnding();
  }

  return {
    ...state,
    player: newPlayer,
    clickCount: newClickCount,
    phase: newPhase,
    aiMessage: aiRespond(newPhase),
    recommendedId: pickRecommendedId(state.buttons),
    ending,
  };
}
