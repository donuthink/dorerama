import { ImageResponse } from "next/og";

import { brandFonts, IconImage } from "@/_app";

// 정적 내보내기에서는 빌드 때 그려 두어야 한다.
export const dynamic = "force-static";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  return new ImageResponse(<IconImage side={size.width} />, { ...size, fonts: await brandFonts() });
}
