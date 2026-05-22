const stats = {
  totalClicks: 0,
  recommendedClicks: 0,
  inspectCount: 0,
};

export function logAction(type: string) {
  if (type === "click") stats.totalClicks++;
  if (type === "recommended") stats.recommendedClicks++;
  if (type === "inspect") stats.inspectCount++;
}

export function getStats() {
  return stats;
}