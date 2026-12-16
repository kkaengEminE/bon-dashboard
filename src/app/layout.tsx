import type { Metadata } from "next";
import "./globals.css";
import { UserProvider } from "@/context/UserContext";
import { AdScript } from "@/components/ads/Ads";

export const metadata: Metadata = {
  title: "BON — Games, Experiments & Ideas",
  description: "BON의 개인 포트폴리오. 직접 만든 게임, 인터랙티브 실험과 웹 프로젝트를 만나보세요.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>
        <UserProvider>{children}</UserProvider>
        <AdScript />
      </body>
    </html>
  );
}
