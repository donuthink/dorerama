import "./globals.css";

import type { Metadata } from "next";

import { themeInitScript } from "@/features/theme";
import { SiteFooter } from "@/widgets/site-footer";
import { SiteHeader } from "@/widgets/site-header";

const DESCRIPTION = "이번 분기 일본 드라마, 어느 걸 볼까";

export const metadata: Metadata = {
  metadataBase: new URL("https://dorerama.donuthink.com"),
  title: `dorerama — ${DESCRIPTION}`,
  description: DESCRIPTION,
  openGraph: {
    title: "dorerama",
    description: DESCRIPTION,
    siteName: "dorerama",
    locale: "ko_KR",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="stylesheet" href="/fonts/pretendard.css" />
        <link rel="stylesheet" href="/fonts/pretendard-jp.css" />
      </head>
      <body className="flex min-h-dvh flex-col pt-(--size-bar) antialiased">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
