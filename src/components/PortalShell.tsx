import Logo from "./Logo";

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
  tone?: "brand" | "ink";
  formTitle?: string;
}) {
  return (
    <main className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      <section
        className={`relative hidden overflow-hidden p-12 text-white lg:flex lg:flex-col lg:justify-between ${
          tone === "brand" ? "bg-navy" : "bg-brand-700"
        }`}
      >
        <div className="relative z-10 self-start">
          <Logo light />
        </div>
        <div className="relative z-10 max-w-md">
          <h1 className="font-display text-[44px] leading-tight font-semibold tracking-tight">{title}</h1>
          <p className="mt-4 text-lg text-white/80">{lead}</p>
          <ul className="mt-8 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex gap-3 text-white/90">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-sm bg-sun-400" />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative z-10 text-sm text-white/60">anenglish.vn</p>
        <div className="absolute right-0 bottom-0 grid grid-cols-2" aria-hidden="true">
          <span className="h-28 w-28 bg-lv-a2" />
          <span className="h-28 w-28 bg-lv-b1" />
          <span className="h-28 w-28 bg-sun-400" />
          <span className="h-28 w-28 bg-lv-c1" />
        </div>
      </section>
      <section className="flex flex-col items-center justify-center px-5 py-12 sm:px-10">
        <div className="mb-10 lg:hidden">
          <Logo />
        </div>
        <div className="mb-6 w-full max-w-md">
          <h2 className="font-display text-3xl font-semibold tracking-tight">{formTitle ?? title}</h2>
          <p className="mt-1 text-sm text-mute lg:hidden">{lead}</p>
        </div>
        {children}
      </section>
    </main>
  );
}
