import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DuLichAI - Khám Phá Việt Nam Thông Minh",
  description: "Hệ thống gợi ý du lịch thông minh giúp bạn khám phá Việt Nam với AI. Tìm kiếm điểm đến, khách sạn, nhà hàng và lên kế hoạch du lịch hoàn hảo.",
  keywords: ["du lịch", "việt nam", "AI", "gợi ý du lịch", "khách sạn", "nhà hàng"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
