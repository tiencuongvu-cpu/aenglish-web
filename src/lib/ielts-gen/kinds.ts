/** The four kinds of IELTS item the admin can add (kept tiny so the browser does not load zod). */
export type ItemKind = "t1" | "t2" | "p1" | "p2";
export const KIND_LABEL: Record<ItemKind, string> = {
  t1: "Writing Task 1",
  t2: "Writing Task 2",
  p1: "Speaking Part 1",
  p2: "Speaking Parts 2 & 3",
};
export const kindOfId = (id: string) => (/^(t1|t2|p1|p2)-x-/.exec(id)?.[1] ?? null) as ItemKind | null;
