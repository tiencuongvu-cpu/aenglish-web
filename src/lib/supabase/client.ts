import { createBrowserClient } from "@supabase/ssr";
import { sessionCookie } from "@/lib/school-accounts";
import { schoolOfPath } from "@/lib/school-path";

const made = new Map<string, ReturnType<typeof make>>();
const make = (name: string) =>
  createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { cookieOptions: { name }, isSingleton: false });

function browserClient() {
  // One client per session cookie: Aenglish and ADSAT pages have their own (src/lib/school-accounts.ts).
  const page = typeof window !== "undefined";
  const names = page ? document.cookie.split(";").map((c) => c.split("=")[0].trim()) : [];
  const name = sessionCookie(names, schoolOfPath(page ? location.pathname : "/"));
  if (!page) return make(name);
  if (!made.has(name)) made.set(name, make(name));
  return made.get(name)!;
}

export function createClient() {
  // Written out in full (not the DEMO constant) so the build drops the demo data from the live site's
  // JavaScript: importing it here used to add about 500 KB to the class and assignment pages.
  if (process.env.NEXT_PUBLIC_DEMO_MODE === "1") {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { createDemoClient } = require("@/lib/demo/client") as typeof import("@/lib/demo/client");
    return createDemoClient(null) as unknown as ReturnType<typeof browserClient>;
  }
  return browserClient();
}
