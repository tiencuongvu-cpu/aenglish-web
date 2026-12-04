import Logo from "./Logo";
import { Star } from "./ShoutoutBoard";

export default function PortalShell({
  title,
  lead,
  points,
  children,
  tone = "brand",
  formTitle,
}: {
  title: string;
  lead: string;
  points: string[];
  children: React.ReactNode;
  tone?: "brand" | "lilac" | "tang";
  formTitle?: string;
}) {
  const bg = { brand: "bg-brand-600 text-white", lilac: "bg-lilac-300 text-ink", tang: "bg-tang-500 text-ink" }[tone];
  const dark = tone === "brand";
  return (
    <main className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      <section className={`relative hidden overflow-hidden border-r-2 border-ink p-12 lg:flex lg:flex-col lg:justify-between ${bg}`}>
        <div className="relative z-10 self-start rounded-2xl bg-paper px-3 py-2">
          <Logo />
        </div>
        <div className="relative z-10 max-w-md">
          <h1 className="font-display text-[52px] leading-[1.02] font-semibold tracking-tight">{title}</h1>
          <p className={`mt-5 text-lg ${dark ? "text-white/80" : "text-ink/80"}`}>{lead}</p>
          <ul className="mt-8 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex gap-3 font-semibold">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-lime-300 text-[11px] text-ink">✓</span>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <p className={`relative z-10 text-sm ${dark ? "text-white/60" : "text-ink/60"}`}>anenglish.vn</p>
        <div className="absolute right-12 bottom-20 w-64 rotate-[3deg] rounded-md bg-butter-300 p-5 text-ink shadow-[0_18px_30px_-12px_rgba(0,0,0,0.45)]" aria-hidden="true">
          <span className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-3 bg-white/70" />
          <p className="font-hand text-2xl leading-tight">A little every week, a long way every year!</p>
          <p className="mt-2 font-hand text-lg text-tang-600">– An English</p>
        </div>
        <Star className="absolute top-28 right-16 h-14 w-14 rotate-12" />
      </section>
      <section className="flex flex-col items-center justify-center px-4 py-12 sm:px-10">
        <div className="mb-10 lg:hidden">
          <Logo />
        </div>
        <div className="mb-6 w-full max-w-md">
          <h2 className="font-display text-4xl font-semibold tracking-tight">{formTitle ?? title}</h2>
          <p className="mt-2 text-mute lg:hidden">{lead}</p>
        </div>
        {children}
      </section>
    </main>
  );
}
