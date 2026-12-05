/**
 * Demo mode: a tiny in-memory stand-in for the Supabase client, so the whole site can be
 * previewed with sample data and no database (set NEXT_PUBLIC_DEMO_MODE=1).
 * It supports only the query features this app uses. Nothing is ever saved.
 */
import { NEWS_2026 } from "@/lib/content/news-2026";
import { SAMPLE_POSTS } from "@/lib/content/sample-posts";
import {
  FX_ASSIGNMENTS,
  FX_CLASSES,
  FX_MATERIALS,
  FX_MEMBERS,
  FX_PROFILES,
  FX_SUBMISSIONS,
} from "./fixtures";

type Row = Record<string, unknown>;
const HOUR = 3600_000;
const iso = (hoursFromNow: number) => new Date(Date.now() + hoursFromNow * HOUR).toISOString();

function db(): Record<string, Row[]> {
  return {
    profiles: FX_PROFILES.map((p) => ({ ...p, created_at: iso(-24 * 20) })),
    classes: FX_CLASSES.map((c) => ({ ...c, created_at: iso(-24 * 20) })),
    class_members: FX_MEMBERS.map((m) => ({ ...m, joined_at: iso(-24 * 19) })),
    materials: FX_MATERIALS.map((m) => ({
      ...m,
      storage_path: m.kind === "file" ? `${m.class_id}/sample.pdf` : null,
      created_at: iso(-24 * m.daysAgo),
    })),
    assignments: FX_ASSIGNMENTS.map((a) => ({ ...a, due_at: iso(24 * a.dueDays), created_at: iso(-24 * a.createdDays) })),
    submissions: FX_SUBMISSIONS.map((s) => ({
      ...s,
      file_path: null,
      audio_path: null,
      submitted_at: iso(-s.submittedHoursAgo),
      graded_at: s.gradedHoursAgo == null ? null : iso(-s.gradedHoursAgo),
    })),
    posts: SAMPLE_POSTS.map((p, i) => ({
      id: `dp000000-0000-4000-8000-00000000000${i}`,
      ...p,
      author_id: p.author === "an" ? FX_PROFILES[0].id : FX_PROFILES[1].id,
      published_at: p.published ? iso(-p.hoursAgo) : null,
      created_at: iso(-p.hoursAgo - 1),
    })).concat(
      // the 2026 news archive (supabase/news-2026.sql on the real site)
      NEWS_2026.map((l, i) => ({
        id: `dn000000-0000-4000-8000-${String(i + 1).padStart(12, "0")}`,
        kind: "news" as const,
        title: l.title,
        slug: l.slug,
        excerpt: l.excerpt,
        body: l.body,
        level: l.level,
        author: "an" as const,
        published: true,
        hoursAgo: 0,
        author_id: FX_PROFILES[0].id,
        published_at: `${l.date}T00:00:00.000Z`,
        created_at: `${l.date}T00:00:00.000Z`,
      })),
    ),
    messages: [
      { id: "dm000000-0000-4000-8000-000000000001", name: "Hoàng Thị Lan", email: "lan.parent@example.com", topic: "course", body: "Hello, my son is in grade 8 and got 6/12 on your level check. Is there an A2 or B1 class at the weekend? Thank you.", handled: false, created_at: iso(-5) },
      { id: "dm000000-0000-4000-8000-000000000002", name: "Đỗ Minh Quân", email: "quan.do@example.com", topic: "level", body: "I scored 6.0 in IELTS last year and want 7.0 by summer. Which class should I join?", handled: false, created_at: iso(-30) },
      { id: "dm000000-0000-4000-8000-000000000003", name: "Vương Thảo", email: "thao.v@example.com", topic: "general", body: "Love the news lessons! Could you add more about the environment?", handled: true, created_at: iso(-24 * 4) },
    ],
  };
}

