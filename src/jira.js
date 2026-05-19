export function prioritize(issues) {
  return [...issues].sort((a, b) => (b.priority || 0) - (a.priority || 0)).slice(0, 5);
}
