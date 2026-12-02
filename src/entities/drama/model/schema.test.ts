import { describe, expect, it } from "vitest";

import base from "../mock/tbs-1.json";
import { dramaSchema } from "./schema";

function parse(overrides: Record<string, unknown>) {
  return dramaSchema.safeParse({ ...base, ...overrides });
}

describe("dramaSchema", () => {
  describe("방송 시각", () => {
    it.each(["05:00", "23:59", "25:30", "28:59"])("%s는 통과한다", (time) => {
      expect(parse({ slot: { day: "wed", time } }).success).toBe(true);
    });

    it.each(["04:59", "01:30", "29:00", "24:60"])("%s는 실패한다", (time) => {
      expect(parse({ slot: { day: "wed", time } }).success).toBe(false);
    });
  });

  describe("작품 ID", () => {
    it("방송국 약자가 broadcaster와 다르면 실패한다", () => {
      expect(parse({ id: "cx-1" }).success).toBe(false);
    });

    it("bstbs처럼 다른 약자로 시작하는 약자도 구분한다", () => {
      expect(parse({ id: "bstbs-1", broadcaster: "bstbs" }).success).toBe(true);
      expect(parse({ id: "bstbs-1", broadcaster: "tbs" }).success).toBe(false);
    });

    it.each(["tbs-0", "tbs-01", "tbs-", "TBS-1"])("%s는 실패한다", (id) => {
      expect(parse({ id }).success).toBe(false);
    });
  });
});
