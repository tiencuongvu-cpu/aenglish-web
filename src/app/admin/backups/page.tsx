import BackupButtons from "@/components/admin/BackupButtons";
import { requireRole } from "@/lib/auth";
import { listBackups } from "@/lib/ops/backup";

export const metadata = { title: "Backups", robots: { index: false } };
export const dynamic = "force-dynamic";

type Run = {
  id: string;
  started_at: string;
  finished_at: string | null;
  status: string;
  trigger: string;
  file_name: string | null;
  size_bytes: number | null;
  counts: Record<string, number> | null;
  restore_check: { ok: boolean; tables: number; rows: number; problems: string[]; checked_at: string } | null;
  error: string | null;
};

const when = (s: string | Date) => new Date(s).toLocaleString("en-GB", { timeZone: "Asia/Ho_Chi_Minh", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
const kb = (n: number) => (n > 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);

export default async function BackupsPage() {
  const { supabase } = await requireRole("admin");
  const [runsRes, disk] = await Promise.all([
    supabase.from("backup_runs").select("id, started_at, finished_at, status, trigger, file_name, size_bytes, counts, restore_check, error").order("started_at", { ascending: false }).limit(14),
    listBackups(),
  ]);
  const runs = (runsRes.data ?? []) as Run[];
  const last = runs.find((r) => r.status === "done");
  const lastCheck = runs.find((r) => r.restore_check)?.restore_check ?? null;

  return (
    <>
      <div>
        <p className="eyebrow">Safety</p>
        <h1 className="h1 mt-2">Backups</h1>
        <p className="mt-2 max-w-3xl text-sm text-mute">
          Every day the site copies the whole database (all tables, sign-in accounts and uploaded files) into one file in a private folder on the server, which nobody can open from the web. Hostinger&apos;s own daily backup copies that folder too. The newest 30 days are kept. Every Sunday the site also checks that the newest file restores. If a backup ever fails, you get an email.
        </p>
      </div>

      {runsRes.error ? (
        <p className="mt-6 rounded-2xl bg-butter-100 p-4 font-semibold">Backups are ready but not switched on yet: they need database update 019.</p>
      ) : (
        <div className="card mt-6 grid gap-4 p-5 sm:grid-cols-3">
          <div>
            <p className="eyebrow">Last backup</p>
            <p className="mt-1 font-bold">{last ? when(last.started_at) : "None yet"}</p>
            {last?.size_bytes != null && <p className="text-sm text-mute">{kb(last.size_bytes)}</p>}
          </div>
          <div>
            <p className="eyebrow">Last restore check</p>
            <p className={`mt-1 font-bold ${lastCheck ? (lastCheck.ok ? "text-emerald-700" : "text-rose-700") : ""}`}>
              {lastCheck ? (lastCheck.ok ? `Restores fine (${when(lastCheck.checked_at)})` : "Problem found") : "Not run yet"}
            </p>
            {lastCheck && !lastCheck.ok && <p className="text-sm text-rose-700">{lastCheck.problems.slice(0, 2).join("; ")}</p>}
          </div>
          <div>
            <p className="eyebrow">Files on the server</p>
            <p className="mt-1 font-bold">{disk.files.length}</p>
          </div>
        </div>
      )}

      <div className="card mt-6 p-5">
        <BackupButtons />
        <p className="mt-4 text-sm text-mute">
          Once a week, download the newest file and keep it in your own Google Drive (a private folder). Then a copy exists outside Hostinger too. The files hold every student&apos;s data, so never share them. How to restore: <code>docs/BACKUP-RESTORE.md</code> in the project.
        </p>
      </div>

      <h2 className="h2 mt-8">Backup files</h2>
      {disk.files.length === 0 ? (
        <p className="mt-2 text-sm text-mute">No files yet. The first daily backup runs a few minutes after the site starts.</p>
      ) : (
        <ul className="mt-3 divide-y divide-line rounded-2xl border-2 border-ink bg-white">
          {disk.files.map((f) => (
            <li key={f.name} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm">
              <span className="font-semibold">{when(f.mtime)}</span>
              <span className="text-mute">{kb(f.size)}</span>
              <a className="btn-soft" href={`/admin/backups/file/${f.name}`} download>
                Download
              </a>
            </li>
          ))}
        </ul>
      )}

      {runs.length > 0 && (
        <>
          <h2 className="h2 mt-8">Recent runs</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {runs.map((r) => (
              <li key={r.id} className="rounded-xl border border-line bg-white px-4 py-2">
                <span className="font-semibold">{when(r.started_at)}</span> · {r.trigger === "manual" ? "by hand" : "daily"} ·{" "}
                <span className={r.status === "done" ? "text-emerald-700" : r.status === "failed" ? "text-rose-700" : ""}>{r.status === "done" ? "done" : r.status === "failed" ? "failed" : "running"}</span>
                {r.counts && <> · {Object.entries(r.counts).reduce((a, [, n]) => a + n, 0)} rows</>}
                {r.error && <p className="mt-1 text-xs text-mute">{r.error.slice(0, 300)}</p>}
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
