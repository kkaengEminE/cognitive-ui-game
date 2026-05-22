export type Phase =
  | "AUTO"
  | "DRIFT"
  | "GLITCH"
  | "REVEAL"
  | "REBUILD"
  | "END";

export type EffectKey = "speed" | "stability" | "memory";

export type Effect = {
  key: EffectKey;
  value: number;
};

export type PlayerState = {
  speed: number;
  stability: number;
  memory: number;
};

export type Button = {
  id: string;
  label?: string;
  effects: Effect[];
};

export type GameState = {
  phase: Phase;
  player: PlayerState;
  buttons: Button[];
  clickCount: number;
  aiMessage: string;
  ending: string | null;
  recommendedId: string | null;
};