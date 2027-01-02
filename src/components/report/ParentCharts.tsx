"use client";

/**
 * The live dashboard on the parents' page: the same charts as the student's, in English and Vietnamese.
 * Parents have no account, so reports open here and never link to pages that need one.
 */
import { useMemo } from "react";
import { addDays, CRITERIA, critAverages, dm, IELTS_SKILLS, lowest, many, meanPct, mondayOf, SKILL_HEX, SKILL_NAME, STATE_HEX, STATE_NAME, STATES, type Attempt, type Skill, type StudentReport, type TaskRow, type TaskState } from "@/lib/report/types";
import { ChartCard, Facts, Lines, Part, Tile, type Line } from "./bits";
import { Bars, Calendar, Columns, DotLine, Empty, Legend, Split } from "./charts";
import { Sheet, useReport } from "./Sheet";

const WEEKS = 13;
const BLUE = "#2643f5";
const b1 = (n: number) => n.toFixed(1);
const SKILL_VI: Record<Skill, string> = { listening: "Nghe", reading: "Đọc", writing: "Viết", speaking: "Nói" };
const STATE_VI: Record<TaskState, string> = { marked: "Đã chấm", waiting: "Chờ giáo viên chấm", missing: "Chưa nộp", todo: "Chưa đến hạn" };
const CRIT_VI: Record<"writing" | "speaking", string[]> = { writing: ["Trả lời đúng đề", "Mạch lạc", "Từ vựng", "Ngữ pháp"], speaking: ["Độ trôi chảy", "Từ vựng", "Ngữ pháp", "Phát âm"] };
const KIND: Record<string, string> = { lesson: "Lessons · Bài học", writing: "IELTS Writing · Viết", speaking: "IELTS Speaking · Nói", pig: "Pig Talk · Trò chơi nói", review: "Word review · Ôn từ", game: "Word game · Trò chơi từ", level: "Level check · Kiểm tra trình độ" };
const DAY_VI = ["Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy", "Chủ Nhật"];
const DAY_EN = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const place = (day: string) => Math.round((Date.parse(`${day}T00:00:00Z`) - Date.parse(`${mondayOf(day)}T00:00:00Z`)) / 86_400_000);
const dVi = (day: string) => `${Number(day.slice(8))}/${Number(day.slice(5, 7))}`;
const bi = (en: string, vi: string) => `${en} · ${vi}`;
const skill = (s: Skill) => bi(SKILL_NAME[s], SKILL_VI[s]);
const state = (s: TaskState) => bi(STATE_NAME[s], STATE_VI[s]);
const longBi = (day: string) => `${DAY_EN[place(day)]} ${dm(day)} · ${DAY_VI[place(day)]} ${dVi(day)}`;

export type Month = { days: number; handedIn: number; set: number; missing: number };

