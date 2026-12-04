import path from "node:path";

const MOCK_DIR = "src/entities/drama/mock";

// 가짜 데이터가 본 사이트에 나가지 않도록, 개발 모드에서만 가짜 데이터 폴더를 읽는다.
export function dataDir(): string {
  const dir = process.env.DORERAMA_DATA_DIR;
  if (dir) return path.resolve(dir);
  if (process.env.NODE_ENV === "development") return path.join(process.cwd(), MOCK_DIR);
  throw new Error(
    "DORERAMA_DATA_DIR이 없습니다. 가짜 데이터로 빌드하려면 npm run build:mock을 씁니다.",
  );
}
