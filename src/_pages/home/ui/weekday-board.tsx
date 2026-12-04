"use client";

import { useEffect, useState } from "react";

import {
  cardTitles,
  DramaCard,
  groupColor,
  groupLabels,
  type WeekdayGroup,
} from "@/entities/drama";
import { StarButton } from "@/features/star";

/** 목차로 옮겨 간 스크롤이 멈추면 부른다. 스크롤이 일어나지 않아도 잠시 뒤 부른다. */
function afterScrollSettles(callback: () => void): () => void {
  let timer = 0;
  const finish = () => {
    cleanup();
    callback();
  };
  const wait = () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(finish, 150);
  };
  const cleanup = () => {
    window.clearTimeout(timer);
    window.removeEventListener("scroll", wait);
    window.removeEventListener("scrollend", finish);
  };
  window.addEventListener("scroll", wait, { passive: true });
  window.addEventListener("scrollend", finish);
  wait();
  return cleanup;
}

function useArrival(keys: readonly string[]): { key: string; n: number } | null {
  const [arrival, setArrival] = useState<{ key: string; n: number } | null>(null);

  useEffect(() => {
    let cancel: (() => void) | null = null;
    const arrive = (key: string) => {
      if (!keys.includes(key)) return;
      cancel?.();
      cancel = afterScrollSettles(() => setArrival((prev) => ({ key, n: (prev?.n ?? 0) + 1 })));
    };
    const onHashChange = () => arrive(decodeURIComponent(location.hash.slice(1)));
    // 이미 주소가 같은 링크를 다시 누르면 hashchange가 일어나지 않는다.
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[href^='#']");
      if (link && link.getAttribute("href") === location.hash) arrive(location.hash.slice(1));
    };
    window.addEventListener("hashchange", onHashChange);
    document.addEventListener("click", onClick);
    return () => {
      cancel?.();
      window.removeEventListener("hashchange", onHashChange);
      document.removeEventListener("click", onClick);
    };
  }, [keys]);

  return arrival;
}

function Pillar({ group, arrived }: { group: WeekdayGroup; arrived: number | null }) {
  const { kanji, toc } = groupLabels(group.days);
  const count = group.dramas.length;
  const motion = arrived === null ? "" : "animate-arrive";

  return (
    <div className="text-bg" style={{ background: groupColor(group.days) }}>
      {/* 좁은 기둥: 한자를 세로로 쌓고 편수만 쓴다. */}
      <div
        key={`n${arrived ?? 0}`}
        lang="ja"
        className={`sticky top-18.5 flex origin-[50%_20px] flex-col items-center pt-3.5 pb-3 text-[32px] leading-none font-extrabold wide:hidden ${motion}`}
      >
        {kanji
          .flatMap((part) => [...part])
          .map((char, i) => (
            <span
              key={i}
              className={char === "〜" ? "text-[22px]" : undefined}
              style={char === "〜" ? { transform: "rotate(90deg)" } : undefined}
            >
              {char}
            </span>
          ))}
        <span lang="ko" className="mt-2.5 text-small font-bold">
          {count}
        </span>
      </div>
      {/* 넓은 기둥: 한자를 크게 쓰고 아래에 이름과 편수를 쓴다. */}
      <div
        key={`w${arrived ?? 0}`}
        className={`sticky top-18.5 hidden origin-[22px_22px] flex-col gap-3.5 p-5.5 wide:flex ${motion}`}
      >
        {kanji.length === 1 ? (
          <div
            lang="ja"
            className={`-ml-1 leading-[0.86] font-extrabold tracking-[-0.05em] ${
              kanji[0].length > 1 ? "text-[62px]" : "text-[108px]"
            }`}
          >
            {kanji[0]}
          </div>
        ) : (
          <div
            lang="ja"
            className="flex flex-col items-center self-start text-[108px] leading-[0.86] font-extrabold"
          >
            {kanji.map((part, i) =>
              part === "〜" ? (
                <span key={i} className="pt-1.5 pb-2.5 text-[44px] leading-[0.7] font-medium">
                  {part}
                </span>
              ) : (
                <span key={i}>{part}</span>
              ),
            )}
          </div>
        )}
        <div className="text-small font-bold">
          {toc} · {count}편
        </div>
      </div>
    </div>
  );
}

export function WeekdayBoard({
  quarter,
  groups,
}: {
  quarter: string;
  groups: readonly WeekdayGroup[];
}) {
  const [keys] = useState(() => groups.map((group) => group.key));
  const arrival = useArrival(keys);

  if (groups.length === 0) {
    return <p className="px-4 py-14 text-fg-sub md:px-5 wide:px-5.5">아직 모은 작품이 없습니다.</p>;
  }

  return (
    <>
      {groups.map((group) => (
        <section
          key={group.key}
          id={group.key}
          aria-label={groupLabels(group.days).toc}
          className="grid grid-cols-[48px_minmax(0,1fr)] gap-x-3.5 border-b border-fg pr-4 md:gap-x-4.5 md:pr-5 wide:grid-cols-[168px_minmax(0,1fr)] wide:gap-x-10 wide:pr-10"
        >
          <Pillar group={group} arrived={arrival?.key === group.key ? arrival.n : null} />
          <div className="grid grid-cols-1 content-start gap-x-6 md:grid-cols-2 wide:auto-rows-[min-content_min-content_min-content_min-content_auto_min-content] wide:gap-x-10 lg:grid-cols-3">
            {group.dramas.map((drama) => (
              <DramaCard
                key={drama.id}
                drama={drama}
                quarter={quarter}
                groupDays={group.days}
                action={<StarButton id={drama.id} title={cardTitles(drama).main} />}
              />
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
