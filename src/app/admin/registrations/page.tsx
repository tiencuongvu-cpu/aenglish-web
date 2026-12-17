import Link from "next/link";
import ActionForm from "@/components/ActionForm";
import PlaceRegistration from "@/components/admin/PlaceRegistration";
import { requireRole } from "@/lib/auth";
import { vnd } from "@/lib/course/catalogue";
import { getPricing } from "@/lib/course/pricing-server";
import { relTime } from "@/lib/format";
import { latestPlacements, placementLine } from "@/lib/placement/store";
import { resultHref } from "@/lib/placement/types";
import { isRegistration, REG_STATUS_LABEL, registrationPrice, type RegStatus } from "@/lib/registrations";
import { setRegistrationStatus } from "../registration-actions";

export const metadata = { title: "Course registrations" };

type Reg = {
  id: string; name: string; email: string; phone?: string | null; topic: string; body: string; created_at: string; handled: boolean;
  details: Record<string, unknown> | null; status?: RegStatus; placed_class?: string | null; placed_student?: string | null; fee_id?: string | null; placed_at?: string | null;
};
type Match = { id: string; full_name: string; username: string | null; status: string; email: string };

const STATUS_TONE: Record<RegStatus, string> = { new: "bg-tang-100", contacted: "bg-sky-100", placed: "bg-lime-300", declined: "bg-paper-2 text-mute" };
const ORDER: RegStatus[] = ["new", "contacted", "placed", "declined"];

/** Today + 7 days, in Vietnam time, as YYYY-MM-DD. */
const dueDefault = () => new Date(Date.now() + 7 * 3600_000 + 7 * 24 * 3600_000).toISOString().slice(0, 10);

