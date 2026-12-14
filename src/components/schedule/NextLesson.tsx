import { createClient } from "@/lib/supabase/server";

const fmt = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Ho_Chi_Minh", weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }).format(new Date(iso));

/** A student's next class lesson and their own attendance. Shows nothing until a teacher adds lessons (or before database update 015). */
export default async function NextLesson({ userId, classes }: { userId: string; classes: { id: string; name: string }[] }) {
  const supabase = await createClient();
  const nowIso = new Date().toISOString();
  const none = Promise.resolve({ data: [] as never[], error: null });
  const [{ data: next }, { data: marks }, { data: feeRows }] = await Promise.all([
    classes.length ? supabase.from("class_sessions").select("id, class_id, starts_at, minutes, topic, place").in("class_id", classes.map((c) => c.id)).gte("starts_at", nowIso).order("starts_at").limit(1) : none,
    classes.length ? supabase.from("attendance").select("status").eq("student_id", userId) : none,
    supabase.from("fee_records").select("period, amount").eq("student_id", userId).eq("status", "due").order("created_at"),
  ]);
  const s = next?.[0] as { id: string; class_id: string; starts_at: string; minutes: number; topic: string | null; place: string | null } | undefined;
  const all = (marks ?? []) as { status: string }[];
  const fees = (feeRows ?? []) as { period: string; amount: number }[];
  if (!s && !all.length && !fees.length) return null;
  const came = all.filter((m) => m.status === "present" || m.status === "late").length;
  const away = all.filter((m) => m.status === "absent").length;
  const cls = s ? classes.find((c) => c.id === s.class_id) : null;
  const isLink = s?.place && /^https?:\/\//.test(s.place);
  const feeNote = fees.length ? (
    <p className="mt-3 rounded-2xl border border-line bg-tang-100 p-4 text-sm" data-my-fees>
      <span aria-hidden="true">💵</span> <strong>Fees to pay:</strong> {fees.map((f) => `${f.period} (${f.amount.toLocaleString("vi-VN")} đ)`).join(", ")}. Ask your teacher if this looks wrong.
    </p>
  ) : null;
  if (!s && !all.length) return feeNote;
  return (
    <>
    <div className="mt-3 grid gap-3 sm:grid-cols-[2fr_1fr]" data-next-lesson>
      <div className="rounded-2xl border border-line bg-lilac-100 p-4">
        <p className="text-xs font-bold text-mute"><span aria-hidden="true">📅</span> Next class lesson{cls ? ` · ${cls.name}` : ""}</p>
        {s ? (
          <>
            <p className="mt-1 font-display text-xl font-bold">{fmt(s.starts_at)}</p>
            <p className="mt-1 text-sm text-ink-2">
              {s.minutes} minutes{s.topic ? ` · ${s.topic}` : ""}
              {s.place && !isLink && ` · ${s.place}`}
              {isLink && <> · <a href={s.place!} target="_blank" rel="noopener noreferrer" className="font-bold text-brand-600 underline">Join online</a></>}
            </p>
          </>
        ) : (
          <p className="mt-1 text-sm text-ink-2">Your teacher has not added the next lesson yet.</p>
        )}
      </div>
      <div className="rounded-2xl border border-line bg-white p-4">
        <p className="text-xs font-bold text-mute"><span aria-hidden="true">✅</span> My attendance</p>
        {all.length ? (
          <>
            <p className="mt-1 font-display text-xl font-bold">{Math.round((came / all.length) * 100)}%</p>
            <p className="mt-1 text-sm text-ink-2">{came} of {all.length} lessons{away ? ` · missed ${away}` : ""}</p>
          </>
        ) : (
          <p className="mt-1 text-sm text-ink-2">Shows here after your first lesson.</p>
        )}
      </div>
    </div>
    {feeNote}
    </>
  );
}
