/**
 * The ready-made assessment forms (lib/course/assessment) and the session extras (standards, materials,
 * homework), drawn for the teacher's guide page (web) and the teacher's book (print).
 * Every criterion shows what "developing", "met" and "above" look like, the standard and the evidence,
 * with boxes for the 4-point scale.
 */
import Link from "next/link";
import { SCALE, type Criterion, type Session, type SessionForm, type StageForm } from "@/lib/course/assessment";

const STAGE_NAME = { unit: "End-of-unit form", mid: "Mid-course form (Review 1)", review: "Review 2 form", final: "Final assessment form" } as const;

function Boxes({ print }: { print: boolean }) {
  return print ? (
    <td className="af-boxes">{SCALE.map((s) => <span key={s.score}>{s.score}</span>)}</td>
  ) : (
    <td className="whitespace-nowrap p-2 align-top text-center text-xs font-bold text-mute">
      {SCALE.map((s) => (
        <span key={s.score} className="mx-0.5 inline-block h-6 w-6 rounded border border-line leading-6">{s.score}</span>
      ))}
    </td>
  );
}

function Rows({ list, print }: { list: Criterion[]; print: boolean }) {
  return (
    <>
      {list.map((c) =>
        print ? (
          <tr key={c.id}>
            <th>{c.label}<span>{c.ref}</span></th>
            <td>
              <p><b>Met:</b> {c.met}</p>
              <p className="af-side"><b>Developing:</b> {c.developing} <b>Above:</b> {c.above}</p>
              <p className="af-ev">Evidence: {c.evidence}</p>
            </td>
            <Boxes print />
          </tr>
        ) : (
          <tr key={c.id} className="border-t border-line">
            <th className="w-44 p-2 text-left align-top text-sm">
              {c.label}
              <span className="mt-0.5 block text-xs font-medium text-mute">{c.ref}</span>
            </th>
            <td className="p-2 align-top text-sm">
              <p><b>Met:</b> {c.met}</p>
              <p className="mt-1 text-xs text-ink-2"><b>Developing:</b> {c.developing}</p>
              <p className="mt-0.5 text-xs text-ink-2"><b>Above:</b> {c.above}</p>
              <p className="mt-1 text-xs text-mute">Evidence: {c.evidence}</p>
            </td>
            <Boxes print={false} />
          </tr>
        ),
      )}
    </>
  );
}

export function ScaleKey({ print = false }: { print?: boolean }) {
  return print ? (
    <p className="af-scale">{SCALE.map((s) => <span key={s.score}><b>{s.score} {s.label}:</b> {s.means} </span>)}</p>
  ) : (
    <p className="text-xs text-mute">{SCALE.map((s) => <span key={s.score} className="mr-3"><b>{s.score} {s.label}</b>: {s.means}</span>)}</p>
  );
}

export function SessionFormView({ f, print = false }: { f: SessionForm; print?: boolean }) {
  if (print)
    return (
      <div className="af">
        <p className="af-h">Session form <span>{f.id}</span></p>
        <p className="af-rec">Record: {f.record.join(" · ")}</p>
        <table className="af-table"><tbody><Rows list={f.criteria} print /></tbody></table>
        <p className="af-exit"><b>Exit check (2 min):</b> {f.exit}</p>
        <p className="af-com"><b>Comment:</b> {f.comment}</p>
      </div>
    );
  return (
    <div className="grid gap-3">
      <p className="text-sm text-mute">Record: {f.record.join(" · ")}</p>
      <div className="overflow-x-auto rounded-xl border border-line bg-white">
        <table className="w-full min-w-[640px]"><tbody><Rows list={f.criteria} print={false} /></tbody></table>
      </div>
      <p className="rounded-xl bg-sky-100/60 p-3 text-sm"><b>Exit check (2 minutes):</b> {f.exit}</p>
      <p className="text-sm"><b>Comment:</b> {f.comment}</p>
      <ScaleKey />
    </div>
  );
}

