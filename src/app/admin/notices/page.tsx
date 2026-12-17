import NoticeSettings from "@/components/admin/NoticeSettings";
import { requireRole } from "@/lib/auth";
import { fmtDate } from "@/lib/format";
import { collectNotices, getNoticeConfig, KIND_LABEL, type NoticeKind } from "@/lib/notices";
import { createAdminClient } from "@/lib/supabase/server";

export const metadata = { title: "Email notices" };
export const dynamic = "force-dynamic";

type Log = { kind: NoticeKind; student_id: string; recipient: string; status: string; note: string | null; created_at: string };

export default async function NoticesPage() {
  await requireRole("admin");
  const cfg = await getNoticeConfig();
  // The list below always shows what would go out with every kind switched on, so the admin can see before switching on.
  const { items, error } = await collectNotices({ ...cfg, enabled: true });
  const ready = !error;
  const waiting = items.filter((n) => !n.skip);
  const skipped = items.filter((n) => n.skip);
  const db = createAdminClient();
  const { data: logRows } = ready ? await db.from("notify_log").select("kind, student_id, recipient, status, note, created_at").order("created_at", { ascending: false }).limit(40) : { data: [] };
  const log = (logRows ?? []) as Log[];
  const ids = [...new Set(log.map((l) => l.student_id))];
  const { data: names } = ids.length ? await db.from("profiles").select("id, full_name").in("id", ids) : { data: [] };
  const nameOf = new Map(((names ?? []) as { id: string; full_name: string }[]).map((p) => [p.id, p.full_name]));

  return (
    <>
      <div>
        <p className="eyebrow">Email notices</p>
        <h1 className="h1 mt-2">Automatic emails to students and parents</h1>
        <p className="mt-2 max-w-2xl text-mute">
          Short emails for late homework, fees and new monthly reports, so nobody has to remember to send them. Each one goes out once. Students can turn them off on their dashboard and parents on their private page.
        </p>
      </div>
      {error && <p className="rounded-2xl border-2 border-ink bg-butter-100 p-4 font-semibold">{error} Until then nothing is sent.</p>}
      <NoticeSettings initial={cfg} ready={ready} />

      <section className="card space-y-3" data-notice-waiting>
        <h2 className="h2">{cfg.enabled ? "Going out in the next hour" : "Would go out if you switch notices on"} ({waiting.length})</h2>
        {waiting.length === 0 ? (
          <p className="text-sm text-mute">Nothing right now.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-xs text-mute uppercase">
                <tr><th className="py-2 pr-3">Student</th><th className="pr-3">Notice</th><th className="pr-3">About</th><th>To</th></tr>
              </thead>
              <tbody>
                {waiting.slice(0, 60).map((n) => (
                  <tr key={`${n.kind}${n.ref}${n.studentId}${n.recipient}`} className="border-t border-line">
                    <td className="py-2 pr-3 font-semibold">{n.student}</td>
                    <td className="pr-3">{KIND_LABEL[n.kind]}</td>
                    <td className="pr-3">{n.about}</td>
                    <td>{n.recipient === "parent" ? "Parent" : "Student"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {skipped.length > 0 && (
          <details>
            <summary className="cursor-pointer text-sm font-bold">Not sent ({skipped.length}) and why</summary>
            <ul className="mt-2 space-y-1 text-sm">
              {skipped.slice(0, 80).map((n) => (
                <li key={`${n.kind}${n.ref}${n.studentId}${n.recipient}`}>
                  <b>{n.student}</b> ({n.recipient}): {KIND_LABEL[n.kind].toLowerCase()}, {n.skip}
                </li>
              ))}
            </ul>
          </details>
        )}
      </section>

      <section className="card space-y-3" data-notice-log>
        <h2 className="h2">Recently sent</h2>
        {log.length === 0 ? (
          <p className="text-sm text-mute">No notices sent yet.</p>
        ) : (
          <ul className="space-y-1 text-sm">
            {log.map((l, i) => (
              <li key={i}>
                <span className="text-mute">{fmtDate(l.created_at)}</span> · <b>{nameOf.get(l.student_id) ?? "A student"}</b> ({l.recipient}): {KIND_LABEL[l.kind]}
                {l.status === "sent" ? " ✓" : l.status === "failed" ? ` · could not send (${l.note ?? ""})` : ` · skipped (${l.note ?? ""})`}
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
