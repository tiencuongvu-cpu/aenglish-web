import { PigFace, PlayPigButton } from "@/components/pig/PigLauncher";
import { stageOf } from "@/lib/pig/engine";
import { createClient } from "@/lib/supabase/server";

type Row = { student_id: string; display_name: string; pig_name: string; kg: number; best_kg: number; talks: number; week_gain: number; streak: number };

const MEDAL = ["bg-butter-300", "bg-paper-2", "bg-tang-100"];

async function loadBoard(): Promise<Row[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.rpc("pig_leaderboard", { lim: 50 });
    if (error || !data) return [];
    return (data as Row[]).map((r) => ({ ...r, kg: Number(r.kg), week_gain: Number(r.week_gain), best_kg: Number(r.best_kg) }));
  } catch {
    return [];
  }
}

function List({ rows, metric }: { rows: Row[]; metric: "kg" | "week" }) {
  if (!rows.length)
    return <p className="font-hand text-xl text-mute">{metric === "week" ? "No pigs fed yet this week. Be the first!" : "No pigs yet. Yours could be the first!"}</p>;
  return (
    <ol className="space-y-2">
      {rows.map((r, i) => (
        <li key={r.student_id} className={`flex items-center gap-3 rounded-2xl border border-line px-3 py-2 ${MEDAL[i] ?? "bg-white"}`}>
          <span className="w-7 text-center font-display text-xl font-bold">{i + 1}</span>
          <PigFace className="h-8 w-8 shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="truncate font-bold">
              {r.pig_name} <span className="font-normal text-mute">· {r.display_name}</span>
            </p>
            <p className="text-xs text-mute">
              {stageOf(r.kg).name} · {r.talks} answers{r.streak > 1 ? ` · ${r.streak}-day streak` : ""}
            </p>
          </div>
          <span className="font-mono text-lg font-bold tabular-nums">{metric === "kg" ? `${r.kg.toFixed(1)} kg` : `+${r.week_gain.toFixed(1)} kg`}</span>
        </li>
      ))}
    </ol>
  );
}

/** Pig Talk leaderboard for the Hall of Fame: biggest pigs ever, and who fed theirs most this week. */
export default async function PigBoard({ limit = 5, compact = false }: { limit?: number; compact?: boolean }) {
  const rows = await loadBoard();
  const heaviest = [...rows].sort((a, b) => b.kg - a.kg).slice(0, limit);
  const week = rows.filter((r) => r.week_gain > 0).sort((a, b) => b.week_gain - a.week_gain).slice(0, limit);
  return (
    <section id="pig-board" className="scroll-mt-24 rounded-3xl border border-line bg-white p-6 shadow-[0_2px_4px_rgba(18,17,23,0.04),0_16px_40px_-20px_rgba(18,17,23,0.28)] sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Pig Talk</p>
          <h2 className={`mt-2 font-hand ${compact ? "text-4xl" : "text-5xl"}`}>The Pig Pen Champions</h2>
          <p className="mt-2 max-w-xl text-ink-2">Students talk about the news with their pig. Every good answer adds kilograms. Here are the biggest pigs on the farm.</p>
        </div>
        <PlayPigButton className="btn btn-accent">
          <PigFace className="h-6 w-6" /> Play Pig Talk
        </PlayPigButton>
      </div>
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div>
          <h3 className="mb-3 font-display text-xl font-bold">🏆 This week&apos;s top feeders</h3>
          <List rows={week} metric="week" />
        </div>
        <div>
          <h3 className="mb-3 font-display text-xl font-bold">🐷 Heaviest pigs of all time</h3>
          <List rows={heaviest} metric="kg" />
        </div>
      </div>
      <p className="mt-6 text-xs text-mute">Only students who chose &quot;Show my pig in the Hall of Fame&quot; appear here, with their given name. The week starts on Monday.</p>
    </section>
  );
}
