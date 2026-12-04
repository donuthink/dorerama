import { expect, it } from "vitest";

import { parseTheme } from "./theme";

it("저장한 값이 세 테마 중 하나면 그대로 쓴다", () => {
  expect(parseTheme("light")).toBe("light");
});

it("저장한 값이 없으면 시스템이다", () => {
  expect(parseTheme(null)).toBe("system");
});

it("모르는 값이면 시스템이다", () => {
  expect(parseTheme("blue")).toBe("system");
});
