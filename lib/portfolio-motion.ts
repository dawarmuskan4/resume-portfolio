export function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export function computeScrollPercent(
  scrollY: number,
  scrollHeight: number,
  innerHeight: number
): number {
  const max = scrollHeight - innerHeight;
  if (max <= 0) return 0;
  return (scrollY / max) * 100;
}

export function isInRevealZone(
  top: number,
  bottom: number,
  innerHeight: number
): boolean {
  return top < innerHeight * 0.92 && bottom > 0;
}

export function formatStat(
  kind: "years" | "users" | "rerender",
  value: number
): string {
  if (kind === "years") return String(Number(value.toFixed(1))) + "+"; // 3 -> "3+", 2.5 -> "2.5+"
  if (kind === "users") return Math.round(value).toLocaleString() + "+";
  return "~" + Math.round(value) + "%";
}

export function nextActiveIndex(current: number, clicked: number): number {
  return current === clicked ? -1 : clicked;
}
