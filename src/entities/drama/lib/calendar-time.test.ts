import { describe, expect, it } from "vitest";

import { toCalendarTime } from "./calendar-time";

describe("toCalendarTime", () => {
  it("24시 전이면 null을 돌려준다", () => {
    expect(toCalendarTime({ days: ["wed"], time: "23:59" })).toBeNull();
    expect(toCalendarTime({ days: ["wed"], time: "05:00" })).toBeNull();
  });

  it("24:00은 다음 날 00:00이다", () => {
    expect(toCalendarTime({ days: ["wed"], time: "24:00" })).toEqual({
      days: ["thu"],
      time: "00:00",
    });
  });

  it("25:30은 다음 날 01:30이다", () => {
    expect(toCalendarTime({ days: ["wed"], time: "25:30" })).toEqual({
      days: ["thu"],
      time: "01:30",
    });
  });

  it("28:59는 다음 날 04:59다", () => {
    expect(toCalendarTime({ days: ["fri"], time: "28:59" })).toEqual({
      days: ["sat"],
      time: "04:59",
    });
  });

  it("일요일 심야는 월요일로 넘어간다", () => {
    expect(toCalendarTime({ days: ["sun"], time: "25:00" })).toEqual({
      days: ["mon"],
      time: "01:00",
    });
  });

  it("여러 요일 심야는 요일마다 하루씩 민다", () => {
    expect(toCalendarTime({ days: ["mon", "tue", "wed", "thu"], time: "25:00" })).toEqual({
      days: ["tue", "wed", "thu", "fri"],
      time: "01:00",
    });
  });

  it("일요일이 들어간 여러 요일은 일요일이 월요일로 넘어간다", () => {
    expect(toCalendarTime({ days: ["sat", "sun"], time: "24:30" })).toEqual({
      days: ["sun", "mon"],
      time: "00:30",
    });
  });
});
