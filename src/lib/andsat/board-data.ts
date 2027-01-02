/** Turns saved progress and results into what the interactive reports read (public/andsat/js/board.js). */
import * as boardFile from "../../../public/andsat/js/board.js";
import { questionLine } from "@/components/andsat/bits";
import { today, vnDate, type Result } from "@/lib/andsat/data";
import { CAUSES, Eng, SKILLS, type Mistake, type Stats } from "@/lib/andsat/engine";
import { A } from "@/lib/andsat/site";
import { itemName, type Hw, type Learn, type Work } from "@/lib/andsat/work";

type Res = { id: string; at: number; d: string; name: string; t: number | null; r: number | null; m: number | null; ok: number; n: number; min: number; sk: Result["skills"]; href: string; free?: boolean };
type Err = { i: string; s: string; d: string; c: number; t: string; u: string; st: 0 | 1 | 2; b: number; src: string };
export type BoardPerson = { id: string; n: string; href: string; cls: number[]; goal: number; days: Record<string, number>; sk: Stats["sk"]; res: Res[]; err: Err[]; hw: Hw[]; att: [number, string][]; learn: Learn };
export type BoardData = { me: boolean; today: string; base: string; names: typeof SKILLS; causes: string[]; lines: Record<string, string>; classes: { id: string; n: string }[]; people: BoardPerson[]; tasks: { id: string; n: string; c: number; d: string | null; href: string }[]; ses: { id: string; c: number; d: string; n: string }[]; items: Record<string, string>; money?: { months: { m: string; n: number; by: { name: string; n: number }[] }[]; owes: { id: string; name: string; n: number }[]; late: number } };
type Source = { id: string; name: string; stats?: Partial<Stats>; err?: Record<string, Mistake> | null; classIds?: string[]; learn?: Learn };
const lib = ((boardFile as { default?: unknown }).default ?? boardFile) as { person(o: unknown): BoardPerson };

/** A whole school's mistakes would make a page heavy: past this many, each student keeps the newest ones. */
const MAX = 6000;

export function boardData({ people, results, classes = [], work, me = false, lines = 60 }: { people: Source[]; results: Result[]; classes?: { id: string; name: string }[]; work?: Work; me?: boolean; lines?: number }): BoardData {
  const at = new Map(classes.map((c, i) => [c.id, i])), day = today(), each = Math.max(20, Math.floor(MAX / Math.max(1, people.length)));
  const by = new Map<string, Result[]>();
  for (const r of results) by.set(r.user_id, [...(by.get(r.user_id) ?? []), r]);
  const list = people.map((p) => {
    const x = lib.person({
      id: p.id, n: p.name, today: day, href: me ? "" : `/andsat/teacher/students/${p.id}`, cls: (p.classIds ?? []).flatMap((c) => at.get(c) ?? []), goal: p.stats?.plan?.goal ?? 0,
      hw: work?.by.get(p.id)?.hw, att: work?.by.get(p.id)?.att, learn: p.learn && { n: p.learn.n, l: p.learn.l.slice(0, Math.max(12, Math.floor(3000 / people.length))) },
      days: p.stats?.days ?? {}, sk: p.stats?.sk ?? {}, err: p.err ?? {}, q: (id: string) => Eng.get(id),
      res: (by.get(p.id) ?? []).slice(0, 60).map((r): Res => ({ id: r.id, at: Date.parse(r.created_at), d: vnDate(r.created_at), name: r.name.replace(FREE, "") || "Bài luyện", t: r.total, r: r.rw, m: r.math, ok: r.correct, n: r.questions, min: Math.max(1, Math.round(r.seconds / 60)), sk: r.skills, href: A(`kq-${r.id}`), free: FREE.test(r.name) })),
    });
    x.err = x.err.sort((a, b) => (a.u < b.u ? 1 : -1)).slice(0, each);
    return x;
  });
  // A line of text only for the questions the report lists first: the newest of one student, the most missed of a class.
  const n = new Map<string, number>();
  for (const p of list) for (const e of p.err) n.set(e.i, (n.get(e.i) ?? 0) + 1);
  const ids = (list.length > 1 ? [...n].sort((a, b) => b[1] - a[1]).map((x) => x[0]) : [...n.keys()]).slice(0, lines);
  return { me, today: day, base: "/andsat/index.html", names: SKILLS, causes: CAUSES, lines: Object.fromEntries(ids.map((i) => [i, questionLine(i)])), classes: classes.map((c) => ({ id: c.id, n: c.name })), people: list,
    tasks: (work?.tasks ?? []).map((t) => ({ ...t, c: at.get(t.c) ?? -1 })), ses: (work?.ses ?? []).map((x) => ({ id: x.id, c: at.get(x.c) ?? -1, d: x.d, n: x.n })),
    items: Object.fromEntries([...new Set(list.flatMap((p) => p.learn.l.map((x) => x[1])))].map((k) => [k, itemName(k)])) };
}
/** How the name of a set says it was done with the clock off. */
export const FREE = / \(không tính giờ\)$/;
