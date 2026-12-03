import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "An English",
  description: "Học tiếng Anh theo chuẩn CEFR, cập nhật từ tin tức mỗi tuần.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">{children}</body>
    </html>
  );
}
