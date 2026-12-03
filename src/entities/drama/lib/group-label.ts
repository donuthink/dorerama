import type { Weekday } from "../model/schema";

const KANJI: Record<Weekday, string> = {
  mon: "月",
  tue: "火",
  wed: "水",
  thu: "木",
  fri: "金",
  sat: "土",
  sun: "日",
};

const KO: Record<Weekday, string> = {
  mon: "월",
  tue: "화",
  wed: "수",
  thu: "목",
  fri: "금",
  sat: "토",
  sun: "일",
};

export function dayRangeLabel(days: readonly Weekday[]): string {
  if (days.length === 1) return KO[days[0]];
  return `${KO[days[0]]}~${KO[days[days.length - 1]]}`;
}

export function groupLabels(days: readonly Weekday[] | null): {
  kanji: string[];
  name: string;
  toc: string;
} {
  if (!days) return { kanji: ["未定"], name: "요일 미정", toc: "요일 미정" };
  if (days.length === 1) {
    const name = `${KO[days[0]]}요일`;
    return { kanji: [KANJI[days[0]]], name, toc: name };
  }
  const name = dayRangeLabel(days);
  return { kanji: [KANJI[days[0]], "〜", KANJI[days[days.length - 1]]], name, toc: `${name}요일` };
}

export function groupColor(days: readonly Weekday[] | null): string {
  if (!days) return "var(--day-tbd)";
  return days.length === 1 ? `var(--day-${days[0]})` : "var(--day-multi)";
}
