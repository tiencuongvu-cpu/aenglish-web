import Logo from "./Logo";

export default function PortalShell({
  title,
  lead,
  points,
  children,
  tone = "brand",
}: {
  title: string;
  lead: string;
  points: string[];
  children: React.ReactNode;
  tone?: "brand" | "ink";
}) {
  return (
    <main className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      <section
        className={`relative hidden overflow-hidden p-12 text-white lg:flex lg:flex-col lg:justify-between ${
          tone === "brand" ? "bg-brand-600" : "bg-brand-900"
        }`}
      >
        <div className="relative z-10 rounded-xl bg-white/95 px-3 py-2 self-start">
          <Logo />
        </div>
        <div className="relative z-10 max-w-md">
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight">{title}</h1>
          <p className="mt-4 text-lg text-white/80">{lead}</p>
          <ul className="mt-8 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex gap-3 text-white/90">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-coral-500" />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative z-10 text-sm text-white/60">anenglish.vn</p>
        <svg className="absolute -right-24 -bottom-24 h-[420px] w-[420px] opacity-20" viewBox="0 0 200 200" aria-hidden="true">
          <circle cx="100" cy="100" r="98" fill="none" stroke="white" strokeWidth="2" />
          <circle cx="100" cy="100" r="70" fill="none" stroke="white" strokeWidth="2" />
          <circle cx="100" cy="100" r="42" fill="none" stroke="white" strokeWidth="2" />
          <circle cx="100" cy="100" r="14" fill="white" />
        </svg>
      </section>
      <section className="flex flex-col items-center justify-center px-5 py-12 sm:px-10">
        <div className="mb-10 lg:hidden">
          <Logo />
        </div>
        <div className="mb-6 w-full max-w-md">
          <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
          <p className="mt-1 text-sm text-mute lg:hidden">{lead}</p>
        </div>
        {children}
      </section>
    </main>
  );
}
