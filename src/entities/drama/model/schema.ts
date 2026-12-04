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

export const QUARTER = /^\d{4}-[1-4]$/;

const DRAMA_ID = new RegExp(`^(${BROADCASTERS.join("|")})-[1-9]\\d*$`);

export const WEEKDAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;

const DRAMA_STATUSES = ["upcoming", "airing", "ended", "cancelled"] as const;

export const OTT_SERVICES = [
  "netflix",
  "disney",
  "tving",
  "wavve",
  "watcha",
  "coupang",
  "prime",
] as const;

const httpsUrl = z.url({ protocol: /^https$/ });

// 「국내 공개 없음」은 확인하기 어려워서 모르는 것과 함께 null로 둔다.
const ottSchema = z
  .array(z.strictObject({ service: z.enum(OTT_SERVICES), url: httpsUrl }))
  .min(1)
  .refine((list) => new Set(list.map((o) => o.service)).size === list.length, {
    message: "같은 OTT 서비스가 두 번 나온다",
  })
  .nullable();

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
        days: z
          .array(z.enum(WEEKDAYS))
          .min(1)
          .refine(
            (days) =>
              days.every(
                (day, i) => i === 0 || WEEKDAYS.indexOf(days[i - 1]) + 1 === WEEKDAYS.indexOf(day),
              ),
            { message: "여러 요일은 월~목처럼 이어진 요일만 순서대로 쓴다" },
          ),
        time: z.string().regex(BROADCAST_TIME),
      })
      .nullable(),
    officialUrl: httpsUrl.nullable(),
    // 출연자 이름은 국내 시청자가 부르는 한국어 읽기로 쓴다(예: 야마다 하나코).
    cast: z.array(z.string().min(1)),
    // 소개는 띄어쓰기를 포함해 80자까지 쓴다. 카드에서 많아야 네 줄이 된다.
    logline: z.string().min(1).max(80).nullable(),
    ott: ottSchema,
  })
  .refine((drama) => drama.id.startsWith(`${drama.broadcaster}-`), {
    message: "id의 방송국 약자가 broadcaster와 다르다",
    path: ["id"],
  });

export type Drama = z.infer<typeof dramaSchema>;

export type Weekday = (typeof WEEKDAYS)[number];

export type Slot = NonNullable<Drama["slot"]>;

export type OttService = (typeof OTT_SERVICES)[number];
