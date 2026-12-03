import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { type Drama, parseDramaFile, parseSite, type Site } from "@/entities/drama";
import { dataDir } from "@/shared/config";

// 빌드 때 서버에서만 부른다. 화면 쪽 번들에 node:fs가 들어가지 않도록 엔티티 밖에 둔다.
export function readDramas(): Drama[] {
  const dir = path.join(dataDir(), "dramas");
  return readdirSync(dir)
    .filter((name) => name.endsWith(".json"))
    .sort()
    .map((name) => parseDramaFile(name, readFileSync(path.join(dir, name), "utf8")));
}

export function readSite(): Site {
  return parseSite("site.json", readFileSync(path.join(dataDir(), "site.json"), "utf8"));
}
