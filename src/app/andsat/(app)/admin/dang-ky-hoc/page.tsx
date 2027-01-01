import Link from "next/link";
import { placeDsat, regStatus } from "@/app/andsat/admin-ops";
import Act from "@/components/andsat/Act";
import PlaceDsat from "@/components/andsat/PlaceDsat";
import { dsatClasses, plusDays, timeVi, today } from "@/lib/andsat/data";
import { getAdsat, priceOf } from "@/lib/andsat/settings";
import { requireAdsat } from "@/lib/andsat/site";
import { DSAT_COURSES, isDsat } from "@/lib/class-course";
import { vndVi } from "@/lib/fees";
import { showPhone } from "@/lib/parent-details";

export const metadata = { title: "Đăng ký học" };
type Status = "new" | "contacted" | "placed" | "declined";
type Reg = { id: string; name: string; email: string; phone: string | null; body: string; created_at: string; status: Status; placed_class: string | null; placed_student: string | null; details: { course?: string; learner?: string | null } | null };
type Match = { id: string; full_name: string; username: string | null; status: string };
const LABEL: Record<Status, [string, string]> = { new: ["Mới", "bg-tang-100"], contacted: ["Đã liên hệ", "bg-sky-100"], placed: ["Đã xếp lớp", "bg-lime-100"], declined: ["Không học", "bg-paper-2 text-mute"] };
/** "Vũ Hoài Nam" gives "nam.vu": a first idea for the username. */
const login = (n: string) => { const w = n.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").toLowerCase().replace(/[^a-z ]/g, "").trim().split(/\s+/); return w.length > 1 ? `${w.at(-1)}.${w[0]}` : ""; };

export default async function Registrations({ searchParams }: { searchParams: Promise<{ loc?: string }> }) {
  const { supabase } = await requireAdsat("admin");
  const loc = (await searchParams).loc as Status | undefined;
  const [{ data, error }, classes, words] = await Promise.all([
    supabase.from("messages").select("id, name, email, phone, body, created_at, status, placed_class, placed_student, details").eq("topic", "course").ilike("body", "[ADSAT]%").order("created_at", { ascending: false }).limit(300),
    dsatClasses(supabase),
    getAdsat(),
  ]);
  const regs = (data ?? []) as Reg[], list = loc && LABEL[loc] ? regs.filter((r) => r.status === loc) : regs;
  const open = list.filter((r) => r.status === "new" || r.status === "contacted");
  const found = new Map(await Promise.all(open.map(async (r) => [r.id, ((await supabase.rpc("registration_matches", { mid: r.id })).data ?? []) as Match[]] as const)));
  // An email can belong to an Aenglish account too: keep only accounts of this school.
  const ids = [...new Set([...[...found.values()].flat().map((m) => m.id), ...regs.map((r) => r.placed_student).filter((x): x is string => !!x)])];
  const { data: ours } = ids.length ? await supabase.from("profiles").select("id, full_name").in("id", ids).eq("role", "student") : { data: [] };
  const names = new Map((ours ?? []).map((p) => [p.id as string, p.full_name as string]));
  return (
    <>
      <div><h1 className="h1">Đăng ký học</h1><p className="mt-2">Đơn từ trang <Link href="/andsat/dang-ky" className="font-bold underline">Đăng ký học</Link>. Gọi cho phụ huynh, rồi xếp lớp ngay tại đây: tài khoản, lớp và khoản học phí đầu tiên xong trong một bước.</p></div>
      {error && <p className="rounded-2xl bg-butter-100 p-4 font-semibold">Chưa đọc được đơn đăng ký. Hãy tải lại trang.</p>}
      <nav aria-label="Lọc đơn" className="flex flex-wrap gap-2"><Link href="/andsat/admin/dang-ky-hoc" aria-current={!loc ? "page" : undefined} className={`chip ${!loc ? "bg-ink text-paper" : ""}`}>Tất cả ({regs.length})</Link>{(Object.keys(LABEL) as Status[]).map((s) => <Link key={s} href={`?loc=${s}`} aria-current={loc === s ? "page" : undefined} className={`chip ${loc === s ? "bg-ink text-paper" : ""}`}>{LABEL[s][0]} ({regs.filter((r) => r.status === s).length})</Link>)}</nav>
      {list.length ? (
        <ul className="space-y-4">
          {list.map((r) => {
            const course = isDsat(r.details?.course) ? r.details.course : null, price = course ? priceOf(words, course) : null, who = r.details?.learner || r.name;
            const cls = classes.find((c) => c.id === r.placed_class);
            return (
              <li key={r.id} data-dang-ky={r.status} className={`card space-y-4 ${r.status === "declined" ? "opacity-70" : ""}`}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div><p className="font-display text-xl font-bold">{who}</p><p className="text-sm">{r.phone && <a href={`tel:${r.phone}`} className="font-bold text-brand-700 underline">{showPhone(r.phone)}</a>}{r.phone && ", "}<a href={`mailto:${r.email}`} className="break-all text-brand-700 underline">{r.email}</a>{who !== r.name && <span className="text-mute">, liên hệ {r.name}</span>}</p></div>
                  <p className="text-right text-sm"><span className={`chip ${LABEL[r.status]?.[1] ?? ""}`}>{LABEL[r.status]?.[0] ?? r.status}</span><span className="mt-1 block text-mute">{timeVi(r.created_at)}</span></p>
                </div>
                <p><b>{course ? DSAT_COURSES[course] : "Chưa chọn khóa"}</b>{price && <span>, {vndVi(price.now)}{price.pct ? ` (giảm ${price.pct}%)` : ""}</span>}</p>
                <p className="text-sm leading-6 whitespace-pre-wrap">{r.body.split("\n").slice(1).join("\n").trim()}</p>
                {r.status === "placed" ? (
                  <p className="rounded-2xl bg-lime-100 px-4 py-3">{r.placed_student && names.has(r.placed_student) ? <Link href={`/andsat/teacher/students/${r.placed_student}`} className="font-bold underline">{names.get(r.placed_student)}</Link> : "Em"} đã vào lớp {cls ? <Link href={`/andsat/teacher/classes/${cls.id}`} className="font-bold underline">{cls.name}</Link> : "ADSAT"}.</p>
                ) : r.status !== "declined" && (classes.length
                  ? <PlaceDsat action={placeDsat.bind(null, r.id)} classes={classes.map((c) => ({ id: c.id, name: c.name, fits: c.course === course }))} matches={(found.get(r.id) ?? []).filter((m) => names.has(m.id))} due={plusDays(today(), 7)} amount={price ? price.now.toLocaleString("vi-VN") : ""} username={login(who)} />
                  : <p className="rounded-2xl bg-butter-100 p-4">Chưa có lớp nào để xếp. <Link href="/andsat/admin/classes#mo-lop" className="font-bold underline">Mở lớp trước</Link>.</p>)}
                {r.status !== "placed" && <div className="flex flex-wrap gap-2">{r.status === "new" && <Act action={regStatus.bind(null, r.id, "contacted")} label="Đã liên hệ" />}{r.status !== "declined" ? <Act action={regStatus.bind(null, r.id, "declined")} label="Không học" /> : <Act action={regStatus.bind(null, r.id, "new")} label="Mở lại đơn" />}</div>}
              </li>
            );
          })}
        </ul>
      ) : <p className="card">Chưa có đơn nào{loc ? " ở mục này" : ". Gửi phụ huynh link aenglish.online/andsat/dang-ky để nhận đơn"}.</p>}
    </>
  );
}
