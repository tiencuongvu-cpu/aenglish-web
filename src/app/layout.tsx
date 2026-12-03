import type { Metadata } from "next";
import { Be_Vietnam_Pro, Lexend, Patrick_Hand } from "next/font/google";
import "./globals.css";

const sans = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-be-vietnam",
  display: "swap",
});

const display = Lexend({
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700"],
  variable: "--font-lexend",
  display: "swap",
});

const hand = Patrick_Hand({
  subsets: ["latin", "vietnamese"],
  weight: "400",
  variable: "--font-patrick",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "An English – Học tiếng Anh từ tin tức mỗi tuần", template: "%s · An English" },
  description:
    "Lớp tiếng Anh theo chuẩn CEFR, bài học cập nhật từ tin tức mỗi tuần, luyện IELTS Speaking và Writing cùng giáo viên và AI.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className={`${sans.variable} ${display.variable} ${hand.variable}`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
