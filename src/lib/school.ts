/**
 * Aenglish and ADSAT have entirely different students, parents and teachers (Vu, 31 Dec 2026). Every account belongs to
 * one school (profiles.school, update 040); only the admin works in both. Which school a page belongs to comes from its
 * address: everything under /andsat is ADSAT, the rest is Aenglish (the middleware writes it in the x-school header).
 *  - getSessionProfile() treats an account of the other school as not signed in;
 *  - schoolClient() gives the admin's pages only this school's people, classes, tasks, fees and messages.
 * Until update 040 has run, accounts have no school and are allowed on both sides, as before.
 */
import { headers } from "next/headers";
import { classDsat } from "@/lib/class-course";
import { SCHOOL_HEADER, type School } from "@/lib/school-path";
import type { createClient } from "@/lib/supabase/server";

export type { School } from "@/lib/school-path";
export const currentSchool = async (): Promise<School> => ((await headers()).get(SCHOOL_HEADER) === "adsat" ? "adsat" : "aenglish");
export const classSchool = (c: { course?: string | null; course_request?: string | null }): School => (classDsat(c) ? "adsat" : "aenglish");

type Who = { role: string; school?: School | null };
/** May this account use this school? The admin may use both. */
export const belongs = (p: Who, school: School) => p.role === "admin" || !p.school || p.school === school;

type Supa = Awaited<ReturnType<typeof createClient>>;
/** Tables with one row per class (class_id): the admin sees only this school's rows. */
const BY_CLASS = new Set(["class_members", "class_teachers", "class_sessions", "class_rooms", "assignments", "materials", "fee_records", "fee_discounts", "class_emails", "lesson_notes"]);

type Filter = { eq(c: string, v: unknown): Filter; in(c: string, v: string[]): Filter; or(e: string): Filter; not(c: string, op: string, v: string): Filter };

/** The same client, but every read of people, classes and class work keeps to one school. Writes are not changed. */
export async function schoolClient(supabase: Supa, school: School, hasSchool: boolean): Promise<Supa> {
  const { data, error } = await supabase.from("classes").select("id, course, course_request");
  // Before updates 021/029 there are no courses, so no ADSAT classes either.
  const dsat = error ? [] : ((data ?? []) as { id: string; course: string | null; course_request: string | null }[]).filter(classDsat).map((c) => c.id);
  const list = `(${dsat.join(",")})`;
  const keep = (table: string, q: Filter): Filter => {
    if (table === "profiles") return hasSchool ? q.or(`role.eq.admin,school.eq.${school}`) : q;
    if (table === "messages") return school === "aenglish" ? q.not("body", "ilike", "[ADSAT]%") : q;
    const col = table === "classes" ? "id" : BY_CLASS.has(table) ? "class_id" : null;
    if (!col) return q;
    if (school === "adsat") return q.in(col, dsat);
    if (!dsat.length) return q;
    return col === "id" ? q.not("id", "in", list) : q.or(`class_id.is.null,class_id.not.in.${list}`);
  };
  return new Proxy(supabase, {
    get(client, prop) {
      if (prop === "from")
        return (table: string) => {
          const b = client.from(table);
          const select = b.select.bind(b) as (...a: unknown[]) => unknown;
          (b as unknown as { select: unknown }).select = (...a: unknown[]) => keep(table, select(...a) as Filter);
          return b;
        };
      const v = Reflect.get(client, prop, client);
      return typeof v === "function" ? v.bind(client) : v;
    },
  });
}
