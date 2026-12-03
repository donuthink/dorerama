import path from "node:path";

export function dataDir(): string {
  const dir = process.env.DORAMA_DATA_DIR;
  return dir ? path.resolve(dir) : path.join(process.cwd(), "src/entities/drama/mock");
}
