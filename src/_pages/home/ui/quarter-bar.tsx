"use client";

import { ChevronDownIcon } from "@heroicons/react/16/solid";
import { useEffect, useRef, useState } from "react";

import {
  currentGroupIndex,
  groupColor,
  groupLabels,
  quarterInfo,
  type WeekdayGroup,
} from "@/entities/drama";

// CSS의 --size-bar(37px), scroll-padding-top(74px)과 맞춘다. 목차로 옮긴 판이 지금 판으로 잡히도록 1px 더한다.
const HEADER_HEIGHT = 37;
const CURRENT_OFFSET = 75;

function useCoverPassed(): boolean {
  const [passed, setPassed] = useState(false);
  useEffect(() => {
    const title = document.getElementById("top");
    if (!title) return;
    const observer = new IntersectionObserver(
      ([entry]) => setPassed(!entry.isIntersecting && entry.boundingClientRect.top < HEADER_HEIGHT),
      { rootMargin: `-${HEADER_HEIGHT}px 0px 0px 0px` },
    );
    observer.observe(title);
    return () => observer.disconnect();
  }, []);
  return passed;
}

function useCurrentGroup(keys: readonly string[], active: boolean): number {
  const [index, setIndex] = useState(-1);
  useEffect(() => {
    if (!active) return;
    const update = () => {
      const tops = keys.map(
        (key) => (document.getElementById(key)?.getBoundingClientRect().top ?? 0) + window.scrollY,
      );
      setIndex(currentGroupIndex(tops, window.scrollY, CURRENT_OFFSET));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [keys, active]);
  return index;
}

export function QuarterBar({
  quarter,
  groups,
  total,
}: {
  quarter: string;
  groups: readonly WeekdayGroup[];
  total: number;
}) {
  const { year, season, months } = quarterInfo(quarter);
  const passed = useCoverPassed();
  const [open, setOpen] = useState(false);
  const shown = passed || open;
  const [keys] = useState(() => groups.map((group) => group.key));
  const current = useCurrentGroup(keys, open);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <div
        inert={!shown}
        className={`fixed inset-x-0 top-(--size-bar) z-10 mx-auto flex h-(--size-bar) max-w-(--size-content) border-b border-fg bg-bg transition-[opacity,translate,visibility] duration-[180ms,220ms,220ms] ease-out ${
          shown ? "visible translate-y-0 opacity-100" : "invisible -translate-y-full opacity-0"
        }`}
      >
        <a
          href="#top"
          className="group flex min-w-0 grow items-center gap-2 overflow-hidden px-3 text-small font-bold whitespace-nowrap focus-cell hover:bg-fg hover:text-bg lg:px-3.5"
        >
          {year} {season} 일본 드라마
          <span className="font-normal text-fg-sub group-hover:text-bg">{months}</span>
        </a>
        <button
          ref={button}
          type="button"
          aria-expanded={open}
          aria-controls="day-toc"
          onClick={() => setOpen(!open)}
          className={`relative flex w-(--size-end-cell) items-center justify-center gap-1.5 border-l border-fg px-3 text-small font-bold focus-cell lg:px-3.5 ${
            open ? "" : "hover:bg-fg hover:text-bg"
          }`}
        >
          요일
          <ChevronDownIcon
            className={`size-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          />
          <span
            aria-hidden="true"
            className={`absolute inset-x-0 -bottom-px h-0.75 bg-fg transition-opacity duration-150 ${
              open ? "opacity-100" : "opacity-0"
            }`}
          />
        </button>
      </div>

      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-x-0 top-18.5 bottom-0 z-[5] bg-bg/72 transition-opacity duration-[180ms] ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <div
        id="day-toc"
        inert={!open}
        className={`fixed top-18.5 right-0 z-[6] w-full border-b border-fg bg-bg px-4 pt-3 pb-5 transition-[opacity,translate,visibility] duration-[160ms,200ms,200ms] ease-out md:px-5 wide:right-content wide:w-118 wide:border-l wide:px-6 ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <nav
          aria-label="요일로 가기"
          className="grid grid-flow-col grid-cols-2 gap-x-6"
          style={{ gridTemplateRows: `repeat(${Math.ceil(groups.length / 2)}, auto)` }}
        >
          {groups.map((group, i) => {
            const here = i === current;
            const color = groupColor(group.days);
            return (
              <a
                key={group.key}
                href={`#${group.key}`}
                aria-current={here ? "location" : undefined}
                onClick={() => setOpen(false)}
                className={`flex min-w-0 items-baseline gap-2.5 border-t py-2.25 text-small ${
                  here ? "text-fg" : "border-line text-fg-sub hover:border-fg hover:text-fg"
                }`}
                style={here ? { borderColor: color } : undefined}
              >
                <b className="text-body font-extrabold" style={{ color }}>
                  {groupLabels(group.days).toc}
                </b>
                <span className="ml-auto">{group.dramas.length}편</span>
              </a>
            );
          })}
        </nav>
        <div className="flex items-baseline border-t border-fg py-2.25 text-small">
          <b className="text-body font-extrabold">전체</b>
          <b className="ml-auto font-extrabold">{total}편</b>
        </div>
      </div>
    </>
  );
}
