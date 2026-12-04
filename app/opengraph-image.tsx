import { ImageResponse } from "next/og";

import { brandFonts, WordmarkImage } from "@/_app";

// 정적 내보내기에서는 빌드 때 그려 두어야 한다.
export const dynamic = "force-static";
export const alt = "dorerama";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(<WordmarkImage size={132} />, { ...size, fonts: await brandFonts() });
}
