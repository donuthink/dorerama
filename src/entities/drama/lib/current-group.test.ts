import { expect, it } from "vitest";

import { currentGroupIndex } from "./current-group";

const tops = [100, 500, 900];

it("첫 판에 닿기 전이면 -1이다", () => {
  expect(currentGroupIndex(tops, 0, 75)).toBe(-1);
});

it("헤더 높이만큼 앞당겨 판에 닿은 것으로 본다", () => {
  expect(currentGroupIndex(tops, 425, 75)).toBe(1);
});

it("마지막 판을 지나면 마지막 판이다", () => {
  expect(currentGroupIndex(tops, 2000, 75)).toBe(2);
});
