import { describe, expect, it } from "vitest";

import base from "../mock/dramas/tbs-1.json";
import { dramaSchema } from "./schema";

function parse(overrides: Record<string, unknown>) {
  return dramaSchema.safeParse({ ...base, ...overrides });
}

describe("dramaSchema", () => {
  describe("방송 시각", () => {
    it.each(["05:00", "23:59", "25:30", "28:59"])("%s는 통과한다", (time) => {
      expect(parse({ slot: { days: ["wed"], time } }).success).toBe(true);
    });

    it.each(["04:59", "01:30", "29:00", "24:60"])("%s는 실패한다", (time) => {
      expect(parse({ slot: { days: ["wed"], time } }).success).toBe(false);
    });
  });

  describe("방송 요일", () => {
    it("월~목처럼 순서대로 이어진 요일은 통과한다", () => {
      expect(parse({ slot: { days: ["mon", "tue", "wed", "thu"], time: "22:45" } }).success).toBe(
        true,
      );
    });

    it.each([[[]], [["wed", "mon"]], [["mon", "mon"]], [["mon", "wed", "fri"]]])(
      "%j는 실패한다",
      (days) => {
        expect(parse({ slot: { days, time: "22:45" } }).success).toBe(false);
      },
    );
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

  describe("OTT", () => {
    const netflix = { service: "netflix", url: "https://example.com/netflix" };

    function failedPaths(ott: unknown) {
      return parse({ ott }).error?.issues.map((issue) => issue.path.join("."));
    }

    it("서로 다른 서비스 목록은 통과한다", () => {
      expect(parse({}).success).toBe(true);
    });

    it("빈 배열은 null과 뜻이 겹쳐서 실패한다", () => {
      expect(failedPaths([])).toEqual(["ott"]);
    });

    it("같은 서비스가 두 번 나오면 실패한다", () => {
      expect(failedPaths([netflix, netflix])).toEqual(["ott"]);
    });
  });

  describe("소개", () => {
    it("띄어쓰기를 포함해 80자는 통과한다", () => {
      expect(parse({ logline: "가 ".repeat(40) }).success).toBe(true);
    });

    it("81자는 실패한다", () => {
      expect(parse({ logline: "가".repeat(81) }).success).toBe(false);
    });
  });
});
