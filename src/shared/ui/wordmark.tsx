const DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;

/** DESIGN.md 「워드마크」: 글자 아래에 글자 폭만큼 月~日 요일 색 띠를 붙인다. */
export function Wordmark({ size }: { size: number }) {
  const bar = Math.max(2, Math.round(size * 0.07));
  const gap = Math.max(2, Math.round(size * 0.08));

  return (
    <span className="inline-flex flex-col font-extrabold" style={{ fontSize: size, gap }}>
      <span className="leading-none tracking-[-0.025em]">dorerama</span>
      <span aria-hidden="true" className="flex" style={{ height: bar }}>
        {DAYS.map((day) => (
          <span key={day} className="flex-1" style={{ background: `var(--day-${day})` }} />
        ))}
      </span>
    </span>
  );
}