// relation name -> [table, local key, foreign key, one|many]
const REL: Record<string, Record<string, [string, string, string, "one" | "many"]>> = {
  class_members: { classes: ["classes", "class_id", "id", "one"], profiles: ["profiles", "student_id", "id", "one"] },
  classes: {
    class_members: ["class_members", "id", "class_id", "many"],
    assignments: ["assignments", "id", "class_id", "many"],
    profiles: ["profiles", "teacher_id", "id", "one"],
  },
  assignments: { submissions: ["submissions", "id", "assignment_id", "many"], classes: ["classes", "class_id", "id", "one"] },
  submissions: { assignments: ["assignments", "assignment_id", "id", "one"], profiles: ["profiles", "student_id", "id", "one"] },
  posts: { profiles: ["profiles", "author_id", "id", "one"] },
};

function splitTop(s: string) {
  const out: string[] = [];
  let depth = 0;
  let cur = "";
  for (const ch of s) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (ch === "," && depth === 0) {
      out.push(cur.trim());
      cur = "";
    } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

function get(row: Row, path: string): unknown {
  return path.split(".").reduce<unknown>((v, k) => (v && typeof v === "object" ? (v as Row)[k] : undefined), row);
}

/** What the signed-in user may see (a rough copy of the real Row Level Security). */
function visible(data: Record<string, Row[]>, table: string, row: Row, uid: string | null) {
  const me = data.profiles.find((p) => p.id === uid);
  if (me?.role === "admin") return true;
  const myClasses =
    me?.role === "teacher"
      ? data.classes.filter((c) => c.teacher_id === uid).map((c) => c.id)
      : data.class_members.filter((m) => m.student_id === uid).map((m) => m.class_id);
  const classOfAssignment = (aid: unknown) => data.assignments.find((a) => a.id === aid)?.class_id;
  switch (table) {
    case "messages":
      return false;
    case "posts":
      return row.published === true || row.author_id === uid;
    case "classes":
      return myClasses.includes(row.id);
    case "class_members":
      return me?.role === "teacher" ? myClasses.includes(row.class_id) : row.student_id === uid;
    case "materials":
    case "assignments":
      return myClasses.includes(row.class_id);
    case "submissions":
      return me?.role === "teacher" ? myClasses.includes(classOfAssignment(row.assignment_id)) : row.student_id === uid;
    default:
      return true;
  }
}

class Query implements PromiseLike<{ data: unknown; error: null; count: number | null }> {
  private filters: ((r: Row) => boolean)[] = [];
  private sorts: [string, boolean, boolean][] = [];
  private max: number | null = null;
  private mode: "many" | "single" | "maybe" = "many";
  private cols = "*";
  private countOnly = false;
  private write = false;

  constructor(
    private data: Record<string, Row[]>,
    private table: string,
    private uid: string | null,
  ) {}

  select(cols = "*", opts?: { count?: string; head?: boolean }) {
    this.cols = cols;
    if (opts?.head) this.countOnly = true;
    return this;
  }
  insert() {
    this.write = true;
    return this;
  }
  update() {
    this.write = true;
    return this;
  }
  upsert() {
    this.write = true;
    return this;
  }
  delete() {
    this.write = true;
    return this;
  }
  eq(c: string, v: unknown) {
    this.filters.push((r) => get(r, c) === v);
    return this;
  }
  neq(c: string, v: unknown) {
    this.filters.push((r) => get(r, c) !== v);
    return this;
  }
  in(c: string, vs: unknown[]) {
    this.filters.push((r) => vs.includes(get(r, c)));
    return this;
  }
  is(c: string, v: unknown) {
    this.filters.push((r) => (get(r, c) ?? null) === v);
    return this;
  }
  ilike(c: string, pattern: string) {
    const needle = pattern.replace(/%/g, "").toLowerCase();
    this.filters.push((r) => String(get(r, c) ?? "").toLowerCase().includes(needle));
    return this;
  }
  or(expr: string) {
    const parts = expr.split(",").map((p) => p.split("."));
    this.filters.push((r) =>
      parts.some(([c, op, ...rest]) => {
        const v = rest.join(".");
        if (op === "ilike") return String(r[c] ?? "").toLowerCase().includes(v.replace(/%/g, "").toLowerCase());
        return String(r[c]) === v;
      }),
    );
    return this;
  }
  order(c: string, o?: { ascending?: boolean; nullsFirst?: boolean }) {
    this.sorts.push([c, o?.ascending ?? true, o?.nullsFirst ?? false]);
    return this;
  }
  limit(n: number) {
    this.max = n;
    return this;
  }
  single() {
    this.mode = "single";
    return this;
  }
  maybeSingle() {
    this.mode = "maybe";
    return this;
  }

  private embed(row: Row): Row {
    const out: Row = { ...row };
    for (const token of splitTop(this.cols)) {
      const m = token.match(/^(\w+)(?:!inner)?\((.*)\)$/);
      if (!m) continue;
      const [, rel, inner] = m;
      const def = REL[this.table]?.[rel];
      if (!def) continue;
      const [t, local, foreign, card] = def;
      const rows = this.data[t].filter((x) => x[foreign] === row[local] && visible(this.data, t, x, this.uid));
      if (card === "one") out[rel] = rows[0] ?? null;
      else out[rel] = inner.trim() === "count" ? [{ count: rows.length }] : rows;
    }
    return out;
  }

  private run() {
    if (this.write) return { data: null, error: null, count: null };
    let rows = this.data[this.table]
      .filter((r) => visible(this.data, this.table, r, this.uid))
      .map((r) => this.embed(r))
      .filter((r) => this.filters.every((f) => f(r)));
    for (const [c, asc, nullsFirst] of [...this.sorts].reverse()) {
      rows = [...rows].sort((a, b) => {
        const x = a[c] as string | number | null;
        const y = b[c] as string | number | null;
        if (x == null || y == null) return x == null && y == null ? 0 : (x == null) === nullsFirst ? -1 : 1;
        return (x < y ? -1 : x > y ? 1 : 0) * (asc ? 1 : -1);
      });
    }
    const count = rows.length;
    if (this.max != null) rows = rows.slice(0, this.max);
    if (this.countOnly) return { data: null, error: null, count };
    if (this.mode !== "many") return { data: rows[0] ?? null, error: null, count };
    return { data: rows, error: null, count };
  }

  then<A = { data: unknown; error: null; count: number | null }, B = never>(
    ok?: ((v: { data: unknown; error: null; count: number | null }) => A | PromiseLike<A>) | null,
    fail?: ((e: unknown) => B | PromiseLike<B>) | null,
  ): PromiseLike<A | B> {
    return Promise.resolve(this.run()).then(ok, fail);
  }
}

/** Leaderboard for one class, as the class_leaderboard() database function returns it. */
export function demoLeaderboard(data: Record<string, Row[]>, classId: string) {
  const members = data.class_members.filter((m) => m.class_id === classId);
  const assignments = data.assignments.filter((a) => a.class_id === classId);
  return members.map((m) => {
    const p = data.profiles.find((x) => x.id === m.student_id)!;
    const subs = data.submissions.filter((s) => s.student_id === m.student_id && assignments.some((a) => a.id === s.assignment_id));
    const graded = subs.filter((s) => s.score != null);
    const pct = graded.length
      ? Math.round(
          (graded.reduce((t, s) => t + Number(s.score) / Number(assignments.find((a) => a.id === s.assignment_id)!.max_score), 0) /
            graded.length) *
            100,
        )
      : null;
    return {
      student_id: m.student_id,
      display_name: String(p.full_name).trim().split(/\s+/).slice(-2).join(" "),
      submitted: subs.length,
      avg_pct: pct,
    };
  });
}

export function createDemoClient(uid: string | null) {
  const data = db();
  const user = uid ? { id: uid, email: (data.profiles.find((p) => p.id === uid)?.email as string) ?? `${uid}@demo` } : null;
  return {
    from: (table: string) => new Query(data, table, uid),
    rpc: async (name: string, args: Record<string, unknown>) => {
      if (name === "class_leaderboard") return { data: demoLeaderboard(data, String(args.cid)), error: null };
      return { data: null, error: null };
    },
    auth: {
      getUser: async () => ({ data: { user } }),
      signOut: async () => ({ error: null }),
    },
    storage: {
      from: () => ({
        createSignedUrls: async (paths: string[]) => ({ data: paths.map((p) => ({ path: p, signedUrl: "#demo-file" })), error: null }),
        upload: async () => ({ error: null }),
        remove: async () => ({ error: null }),
      }),
    },
  };
}
