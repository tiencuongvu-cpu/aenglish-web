import Link from "next/link";
import Header from "@/components/Header";
import { requireRole } from "@/lib/auth";
import { fmtDate, SKILL_LABEL, youtubeEmbed } from "@/lib/format";

export default async function StudentHome() {
  const { supabase, user, profile } = await requireRole("student");

  const { data: memberships } = await supabase
    .from("class_members")
    .select("classes(id, name, level, description)")
    .eq("student_id", user.id);
  const classes = (memberships ?? [])
    .map((m) => m.classes as unknown as { id: string; name: string; level: string; description: string } | null)
    .filter((c): c is { id: string; name: string; level: string; description: string } => !!c);
  const classIds = classes.map((c) => c.id);

  const [{ data: assignments }, { data: subs }, { data: materials }] = await Promise.all([
    classIds.length
      ? supabase.from("assignments").select("*").in("class_id", classIds).order("due_at", { ascending: true, nullsFirst: false })
      : Promise.resolve({ data: [] as never[] }),
    supabase.from("submissions").select("assignment_id, score, graded_at, submitted_at").eq("student_id", user.id),
    classIds.length
      ? supabase.from("materials").select("*").in("class_id", classIds).order("created_at", { ascending: false })
      : Promise.resolve({ data: [] as never[] }),
  ]);

  const subBy = new Map((subs ?? []).map((s) => [s.assignment_id, s]));
  const filePaths = (materials ?? []).filter((m) => m.storage_path).map((m) => m.storage_path as string);
  const signed = new Map<string, string>();
  if (filePaths.length) {
    const { data } = await supabase.storage.from("materials").createSignedUrls(filePaths, 3600);
    data?.forEach((d) => d.path && d.signedUrl && signed.set(d.path, d.signedUrl));
  }

  // Simple progress summary
  const all = assignments ?? [];
  const done = all.filter((a) => subBy.has(a.id)).length;
  const graded = all.filter((a) => subBy.get(a.id)?.score != null);
  const avg =
    graded.length > 0
      ? Math.round(
          (graded.reduce((t, a) => t + Number(subBy.get(a.id)!.score) / Number(a.max_score), 0) / graded.length) * 100,
        )
      : null;

  return (
    <>
      <Header name={profile.full_name} role="student" />
      <main className="mx-auto max-w-5xl space-y-8 px-4 py-8">
        <div>
          <h1 className="h1">Chào {profile.full_name || "bạn"}!</h1>
          <p className="text-slate-600">{classes.map((c) => `${c.name} (${c.level})`).join(" · ") || "Bạn chưa được xếp lớp."}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="card">
            <p className="text-sm text-slate-500">Bài đã nộp</p>
            <p className="text-3xl font-bold">{done}/{all.length}</p>
          </div>
          <div className="card">
            <p className="text-sm text-slate-500">Bài đã chấm</p>
            <p className="text-3xl font-bold">{graded.length}</p>
          </div>
          <div className="card">
            <p className="text-sm text-slate-500">Điểm trung bình</p>
            <p className="text-3xl font-bold">{avg == null ? "–" : `${avg}%`}</p>
          </div>
        </div>

        <section className="card space-y-3">
          <h2 className="h2">Bài tập</h2>
          <ul className="divide-y divide-slate-100">
            {all.map((a) => {
              const s = subBy.get(a.id);
              const status = s?.graded_at ? "graded" : s ? "submitted" : "todo";
              return (
                <li key={a.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
                  <Link href={`/student/assignments/${a.id}`} className="font-medium text-blue-700">{a.title}</Link>
                  <span className="flex items-center gap-2 text-sm text-slate-500">
                    {SKILL_LABEL[a.skill]} · Hạn {fmtDate(a.due_at)}
                    {status === "todo" && <span className="badge bg-amber-100 text-amber-800">Chưa làm</span>}
                    {status === "submitted" && <span className="badge bg-blue-100 text-blue-800">Đã nộp</span>}
                    {status === "graded" && (
                      <span className="badge bg-green-100 text-green-800">
                        Đã chấm{s?.score != null ? `: ${s.score}/${a.max_score}` : ""}
                      </span>
                    )}
                  </span>
                </li>
              );
            })}
            {!all.length && <li className="py-2 text-slate-600">Chưa có bài tập nào.</li>}
          </ul>
        </section>

        <section className="card space-y-4">
          <h2 className="h2">Tài liệu</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {(materials ?? []).map((m) => {
              const embed = m.kind === "video" ? youtubeEmbed(m.url) : null;
              const href = m.storage_path ? signed.get(m.storage_path) : m.url;
              return (
                <div key={m.id} className="rounded-lg border border-slate-200 p-3">
                  <p className="font-medium">{m.title}</p>
                  {embed ? (
                    <iframe
                      className="mt-2 aspect-video w-full rounded"
                      src={embed}
                      title={m.title}
                      allow="accelerometer; encrypted-media; picture-in-picture"
                      allowFullScreen
                    />
                  ) : href ? (
                    <a href={href} target="_blank" rel="noreferrer" className="text-sm text-blue-700">
                      {m.kind === "file" ? "Xem / tải về" : "Mở link"}
                    </a>
                  ) : null}
                </div>
              );
            })}
            {!materials?.length && <p className="text-slate-600">Chưa có tài liệu.</p>}
          </div>
        </section>
      </main>
    </>
  );
}
