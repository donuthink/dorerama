import type { z } from "zod";

import { type Drama, dramaSchema } from "../model/schema";
import { type Site, siteSchema } from "../model/site-schema";

function parseJson<T>(fileName: string, text: string, schema: z.ZodType<T>): T {
  let value: unknown;
  try {
    value = JSON.parse(text);
  } catch (error) {
    throw new Error(`${fileName}: JSON을 읽지 못했다`, { cause: error });
  }
  const result = schema.safeParse(value);
  if (!result.success) {
    throw new Error(`${fileName}: ${result.error.message}`);
  }
  return result.data;
}

export function parseDramaFile(fileName: string, text: string): Drama {
  const drama = parseJson(fileName, text, dramaSchema);
  if (`${drama.id}.json` !== fileName) {
    throw new Error(`${fileName}: 파일 이름과 id(${drama.id})가 다르다`);
  }
  return drama;
}

export function parseSite(fileName: string, text: string): Site {
  return parseJson(fileName, text, siteSchema);
}
