/** Which school an address belongs to (used by the middleware; see school.ts). */
export type School = "aenglish" | "adsat";
export const SCHOOL_HEADER = "x-school";
export const schoolOfPath = (path: string): School => (/^\/(api\/)?andsat(\/|$)/.test(path) ? "adsat" : "aenglish");
