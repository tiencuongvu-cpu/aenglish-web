import { week } from "@/lib/andsat/data";
import type { Stats } from "@/lib/andsat/engine";
import { createAdminClient } from "@/lib/supabase/server";

/**
 * Who studied most steadily in the last 7 days. Call it only on a page that has already checked the class is the
 * reader's own: it reads the whole class with the service role and shows given names and two counts, nothing else.
 */
export default async function ClassBoard({ classId, me }: { classId: string; me?: string }) {
  const db = createAdminClient();
  const { data: mem } = await db.from("class_members").select("student_id").eq("class_id", classId);
  const ids = (mem ?? []).map((m) => m.student_id as string);
  if (ids.length < 2) return null;
  const [{ data: people }, { data: prog }] = await Promise.all([db.from("profiles").select("*").in("id", ids), db.from("andsat_progress").select("user_id, stats").in("user_id", ids)]);
  const st = new Map((prog ?? []).map((p) => [p.user_id as string, p.stats as Partial<Stats>]));
  const rows = ((people ?? []) as { id: string; full_name: string; points_board?: boolean; is_test?: boolean }[])
    .filter((p) => p.points_board !== false && !p.is_test)
    .map((p) => ({ id: p.id, name: p.full_name.trim().split(/\s+/).slice(-2).join(" "), ...week(st.get(p.id)) }))
    .filter((p) => p.n > 0).sort((a, b) => b.days - a.days || b.n - a.n);
  return (
    <section>
      <h2 className="h2 text-2xl">Bảng chăm học của lớp</h2>
      <p className="mt-1 text-sm text-mute">7 ngày qua, xếp theo số ngày học rồi tới số câu đã làm.</p>
      {rows.length ? (
        <ol className="card mt-4 divide-y divide-line">
          {rows.slice(0, 10).map((r, i) => <li key={r.id} className={`flex items-center gap-4 py-2.5 ${r.id === me ? "font-bold" : ""}`}><span className="w-7 font-display text-xl font-bold">{i + 1}</span><span className="flex-1">{r.name}{r.id === me ? " (bạn)" : ""}</span><span className="text-sm whitespace-nowrap">{r.days} ngày, {r.n} câu</span></li>)}
        </ol>
      ) : <p className="mt-3">Tuần này chưa ai luyện. Làm một bài là tên lên bảng.</p>}
    </section>
  );
}
