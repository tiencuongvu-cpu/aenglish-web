import Link from "next/link";
import type { Rec } from "@/lib/recommend";

/** "Picked for you": up to three things to study next, each with the reason it was picked. */
export default function PickedForYou({ recs }: { recs: Rec[] }) {
  if (!recs.length) return null;
  return (
    <section className="card p-6 sm:p-8" id="picked" data-picked-for-you>
      <p className="eyebrow">Picked for you</p>
      <h2 className="h2 mt-1 text-2xl">What to study next, and why</h2>
      <ul className="mt-4 grid gap-3 lg:grid-cols-3">
        {recs.map((r) => (
          <li key={r.key} className="flex flex-col rounded-2xl border border-line bg-white p-4" data-rec={r.key}>
            <p className="text-xs font-extrabold tracking-[0.08em] text-mute uppercase"><span aria-hidden="true">{r.icon}</span> {r.kind}</p>
            <p className="mt-1 font-display text-lg leading-snug font-bold">{r.title}</p>
            <p className="mt-2 text-sm font-bold text-brand-700">Why: {r.why}</p>
            <p className="mt-1 flex-1 text-sm text-ink-2">{r.intro}</p>
            <Link href={r.href} className="btn-soft mt-3 self-start">{r.cta}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
