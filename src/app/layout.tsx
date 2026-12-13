import type { Metadata } from "next";
import { Patrick_Hand, Plus_Jakarta_Sans } from "next/font/google";
import DemoBanner from "@/components/DemoBanner";
import PigLauncher from "@/components/pig/PigLauncher";
import SpeedReport from "@/components/SpeedReport";
import { getSettings } from "@/lib/content/settings";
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
  openGraph: { siteName: "Aenglish", type: "website", locale: "en_GB" },
  title: { default: "Aenglish – Learn English from the news, every week", template: "%s · Aenglish" },
  description:
    "CEFR-aligned English classes from A1 to C2 built around real stories and IELTS themes. Two lessons a week with IELTS Academic practice, teacher feedback on your speaking and writing, and a dashboard that shows your progress.",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { game } = await getSettings();
  return (
    <html lang="en" className={`${sans.variable} ${hand.variable}`}>
      <body className="min-h-screen">
        <DemoBanner />
        {children}
        {game.enabled && <PigLauncher showButton={game.launcher} />}
        <SpeedReport />
      </body>
    </html>
  );
}
