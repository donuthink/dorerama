const FORMAT = new Intl.DateTimeFormat("ko-KR", {
  timeZone: "Asia/Seoul",
  month: "numeric",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export function collectedAtLabel(collectedAt: string | null): string | null {
  if (!collectedAt) return null;
  const parts = Object.fromEntries(
    FORMAT.formatToParts(new Date(collectedAt)).map((p) => [p.type, p.value]),
  );
  return `${parts.month}월 ${parts.day}일 ${parts.hour}:${parts.minute}에 모음`;
}
