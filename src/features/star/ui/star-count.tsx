"use client";

import { useStars } from "../model/use-stars";
import { StarIcon } from "./star-icon";

export function StarCount() {
  const { ids, change } = useStars();

  return (
    <div
      key={change?.added ? change.n : "count"}
      className={`flex w-(--size-end-cell) items-center justify-center gap-1.5 border-l border-fg px-3 text-small font-bold lg:px-3.5 ${
        change?.added ? "animate-hit" : ""
      }`}
    >
      <StarIcon size={14} filled />
      <span className="inline-block h-[1.3em] overflow-hidden leading-[1.3em]" aria-hidden="true">
        <span
          key={change?.n ?? 0}
          className={`inline-block tabular-nums ${
            change ? (change.added ? "animate-rise" : "animate-drop") : ""
          }`}
        >
          {ids.length}
        </span>
      </span>
      <span className="sr-only">보관함, {ids.length}편</span>
    </div>
  );
}
