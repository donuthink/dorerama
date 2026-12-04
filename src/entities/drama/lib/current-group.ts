export function currentGroupIndex(
  tops: readonly number[],
  scrollY: number,
  offset: number,
): number {
  return tops.findLastIndex((top) => top - offset <= scrollY);
}
