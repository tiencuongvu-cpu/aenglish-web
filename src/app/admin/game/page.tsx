import Link from "next/link";
import ConfirmButton from "@/components/ConfirmButton";
import { requireRole } from "@/lib/auth";
import { getSettings } from "@/lib/content/settings";
import { aiUsage } from "@/lib/pig/coach";
import { stageOf, vnWeek } from "@/lib/pig/engine";
import { renamePig, resetPig, setPigHidden } from "../actions";
import ActionForm from "@/components/ActionForm";

export const metadata = { title: "Pig Talk" };

type Pen = { student_id: string; pig_name: string; kg: number; talks: number; week_key: string | null; week_gain: number; streak: number; show_on_board: boolean; hidden: boolean; updated_at: string };

export default async function GameAdmin() {
  const { supabase } = await requireRole("admin");
  const [{ data, error }, { data: people }, { game }] = await Promise.all([
    supabase.from("pig_pens").select("*").order("kg", { ascending: false }),
    supabase.from("profiles").select("id, full_name").eq("role", "student"),
    getSettings(),
  ]);
  const names = new Map(((people ?? []) as { id: string; full_name: string }[]).map((p) => [p.id, p.full_name]));
  const pens = (data ?? []) as Pen[];
  const week = vnWeek();
  const usage = aiUsage();
  const ai = usage.enabled;

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Pig Talk</p>
          <h1 className="h1 mt-2">The speaking game</h1>
          <p className="mt-2 max-w-2xl text-mute">Students talk about the week&apos;s News Lessons with their pig. Good answers add kilograms; the biggest pigs appear in the Hall of Fame.</p>
        </div>
        <div className="flex gap-2">
          <Link href="/play" target="_blank" className="btn-ghost">Try the game</Link>
          <Link href="/hall-of-fame#pig-board" target="_blank" className="btn-ghost">See the board</Link>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className={`rounded-3xl border border-line p-5 ${game.enabled ? "bg-lime-100" : "bg-rose-100"}`}>
          <p className="text-xs font-bold text-mute">Game</p>
          <p className="mt-1 font-display text-2xl font-bold">{game.enabled ? "On" : "Off"}</p>
          <Link href="/admin/site#game" className="text-sm font-bold text-brand-700 underline">Change settings</Link>
        </div>
        <div className={`rounded-3xl border border-line p-5 ${ai ? "bg-lilac-100" : "bg-butter-100"}`}>
          <p className="text-xs font-bold text-mute">Who marks the answers</p>
          <p className="mt-1 font-display text-2xl font-bold">{ai ? "Free AI + built-in coach" : "Built-in coach"}</p>
          <p className="text-xs text-mute">
            {ai
              ? `Free AI (${usage.model}): ${usage.used} of ${usage.limit} answers used today. After that the free built-in coach marks the rest. Cost: 0 đ.`
              : "Free, unlimited, no AI service. To add free AI feedback, set AI_API_KEY on Hostinger (see README). Cost: 0 đ."}
          </p>
        </div>
        <div className="rounded-3xl border border-line bg-white p-5">
          <p className="text-xs font-bold text-mute">Students playing</p>
          <p className="mt-1 font-display text-2xl font-bold">{pens.length}</p>
          <p className="text-xs text-mute">Daily limit: {game.dailyLimit} answers that count</p>
        </div>
      </div>

      {error && <p className="card bg-butter-100">Run <b>supabase/migrations/003-pig-talk-and-site-settings.sql</b> in Supabase to turn on game scores (see README).</p>}

      <section className="card space-y-3">
        <h2 className="h2 text-2xl">All pigs</h2>
        <p className="text-sm text-mute">Hide a pig from the Hall of Fame if a name is not appropriate, or reset it if something went wrong. Students can also hide their own pig.</p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead>
              <tr className="border-b border-line text-left text-xs tracking-wider whitespace-nowrap text-mute uppercase [&>th]:px-2">
                <th className="py-2">Student</th>
                <th>Pig</th>
                <th className="text-right">Weight</th>
                <th className="text-right">This week</th>
                <th className="text-right">Answers</th>
                <th className="text-right">Streak</th>
                <th className="pl-4">On the board</th>
                <th />
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {pens.map((p) => (
                <tr key={p.student_id} className={`[&>td]:px-2 ${p.hidden ? "text-mute" : ""}`}>
                  <td className="py-2.5 font-semibold">
                    <Link href={`/admin/people/${p.student_id}`} className="hover:underline">{names.get(p.student_id) ?? "—"}</Link>
                  </td>
                  <td>
                    <ActionForm action={renamePig.bind(null, p.student_id)} className="flex items-center gap-1">
                      <input name="pig_name" defaultValue={p.pig_name} maxLength={24} className="w-28 rounded-lg border border-line bg-paper px-2 py-1" aria-label="Pig name" />
                      <button className="rounded-lg px-2 py-1 text-xs font-bold hover:bg-lime-300">Save</button>
                    </ActionForm>
                  </td>
                  <td className="text-right font-mono whitespace-nowrap">{Number(p.kg).toFixed(1)} kg<br /><span className="font-sans text-xs text-mute">{stageOf(Number(p.kg)).name}</span></td>
                  <td className="text-right font-mono">+{(p.week_key === week ? Number(p.week_gain) : 0).toFixed(1)}</td>
                  <td className="text-right font-mono">{p.talks}</td>
                  <td className="text-right font-mono">{p.streak}</td>
                  <td className="pl-4">
                    {p.hidden ? <span className="badge bg-rose-100 text-ink">Hidden by admin</span> : p.show_on_board ? <span className="badge bg-lime-300 text-ink">Shown</span> : <span className="badge bg-paper-2 text-ink">Student hid it</span>}
                  </td>
                  <td className="py-2.5">
                    <div className="flex justify-end gap-1.5">
                      <ActionForm action={setPigHidden.bind(null, p.student_id, !p.hidden)}><button className="btn-soft">{p.hidden ? "Show" : "Hide"}</button></ActionForm>
                      <ActionForm action={resetPig.bind(null, p.student_id)}><ConfirmButton message="Reset this pig to 3 kg and 0 answers?" className="btn-soft">Reset</ConfirmButton></ActionForm>
                    </div>
                  </td>
                </tr>
              ))}
              {!pens.length && (
                <tr><td colSpan={8} className="py-6 text-center text-mute">Nobody has played yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
