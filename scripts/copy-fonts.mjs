// Pretendard, Pretendard JP의 글자 범위별 파일 중 사이트에서 쓰는 굵기만 public/fonts/로 옮긴다.
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

const WEIGHTS = new Set(["400", "500", "700", "800"]);
const OUT = path.resolve("public/fonts");

const PACKAGES = [
  { name: "pretendard", css: "pretendard-dynamic-subset.css", out: "pretendard.css" },
  { name: "pretendard-jp", css: "pretendard-jp-dynamic-subset.css", out: "pretendard-jp.css" },
];

rmSync(OUT, { recursive: true, force: true });
mkdirSync(path.join(OUT, "woff2"), { recursive: true });

for (const pkg of PACKAGES) {
  const dist = path.resolve("node_modules", pkg.name, "dist");
  const webDir = path.join(dist, "web/static");
  const source = readFileSync(path.join(webDir, pkg.css), "utf8");
  const header = source.slice(0, source.indexOf("*/") + 2);
  const blocks = source.match(/@font-face\s*{[^}]*}/g) ?? [];

  const kept = [];
  for (const block of blocks) {
    const weight = block.match(/font-weight:\s*(\d+)/)?.[1];
    if (!WEIGHTS.has(weight)) continue;
    if (!block.includes("font-display: swap")) {
      throw new Error(`${pkg.css}: font-display: swap이 없는 @font-face가 있다`);
    }
    const woff2 = block.match(/url\(\.\/(woff2-dynamic-subset\/[^)]+\.woff2)\)/)?.[1];
    if (!woff2) throw new Error(`${pkg.css}: woff2 경로를 찾지 못했다`);
    const file = path.basename(woff2);
    copyFileSync(path.join(webDir, woff2), path.join(OUT, "woff2", file));
    kept.push(block.replace(/src:[^;]*;/, `src: url(./woff2/${file}) format('woff2');`));
  }

  writeFileSync(path.join(OUT, pkg.out), `${header}\n${kept.join("\n")}\n`);
  copyFileSync(path.join(dist, "LICENSE.txt"), path.join(OUT, `LICENSE-${pkg.name}.txt`));
  console.log(`${pkg.out}: @font-face ${kept.length}개`);
}
