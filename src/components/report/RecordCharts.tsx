"use client";

/**
 * Every other result a student has saved, on one screen: course units, attendance, level checks, the teacher's
 * assessments, words, writing in lessons and Pig Talk. On "My dashboard" > Progress, the teacher's page about a
 * student and, in both languages and without links, the parents' page. Reports have addresses that start with
 * "rec.", so this part and the charts part can live on one page.
 */
import { useState, type ReactNode } from "react";
import { CEFR_ORDER, attendancePct, dm, longDay, many, mean, REGISTER, REGISTER_HEX, seen, type CourseRow, type CourseUnitRow, type Presence, type Records } from "@/lib/report/types";
import { ChartCard, Facts, Go, Lines, Part, Tile } from "./bits";
import { Bars, Columns, Empty, Legend, Mark, Split } from "./charts";
import { Sheet, useReport } from "./Sheet";

const BLUE = "#2643f5";
const SOFT = "#7d92ff";
const PALE = "#cfcfd9";
const HERE: Record<Presence, [string, string]> = { present: ["Came", "Có mặt"], late: ["Late", "Đi muộn"], excused: ["Excused", "Nghỉ có phép"], absent: ["Absent", "Vắng"] };
const SCALE: Record<number, [string, string]> = { 1: ["Not yet", "Chưa đạt"], 2: ["Developing", "Đang tiến bộ"], 3: ["Met", "Đạt"], 4: ["Above", "Vượt mục tiêu"] };
const STAGE_VI: Record<string, string> = { "Lesson form": "Đánh giá buổi học", "End-of-unit form": "Đánh giá cuối bài lớn", "Mid-course assessment": "Đánh giá giữa khóa", "Review assessment": "Đánh giá ôn tập", "Final assessment": "Đánh giá cuối khóa" };
const WORDS = [["fresh", "New", "Từ mới", "#bdc9ff"], ["learning", "Learning", "Đang học", SOFT], ["mastered", "Mastered", "Đã thuộc", BLUE]] as const;

type Props = { r: Records; today: string; /** the page with every answer; left out for parents */ work?: string; you?: boolean; /** English and Vietnamese (parents) */ both?: boolean };

