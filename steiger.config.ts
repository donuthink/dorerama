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
    // 아직 이 슬라이스를 쓰는 곳이 없어 insignificant-slice 규칙을 끈다. 쓰기 시작하면 이 예외를 지운다.
    files: ["./src/entities/drama/**"],
    rules: { "fsd/insignificant-slice": "off" },
  },
]);
