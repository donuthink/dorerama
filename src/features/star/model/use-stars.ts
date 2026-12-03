"use client";

import { useSyncExternalStore } from "react";

import { createStoredValue } from "@/shared/lib";

import { parseStars, STARS_KEY, toggleStar } from "./stars";

/** 마지막으로 누른 ★. 화면을 처음 그릴 때나 다른 탭에서 바뀔 때는 움직이지 않도록 누를 때만 채운다. */
export type StarChange = { id: string; added: boolean; n: number };

type Snapshot = { ids: readonly string[]; change: StarChange | null };

const SERVER: Snapshot = { ids: [], change: null };
const listeners = new Set<() => void>();

const stored = createStoredValue(STARS_KEY);
let snapshot: Snapshot | null = null;
let snapshotRaw: string | null = null;
let change: StarChange | null = null;

function getSnapshot(): Snapshot {
  const raw = stored.read();
  if (!snapshot || raw !== snapshotRaw || snapshot.change !== change) {
    snapshot = { ids: parseStars(raw), change };
    snapshotRaw = raw;
  }
  return snapshot;
}

function notify() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) window.addEventListener("storage", notify);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", notify);
  };
}

function toggle(id: string) {
  const ids = toggleStar(getSnapshot().ids, id);
  stored.write(JSON.stringify(ids));
  change = { id, added: ids.includes(id), n: (change?.n ?? 0) + 1 };
  notify();
}

export function useStars(): {
  ids: readonly string[];
  change: StarChange | null;
  has(id: string): boolean;
  toggle(id: string): void;
} {
  const { ids, change } = useSyncExternalStore(subscribe, getSnapshot, () => SERVER);
  return { ids, change, has: (id) => ids.includes(id), toggle };
}
