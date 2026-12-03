export const STARS_KEY = "dorerama:stars";

export function parseStars(stored: string | null): string[] {
  if (stored === null) return [];
  try {
    const value: unknown = JSON.parse(stored);
    if (!Array.isArray(value) || !value.every((id) => typeof id === "string")) return [];
    return [...new Set(value)];
  } catch {
    return [];
  }
}

export function toggleStar(ids: readonly string[], id: string): string[] {
  return ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id];
}
