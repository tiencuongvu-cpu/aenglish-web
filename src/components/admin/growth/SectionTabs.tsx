import Link from "next/link";

export type Tab = { href: string; label: string; icon: string; key: string; count?: number };

/** The tab row under a Growth section's header (Overview · Tasks · Calendar · …). Server component. */
export default function SectionTabs({ tabs, active }: { tabs: Tab[]; active: string }) {
  return (
    <nav aria-label="Section" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
      {tabs.map((t) => {
        const on = t.key === active;
        return (
          <Link
            key={t.key}
            href={t.href}
            aria-current={on ? "page" : undefined}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border-2 px-3.5 py-1.5 text-sm font-bold transition ${
              on ? "border-ink bg-ink text-white shadow-[3px_3px_0_var(--color-tang-500)]" : "border-ink bg-white hover:bg-butter-100"
            }`}
          >
            <span aria-hidden>{t.icon}</span>
            {t.label}
            {t.count ? <span className={`rounded-full px-1.5 text-xs ${on ? "bg-tang-500 text-ink" : "bg-rose-500 text-white"}`}>{t.count}</span> : null}
          </Link>
        );
      })}
    </nav>
  );
}