export default async function Registrations() {
  const { supabase } = await requireRole("admin");
  const pricing = await getPricing();
  const full = await supabase.from("messages").select("id, name, email, phone, topic, body, created_at, handled, details, status, placed_class, placed_student, fee_id, placed_at").eq("topic", "course").order("created_at", { ascending: false }).limit(300);
  const ready = !full.error;
  const rows = ready ? full.data : (await supabase.from("messages").select("id, name, email, phone, topic, body, created_at, handled, details").eq("topic", "course").order("created_at", { ascending: false }).limit(300)).data;
  const regs = ((rows ?? []) as Reg[]).filter(isRegistration).map((r) => ({ ...r, status: (r.status ?? (r.handled ? "contacted" : "new")) as RegStatus }));

  const cls = await supabase.from("classes").select("id, name, join_code, course");
  const classes = ((cls.error ? (await supabase.from("classes").select("id, name, join_code")).data : cls.data) ?? []) as { id: string; name: string; join_code: string; course?: string | null }[];
  const open = regs.filter((r) => r.status === "new" || r.status === "contacted");
  const matches = new Map<string, Match[]>();
  if (ready) await Promise.all(open.map(async (r) => matches.set(r.id, ((await supabase.rpc("registration_matches", { mid: r.id })).data ?? []) as Match[])));
  const placedNames = new Map<string, string>();
  const placedIds = [...new Set(regs.map((r) => r.placed_student).filter(Boolean))] as string[];
  if (placedIds.length) for (const p of ((await supabase.from("profiles").select("id, full_name").in("id", placedIds)).data ?? [])) placedNames.set(p.id as string, p.full_name as string);
  // The newest level check of the account each registration belongs to (placed, or the one match found).
  const whoFor = (r: (typeof regs)[number]) => r.placed_student ?? (matches.get(r.id)?.length === 1 ? matches.get(r.id)![0].id : null);
  const checkIds = [...new Set(regs.map(whoFor).filter(Boolean))] as string[];
  const checks = await latestPlacements(supabase, checkIds);
  const due = dueDefault();

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Registrations</p>
          <h1 className="h1 mt-2">Course registrations</h1>
          <p className="mt-2 max-w-2xl text-mute">Everyone who registered on the Courses page. Place a learner in a class in one step: they join the class, open its course, and get their first bill at the right price. Students take points off the bill themselves.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {ORDER.map((s) => (
            <span key={s} className={`badge ${STATUS_TONE[s]}`}>{REG_STATUS_LABEL[s]}: {regs.filter((r) => r.status === s).length}</span>
          ))}
        </div>
      </div>
      {!ready && <p className="card border-tang-500 bg-tang-100/40 text-sm">Placing and statuses start working after database update 021. Until then you can read the registrations here and in Messages.</p>}

      <ul className="space-y-4">
        {regs.map((r) => {
          const d = (r.details ?? {}) as Record<string, string | number | undefined>;
          const price = registrationPrice(r.details, r.created_at, pricing);
          const level = price.course?.level;
          const fitClasses = classes.filter((c) => !c.course || c.course === level).map((c) => ({ id: c.id, name: c.name, join_code: c.join_code, fits: !!level && c.course === level }));
          const placedIn = classes.find((c) => c.id === r.placed_class);
          return (
            <li key={r.id} className={`card space-y-3 ${r.status === "declined" ? "opacity-70" : ""}`} data-registration={r.status}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-display text-lg font-bold">{String(d.learner || r.name)}{d.learner && d.learner !== r.name ? <span className="text-sm font-normal text-mute"> · registered by {r.name}</span> : null}</p>
                  <p className="text-sm">
                    <a href={`mailto:${r.email}`} className="break-all text-brand-700 hover:underline">{r.email}</a>
                    {r.phone && <> · <a href={`tel:${r.phone.replace(/[^\d+]/g, "")}`} className="text-brand-700 hover:underline">{r.phone}</a></>}
                  </p>
                </div>
                <div className="text-right text-xs">
                  <span className={`badge ${STATUS_TONE[r.status]}`}>{REG_STATUS_LABEL[r.status]}</span>
                  <p className="mt-1 text-mute">{relTime(String(d.registeredAt ?? r.created_at))}</p>
                </div>
              </div>
              <dl className="grid gap-x-4 gap-y-1 text-sm sm:grid-cols-2">
                <div><dt className="inline font-bold">Course: </dt><dd className="inline">{price.course?.name ?? String(d.courseName ?? d.course ?? "—")}</dd></div>
                <div><dt className="inline font-bold">Price: </dt><dd className="inline">{price.early ? <><s className="text-mute">{vnd(price.list)}</s> {vnd(price.amount)} ({price.pct}% early-bird)</> : vnd(price.list)}</dd></div>
                {d.age && <div><dt className="inline font-bold">Age: </dt><dd className="inline">{String(d.age)}</dd></div>}
                {d.level && <div><dt className="inline font-bold">Level now: </dt><dd className="inline">{String(d.level)}</dd></div>}
                {(() => {
                  const c = checks.get(whoFor(r) ?? "");
                  return c ? (
                    <div className="sm:col-span-2" data-reg-check><dt className="inline font-bold">Level check: </dt><dd className="inline"><Link href={resultHref(c.id)} className="text-brand-700 hover:underline">{placementLine(c)}</Link> <span className="text-mute">({relTime(c.taken_at)})</span></dd></div>
                  ) : null;
                })()}
                {d.times && <div className="sm:col-span-2"><dt className="inline font-bold">Best times: </dt><dd className="inline">{String(d.times)}</dd></div>}
              </dl>
              {r.body && <p className="text-sm leading-6 whitespace-pre-wrap text-mute">{r.body}</p>}

              {r.status === "placed" ? (
                <p className="rounded-2xl bg-lime-100 px-3 py-2 text-sm" data-placed>
                  {placedNames.get(r.placed_student ?? "") ?? "The student"} is in {placedIn ? <Link href={`/teacher/classes/${placedIn.id}`} className="font-bold hover:underline">{placedIn.name}</Link> : "the class"}
                  {r.placed_at ? `, placed ${relTime(r.placed_at)}` : ""}. Their bill is on the <Link href="/admin/fees" className="font-bold hover:underline">Fees</Link> page.
                </p>
              ) : r.status !== "declined" && ready ? (
                <PlaceRegistration
                  id={r.id}
                  classes={fitClasses}
                  matches={matches.get(r.id) ?? []}
                  due={due}
                  priceLine={`Bill: ${vnd(price.amount)}${price.early ? ` (${vnd(price.list)} less ${price.pct}%)` : ""}.`}
                />
              ) : null}

              {ready && r.status !== "placed" && (
                <div className="flex flex-wrap gap-2">
                  {r.status !== "contacted" && r.status !== "declined" && <ActionForm action={setRegistrationStatus.bind(null, r.id, "contacted")}><button className="btn-soft">Mark as contacted</button></ActionForm>}
                  {r.status !== "declined" && <ActionForm action={setRegistrationStatus.bind(null, r.id, "declined")}><button className="btn-soft">Decline</button></ActionForm>}
                  {r.status !== "new" && <ActionForm action={setRegistrationStatus.bind(null, r.id, "new")}><button className="btn-soft">Back to new</button></ActionForm>}
                  <a href={`mailto:${r.email}?subject=${encodeURIComponent(`Your ${price.course?.name ?? "course"} registration at Aenglish`)}`} className="btn-soft">Email them</a>
                </div>
              )}
            </li>
          );
        })}
        {!regs.length && <li className="card text-center text-mute">No course registrations yet.</li>}
      </ul>
    </>
  );
}
