import { whatsNewFor } from "@/lib/whats-new";

const fmt = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/** "What's new" on a course page: the latest changes to this course's lessons, audio and books. */
export default function WhatsNewCard({ level }: { level: string }) {
  const notes = whatsNewFor(level);
  if (!notes.length) return null;
  return (
    <section className="card" aria-labelledby="whats-new">
      <h2 id="whats-new" className="font-display text-xl font-bold">What&apos;s new in this course</h2>
      <ul className="mt-3 grid gap-2 text-[15px] text-ink-2">
        {notes.map((n) => (
          <li key={n.text} className="flex gap-3">
            <span className="shrink-0 font-semibold text-mute tabular-nums">{fmt(n.date)}</span>
            <span>{n.text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
