import type { Metadata } from "next";
import { Patrick_Hand, Plus_Jakarta_Sans } from "next/font/google";
import AppShell from "@/components/app/AppShell";
import DemoBanner from "@/components/DemoBanner";
import NavProgress from "@/components/NavProgress";
import PigLauncher from "@/components/pig/PigLauncher";
import { getSettings } from "@/lib/content/settings";
import { Suspense } from "react";
import "./globals.css";

// Only the basic Latin files are preloaded (the site is in English); Vietnamese and other
// letters still display, their font files load only on pages that use them.
const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-jakarta",
  display: "swap",
});

// Handwriting font is only for Hall of Fame notes: don't preload it on every page.
const hand = Patrick_Hand({
  subsets: ["latin"],
  weight: "400",
  preload: false,
  variable: "--font-patrick",
  display: "swap",
});

export const viewport = { themeColor: "#ffffff" };

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://aenglish.online"),
  // iPhone and iPad: open from the home screen as an app called Aenglish
  appleWebApp: { capable: true, title: "Aenglish", statusBarStyle: "default" },
  openGraph: { siteName: "Aenglish", type: "website", locale: "en_GB" },
  twitter: { card: "summary_large_image" },
  title: { default: "Aenglish – English courses A1–C2, Academic IELTS and Grade 10 Entrance", template: "%s · Aenglish" },
  description:
    "Aenglish is an online English school from Vietnam: Core English courses from A1 to C2, Academic IELTS courses up to Band 8+ and Grade 10 Entrance English, with your own teacher. Free level check, free IELTS practice with detailed marking, and a dashboard that shows your progress.",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { game } = await getSettings();
  return (
    <html lang="en" className={`${sans.variable} ${hand.variable}`}>
      <body className="min-h-screen">
        <Suspense fallback={null}>
          <NavProgress />
        </Suspense>
        <DemoBanner />
        {children}
        <AppShell />
        {game.enabled && <PigLauncher showButton={game.launcher} />}
      </body>
    </html>
  );
}