export default function RecordCharts({ r, today, work, you = false, both = false }: Props) {
  const { view, open, back, close } = useReport("rec.");
  const [pick, setPick] = useState((r.courses.find((c) => c.units.some((u) => u.at)) ?? r.courses[0])?.code);
  const t = (en: string, vi: string) => (both ? `${en} · ${vi}` : en);
  const day = (d: string) => (both ? `${dm(d)} · ${Number(d.slice(8))}/${Number(d.slice(5, 7))}` : dm(d));
  const course = r.courses.find((c) => c.code === pick) ?? r.courses[0];
  const here = attendancePct(r.register);
  const count = (s: Presence) => r.register.filter((x) => x.status === s).length;
  const level = r.checks.at(-1);
  const rated = r.forms.filter((f) => f.ratings.length);
  const avgOf = (f: Records["forms"][number]) => mean(f.ratings.map((x) => x.n))!;
  const moreLabel = t("Report", "Xem");
  const card = { more: moreLabel };

  const unitCols = (c: CourseRow, height: number) => (
    <Columns
      max={100} ticks={[0, 50, 100]} height={height}
      cols={c.units.map((u) => ({ key: u.slug, label: u.label, value: u.pct ?? 0, color: u.all > 0 && u.done >= u.all ? BLUE : SOFT, tip: [u.pct == null ? t("Not started", "Chưa học") : `${u.pct}%`, u.title], onOpen: () => open(`rec.unit.${u.slug}`) }))}
    />
  );
  const unitLegend = <Legend items={[[t("Finished", "Đã xong"), BLUE], [t("Started", "Đang học"), SOFT], [t("Not started", "Chưa học"), PALE]]} />;
  const register = (rows: Records["register"]) => (
    <div className="flex flex-wrap gap-1">
      {rows.map((x, i) => (
        <Mark key={x.id} tip={[HERE[x.status][both ? 1 : 0], `${day(x.at)}${x.topic ? ` · ${x.topic}` : ""}`]} onOpen={() => open(`rec.lesson.${x.id}`)} x={(i / Math.max(1, rows.length - 1)) * 100}>
          <span className="rp-fill rp-pop block h-6 w-6 rounded" style={{ background: REGISTER_HEX[x.status], animationDelay: `${i * 20}ms` }} />
        </Mark>
      ))}
    </div>
  );
  const registerSplit = <Split parts={REGISTER.map((s) => ({ key: s, name: t(...HERE[s]), n: count(s), color: REGISTER_HEX[s] }))} onOpen={(s) => open(`rec.register.${s}`)} />;
  const lessonLines = (rows: Records["register"]) => <Lines rows={[...rows].reverse().map((x) => ({ key: x.id, title: x.topic || x.cls || t("Lesson", "Buổi học"), sub: [day(x.at), x.topic ? x.cls : ""].filter(Boolean).join(" · "), value: t(...HERE[x.status]), color: REGISTER_HEX[x.status], onOpen: () => open(`rec.lesson.${x.id}`) }))} empty={t("No lessons here.", "Chưa có buổi nào.")} />;
  const levelCols = (height: number) => (
    <Columns max={6} height={height} cols={r.checks.slice(-8).map((c) => ({ key: c.id, label: day(c.at).split(" · ").at(-1), value: CEFR_ORDER.indexOf(c.level) + 1, text: c.level, color: BLUE, tip: [c.line, day(c.at)], onOpen: () => open("rec.levels") }))} />
  );
  const formBars = (rows: Records["forms"]) => <Bars max={4} rows={rows.map((f) => ({ key: f.id, label: f.title, note: dm(f.at), value: avgOf(f), text: t(...SCALE[Math.round(avgOf(f))]), color: BLUE, onOpen: () => open(`rec.form.${f.id}`) }))} />;
  const wordSplit = <Split parts={WORDS.map(([k, en, vi, color]) => ({ key: k, name: t(en, vi), n: r.words[k], color }))} onOpen={() => open("rec.words")} />;
  const go = (tab: string, label: string) => work && <Go href={`${work}${tab}`}>{label}</Go>;

  function report(): { eyebrow?: string; title: string; body: ReactNode } {
    const [kind = "", ...rest] = (view ?? "").split(".").slice(1);
    const id = rest.join(".");
    if (kind === "courses") return {
      eyebrow: t("Course work", "Học theo khóa"), title: t("Course units", "Các bài trong khóa"),
      body: r.courses.length ? <>{r.courses.map((c) => (
        <Part key={c.code} title={c.title}>
          <Facts items={[[`${c.done}/${c.total}`, t("units finished", "bài đã xong")], [c.avg == null ? "–" : `${c.avg}%`, t("average score", "điểm trung bình")], [c.test == null ? "–" : `${c.test}%`, t("end-of-course test", "bài thi cuối khóa")]]} />
          <div className="mt-4">{unitCols(c, 130)}</div>
          {unitLegend}
          {c.extras > 0 && <p className="mt-2 text-sm text-mute">{t(`${many(c.extras, "preparation or extra practice sheet")} done too.`, `Làm thêm ${c.extras} phiếu chuẩn bị bài và luyện thêm.`)}</p>}
        </Part>
      ))}</> : <Empty>{t("No course yet.", "Chưa học khóa nào.")}</Empty>,
    };
    if (kind === "unit") {
      const c = r.courses.find((x) => x.units.some((u) => u.slug === id));
      const u = c?.units.find((x) => x.slug === id);
      if (c && u) return {
        eyebrow: `${c.title} · ${/^\d/.test(u.label) ? t(`Unit ${u.label}`, `Bài ${u.label}`) : u.label}`, title: u.title,
        body: (
          <>
            <Facts items={[[u.pct == null ? "–" : `${u.pct}%`, t("best score", "điểm cao nhất")], [u.at ? `${u.done}/${u.all}` : "0", t("exercises checked", "phần đã làm")], [u.at ? dm(u.at) : "–", t("last time", "lần gần nhất")]]} />
            {u.pct != null && c.avg != null && <Bars rows={[{ key: "a", label: t("This unit", "Bài này"), value: u.pct, text: `${u.pct}%`, color: BLUE }, { key: "b", label: t("All units so far", "Các bài đã học"), value: c.avg, text: `${c.avg}%`, color: "#9a99a6" }]} />}
            <div className="flex flex-wrap gap-2">
              {work && <Go href={`/course/${u.slug.slice(0, 2)}/${u.slug}`}>{you && !u.at ? "Start this unit" : "Open the unit"}</Go>}
              {u.at && go("?tab=lessons", "See the answers")}
              <button type="button" className="btn-ghost" onClick={() => open("rec.courses")}>{t("All units", "Tất cả các bài")}</button>
            </div>
          </>
        ),
      };
    }
    if (kind === "register") {
      const s = REGISTER.find((x) => x === id);
      const classes = [...new Set(r.register.map((x) => x.cls))];
      return {
        eyebrow: t("Lessons in class", "Buổi học trên lớp"), title: s ? t(...HERE[s]) : t("Attendance", "Chuyên cần"),
        body: (
          <>
            {!s && <Facts items={[[here == null ? "–" : `${here}%`, t("came to class", "đi học")], [String(count("late")), t("times late", "lần đi muộn")], [String(count("absent")), t("absent", "buổi vắng")]]} />}
            {!s && r.register.length > 0 && registerSplit}
            {!s && classes.length > 1 && <Part title={t("Class by class", "Từng lớp")}><Bars rows={classes.map((c) => { const p = attendancePct(r.register.filter((x) => x.cls === c)); return { key: c, label: c, value: p, text: p == null ? "–" : `${p}%`, color: BLUE }; })} /></Part>}
            <Part title={t("Newest first", "Mới nhất trước")}>{lessonLines(s ? r.register.filter((x) => x.status === s) : r.register)}</Part>
          </>
        ),
      };
    }
    if (kind === "lesson") {
      const x = r.register.find((y) => y.id === id);
      if (x) return {
        eyebrow: x.cls, title: x.topic || t("Lesson", "Buổi học"),
        body: (
          <>
            <Facts items={[[t(...HERE[x.status]), t("register", "điểm danh")], [dm(x.at), both ? "day · ngày" : longDay(x.at).split(" ")[0]]]} />
            <div className="flex flex-wrap gap-2">
              {work && <Go href={`/lesson/${x.id}`}>Open the lesson page</Go>}
              <button type="button" className="btn-ghost" onClick={() => open("rec.register")}>{t("All lessons", "Tất cả buổi học")}</button>
            </div>
          </>
        ),
      };
    }
    if (kind === "levels") return {
      eyebrow: t("Level checks", "Kiểm tra trình độ"), title: level ? level.line : t("No level check yet", "Chưa kiểm tra"),
      body: !r.checks.length ? <>{you ? <><Empty>Take the free level check to see your level here.</Empty><Go href="/level-test">Check my level</Go></> : <Empty>{t("No level check yet.", "Chưa kiểm tra trình độ.")}</Empty>}</> : (
        <>
          {levelCols(150)}
          <Part title={t("Newest first", "Mới nhất trước")}><Lines rows={[...r.checks].reverse().map((c) => ({ key: c.id, title: c.line, sub: day(c.at), value: c.total ? `${c.score}/${c.total}` : undefined }))} /></Part>
          {go("?tab=level", "See the answers")}
        </>
      ),
    };
    if (kind === "forms") return {
      eyebrow: t("From the teacher", "Từ giáo viên"), title: t("Assessments", "Đánh giá"),
      body: (
        <>
          {rated.length > 0 && <Part title={t("Average rating on each form", "Mức trung bình mỗi lần đánh giá")} note={t("Not yet, Developing, Met, Above", "Chưa đạt, Đang tiến bộ, Đạt, Vượt mục tiêu")}>{formBars(rated.slice(0, 12))}</Part>}
          <Part title={t("Every form", "Tất cả")}><Lines rows={r.forms.map((f) => ({ key: f.id, title: f.title, sub: `${t(f.stage, STAGE_VI[f.stage] ?? "Đánh giá")} · ${day(f.at)}`, onOpen: () => open(`rec.form.${f.id}`) }))} empty={t("No assessments yet.", "Chưa có đánh giá nào.")} /></Part>
        </>
      ),
    };
    if (kind === "form") {
      const f = r.forms.find((x) => x.id === id);
      if (f) return {
        eyebrow: `${t(f.stage, STAGE_VI[f.stage] ?? "Đánh giá")} · ${day(f.at)}`, title: f.title,
        body: (
          <>
            {both ? (
              <Bars max={Math.max(1, f.ratings.length)} rows={[4, 3, 2, 1].map((n) => { const k = f.ratings.filter((x) => x.n === n).length; return { key: String(n), label: t(...SCALE[n]), value: k, text: String(k), color: BLUE }; })} />
            ) : f.ratings.length > 0 && <Bars max={4} rows={f.ratings.map((x, i) => ({ key: String(i), label: x.label, value: x.n, text: SCALE[x.n][0], color: BLUE }))} />}
            {both ? <p className="text-sm text-mute">The teacher&apos;s words, in both languages, are under “Strengths and next steps”.<span lang="vi" className="block">Lời nhận xét của giáo viên, bằng hai thứ tiếng, ở mục “Điểm mạnh và bước tiếp theo”.</span></p> : (
              <>
                {f.overall && <Part title="Overall"><p className="text-sm">{f.overall}</p></Part>}
                {f.next && <Part title="Next step"><p className="text-sm">{f.next}</p></Part>}
                {f.comment && <Part title="Comment"><p className="rounded-xl bg-butter-100 p-4 text-sm leading-6 whitespace-pre-wrap">{f.comment}</p></Part>}
              </>
            )}
          </>
        ),
      };
    }
    if (kind === "words") return {
      eyebrow: t("My words", "Từ vựng đã lưu"), title: t(many(r.words.total, "word"), `${r.words.total} từ`),
      body: (
        <>
          <Facts items={[[String(r.words.mastered), t("mastered", "đã thuộc")], [String(r.words.learning), t("learning", "đang học")], [String(r.words.due), t("to review today", "cần ôn hôm nay")]]} />
          {r.words.total > 0 && wordSplit}
          <Part title={t("Hardest words", "Từ hay quên nhất")} note={t("Forgotten most often in reviews.", "Những từ quên nhiều lần khi ôn.")}><Lines rows={r.words.hard.map((w) => ({ key: w.word, title: w.word, sub: w.meaning, value: t(many(w.lapses, "time"), `${w.lapses} lần`) }))} empty={t("None so far.", "Chưa có.")} /></Part>
          {you && <Go href="/student/words">{r.words.due ? "Review my words" : "Open my words"}</Go>}
        </>
      ),
    };
    if (kind === "writing") return {
      eyebrow: t("Writing in lessons", "Bài viết trong bài học"), title: t(many(r.writings.length, "piece", "pieces"), `${r.writings.length} bài viết`),
      body: (
        <>
          {r.writings.length > 0 && <Part title={t("Words in each piece, oldest to newest", "Số từ mỗi bài, từ cũ đến mới")}><Columns max={Math.max(50, ...r.writings.slice(0, 16).map((w) => w.words))} cols={r.writings.slice(0, 16).reverse().map((w) => ({ key: w.id, value: w.words, text: String(w.words), color: BLUE, tip: [t(many(w.words, "word"), `${w.words} từ`), w.title], onOpen: () => open("rec.writing") }))} /></Part>}
          <Lines rows={r.writings.map((w) => ({ key: w.id, title: w.title, sub: `${w.part} · ${day(w.at)}`, value: t(many(w.words, "word"), `${w.words} từ`), href: work ? `${work}?tab=writing#w-${w.id}` : undefined }))} empty={t("No writing in lessons yet.", "Chưa có bài viết nào.")} />
        </>
      ),
    };
    if (kind === "talks") return {
      eyebrow: "Pig Talk", title: t(many(r.talks.n, "answer"), `${r.talks.n} câu trả lời`),
      body: (
        <>
          <Facts items={[[String(r.talks.spoken), t("spoken", "câu nói")], [String(r.talks.n - r.talks.spoken), t("typed", "câu gõ")], [String(r.talks.days), t("days", "ngày")]]} />
          <p className="text-sm text-mute">{t("Short speaking practice about the news lessons.", "Luyện nói ngắn về các bài tin tức.")}</p>
          {r.talks.n > 0 && go("?tab=pig", "Read the answers")}
        </>
      ),
    };
    return { title: t("Report not found", "Không tìm thấy"), body: <Empty>{t("Close this panel and pick another one.", "Xin đóng khung này và chọn mục khác.")}</Empty> };
  }

  const shown = view ? report() : null;
  return (
    <section className="space-y-3" data-live-report="rec">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        <Tile label={t("Course units", "Bài trong khóa")} value={course ? `${course.done}/${course.total}` : "–"} sub={course?.title.replace(/( [ABC][12]) .*/, "$1") ?? t("no course yet", "chưa học khóa nào")} onOpen={() => open("rec.courses")} />
        <Tile label={t("Attendance", "Chuyên cần")} value={here == null ? "–" : `${here}%`} sub={r.register.length ? t(`${many(r.register.length, "lesson")} so far`, `${r.register.length} buổi`) : t("no register yet", "chưa điểm danh")} onOpen={() => open("rec.register")} />
        <Tile label={t("Level", "Trình độ")} value={level?.level ?? "–"} sub={level ? t(`checked ${dm(level.at)}`, "lần gần nhất") : t("not checked yet", "chưa kiểm tra")} onOpen={() => open("rec.levels")} />
        <Tile label={t("Words mastered", "Từ đã thuộc")} value={String(r.words.mastered)} sub={t(`of ${r.words.total} saved`, `trên ${r.words.total} từ`)} onOpen={() => open("rec.words")} />
        <Tile label={t("Writing in lessons", "Bài viết")} value={String(r.writings.length)} sub={t(`${r.writings.reduce((n, w) => n + w.words, 0)} words`, "số từ đã viết")} onOpen={() => open("rec.writing")} />
        <Tile label="Pig Talk" value={String(r.talks.n)} sub={r.talks.last ? t(`last ${seen(r.talks.last, today)}`, "câu đã trả lời") : t("no answers yet", "chưa chơi")} onOpen={() => open("rec.talks")} />
      </div>

      <div className="grid gap-3 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <ChartCard
          {...card} wide title={t("Course progress", "Tiến độ khóa học")} sub={t("The best score in each unit.", "Điểm cao nhất từng bài.")} onOpen={() => open("rec.courses")}
          side={r.courses.length > 1 ? (
            <div className="flex flex-wrap gap-1" role="group" aria-label={t("Which course", "Chọn khóa")}>
              {r.courses.map((c) => <button key={c.code} type="button" aria-pressed={c.code === course?.code} onClick={() => setPick(c.code)} className={`chip cursor-pointer ${c.code === course?.code ? "!bg-ink text-white" : "hover:border-ink"}`}>{c.title}</button>)}
            </div>
          ) : undefined}
        >
          {course ? <div key={course.code} className="space-y-2">{unitCols(course, 130)}{unitLegend}</div> : <Empty>{t("Course units appear here after the first one.", "Các bài của khóa sẽ hiện ở đây.")}</Empty>}
        </ChartCard>
        <ChartCard {...card} title={t("Attendance", "Chuyên cần")} sub={t("Each square is a lesson, oldest first.", "Mỗi ô là một buổi học.")} onOpen={() => open("rec.register")}>
          {r.register.length ? <div className="space-y-4">{register(r.register.slice(-30))}{registerSplit}{lessonLines(r.register.slice(-2))}</div> : <Empty>{t("The first register appears here.", "Buổi điểm danh đầu tiên sẽ hiện ở đây.")}</Empty>}
        </ChartCard>
      </div>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        <ChartCard {...card} title={t("Level checks", "Kiểm tra trình độ")} sub={t("From A1 up to C2.", "Từ A1 đến C2.")} onOpen={() => open("rec.levels")}>
          {r.checks.length ? levelCols(110) : <Empty>{t("No level check yet.", "Chưa kiểm tra trình độ.")}</Empty>}
        </ChartCard>
        <ChartCard {...card} title={t("Teacher's assessments", "Đánh giá của giáo viên")} sub={t("The average rating on the newest forms.", "Mức trung bình các lần gần đây.")} onOpen={() => open("rec.forms")}>
          {rated.length ? formBars(rated.slice(0, 3)) : <Empty>{t("No assessments yet.", "Chưa có đánh giá nào.")}</Empty>}
        </ChartCard>
        <ChartCard {...card} title={t("Words", "Từ vựng")} sub={r.words.due ? t(`${many(r.words.due, "word")} to review today.`, `Hôm nay cần ôn ${r.words.due} từ.`) : t("Saved from lessons.", "Lưu từ các bài học.")} onOpen={() => open("rec.words")} className="md:col-span-2 xl:col-span-1">
          {r.words.total ? wordSplit : <Empty>{t("No words saved yet.", "Chưa lưu từ nào.")}</Empty>}
        </ChartCard>
      </div>

      <p className="text-xs text-mute">{t("Press any number, bar or square to open its report.", "Bấm vào con số, cột hay ô bất kỳ để xem báo cáo.")}</p>
      <Sheet view={view} onBack={back} onClose={close} eyebrow={shown?.eyebrow} title={shown?.title}>{shown?.body}</Sheet>
    </section>
  );
}