export function StageFormView({ f, print = false }: { f: StageForm; print?: boolean }) {
  if (print)
    return (
      <div className="af af-stage">
        <p className="af-h" data-toc={`${STAGE_NAME[f.stage]}: ${f.title}`}>{STAGE_NAME[f.stage]}: {f.title} <span>{f.id}</span></p>
        <p className="af-rec"><b>Target:</b> {f.target}</p>
        {f.sections.map((s) => (
          <table key={s.skill} className="af-table">
            <thead><tr><th colSpan={3}>{s.skill}{s.score ? ` · ${s.score.source}: ______ (target ${s.score.target})` : ""}</th></tr></thead>
            <tbody><Rows list={s.criteria} print /></tbody>
          </table>
        ))}
        <p className="af-can"><b>{f.stage === "unit" ? "Unit goals" : "Level"} (Yes / Partly / Not yet):</b></p>
        <ul className="af-list">{f.canDo.map((x) => <li key={x}>☐ {x}</li>)}</ul>
        <p className="af-rec"><b>{f.overall.label}:</b> {f.overall.options.map((o) => `☐ ${o}`).join("   ")}</p>
        <p className="af-rec"><b>Next step:</b> {f.next.map((o) => `☐ ${o}`).join("   ")}</p>
        {f.rules?.map((r) => <p key={r} className="af-rec">{r}</p>)}
        <p className="af-com"><b>Comment:</b> {f.comment}</p>
      </div>
    );
  return (
    <div className="grid gap-4">
      <p className="text-[15px]"><b>Target:</b> {f.target}</p>
      {f.sections.map((s) => (
        <div key={s.skill} className="overflow-x-auto rounded-xl border border-line bg-white">
          <p className="bg-paper-2 px-3 py-2 text-sm font-bold">
            {s.skill}
            {s.score && <span className="ml-2 font-medium text-mute">{s.score.source}: target {s.score.target}</span>}
          </p>
          <table className="w-full min-w-[640px]"><tbody><Rows list={s.criteria} print={false} /></tbody></table>
        </div>
      ))}
      <div className="rounded-xl border border-line bg-white p-4 text-[15px]">
        <p className="font-bold">{f.stage === "unit" ? "Unit goals" : "Level"}: Yes / Partly / Not yet</p>
        <ul className="mt-1 grid gap-1">{f.canDo.map((x) => <li key={x}>☐ {x}</li>)}</ul>
        <p className="mt-3"><b>{f.overall.label}:</b> {f.overall.options.join(" · ")}</p>
        <p className="mt-1"><b>Next step:</b> {f.next.join(" · ")}</p>
        {f.rules?.map((r) => <p key={r} className="mt-1 text-sm text-mute">{r}</p>)}
        <p className="mt-2 text-sm"><b>Comment:</b> {f.comment}</p>
      </div>
      <ScaleKey />
    </div>
  );
}

/** Standards for each aim, what to open, and the homework that follows the class. */
export function SessionExtras({ s, print = false }: { s: Session; print?: boolean }) {
  if (print)
    return (
      <div className="af-extra">
        <table className="af-aims">
          <tbody>
            {s.aims.map((a) => (
              <tr key={a.aim}><th>{a.aim}<span>{a.ref}</span></th><td>{a.descriptor}</td></tr>
            ))}
          </tbody>
        </table>
        <p className="af-rec"><b>Materials:</b> {s.materials.map((m) => `${m.label}${m.note ? ` (${m.note})` : ""}`).join(" · ")}</p>
        {s.homework.length > 0 && <p className="af-rec"><b>Homework after this class:</b> {s.homework.map((h) => `${h.day}, ${h.title} (${h.minutes} min): ${h.tasks.join("; ")}`).join(" | ")}</p>}
      </div>
    );
  return (
    <div className="grid gap-3 md:grid-cols-2">
      <div className="rounded-xl border border-line bg-white p-4 md:col-span-2">
        <p className="font-bold">Aims and the standard each one is measured against</p>
        <ul className="mt-2 grid gap-2 text-sm">
          {s.aims.map((a) => (
            <li key={a.aim}>
              <b>{a.aim}</b> <span className="chip ml-1 bg-paper-2 text-xs">{a.ref}</span>
              <span className="mt-0.5 block text-ink-2">{a.descriptor}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-xl border border-line bg-white p-4">
        <p className="font-bold">Materials</p>
        <ul className="mt-2 grid gap-1 text-sm">
          {s.materials.map((m) => (
            <li key={m.label}>
              • {m.href ? <Link href={m.href} className="font-semibold text-brand-600 hover:underline">{m.label}</Link> : <b>{m.label}</b>}
              {m.note && <span className="text-mute"> ({m.note})</span>}
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-xl border border-line bg-white p-4">
        <p className="font-bold">Homework after this class</p>
        <ul className="mt-2 grid gap-1 text-sm">
          {s.homework.map((h) => (
            <li key={h.day + h.title}><b>{h.day}, {h.title}</b> ({h.minutes} min): {h.tasks.join("; ")}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
