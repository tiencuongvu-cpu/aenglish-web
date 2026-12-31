import type { Metadata } from "next";

/** Every ADSAT page installs as the ADSAT app (its own name, icon and start page), not as Aenglish. */
export const metadata: Metadata = {
  manifest: "/andsat/app.webmanifest",
  icons: { icon: "/andsat/icon.svg", apple: "/andsat/icons/180.png" },
  appleWebApp: { capable: true, title: "ADSAT", statusBarStyle: "default" },
};

export default function AdsatRoot({ children }: { children: React.ReactNode }) {
  return children;
}
