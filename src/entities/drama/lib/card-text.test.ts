import { describe, expect, it } from "vitest";

import base from "../mock/dramas/tbs-1.json";
import type { Drama } from "../model/schema";
import { cardTitles, firstAirLabel, timeLabel } from "./card-text";

const drama = (overrides: Partial<Drama>): Drama => ({ ...(base as Drama), ...overrides });

describe("cardTitles", () => {
  it("한국어 제목이 있으면 한국어가 주 제목이고 일본어를 함께 준다", () => {
    expect(cardTitles(drama({}))).toEqual({
      main: "가상의 일요극장",
      mainLang: "ko",
      ja: "架空の日曜劇場",
    });
  });

  it("한국어 제목이 없으면 일본어가 주 제목이다", () => {
    expect(cardTitles(drama({ title: { ja: "架空", ko: null } }))).toEqual({
      main: "架空",
      mainLang: "ja",
      ja: null,
    });
  });
});

describe("timeLabel", () => {
  it("방송 시각이 없으면 시간을 쓰지 않는다", () => {
    expect(timeLabel(drama({ slot: null }), null)).toBeNull();
  });

  it("한 요일 판에서는 시각만 쓴다", () => {
    expect(timeLabel(drama({}), ["sun"])).toBe("21:00");
  });

  it("여러 요일 판에서는 요일 범위를 앞에 쓴다", () => {
    const slot = { days: ["mon", "tue", "wed", "thu"] as const, time: "22:45" };
    expect(timeLabel(drama({ slot: { ...slot, days: [...slot.days] } }), slot.days)).toBe(
      "월~목 22:45",
    );
  });

  it("심야 시각은 편성표 표기 그대로 쓴다", () => {
    expect(timeLabel(drama({ slot: { days: ["wed"], time: "25:00" } }), ["wed"])).toBe("25:00");
  });
});

describe("firstAirLabel", () => {
  it("지난 분기에도 방송했으면 날짜가 있어도 지난 분기부터다", () => {
    expect(firstAirLabel(drama({ quarters: ["2026-4", "2027-1"] }), "2027-1")).toBe(
      "지난 분기부터",
    );
  });

  it("첫 방송일을 월/일로 쓴다", () => {
    expect(firstAirLabel(drama({ firstAirDate: "2027-01-04" }), "2027-1")).toBe("1/4 첫 방송");
  });

  it("첫 방송일이 없으면 첫 방송 미정이다", () => {
    expect(firstAirLabel(drama({ firstAirDate: null }), "2027-1")).toBe("첫 방송 미정");
  });
});
