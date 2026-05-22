"use client";

import { useState } from "react";
import { Button, Effect } from "@/types/game";

const EFFECT_POOL: Effect[] = [
  { key: "speed", value: 1 },
  { key: "stability", value: 2 },
  { key: "memory", value: 1 },
  { key: "stability", value: -2 },
  { key: "speed", value: -1 },
  { key: "memory", value: 2 },
];

type Props = {
  onCreate: (button: Button) => void;
};

export default function ButtonEditor({ onCreate }: Props) {
  const [selected, setSelected] = useState<Effect[]>([]);
  const [label, setLabel] = useState("CUSTOM");

  const add = (e: Effect) => setSelected((prev) => [...prev, e]);
  const reset = () => setSelected([]);

  const create = () => {
    if (selected.length === 0) return;
    onCreate({
      id: `custom-${Date.now()}`,
      label: label.toUpperCase() || "CUSTOM",
      effects: selected,
    });
    setSelected([]);
  };

  return (
    <section className="editor">
      <div className="editor-tag">▸ BUTTON FORGE</div>

      <div className="editor-row">
        <label className="editor-label">LABEL</label>
        <input
          className="editor-input"
          value={label}
          maxLength={12}
          onChange={(e) => setLabel(e.target.value)}
        />
      </div>

      <div className="editor-row">
        <label className="editor-label">EFFECT POOL</label>
        <div className="editor-pool">
          {EFFECT_POOL.map((e, i) => (
            <button
              key={i}
              className={`chip ${e.value >= 0 ? "pos" : "neg"} interactive`}
              onClick={() => add(e)}
            >
              {e.key}
              <b>
                {e.value > 0 ? "+" : ""}
                {e.value}
              </b>
            </button>
          ))}
        </div>
      </div>

      <div className="editor-row">
        <label className="editor-label">SELECTED</label>
        <div className="editor-pool">
          {selected.length === 0 && <span className="muted">{"// empty"}</span>}
          {selected.map((e, i) => (
            <span
              key={i}
              className={`chip ${e.value >= 0 ? "pos" : "neg"}`}
            >
              {e.key}
              <b>
                {e.value > 0 ? "+" : ""}
                {e.value}
              </b>
            </span>
          ))}
        </div>
      </div>

      <div className="editor-actions">
        <button className="editor-btn ghost" onClick={reset}>
          RESET
        </button>
        <button className="editor-btn primary" onClick={create}>
          ▸ FORGE
        </button>
      </div>
    </section>
  );
}
