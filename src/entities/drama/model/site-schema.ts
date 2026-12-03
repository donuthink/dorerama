import { z } from "zod";

import { QUARTER } from "./schema";

export const siteSchema = z.strictObject({
  currentQuarter: z.string().regex(QUARTER),
  collectedAt: z.iso.datetime({ offset: true }).nullable(),
});

export type Site = z.infer<typeof siteSchema>;
