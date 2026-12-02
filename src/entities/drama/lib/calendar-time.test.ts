import { describe, expect, it } from "vitest";

import { toCalendarTime } from "./calendar-time";

describe("toCalendarTime", () => {
  it("24시 전이면 null을 돌려준다", () => {
    expect(toCalendarTime({ day: "wed", time: "23:59" })).toBeNull();
    expect(toCalendarTime({ day: "wed", time: "05:00" })).toBeNull();
  });

  it("24:00은 다음 날 00:00이다", () => {
    expect(toCalendarTime({ day: "wed", time: "24:00" })).toEqual({ day: "thu", time: "00:00" });
  });

  it("25:30은 다음 날 01:30이다", () => {
    expect(toCalendarTime({ day: "wed", time: "25:30" })).toEqual({ day: "thu", time: "01:30" });
  });

  it("28:59는 다음 날 04:59다", () => {
    expect(toCalendarTime({ day: "fri", time: "28:59" })).toEqual({ day: "sat", time: "04:59" });
  });

  it("일요일 심야는 월요일로 넘어간다", () => {
    expect(toCalendarTime({ day: "sun", time: "25:00" })).toEqual({ day: "mon", time: "01:00" });
  });
});
