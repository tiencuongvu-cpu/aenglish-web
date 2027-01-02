"use client";

import { useState } from "react";
import type { VState } from "@/app/andsat/actions";
import VForm from "./VForm";

type Props = {
  action: (prev: VState, f: FormData) => Promise<VState>;
  courseName: string;
  weeks: { t: string; goal: string; parts: string }[];
  nextWeek: number;
  skills: { domain: string; list: { id: string; name: string; vi: string }[] }[];
  tests: { value: string; label: string }[];
  weak: string[];
  /** Skills already chosen, when the teacher comes from a report. */
  preset?: string[];
  books: { id: string; name: string; chapters: { value: string; name: string }[] }[];
};
const MODES = [["week", "Theo tuần của khóa"], ["skills", "Theo kỹ năng"], ["test", "Đề thi và module dài"], ["own", "Bài tự ra"]] as const;

/** Set ADSAT work for a class: a week of its course, a set on chosen skills, or a test. */
export default function AssignForm({ action, courseName, weeks, nextWeek, skills, tests, weak, books, preset = [] }: Props) {
  const [mode, setMode] = useState<(typeof MODES)[number][0]>(preset.length ? "skills" : "week");
  const [week, setWeek] = useState(nextWeek);
  const [picked, setPicked] = useState<string[]>(preset);
  const toggle = (s: string) => setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));
  return (
    <VForm action={action} label="Giao bài" busyLabel="Đang giao…" reset={false} button="btn btn-accent">
      <input type="hidden" name="mode" value={mode} />
      <div className="flex flex-wrap gap-2" role="group" aria-label="Cách giao">
        {MODES.map(([v, l]) => (
          <button key={v} type="button" aria-pressed={mode === v} onClick={() => setMode(v)} className={`chip min-h-10 cursor-pointer px-4 ${mode === v ? "border-ink bg-ink text-white" : ""}`}>{l}</button>
        ))}
      </div>
      {mode === "week" && (
        <div>
          <label className="label" htmlFor="as-week">Tuần trong khóa {courseName}</label>
          <select id="as-week" name="week" className="input" value={week} onChange={(e) => setWeek(Number(e.target.value))}>
            {weeks.map((w, i) => <option key={w.t} value={i}>{w.t}</option>)}
          </select>
          <p className="mt-2 text-sm"><b>{weeks[week].goal}.</b> {weeks[week].parts}</p>
        </div>
      )}
      {mode === "skills" && (
        <div className="space-y-4">
          {weak.length > 0 && <button type="button" className="btn-soft" onClick={() => setPicked(weak)}>Chọn {weak.length} kỹ năng lớp yếu nhất</button>}
          <div className="grid gap-4 sm:grid-cols-2">
            {skills.map((d) => (
              <fieldset key={d.domain} className="rounded-2xl border border-line p-4">
                <legend className="px-1 text-sm font-bold">{d.domain}</legend>
                {d.list.map((s) => (
                  <label key={s.id} className="flex min-h-10 cursor-pointer items-center gap-3 text-sm">
                    <input type="checkbox" name="skill" value={s.id} checked={picked.includes(s.id)} onChange={() => toggle(s.id)} className="h-5 w-5 shrink-0 accent-[#2643f5]" />
                    <span>{s.name} <span className="text-mute">({s.vi})</span></span>
                  </label>
                ))}
              </fieldset>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="label" htmlFor="as-diff">Độ khó</label><select id="as-diff" name="diff" className="input" defaultValue="MIX"><option value="MIX">Trộn dễ, vừa, khó</option><option value="E">Dễ</option><option value="M">Vừa</option><option value="H">Khó</option><option value="HX">Khó và cực khó</option><option value="X">Cực khó</option></select></div>
            <div><label className="label" htmlFor="as-n">Số câu</label><select id="as-n" name="n" className="input" defaultValue="15">{[5, 10, 15, 20, 30].map((n) => <option key={n}>{n}</option>)}</select></div>
          </div>
        </div>
      )}
      {mode === "test" && (
        <div><label className="label" htmlFor="as-test">Đề</label><select id="as-test" name="test" className="input">{tests.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}</select></div>
      )}
      {mode === "own" && (
        <div className="space-y-4">
          <p className="text-sm">Học sinh gõ bài hoặc chụp ảnh bài trên giấy để nộp. Thầy cô chấm ở mục Bài chờ chấm.</p>
          <div><label className="label" htmlFor="as-own">Tên bài</label><input id="as-own" name="own_title" className="input" required maxLength={200} placeholder="Ví dụ: Trình bày lời giải 5 bài hệ phương trình" /></div>
          <div><label className="label" htmlFor="as-body">Đề bài, yêu cầu</label><textarea id="as-body" name="own_body" className="input min-h-32" required maxLength={3000} /></div>
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="label" htmlFor="as-date">Hạn nộp</label><input id="as-date" name="due_date" type="date" className="input" /></div>
        <div><label className="label" htmlFor="as-time">Giờ</label><input id="as-time" name="due_time" type="time" className="input" defaultValue="21:00" /></div>
      </div>
      <div>
        <label className="label" htmlFor="as-chapter">Đọc trước chương sách (không bắt buộc)</label>
        <select id="as-chapter" name="chapter" className="input" defaultValue="">
          <option value="">Không kèm sách</option>
          {books.map((b) => <optgroup key={b.id} label={b.name}>{b.chapters.map((c) => <option key={c.value} value={c.value}>{b.name}, chương {Number(c.value.split("-")[1])}: {c.name}</option>)}</optgroup>)}
        </select>
      </div>
      <div><label className="label" htmlFor="as-note">Lời dặn (không bắt buộc)</label><textarea id="as-note" name="note" className="input min-h-20" maxLength={2000} placeholder="Ví dụ: làm liền một mạch, sai câu nào ghi nguyên nhân vào sổ lỗi." /></div>
      <label className="flex min-h-11 items-center gap-2 text-sm font-semibold"><input type="checkbox" name="email" defaultChecked className="h-5 w-5" />Gửi email báo cho cả lớp</label>
    </VForm>
  );
}
