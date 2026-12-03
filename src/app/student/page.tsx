import Link from "next/link";
import AppHeader from "@/components/AppHeader";
import { requireRole } from "@/lib/auth";
import JoinClassForm from "@/components/JoinClassForm";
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

  // Strengths and weaknesses: average % per skill
  const bySkill = new Map<string, number[]>();
  for (const a of graded) {
    const pct = (Number(subBy.get(a.id)!.score) / Number(a.max_score)) * 100;
    bySkill.set(a.skill, [...(bySkill.get(a.skill) ?? []), pct]);
  }
  const skills = [...bySkill.entries()]
    .map(([skill, v]) => ({ skill, pct: Math.round(v.reduce((x, y) => x + y, 0) / v.length) }))
    .sort((a, b) => b.pct - a.pct);
  const todo = all.filter((a) => !subBy.has(a.id)).length;

  return (
    <>
      <AppHeader name={profile.full_name} role={profile.role} />
      <main className="container-x space-y-8 py-10">
        <div className="flex flex-col gap-6 relative overflow-hidden rounded-3xl bg-brand-600 p-8 text-white shadow-lg shadow-brand-600/20 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium text-brand-100">Xin chào</p>
            <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{profile.full_name || "bạn"}</h1>
            <p className="mt-2 text-brand-100">
              {classes.length ? classes.map((c) => `${c.name} (${c.level})`).join(" · ") : "Bạn chưa vào lớp nào. Nhập mã lớp để bắt đầu."}
            </p>
            {todo > 0 && <p className="mt-3 inline-flex rounded-full bg-sun-400 px-3 py-1 text-sm font-bold text-navy">Còn {todo} bài cần làm</p>}
          </div>
          <div className="w-full rounded-2xl bg-white p-4 text-ink md:w-80">
            <JoinClassForm />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="card">
            <p className="text-sm text-mute">Bài đã nộp</p>
            <p className="mt-1 text-3xl font-bold">{done}<span className="text-lg text-mute">/{all.length}</span></p>
            <div className="mt-3 h-2 rounded-full bg-paper">
              <div className="h-2 rounded-full bg-brand-500" style={{ width: `${all.length ? (done / all.length) * 100 : 0}%` }} />
            </div>
          </div>
          <div className="card">
            <p className="text-sm text-mute">Bài đã chấm</p>
            <p className="mt-1 text-3xl font-bold">{graded.length}</p>
          </div>
          <div className="card">
            <p className="text-sm text-mute">Điểm trung bình</p>
            <p className="mt-1 text-3xl font-bold text-brand-600">{avg == null ? "–" : `${avg}%`}</p>
          </div>
        </div>

        {skills.length > 0 && (
          <section className="card space-y-4">
            <div>
              <h2 className="h2">Điểm mạnh và điểm cần cải thiện</h2>
              <p className="text-sm text-mute">Tính từ các bài đã được chấm, theo từng kỹ năng.</p>
            </div>
            <ul className="space-y-3">
              {skills.map((k, i) => (
                <li key={k.skill} className="grid grid-cols-[7rem_1fr_3rem] items-center gap-3 text-sm">
                  <span className="font-medium">{SKILL_LABEL[k.skill] ?? k.skill}</span>
                  <div className="h-2.5 rounded-full bg-paper">
                    <div
                      className={`h-2.5 rounded-full ${i === 0 && skills.length > 1 ? "bg-lv-a2" : i === skills.length - 1 && skills.length > 1 ? "bg-coral-500" : "bg-brand-500"}`}
                      style={{ width: `${k.pct}%` }}
                    />
                  </div>
                  <span className="text-right font-semibold">{k.pct}%</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="card space-y-3">
          <h2 className="h2">Bài tập</h2>
          <ul className="divide-y divide-line">
            {all.map((a) => {
              const s = subBy.get(a.id);
              const status = s?.graded_at ? "graded" : s ? "submitted" : "todo";
              return (
                <li key={a.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
                  <Link href={`/student/assignments/${a.id}`} className="font-medium text-brand-600 hover:text-brand-700">{a.title}</Link>
                  <span className="flex items-center gap-2 text-sm text-mute">
                    {SKILL_LABEL[a.skill]} · Hạn {fmtDate(a.due_at)}
                    {status === "todo" && <span className="badge bg-amber-100 text-amber-800">Chưa làm</span>}
                    {status === "submitted" && <span className="badge bg-brand-100 text-brand-700">Đã nộp</span>}
                    {status === "graded" && (
                      <span className="badge bg-green-100 text-green-800">
                        Đã chấm{s?.score != null ? `: ${s.score}/${a.max_score}` : ""}
                      </span>
                    )}
                  </span>
                </li>
              );
            })}
            {!all.length && <li className="py-2 text-mute">Chưa có bài tập nào.</li>}
          </ul>
        </section>

        <section className="card space-y-4">
          <h2 className="h2">Tài liệu</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {(materials ?? []).map((m) => {
              const embed = m.kind === "video" ? youtubeEmbed(m.url) : null;
              const href = m.storage_path ? signed.get(m.storage_path) : m.url;
              return (
                <div key={m.id} className="rounded-lg border border-line p-3">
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
                    <a href={href} target="_blank" rel="noreferrer" className="text-sm text-brand-600 hover:text-brand-700">
                      {m.kind === "file" ? "Xem / tải về" : "Mở link"}
                    </a>
                  ) : null}
                </div>
              );
            })}
            {!materials?.length && <p className="text-mute">Chưa có tài liệu.</p>}
          </div>
        </section>
      </main>
    </>
  );
}
