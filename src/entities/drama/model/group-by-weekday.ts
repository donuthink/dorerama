import { type Drama, type Weekday, WEEKDAYS } from "./schema";

export type WeekdayGroup = { day: Weekday | null; dramas: Drama[] };

function compareBySlot(a: Drama, b: Drama): number {
  const time = (a.slot?.time ?? "").localeCompare(b.slot?.time ?? "");
  return time !== 0 ? time : a.id.localeCompare(b.id, undefined, { numeric: true });
}

export function groupByWeekday(dramas: readonly Drama[], quarter: string): WeekdayGroup[] {
  const sorted = dramas.filter((drama) => drama.quarters.includes(quarter)).sort(compareBySlot);

  const days: (Weekday | null)[] = [...WEEKDAYS, null];
  return days
    .map((day) => ({
      day,
      dramas: sorted.filter((drama) => (drama.slot?.day ?? null) === day),
    }))
    .filter((group) => group.dramas.length > 0);
}
