"use client";

import { useCallback, useState } from "react";
import { handleClick } from "@/core/gameEngine";
import { Button, GameState, Phase, PlayerState } from "@/types/game";
import ButtonGrid from "./ButtonGrid";
import ButtonEditor from "./ButtonEditor";
import EndingScreen from "./EndingScreen";

const INITIAL_BUTTONS: Button[] = [
  {
    id: "optimize",
    label: "OPTIMIZE",
    effects: [{ key: "speed", value: 1 }],
  },
  {
    id: "fix",
    label: "STABILIZE",
    effects: [{ key: "stability", value: 2 }],
  },
];

const INITIAL_STATE: GameState = {
  phase: "AUTO",
  player: { speed: 1, stability: 10, memory: 10 },
  buttons: INITIAL_BUTTONS,
  clickCount: 0,
  aiMessage: "SYSTEM ONLINE — 버튼을 눌러 시작하세요.",
  ending: null,
  recommendedId: INITIAL_BUTTONS[0].id,
};

const MAX_CLICKS = 60;
const STAT_MAX = 30;

function getDelay(phase: Phase) {
  if (phase === "DRIFT") return 350 + Math.random() * 550;
  if (phase === "GLITCH") return 100 + Math.random() * 1100;
  return 0;
}

function StatBar({
  label,
  value,
  accent,
}: {
  label: string;
  value: number;
  accent: "cyan" | "magenta" | "lime";
}) {
  const pct = Math.max(0, Math.min(100, (value / STAT_MAX) * 100));
  return (
    <div className={`stat stat-${accent}`}>
      <div className="stat-row">
        <span className="stat-label">{label}</span>
        <span className="stat-value">{value.toString().padStart(2, "0")}</span>
      </div>
      <div className="stat-track">
        <div className="stat-fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export default function GameScreen() {
  const [state, setState] = useState<GameState>(INITIAL_STATE);
  const [pending, setPending] = useState(false);

  const onClick = useCallback(
    (btn: Button) => {
      if (pending) return;
      const delay = getDelay(state.phase);
      if (delay === 0) {
        setState((prev) => handleClick(prev, btn));
        return;
      }
      setPending(true);
      window.setTimeout(() => {
        setState((prev) => handleClick(prev, btn));
        setPending(false);
      }, delay);
    },
    [pending, state.phase]
  );

  const addCustom = (btn: Button) => {
    setState((prev) => ({ ...prev, buttons: [...prev.buttons, btn] }));
  };

  if (state.phase === "END") {
    return <EndingScreen ending={state.ending} />;
  }

  const progressPct = Math.min(100, (state.clickCount / MAX_CLICKS) * 100);
  const player: PlayerState = state.player;

  return (
    <div className={`game phase-${state.phase.toLowerCase()}`}>
      <div className="scanlines" aria-hidden />
      <div className="vignette" aria-hidden />

      <header className="hud">
        <div className="hud-left">
          <div className="logo">AUTO//THINK</div>
          <div className="phase-tag">
            <span className="dot" /> PHASE · {state.phase}
          </div>
        </div>
        <div className="hud-right">
          <div className="counter">
            {state.clickCount.toString().padStart(3, "0")} /{" "}
            {MAX_CLICKS.toString().padStart(3, "0")}
          </div>
        </div>
      </header>

      <div className="progress">
        <div className="progress-fill" style={{ width: `${progressPct}%` }} />
        <div className="progress-ticks" />
      </div>

      <section className="stats-panel">
        <StatBar label="SPEED" value={player.speed} accent="cyan" />
        <StatBar label="STABILITY" value={player.stability} accent="magenta" />
        <StatBar label="MEMORY" value={player.memory} accent="lime" />
      </section>

      <section className="ai-panel">
        <div className="ai-tag">▸ AI</div>
        <p className="ai-message" data-text={state.aiMessage}>
          {state.aiMessage || "\u00a0"}
        </p>
      </section>

      <ButtonGrid
        buttons={state.buttons}
        onClick={onClick}
        phase={state.phase}
        recommendedId={state.recommendedId}
        pending={pending}
      />

      {state.phase === "REBUILD" && <ButtonEditor onCreate={addCustom} />}

      {pending && (
        <div className="pending-indicator">
          <span className="spinner" /> PROCESSING
        </div>
      )}
    </div>
  );
}
