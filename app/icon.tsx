import { ImageResponse } from "next/og";

import { brandFonts, IconImage } from "@/_app";

// 정적 내보내기에서는 빌드 때 그려 두어야 한다.
export const dynamic = "force-static";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default async function Icon() {
  return new ImageResponse(<IconImage side={size.width} />, { ...size, fonts: await brandFonts() });
}
