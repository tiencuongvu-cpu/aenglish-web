import { createServerClient } from "@supabase/ssr";
import { createClient as createPlainClient } from "@supabase/supabase-js";
import { cookies, headers } from "next/headers";
import { createDemoClient, SERVICE_UID } from "@/lib/demo/client";
import { DEMO, DEMO_COOKIE } from "@/lib/demo/mode";
import { sessionCookie } from "@/lib/school-accounts";
import { SCHOOL_HEADER, type School } from "@/lib/school-path";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

type CookieStore = Awaited<ReturnType<typeof cookies>>;

function userClient(cookieStore: CookieStore, name: string) {
  return createServerClient(url, anonKey, {
    cookieOptions: { name },
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // Called from a Server Component: the middleware refreshes the session instead.
        }
      },
    },
  });
}

/**
 * Supabase client acting as the signed-in user (respects Row Level Security).
 * Each platform has its own session cookie. `as`: sign in on this platform, whatever page asks.
 */
export async function createClient(as?: School) {
  const cookieStore = await cookies();
  if (DEMO) {
    return createDemoClient(cookieStore.get(DEMO_COOKIE)?.value ?? null) as unknown as ReturnType<typeof userClient>;
  }
  const school: School = as ?? ((await headers()).get(SCHOOL_HEADER) === "adsat" ? "adsat" : "aenglish");
  return userClient(cookieStore, sessionCookie(cookieStore.getAll().map((c) => c.name), school, !!as));
}

function serviceClient(serviceKey: string) {
  return createPlainClient(url, serviceKey, { auth: { autoRefreshToken: false, persistSession: false } });
}

/**
 * Admin client with the service role key. Server-only. Used for creating,
 * resetting and deleting accounts after checking the caller is a teacher or the admin, and for
 * saving Pig Talk scores (so students cannot change their own score).
 */
export function createAdminClient() {
  if (DEMO) return createDemoClient(SERVICE_UID) as unknown as ReturnType<typeof serviceClient>;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!serviceKey) throw new Error("SUPABASE_SERVICE_ROLE_KEY is missing from the environment variables.");
  return serviceClient(serviceKey);
}
