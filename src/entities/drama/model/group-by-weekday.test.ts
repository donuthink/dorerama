import { describe, expect, it } from "vitest";

import base from "../mock/dramas/tbs-1.json";
import { groupByWeekday } from "./group-by-weekday";
import { type Drama, dramaSchema, type Weekday } from "./schema";

function drama(id: string, slot: Drama["slot"], overrides: Partial<Drama> = {}): Drama {
  return dramaSchema.parse({ ...base, id, slot, quarters: ["2027-1"], ...overrides });
}

function on(days: Weekday[], time = "21:00"): Drama["slot"] {
  return { days, time };
}

function summarize(dramas: Drama[], quarter = "2027-1") {
  return groupByWeekday(dramas, quarter).map((group) => ({
    key: group.key,
    ids: group.dramas.map((d) => d.id),
  }));
}

describe("groupByWeekday", () => {
  it("다른 분기 작품은 빠진다", () => {
    const dramas = [drama("tbs-1", on(["mon"]), { quarters: ["2027-2"] })];
    expect(summarize(dramas)).toEqual([]);
  });

  it("여러 분기 작품은 각 분기에 모두 나온다", () => {
    const dramas = [drama("tbs-1", on(["mon"]), { quarters: ["2027-1", "2027-2"] })];
    expect(summarize(dramas, "2027-1")).toEqual([{ key: "mon", ids: ["tbs-1"] }]);
    expect(summarize(dramas, "2027-2")).toEqual([{ key: "mon", ids: ["tbs-1"] }]);
  });

  it("요일은 월요일부터, 작품 없는 요일은 빠진다", () => {
    const dramas = [
      drama("tbs-1", on(["sun"])),
      drama("tbs-2", on(["mon"])),
      drama("tbs-3", on(["wed"])),
    ];
    expect(summarize(dramas).map((group) => group.key)).toEqual(["mon", "wed", "sun"]);
  });

  it("같은 요일 안에서 25:30은 21:00 뒤에 온다", () => {
    const dramas = [drama("tbs-1", on(["wed"], "25:30")), drama("tbs-2", on(["wed"], "21:00"))];
    expect(summarize(dramas)).toEqual([{ key: "wed", ids: ["tbs-2", "tbs-1"] }]);
  });

  it("같은 시각이면 id 번호 순서", () => {
    const dramas = [drama("tbs-10", on(["wed"])), drama("tbs-2", on(["wed"]))];
    expect(summarize(dramas)).toEqual([{ key: "wed", ids: ["tbs-2", "tbs-10"] }]);
  });

  it("slot이 null이면 마지막 미정 묶음에 들어간다", () => {
    const dramas = [drama("tbs-1", null), drama("tbs-3", on(["mon"]))];
    const groups = groupByWeekday(dramas, "2027-1");
    expect(groups.map((g) => [g.key, g.days])).toEqual([
      ["mon", ["mon"]],
      ["tbd", null],
    ]);
  });

  it("여러 요일 작품은 같은 요일 조합끼리 한 판에 모이고 맨 앞에 온다", () => {
    const monThu: Weekday[] = ["mon", "tue", "wed", "thu"];
    const dramas = [
      drama("tbs-1", on(["mon"])),
      drama("tbs-2", on(monThu, "22:45")),
      drama("tbs-3", on(monThu, "25:00")),
    ];
    expect(summarize(dramas)).toEqual([
      { key: "mon-tue-wed-thu", ids: ["tbs-2", "tbs-3"] },
      { key: "mon", ids: ["tbs-1"] },
    ]);
  });

  it("여러 요일 판끼리는 첫 요일, 그다음 요일 수 순서", () => {
    const dramas = [
      drama("tbs-1", on(["tue", "wed"])),
      drama("tbs-2", on(["mon", "tue", "wed"])),
      drama("tbs-3", on(["mon", "tue"])),
    ];
    expect(summarize(dramas).map((group) => group.key)).toEqual([
      "mon-tue",
      "mon-tue-wed",
      "tue-wed",
    ]);
  });

  it("취소된 작품은 빠진다", () => {
    const dramas = [
      drama("tbs-1", on(["mon"]), { status: "cancelled" }),
      drama("tbs-2", null, { status: "cancelled" }),
    ];
    expect(summarize(dramas)).toEqual([]);
  });

  it("작품이 없으면 빈 배열", () => {
    expect(groupByWeekday([], "2027-1")).toEqual([]);
  });
});
