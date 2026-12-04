import fsd from "@feature-sliced/steiger-plugin";
import { defineConfig } from "steiger";

export default defineConfig([
  ...fsd.configs.recommended,
  {
    // Next.js 폴더와 겹치지 않게 붙인 `_` 접두사를 이 규칙만 오타로 본다(plugin 0.8.2).
    files: ["./src/_app/**", "./src/_pages/**"],
    rules: { "fsd/typo-in-layer-name": "off" },
  },
  {
    // drama 슬라이스를 가져다 쓰는 곳이 한 곳뿐이면 insignificant-slice 규칙이 걸린다. 두 곳 이상에서 쓰면 이 예외는 필요 없다.
    files: ["./src/entities/drama/**"],
    rules: { "fsd/insignificant-slice": "off" },
  },
]);
