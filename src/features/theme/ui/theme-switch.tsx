"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";

import { createStoredValue } from "@/shared/lib";

import { parseTheme, type Theme, THEME_KEY } from "../model/theme";

const LABELS: Record<Theme, string> = { system: "시스템", light: "밝게", dark: "어둡게" };
const CHANGE = "dorerama:theme-change";

const stored = createStoredValue(THEME_KEY);

function read(): Theme {
  return parseTheme(stored.read());
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE, onChange);
  };
}

function apply(theme: Theme) {
  const root = document.documentElement;
  if (theme === "system") delete root.dataset.theme;
  else root.dataset.theme = theme;
}

function choose(theme: Theme) {
  stored.write(theme);
  apply(theme);
  window.dispatchEvent(new Event(CHANGE));
}

export function ThemeSwitch() {
  const theme = useSyncExternalStore(subscribe, read, (): Theme => "system");

  // 개발 모드에서 React가 <html> 속성을 다시 그리면 초기화 스크립트가 붙인 값이 지워지므로 다시 붙인다.
  useLayoutEffect(() => apply(read()), [theme]);

  return (
    <div role="radiogroup" aria-labelledby="theme-label" className="flex grow md:grow-0">
      <span
        id="theme-label"
        className="mr-auto flex items-center px-3 text-fg-sub md:mr-0 md:border-l md:border-line lg:px-3.5"
      >
        테마
      </span>
      {(Object.keys(LABELS) as Theme[]).map((option) => (
        <label
          key={option}
          className="flex cursor-pointer items-center border-l border-line px-3 font-bold whitespace-nowrap focus-cell not-has-checked:hover:bg-hover has-checked:bg-fg has-checked:text-bg lg:px-3.5"
        >
          <input
            type="radio"
            name="theme"
            value={option}
            checked={option === theme}
            onChange={() => choose(option)}
            className="sr-only"
          />
          {LABELS[option]}
        </label>
      ))}
    </div>
  );
}
