import { type Drama, type Weekday, WEEKDAYS } from "./schema";

export type WeekdayGroup = { key: string; days: readonly Weekday[] | null; dramas: Drama[] };

const TBD = "tbd";

function compareBySlot(a: Drama, b: Drama): number {
  const time = (a.slot?.time ?? "").localeCompare(b.slot?.time ?? "");
  return time !== 0 ? time : a.id.localeCompare(b.id, undefined, { numeric: true });
}

// 여러 요일 판, 월~일 한 요일 판, 미정 판 순서. 여러 요일 판끼리는 첫 요일, 그다음 요일 수 순서.
function compareGroups(a: WeekdayGroup, b: WeekdayGroup): number {
  if (!a.days || !b.days) return Number(!a.days) - Number(!b.days);
  const multi = Number(b.days.length > 1) - Number(a.days.length > 1);
  if (multi !== 0) return multi;
  const first = WEEKDAYS.indexOf(a.days[0]) - WEEKDAYS.indexOf(b.days[0]);
  return first !== 0 ? first : a.days.length - b.days.length;
}

export function groupByWeekday(dramas: readonly Drama[], quarter: string): WeekdayGroup[] {
  const sorted = dramas
    .filter((drama) => drama.quarters.includes(quarter) && drama.status !== "cancelled")
    .sort(compareBySlot);

  const groups = new Map<string, WeekdayGroup>();
  for (const drama of sorted) {
    const days = drama.slot?.days ?? null;
    const key = days ? days.join("-") : TBD;
    const group = groups.get(key) ?? { key, days, dramas: [] };
    group.dramas.push(drama);
    groups.set(key, group);
  }
  return [...groups.values()].sort(compareGroups);
}
