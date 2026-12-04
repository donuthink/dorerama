import { groupColor, groupLabels, quarterInfo, type WeekdayGroup } from "@/entities/drama";

export function QuarterCover({
  quarter,
  groups,
  total,
  collectedAt,
}: {
  quarter: string;
  groups: readonly WeekdayGroup[];
  total: number;
  collectedAt: string | null;
}) {
  const { year, season, months } = quarterInfo(quarter);

  return (
    <div className="flex flex-col gap-6 border-b border-fg px-4 pt-8 pb-6 md:px-5 md:pt-10 md:pb-7 wide:grid wide:grid-cols-[minmax(0,1fr)_424px] wide:items-start wide:gap-x-10 wide:pt-12 wide:pr-10 wide:pb-9 wide:pl-5.5">
      <div className="flex min-w-0 flex-col gap-3">
        <h1
          id="top"
          className="text-display-sm leading-[1.12] font-extrabold tracking-[-0.025em] md:text-display-md wide:text-display-lg"
        >
          {year} {season}
          <span className="block font-normal tracking-[-0.02em]">일본 드라마</span>
        </h1>
        <span className="text-body leading-[1.3] tracking-[-0.02em] text-fg-sub md:text-[21px] wide:text-title">
          {months} 방송
        </span>
      </div>
      <div>
        <nav
          aria-label="요일로 가기"
          className="grid grid-flow-col grid-cols-2 gap-x-6"
          style={{ gridTemplateRows: `repeat(${Math.ceil(groups.length / 2)}, auto)` }}
        >
          {groups.map((group) => (
            <a
              key={group.key}
              href={`#${group.key}`}
              className="flex min-w-0 items-baseline gap-2.5 border-t border-line py-2.25 text-small text-fg-sub hover:border-fg hover:text-fg"
            >
              <b className="text-body font-extrabold" style={{ color: groupColor(group.days) }}>
                {groupLabels(group.days).toc}
              </b>
              <span className="ml-auto">{group.dramas.length}편</span>
            </a>
          ))}
        </nav>
        <div className="flex items-baseline border-t border-fg py-2.25 text-small">
          <b className="text-body font-extrabold">전체</b>
          <b className="ml-auto font-extrabold">{total}편</b>
        </div>
        {collectedAt && <div className="mt-2 text-caption text-fg-sub">{collectedAt}</div>}
      </div>
    </div>
  );
}
