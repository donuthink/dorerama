import { describe, expect, it } from "vitest";

import { siteSchema } from "./site-schema";

function parse(collectedAt: unknown) {
  return siteSchema.safeParse({ currentQuarter: "2027-1", collectedAt });
}

describe("siteSchema 모은 시각", () => {
  it("시간대가 붙은 시각은 통과한다", () => {
    expect(parse("2027-01-03T09:00:00+09:00").success).toBe(true);
  });

  it("아직 모르면 null로 둔다", () => {
    expect(parse(null).success).toBe(true);
  });

  it("시간대가 없으면 실패한다", () => {
    expect(parse("2027-01-03T09:00:00").success).toBe(false);
  });
});
