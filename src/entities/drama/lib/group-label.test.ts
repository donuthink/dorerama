import { describe, expect, it } from "vitest";

import { dayRangeLabel, groupColor, groupLabels } from "./group-label";

describe("groupLabels", () => {
  it("한 요일", () => {
    expect(groupLabels(["mon"])).toEqual({ kanji: ["月"], name: "월요일", toc: "월요일" });
  });

  it("이어진 여러 요일", () => {
    expect(groupLabels(["mon", "tue", "wed", "thu"])).toEqual({
      kanji: ["月", "〜", "木"],
      name: "월~목",
      toc: "월~목요일",
    });
  });

  it("요일 미정", () => {
    expect(groupLabels(null)).toEqual({ kanji: ["未定"], name: "요일 미정", toc: "요일 미정" });
  });
});

describe("dayRangeLabel", () => {
  it("이어진 요일은 물결로 잇는다", () => {
    expect(dayRangeLabel(["mon", "tue", "wed", "thu"])).toBe("월~목");
  });
});

describe("groupColor", () => {
  it("한 요일 판은 그 요일 색이다", () => {
    expect(groupColor(["wed"])).toBe("var(--day-wed)");
  });

  it("여러 요일 판은 묶음 색이다", () => {
    expect(groupColor(["mon", "tue", "wed", "thu", "fri"])).toBe("var(--day-multi)");
  });

  it("요일 미정 판은 미정 색이다", () => {
    expect(groupColor(null)).toBe("var(--day-tbd)");
  });
});
