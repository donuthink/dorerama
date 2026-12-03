import { expect, it } from "vitest";

import { collectedAtLabel } from "./collected-at";

it("한국 시간으로 모은 때를 쓴다", () => {
  expect(collectedAtLabel("2027-01-03T00:00:00Z")).toBe("1월 3일 09:00에 모음");
});
