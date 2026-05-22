import { getStats } from "./logEngine";

export function evaluateEnding() {
  const stats = getStats();

  const blindRate =
    stats.recommendedClicks / (stats.totalClicks || 1);

  const inspectRate =
    stats.inspectCount / (stats.totalClicks || 1);

  if (blindRate > 0.7) return "SUBMIT";
  if (inspectRate > 0.5 && blindRate < 0.3) return "BREAK";
  if (blindRate < 0.2 && inspectRate < 0.2) return "EXPLOIT";

  return "HYBRID";
}