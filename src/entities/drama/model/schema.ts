import { z } from "zod";

const BROADCASTERS = [
  "nhk",
  "ntv",
  "tbs",
  "cx",
  "ex",
  "tx",
  "ktv",
  "ytv",
  "abc",
  "mbs",
  "thk",
  "wowow",
  "nhkbs",
  "bsntv",
  "bstbs",
  "bscx",
  "bsex",
  "bstx",
] as const;

// 공식 편성표처럼 방송일은 05:00에 시작해 28:59에 끝난다(수요일 25:30 = 목요일 01:30).
const BROADCAST_TIME = /^(0[5-9]|1\d|2[0-8]):[0-5]\d$/;

const QUARTER = /^\d{4}-[1-4]$/;

const DRAMA_ID = new RegExp(`^(${BROADCASTERS.join("|")})-[1-9]\\d*$`);

export const WEEKDAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;

const DRAMA_STATUSES = ["upcoming", "airing", "ended", "cancelled"] as const;

export const dramaSchema = z
  .strictObject({
    id: z.string().regex(DRAMA_ID),
    broadcaster: z.enum(BROADCASTERS),
    title: z.strictObject({
      ja: z.string().min(1),
      ko: z.string().min(1).nullable(),
    }),
    quarters: z.array(z.string().regex(QUARTER)).min(1),
    status: z.enum(DRAMA_STATUSES),
    firstAirDate: z.iso.date().nullable(),
    slot: z
      .strictObject({
        day: z.enum(WEEKDAYS),
        time: z.string().regex(BROADCAST_TIME),
      })
      .nullable(),
    officialUrl: z.url({ protocol: /^https$/ }).nullable(),
    cast: z.array(z.string().min(1)),
  })
  .refine((drama) => drama.id.startsWith(`${drama.broadcaster}-`), {
    message: "id의 방송국 약자가 broadcaster와 다르다",
    path: ["id"],
  });

export type Drama = z.infer<typeof dramaSchema>;

export type Weekday = (typeof WEEKDAYS)[number];

export type Slot = NonNullable<Drama["slot"]>;
