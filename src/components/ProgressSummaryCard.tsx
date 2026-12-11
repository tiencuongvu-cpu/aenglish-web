import type { ProgressSummary } from "@/lib/progress/summary";
import { fmtDate } from "@/lib/format";

/** The short automatic summary of a student's IELTS progress (dashboard and teacher view). */
export default function ProgressSummaryCard({ summary, engine, updatedAt, you = true, children }: { summary: ProgressSummary | null; engine?: string; updatedAt?: string; you?: boolean; children?: React.ReactNode }) {
  if (!summary)
    return (
      <div className="rounded-2xl bg-paper p-4 text-sm text-ink-2">
        {you ? "Do one IELTS Writing or Speaking practice and a short summary of your strengths and next steps appears here automatically." : "No summary yet: it appears after the student's first IELTS Writing or Speaking practice."}
        {children}
      </div>
    );
  const box = (title: string, items: string[], tone: string, mark: string, extra = "") =>
    items.length > 0 && (
      <div className={`rounded-2xl p-4 ${tone} ${extra}`}>
        <p className="text-xs font-extrabold tracking-wide uppercase">{title}</p>
        <ul className="mt-2 space-y-1.5 text-sm leading-6">
          {items.map((t, i) => <li key={i} className="flex gap-2"><span aria-hidden="true">{mark}</span><span>{t}</span></li>)}
        </ul>
      </div>
    );
  return (
    <div className="space-y-3">
      <p className="text-[16px] leading-7 font-semibold">{summary.headline}</p>
      <div className="flex flex-wrap gap-2 text-sm">
        {summary.writing && <span className="chip">✍️ Writing: {summary.writing.n} · avg {summary.writing.avg?.toFixed(1) ?? "–"}{summary.writing.trend ? ` · ${summary.writing.trend > 0 ? "▲" : "▼"} ${Math.abs(summary.writing.trend)}` : ""}</span>}
        {summary.speaking && <span className="chip">🎤 Speaking: {summary.speaking.n} · avg {summary.speaking.avg?.toFixed(1) ?? "–"}{summary.speaking.trend ? ` · ${summary.speaking.trend > 0 ? "▲" : "▼"} ${Math.abs(summary.speaking.trend)}` : ""}</span>}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {box(you ? "Your strengths" : "Strengths", summary.strengths, "bg-lime-100", "✓")}
        {box(you ? "What holds you back" : "To fix", summary.weaknesses, "bg-rose-100", "!")}
        {box("Next steps", summary.next_steps, "bg-sky-100", "→", "sm:col-span-2")}
      </div>
      <p className="text-xs text-mute">{engine === "ai" ? "Written by AI" : "Worked out automatically"} from IELTS Writing and Speaking results{updatedAt ? ` · updated ${fmtDate(updatedAt)}` : ""}. Bands are practice estimates.</p>
      {children}
    </div>
  );
}
