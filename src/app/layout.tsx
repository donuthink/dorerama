import "./globals.css";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "dorama",
  description: "분기마다 새로 나오는 일본 드라마를 한곳에서 모아 보는 사이트",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
