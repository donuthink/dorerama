import { describe, expect, it } from "vitest";

import { previousQuarter, quarterInfo } from "./quarter";

describe("quarterInfo", () => {
  it("1분기는 겨울, 1~3월이다", () => {
    expect(quarterInfo("2027-1")).toEqual({ year: "2027", season: "겨울", months: "1~3월" });
  });

  it("4분기는 가을, 10~12월이다", () => {
    expect(quarterInfo("2027-4")).toEqual({ year: "2027", season: "가을", months: "10~12월" });
  });
});

describe("previousQuarter", () => {
  it("1분기의 앞은 지난해 4분기다", () => {
    expect(previousQuarter("2027-1")).toBe("2026-4");
  });

  it("3분기의 앞은 같은 해 2분기다", () => {
    expect(previousQuarter("2027-3")).toBe("2027-2");
  });
});
