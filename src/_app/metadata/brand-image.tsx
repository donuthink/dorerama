import { readFile } from "node:fs/promises";
import path from "node:path";

// 이미지는 사용자의 테마와 관계없이 어두운 테마 값으로 그린다(DESIGN.md 「이름과 워드마크」).
const BG = "#0E0E0F";
const FG = "#F2F2EF";
const LINE = "#4A4A4A";
const DAYS = ["#A9ABD3", "#F07258", "#6FA3E8", "#8CCB8A", "#E6C35C", "#C9A27E", "#F5A04E"];

const font = readFile(
  path.join(process.cwd(), "node_modules/pretendard/dist/public/static/Pretendard-ExtraBold.otf"),
);

export async function brandFonts() {
  return [{ name: "Pretendard", data: await font, weight: 800 as const, style: "normal" as const }];
}

function DayBand({ height, full = false }: { height: number; full?: boolean }) {
  return (
    <div style={{ display: "flex", height, ...(full && { width: "100%" }) }}>
      {DAYS.map((color) => (
        <div key={color} style={{ flex: 1, background: color }} />
      ))}
    </div>
  );
}

export function WordmarkImage({ size }: { size: number }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: BG,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: Math.max(2, Math.round(size * 0.08)),
        }}
      >
        <div
          style={{
            fontFamily: "Pretendard",
            fontSize: size,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: size * -0.025,
            color: FG,
          }}
        >
          dorerama
        </div>
        <DayBand height={Math.max(2, Math.round(size * 0.07))} />
      </div>
    </div>
  );
}

export function IconImage({ side }: { side: number }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        overflow: "hidden",
        background: BG,
        border: `1px solid ${LINE}`,
      }}
    >
      <div
        style={{
          marginTop: Math.round(side * 0.04),
          fontFamily: "Pretendard",
          fontSize: Math.round(side * 0.7),
          fontWeight: 800,
          lineHeight: 1,
          letterSpacing: Math.round(side * 0.7) * -0.025,
          color: FG,
        }}
      >
        d
      </div>
      <DayBand height={Math.max(2, Math.round(side * 0.14))} full />
    </div>
  );
}
