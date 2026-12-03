import { describe, expect, it } from "vitest";

import { parseStars, toggleStar } from "./stars";

describe("parseStars", () => {
  it("겹친 id는 하나만 남긴다", () => {
    expect(parseStars('["tbs-1","tbs-1"]')).toEqual(["tbs-1"]);
  });

  it("JSON이 깨지면 빈 목록이다", () => {
    expect(parseStars("{")).toEqual([]);
  });

  it("문자열 배열이 아니면 빈 목록이다", () => {
    expect(parseStars("[1]")).toEqual([]);
  });

  it("저장한 값이 없으면 빈 목록이다", () => {
    expect(parseStars(null)).toEqual([]);
  });
});

describe("toggleStar", () => {
  it("없는 id는 끝에 더한다", () => {
    expect(toggleStar(["a"], "b")).toEqual(["a", "b"]);
  });

  it("있는 id는 뺀다", () => {
    expect(toggleStar(["a", "b"], "a")).toEqual(["b"]);
  });
});
