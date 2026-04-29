import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SLJT - 杀戮尖塔流派打法偏好测试",
  description: "总觉得这把差点赢？可能只是打法不对。34 道题，帮你找回顺手的流派，看看到底适合怎么打。",
  keywords: ["SLJT", "杀戮尖塔", "流派测试", "打法偏好", "卡组构筑", "StS"],
  icons: { icon: "/icon.svg", shortcut: "/icon.svg", apple: "/icon.svg" },
  openGraph: {
    title: "SLJT - 杀戮尖塔流派打法偏好测试",
    description: "34 道题，帮你找回顺手的流派，看看到底适合怎么打。",
    type: "website",
    url: "https://cbti.codefather.cn",
  },
  metadataBase: new URL("https://cbti.codefather.cn"),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" className="antialiased">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
