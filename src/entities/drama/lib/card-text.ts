import type { Drama, OttService, Weekday } from "../model/schema";
import { dayRangeLabel } from "./group-label";
import { previousQuarter } from "./quarter";

const BROADCASTER_NAMES: Record<Drama["broadcaster"], string> = {
  nhk: "NHK",
  ntv: "니혼TV",
  tbs: "TBS",
  cx: "후지TV",
  ex: "TV아사히",
  tx: "TV도쿄",
  ktv: "간사이TV",
  ytv: "요미우리TV",
  abc: "ABC TV",
  mbs: "MBS",
  thk: "도카이TV",
  wowow: "WOWOW",
  nhkbs: "NHK BS",
  bsntv: "BS닛테레",
  bstbs: "BS-TBS",
  bscx: "BS후지",
  bsex: "BS아사히",
  bstx: "BS TV도쿄",
};

const OTT_NAMES: Record<OttService, string> = {
  netflix: "넷플릭스",
  disney: "디즈니+",
  tving: "티빙",
  wavve: "웨이브",
  watcha: "왓챠",
  coupang: "쿠팡플레이",
  prime: "프라임 비디오",
};

export function broadcasterName(broadcaster: Drama["broadcaster"]): string {
  return BROADCASTER_NAMES[broadcaster];
}

export function ottName(service: OttService): string {
  return OTT_NAMES[service];
}

export function cardTitles(drama: Drama): {
  main: string;
  mainLang: "ko" | "ja";
  ja: string | null;
} {
  const { ko, ja } = drama.title;
  return ko ? { main: ko, mainLang: "ko", ja } : { main: ja, mainLang: "ja", ja: null };
}

// 방송 시각이 없는 작품은 「요일 미정」 판에만 들어가고, 판 이름이 이미 미정을 알린다.
export function timeLabel(drama: Drama, groupDays: readonly Weekday[] | null): string | null {
  if (!drama.slot) return null;
  if (groupDays && groupDays.length > 1) return `${dayRangeLabel(groupDays)} ${drama.slot.time}`;
  return drama.slot.time;
}

export function firstAirLabel(drama: Drama, quarter: string): string {
  if (drama.quarters.includes(previousQuarter(quarter))) return "지난 분기부터";
  if (!drama.firstAirDate) return "첫 방송 미정";
  const [, month, day] = drama.firstAirDate.split("-");
  return `${Number(month)}/${Number(day)} 첫 방송`;
}
