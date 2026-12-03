import { expect, it } from "vitest";

import { createStoredValue } from "./stored-value";

function fakeStorage(values: Map<string, string>, writable: boolean): () => Storage {
  const storage = {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => {
      if (!writable) throw new Error("QuotaExceededError");
      values.set(key, value);
    },
  };
  return () => storage as unknown as Storage;
}

it("쓰기가 실패하면 고른 값을 읽는다", () => {
  const stored = createStoredValue("k", fakeStorage(new Map([["k", "old"]]), false));
  stored.write("new");
  expect(stored.read()).toBe("new");
});

it("쓰기가 성공하면 저장소 값을 읽는다", () => {
  const values = new Map<string, string>();
  const stored = createStoredValue("k", fakeStorage(values, true));
  stored.write("mine");
  values.set("k", "other-tab");
  expect(stored.read()).toBe("other-tab");
});