export default function ParentCharts({ r, month }: { r: StudentReport; month: Month }) {
  const { view, open, back, close } = useReport();
  const d = useMemo(() => {
    const first = addDays(mondayOf(r.today), -(WEEKS - 1) * 7);
    const days = Array.from({ length: WEEKS * 7 }, (_, i) => {
      const day = addDays(first, i);
      const monthStart = i % 7 === 0 && (i === 0 ? day.slice(8) < "22" : day.slice(5, 7) !== addDays(day, -7).slice(5, 7));
      return { day, n: r.log[day]?.length ?? 0, month: monthStart ? `${dm(day).split(" ")[1]} · T${Number(day.slice(5, 7))}` : null };
    });
    const weeks = Array.from({ length: 8 }, (_, i) => addDays(mondayOf(r.today), (i - 7) * 7)).map((monday) => ({ monday, n: Array.from({ length: 7 }, (_, k) => (r.log[addDays(monday, k)]?.length ? 1 : 0) as number).reduce((a, b) => a + b, 0) }));
    const marked = r.tasks.filter((t): t is TaskRow & { pct: number } => t.pct != null);
    return {
      days, weeks, marked,
      avg: meanPct(marked.map((t) => t.pct)),
      bySkill: Object.fromEntries(IELTS_SKILLS.map((s) => [s, r.attempts.filter((a) => a.skill === s)])) as Record<Skill, Attempt[]>,
      states: Object.fromEntries(STATES.map((s) => [s, r.tasks.filter((t) => t.state === s)])) as Record<TaskState, TaskRow[]>,
    };
  }, [r]);

  const taskLine = (t: TaskRow): Line => ({ key: t.id, title: t.title, color: STATE_HEX[t.state], sub: [skill(t.skill), state(t.state), t.late ? bi("late", "nộp muộn") : ""].filter(Boolean).join(" · "), value: t.pct == null ? undefined : `${t.pct}%`, onOpen: () => open(`task.${t.id}`) });
  const markCols = (rows: (TaskRow & { pct: number })[]) => rows.map((t) => ({ key: t.id, value: t.pct, color: SKILL_HEX[t.skill], tip: [`${t.pct}%`, t.title] as [string, string], onOpen: () => open(`task.${t.id}`) }));
  const marks = (n: number, height: number) => (
    <>
      <Columns max={100} ticks={[0, 50, 100]} height={height} guide={{ at: d.avg!, name: `Average · Trung bình ${d.avg}%` }} cols={markCols(d.marked.slice(-n))} />
      <Legend items={IELTS_SKILLS.filter((s) => d.marked.slice(-n).some((t) => t.skill === s)).map((s) => [skill(s), SKILL_HEX[s]])} />
    </>
  );
  const skillBars = <Bars rows={IELTS_SKILLS.map((s) => { const v = meanPct(d.marked.filter((t) => t.skill === s).map((t) => t.pct)); return { key: s, label: skill(s), value: v, text: v == null ? "–" : `${v}%`, color: SKILL_HEX[s] }; })} />;
  const stand = <Split parts={STATES.map((s) => ({ key: s, name: state(s), n: d.states[s].length, color: STATE_HEX[s] }))} onOpen={(k) => open(`tasks.${k}`)} />;
  const band = (s: Skill, height?: number) => <DotLine min={3} max={9} ticks={[3, 5, 7, 9]} color={SKILL_HEX[s]} height={height} points={d.bySkill[s].slice(-8).map((a) => ({ key: a.id, value: a.band, tip: [`Band ${b1(a.band)}`, `${a.label} · ${dVi(a.at)}`], onOpen: () => open(`skill.${s}`) }))} />;
  const practised = IELTS_SKILLS.filter((s) => d.bySkill[s].length);

  function report(): { eyebrow?: string; title: string; body: React.ReactNode } {
    const [kind, ...rest] = (view ?? "").split(".");
    const id = rest.join(".");
    if (kind === "study") {
      const kinds = new Map<string, number>();
      for (const items of Object.values(r.log)) for (const x of items) kinds.set(x.kind, (kinds.get(x.kind) ?? 0) + 1);
      const rows = [...kinds].sort((a, b) => b[1] - a[1]);
      return {
        eyebrow: "The last 13 weeks · 13 tuần gần đây", title: "Study days · Ngày học",
        body: (
          <>
            <Facts items={[[String(r.stats.streak), bi("days in a row", "ngày liên tục")], [String(r.stats.best), bi("best run", "dài nhất")], [`${r.stats.activeDays30}/30`, bi("days studied", "ngày có học")]]} />
            <Part title="Days studied each week · Số ngày học mỗi tuần">
              <Columns max={7} cols={d.weeks.map((w, i) => ({ key: w.monday, label: dVi(w.monday), value: w.n, text: String(w.n), color: i === 7 ? BLUE : "#7d92ff", tip: [`${many(w.n, "day")} · ${w.n} ngày`, `${dm(w.monday)} · tuần từ ${dVi(w.monday)}`], onOpen: () => open(`week.${w.monday}`) }))} />
            </Part>
            <Part title="What was studied · Đã học những gì">{rows.length ? <Bars max={rows[0][1]} rows={rows.map(([k, n]) => ({ key: k, label: KIND[k] ?? "Practice · Luyện tập", value: n, text: String(n), color: BLUE }))} /> : <Empty>Nothing saved yet. · Chưa có bài nào.</Empty>}</Part>
          </>
        ),
      };
    }
    if (kind === "week" || kind === "day") {
      const days = kind === "day" ? [id] : Array.from({ length: 7 }, (_, k) => addDays(id, k));
      const items = days.flatMap((x) => (r.log[x] ?? []).map((i) => ({ ...i, day: x })));
      return {
        eyebrow: kind === "day" ? undefined : "Week · Tuần", title: kind === "day" ? longBi(id) : `${dm(id)} to ${dm(days[6])} · ${dVi(id)} đến ${dVi(days[6])}`,
        body: (
          <>
            <Facts items={[[String(items.length), bi("things studied", "bài đã học")], ...(kind === "week" ? ([[`${new Set(items.map((x) => x.day)).size}/7`, bi("days", "ngày")]] as [string, string][]) : [])]} />
            <Lines rows={items.map((x, i) => ({ key: String(i), title: x.label, sub: [KIND[x.kind] ?? "Practice · Luyện tập", kind === "week" ? longBi(x.day) : ""].filter(Boolean).join(" · ") }))} empty="No study saved. · Không có bài học nào được lưu." />
          </>
        ),
      };
    }
    if (kind === "marks") return {
      eyebrow: "Class work · Bài tập lớp", title: d.avg == null ? "Marks · Điểm" : `Average mark ${d.avg}% · Điểm trung bình ${d.avg}%`,
      body: d.avg == null ? <Empty>No marked tasks yet. · Chưa có bài nào được chấm.</Empty> : (
        <>
          <Part title="Every marked task, oldest to newest · Các bài đã chấm, từ cũ đến mới">{marks(20, 170)}</Part>
          <Part title="By skill · Theo kỹ năng">{skillBars}</Part>
          <Part title="Newest first · Mới nhất trước"><Lines rows={[...d.marked].reverse().map(taskLine)} /></Part>
        </>
      ),
    };
    if (kind === "tasks") {
      const s = STATES.find((x) => x === id);
      return {
        eyebrow: "Class work · Bài tập lớp", title: s ? state(s) : "All tasks · Tất cả bài tập",
        body: <>{!s && r.tasks.length > 0 && stand}<Lines rows={[...(s ? d.states[s] : r.tasks)].reverse().map(taskLine)} empty="No tasks here. · Không có bài nào." /></>,
      };
    }
    if (kind === "task") {
      const t = r.tasks.find((x) => x.id === id);
      if (t) {
        const avg = meanPct(d.marked.filter((x) => x.skill === t.skill && x.id !== t.id).map((x) => x.pct));
        return {
          eyebrow: [t.cls, skill(t.skill)].filter(Boolean).join(" · "), title: t.title,
          body: (
            <>
              <Facts items={[[t.score != null ? `${t.score}/${t.max}` : "–", state(t.state)], [t.at ? dVi(t.at) : "–", t.late ? bi("handed in, late", "nộp muộn") : bi("handed in", "ngày nộp")], [t.due ? dVi(t.due) : "–", bi("deadline", "hạn nộp")]]} />
              {t.pct != null && <Bars rows={[{ key: "a", label: "This task · Bài này", value: t.pct, text: `${t.pct}%`, color: SKILL_HEX[t.skill] }, ...(avg != null ? [{ key: "b", label: `Other ${SKILL_NAME[t.skill]} tasks · Các bài ${SKILL_VI[t.skill]} khác`, value: avg, text: `${avg}%`, color: "#9a99a6" }] : [])]} />}
            </>
          ),
        };
      }
    }
    if (kind === "ielts" || (kind === "skill" && id in SKILL_NAME)) {
      const list = kind === "ielts" ? practised : [id as Skill];
      const s = kind === "skill" ? (id as Skill) : null;
      const names = s === "writing" || s === "speaking" ? s : null;
      const crits = names ? critAverages(d.bySkill[names].map((a) => a.crits)) : null;
      const low = crits ? lowest(crits) : -1;
      const rows = (s ? d.bySkill[s] : r.attempts).slice(-20).reverse();
      return {
        eyebrow: "IELTS", title: s ? skill(s) : "IELTS practice · Luyện IELTS",
        body: (
          <>
            {list.map((x) => <Part key={x} title={`${skill(x)}: Band ${d.bySkill[x].length ? b1(d.bySkill[x].at(-1)!.band) : "–"}`}>{d.bySkill[x].length ? band(x, 130) : <Empty>Nothing marked yet. · Chưa có bài nào được chấm.</Empty>}</Part>)}
            {crits && names && <Part title="What makes the band · Điểm từng tiêu chí"><Bars max={9} rows={crits.map((c, i) => ({ key: String(i), label: bi(CRITERIA[names][i][0], CRIT_VI[names][i]), value: c, text: b1(c), note: i === low ? "lowest · thấp nhất" : undefined, color: SKILL_HEX[names] }))} /></Part>}
            <Part title="Newest first · Mới nhất trước"><Lines rows={rows.map((a) => ({ key: a.id, title: a.label, color: SKILL_HEX[a.skill], sub: `${skill(a.skill)} · ${dVi(a.at)}`, value: b1(a.band) }))} empty="Nothing yet. · Chưa có bài nào." /></Part>
            <p className="text-sm text-mute">Practice bands are estimates, not official IELTS results.<span lang="vi" className="block">Điểm luyện tập chỉ là ước lượng, không phải kết quả IELTS chính thức.</span></p>
          </>
        ),
      };
    }
    return { title: "Report not found · Không tìm thấy", body: <Empty>Please close this panel and pick another one. · Xin đóng khung này và chọn mục khác.</Empty> };
  }

  const shown = view ? report() : null;
  const best = practised.length ? Math.max(...practised.map((s) => d.bySkill[s].at(-1)!.band)) : null;
  return (
    <section className="space-y-3" data-live-report>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4" data-parent-glance>
        <Tile label="Days studied · Số ngày học" value={String(month.days)} sub="this month · trong tháng này" onOpen={() => open("study")} />
        <Tile label="Homework handed in · Bài đã nộp" value={month.set ? `${month.handedIn}/${month.set}` : String(month.handedIn)} sub={month.missing ? `${month.missing} missing · thiếu ${month.missing} bài` : "this month · trong tháng này"} onOpen={() => open(d.states.missing.length ? "tasks.missing" : "tasks")} />
        <Tile label="Average mark · Điểm trung bình" value={d.avg == null ? "–" : `${d.avg}%`} sub={`${many(d.marked.length, "marked task")} · ${d.marked.length} bài đã chấm`} onOpen={() => open("marks")} />
        <Tile label="IELTS practice · Luyện IELTS" value={best == null ? "–" : `Band ${b1(best)}`} sub={best == null ? "not started yet · chưa luyện" : "best skill now · kỹ năng cao nhất"} onOpen={() => open("ielts")} />
      </div>
      <div className={`grid gap-3 md:grid-cols-2 ${r.tasks.length ? "xl:grid-cols-[1fr_1.15fr_1fr]" : ""}`}>
        <ChartCard title="Study days" sub="Ngày học: 13 tuần gần đây, màu càng đậm là học càng nhiều" more="Open · Xem" onOpen={() => open("study")}>
          <Calendar days={d.days} today={r.today} top={4} weekdays={["Mon·T2", "", "Wed·T4", "", "Fri·T6", "", "Sun·CN"]} less="Less · Ít" more="More · Nhiều" tip={(day, n) => [n ? `${many(n, "activity", "activities")} · ${n} bài` : "No study · Không học", longBi(day)]} onOpen={(day) => open(`day.${day}`)} />
        </ChartCard>
        {r.tasks.length > 0 && (
          <ChartCard title="Marks" sub="Điểm bài tập lớp, từ cũ đến mới" more="Open · Xem" onOpen={() => open("marks")}>
            {d.marked.length ? marks(12, 128) : <Empty>The first marked task appears here. · Điểm bài đầu tiên sẽ hiện ở đây.</Empty>}
          </ChartCard>
        )}
        {r.tasks.length > 0 && <ChartCard title="Skills" sub="Điểm trung bình từng kỹ năng" more="Open · Xem" onOpen={() => open("marks")}>{skillBars}</ChartCard>}
      </div>
      <div className={`grid gap-3 ${r.tasks.length ? "lg:grid-cols-[1fr_2.1fr]" : ""}`}>
        {r.tasks.length > 0 && <ChartCard title="Homework" sub="Bài tập đang ở đâu" more="Open · Xem" onOpen={() => open("tasks")}>{stand}</ChartCard>}
        <ChartCard title="IELTS bands" sub="Band IELTS khi luyện tập (ước lượng)" more="Open · Xem" onOpen={() => open("ielts")}>
          {practised.length ? (
            <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2 xl:grid-cols-4">
              {IELTS_SKILLS.map((s) => (
                <div key={s} className="min-w-0">
                  <button type="button" onClick={() => open(`skill.${s}`)} className="rp-mark mb-1.5 flex w-full items-baseline justify-between gap-2 text-left text-sm font-bold hover:underline">{skill(s)}<span className="font-display text-xl leading-6 font-extrabold">{d.bySkill[s].length ? b1(d.bySkill[s].at(-1)!.band) : "–"}</span></button>
                  {d.bySkill[s].length ? band(s, 84) : <p className="flex h-[84px] items-center justify-center rounded-xl bg-paper-2 text-center text-xs text-mute">Nothing yet<br />Chưa có bài</p>}
                </div>
              ))}
            </div>
          ) : <Empty>No IELTS practice yet. · Chưa luyện IELTS.</Empty>}
        </ChartCard>
      </div>
      <p className="text-xs text-mute">Press any number, bar, dot or day to open its report. · Bấm vào con số, cột, chấm hay ngày bất kỳ để xem báo cáo.</p>
      <Sheet view={view} onBack={back} onClose={close} eyebrow={shown?.eyebrow} title={shown?.title}>{shown?.body}</Sheet>
    </section>
  );
}
