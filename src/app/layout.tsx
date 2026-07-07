import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Penta Security",
  description: "펜타시큐리티 웹사이트 개편 정적 프로토타입",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
