import type { ReactNode } from "react";

import { ExternalArrow } from "@/shared/ui";

import { broadcasterName, cardTitles, firstAirLabel, ottName, timeLabel } from "../lib/card-text";
import type { Drama, Weekday } from "../model/schema";

const LINK =
  "inline-flex items-center gap-1 underline decoration-line decoration-1 underline-offset-4 hover:decoration-fg";

export function DramaCard({
  drama,
  quarter,
  groupDays,
  action,
}: {
  drama: Drama;
  quarter: string;
  groupDays: readonly Weekday[] | null;
  action: ReactNode;
}) {
  const titles = cardTitles(drama);
  const info = [
    broadcasterName(drama.broadcaster),
    timeLabel(drama, groupDays),
    firstAirLabel(drama, quarter),
  ].filter(Boolean);

  // 같은 줄의 카드끼리 칸 높이를 맞추므로(subgrid), 그리지 않는 줄도 빈 칸으로 자리를 지킨다.
  // 넓은 화면에서는 카드 한 줄을 최소 320px로 두고, 남는 높이를 출연과 정보 줄 사이의 다섯째 칸에 모은다.
  return (
    <article className="relative row-span-5 grid min-w-0 grid-rows-subgrid gap-y-2 py-5.5 wide:row-span-6 wide:py-7 lg:[&:nth-child(3n+4)]:before:absolute lg:[&:nth-child(3n+4)]:before:top-0 lg:[&:nth-child(3n+4)]:before:left-0 lg:[&:nth-child(3n+4)]:before:h-px lg:[&:nth-child(3n+4)]:before:w-[calc(300%+80px)] lg:[&:nth-child(3n+4)]:before:bg-line wide:[&>*]:col-start-1">
      <div
        aria-hidden="true"
        className="invisible hidden wide:row-[1/-1] wide:block wide:min-h-66"
      />
      <div className="flex items-start gap-2 wide:row-start-1">
        <h3
          lang={titles.mainLang}
          className="min-w-0 grow text-title leading-[1.25] font-extrabold tracking-[-0.035em]"
        >
          {titles.main}
        </h3>
        {action}
      </div>
      <div lang="ja" className="-mt-1 text-small text-fg-sub wide:row-start-2">
        {titles.ja}
      </div>
      {drama.logline ? (
        <p className="mt-1 wide:row-start-3">{drama.logline}</p>
      ) : (
        <div className="wide:row-start-3" />
      )}
      <div className="font-medium wide:row-start-4">{drama.cast.join(" · ")}</div>
      <div className="mt-1 flex flex-col text-small text-fg-sub wide:row-start-6">
        <span>
          {info.join(" · ")}
          {drama.officialUrl && (
            <>
              {" · "}
              <a
                href={drama.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${titles.main} 공식 페이지 (새 창)`}
                className={LINK}
              >
                공식 페이지
                <ExternalArrow />
              </a>
            </>
          )}
        </span>
        <span className="mt-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
          {drama.ott ? (
            drama.ott.map(({ service, url }) => (
              <a
                key={service}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${ottName(service)}에서 보기 (새 창)`}
                className={`${LINK} font-bold whitespace-nowrap text-fg`}
              >
                {ottName(service)}
                <ExternalArrow />
              </a>
            ))
          ) : (
            <span>국내 공개 미정</span>
          )}
        </span>
      </div>
    </article>
  );
}
