import type { VState } from "@/app/andsat/actions";
import VForm from "./VForm";

export default function NewClassForm({ action, teachers, me }: { action: (prev: VState, f: FormData) => Promise<VState>; teachers?: { id: string; full_name: string }[]; me?: string }) {
  return (
    <VForm action={action} label="Mở lớp" busyLabel="Đang mở…">
      <fieldset className="grid gap-3 sm:grid-cols-2">
        <legend className="label">Khóa</legend>
        {[["S15", "ADSAT Basic 1400", "12 tuần, đủ 30 kỹ năng. Cho em mới bắt đầu hoặc đang dưới 1400."], ["S16", "ADSAT Intensive 1600", "8 tuần, câu khó và cực khó. Cho em đã ổn định từ khoảng 1400."]].map(([v, t, d], i) => (
          <label key={v} className="flex cursor-pointer gap-3 rounded-2xl border-2 border-line p-4 has-[:checked]:border-ink has-[:checked]:bg-butter-100">
            <input type="radio" name="course" value={v} defaultChecked={!i} className="mt-1 h-5 w-5 shrink-0 accent-[#121117]" />
            <span><b>{t}</b><span className="mt-1 block text-sm text-ink-2">{d}</span></span>
          </label>
        ))}
      </fieldset>
      <div><label className="label" htmlFor="nc-name">Tên lớp</label><input id="nc-name" name="name" className="input" maxLength={120} required placeholder="Ví dụ: ADSAT Basic 1400, tối thứ 3 và thứ 6" /></div>
      {teachers && <div><label className="label" htmlFor="nc-t">Giáo viên</label><select id="nc-t" name="teacher_id" className="input" defaultValue={me}>{teachers.map((t) => <option key={t.id} value={t.id}>{t.full_name}{t.id === me ? " (tôi)" : ""}</option>)}</select></div>}
      <div><label className="label" htmlFor="nc-d">Ghi chú (không bắt buộc)</label><input id="nc-d" name="description" className="input" maxLength={500} placeholder="Lịch học, mục tiêu của lớp" /></div>
    </VForm>
  );
}
