"use client";

import { useStars } from "../model/use-stars";
import { StarIcon } from "./star-icon";

export function StarButton({ id, title }: { id: string; title: string }) {
  const { has, toggle, change } = useStars();
  const mine = change?.id === id ? change : null;

  return (
    <button
      type="button"
      aria-pressed={has(id)}
      aria-label={`${title} 보관함에 담기`}
      onClick={() => toggle(id)}
      className="-mt-1.5 -mr-2.5 flex size-(--size-hit) flex-none items-center justify-center"
    >
      <StarIcon
        // 누를 때마다 다시 그려 애니메이션을 처음부터 돌린다.
        key={mine?.n ?? 0}
        size={20}
        filled={has(id)}
        className={`origin-[50%_55%] ${mine ? (mine.added ? "animate-pop" : "animate-dip") : ""}`}
      />
    </button>
  );
}
