import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "咫尺乾坤 - 苏州园林可视化",
  description: "AI+信息可视化设计作品",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}