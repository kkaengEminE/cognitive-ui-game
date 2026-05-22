"use client";

import { useRef, useState } from "react";
import { Button, Phase } from "@/types/game";
import { logAction } from "@/core/logEngine";

type Props = {
  buttons: Button[];
  onClick: (button: Button) => void;
  phase: Phase;
  recommendedId: string | null;
  pending: boolean;
};

export default function ButtonGrid({
  buttons,
  onClick,
  phase,
  recommendedId,
  pending,
}: Props) {
  const inspectedRef = useRef<Set<string>>(new Set());
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const handleEnter = (id: string) => {
    setHoveredId(id);
    if (!inspectedRef.current.has(id)) {
      inspectedRef.current.add(id);
      logAction("inspect");
    }
  };

  const showEffects = (id: string) =>
    phase === "REVEAL" || phase === "REBUILD" || hoveredId === id;

  return (
    <div className="button-grid">
      {buttons.map((btn) => {
        const recommended = recommendedId === btn.id;
        const visible = showEffects(btn.id);
        const classes = [
          "game-button",
          recommended ? "recommended" : "",
          hoveredId === btn.id ? "inspecting" : "",
        ]
          .filter(Boolean)
          .join(" ");

        return (
          <button
            key={btn.id}
            className={classes}
            disabled={pending}
            onClick={() => onClick(btn)}
            onMouseEnter={() => handleEnter(btn.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <span className="corner tl" />
            <span className="corner tr" />
            <span className="corner bl" />
            <span className="corner br" />

            {recommended && <span className="badge">▸ AI REC</span>}

            <span className="label" data-text={btn.label ?? ""}>
              {btn.label}
            </span>

            {/* 항상 렌더링하여 레이아웃 시프트 방지 */}
            <div
              className={`effects${visible ? " visible" : ""}`}
              aria-hidden={!visible}
            >
              {btn.effects.map((e, i) => (
                <span key={i} className={`chip ${e.value >= 0 ? "pos" : "neg"}`}>
                  {e.key}
                  <b>
                    {e.value > 0 ? "+" : ""}
                    {e.value}
                  </b>
                </span>
              ))}
            </div>
          </button>
        );
      })}
    </div>
  );
}
