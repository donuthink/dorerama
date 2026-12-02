import { describe, expect, it } from "vitest";

import base from "../mock/tbs-1.json";
import { groupByWeekday } from "./group-by-weekday";
import { type Drama, dramaSchema } from "./schema";

function drama(id: string, slot: Drama["slot"], overrides: Partial<Drama> = {}): Drama {
  return dramaSchema.parse({ ...base, id, slot, quarters: ["2027-1"], ...overrides });
}

function summarize(dramas: Drama[], quarter = "2027-1") {
  return groupByWeekday(dramas, quarter).map((group) => ({
    day: group.day,
    ids: group.dramas.map((d) => d.id),
  }));
}

describe("groupByWeekday", () => {
  it("다른 분기 작품은 빠진다", () => {
    const dramas = [drama("tbs-1", { day: "mon", time: "21:00" }, { quarters: ["2027-2"] })];
    expect(summarize(dramas)).toEqual([]);
  });

  it("여러 분기 작품은 각 분기에 모두 나온다", () => {
    const dramas = [
      drama("tbs-1", { day: "mon", time: "21:00" }, { quarters: ["2027-1", "2027-2"] }),
    ];
    expect(summarize(dramas, "2027-1")).toEqual([{ day: "mon", ids: ["tbs-1"] }]);
    expect(summarize(dramas, "2027-2")).toEqual([{ day: "mon", ids: ["tbs-1"] }]);
  });

  it("요일은 월요일부터, 작품 없는 요일은 빠진다", () => {
    const dramas = [
      drama("tbs-1", { day: "sun", time: "21:00" }),
      drama("tbs-2", { day: "mon", time: "21:00" }),
      drama("tbs-3", { day: "wed", time: "21:00" }),
    ];
    expect(summarize(dramas).map((group) => group.day)).toEqual(["mon", "wed", "sun"]);
  });

  it("같은 요일 안에서 25:30은 21:00 뒤에 온다", () => {
    const dramas = [
      drama("tbs-1", { day: "wed", time: "25:30" }),
      drama("tbs-2", { day: "wed", time: "21:00" }),
    ];
    expect(summarize(dramas)).toEqual([{ day: "wed", ids: ["tbs-2", "tbs-1"] }]);
  });

  it("같은 시각이면 id 번호 순서", () => {
    const dramas = [
      drama("tbs-10", { day: "wed", time: "21:00" }),
      drama("tbs-2", { day: "wed", time: "21:00" }),
    ];
    expect(summarize(dramas)).toEqual([{ day: "wed", ids: ["tbs-2", "tbs-10"] }]);
  });

  it("slot이 null이면 마지막 미정 묶음에 들어간다", () => {
    const dramas = [
      drama("tbs-1", null, { status: "airing" }),
      drama("tbs-2", null, { status: "cancelled" }),
      drama("tbs-3", { day: "mon", time: "21:00" }),
    ];
    expect(summarize(dramas)).toEqual([
      { day: "mon", ids: ["tbs-3"] },
      { day: null, ids: ["tbs-1", "tbs-2"] },
    ]);
  });
});
