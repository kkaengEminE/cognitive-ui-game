import { PlayerState, Effect } from "@/types/game";

export function applyEffects(player: PlayerState, effects: Effect[]) {
  const newState = { ...player };

  effects.forEach(effect => {
    newState[effect.key] += effect.value;
  });

  return newState;
}