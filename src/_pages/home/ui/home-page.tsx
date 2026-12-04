import { collectedAtLabel, groupByWeekday } from "@/entities/drama";

import { readDramas, readSite } from "../api/read-data";
import { QuarterBar } from "./quarter-bar";
import { QuarterCover } from "./quarter-cover";
import { WeekdayBoard } from "./weekday-board";

export function HomePage() {
  const { currentQuarter, collectedAt } = readSite();
  const groups = groupByWeekday(readDramas(), currentQuarter);
  const total = groups.reduce((sum, group) => sum + group.dramas.length, 0);

  return (
    <main className="mx-auto w-full max-w-(--size-content) flex-1">
      <QuarterCover
        quarter={currentQuarter}
        groups={groups}
        total={total}
        collectedAt={collectedAtLabel(collectedAt)}
      />
      <QuarterBar quarter={currentQuarter} groups={groups} total={total} />
      <WeekdayBoard quarter={currentQuarter} groups={groups} />
    </main>
  );
}
