import { type Slot, WEEKDAYS } from "../model/schema";

// 24시 이후의 방송일 시각만 다음 날 달력 시각으로 바꾼다. 24시 전이면 바꿀 필요가 없어 null을 돌려준다.
export function toCalendarTime(slot: Slot): Slot | null {
  const hour = Number(slot.time.slice(0, 2));
  if (hour < 24) return null;

  const days = slot.days.map((day) => WEEKDAYS[(WEEKDAYS.indexOf(day) + 1) % WEEKDAYS.length]);
  const time = `${String(hour - 24).padStart(2, "0")}${slot.time.slice(2)}`;
  return { days, time };
}
