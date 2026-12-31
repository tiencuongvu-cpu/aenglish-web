export const metadata = { title: { default: "ADSAT", template: "%s · ADSAT" }, robots: { index: false } };

/** Signed-in ADSAT pages: Vietnamese, each page checks the role itself. */
export default function AdsatLayout({ children }: { children: React.ReactNode }) {
  return <div lang="vi">{children}</div>;
}
