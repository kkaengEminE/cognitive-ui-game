"use client";

import { Effect } from "@/types/game";

type Props = {
  effect: Effect;
  onAdd: (effect: Effect) => void;
};

export default function EffectChip({ effect, onAdd }: Props) {
  return (
    <button onClick={() => onAdd(effect)} style={{ margin: 4 }}>
      {effect.value > 0 ? "+" : ""}
      {effect.key} ({effect.value})
    </button>
  );
}