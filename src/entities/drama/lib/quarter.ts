const SEASONS = [
  { season: "겨울", months: "1~3월" },
  { season: "봄", months: "4~6월" },
  { season: "여름", months: "7~9월" },
  { season: "가을", months: "10~12월" },
] as const;

type Season = (typeof SEASONS)[number]["season"];

function split(quarter: string): [year: number, q: number] {
  const [year, q] = quarter.split("-");
  return [Number(year), Number(q)];
}

export function quarterInfo(quarter: string): { year: string; season: Season; months: string } {
  const [year, q] = split(quarter);
  return { year: String(year), ...SEASONS[q - 1] };
}

export function previousQuarter(quarter: string): string {
  const [year, q] = split(quarter);
  return q === 1 ? `${year - 1}-4` : `${year}-${q - 1}`;
}
