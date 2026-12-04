import { createServerClient } from "@supabase/ssr";
import { createClient as createPlainClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { createDemoClient } from "@/lib/demo/client";
import { DEMO, DEMO_COOKIE } from "@/lib/demo/mode";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

type CookieStore = Awaited<ReturnType<typeof cookies>>;

function userClient(cookieStore: CookieStore) {
  return createServerClient(url, anonKey, {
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

/** Supabase client acting as the signed-in user (respects Row Level Security). */
export async function createClient() {
  const cookieStore = await cookies();
  if (DEMO) {
    return createDemoClient(cookieStore.get(DEMO_COOKIE)?.value ?? null) as unknown as ReturnType<typeof userClient>;
  }
  return userClient(cookieStore);
}

function serviceClient(serviceKey: string) {
  return createPlainClient(url, serviceKey, { auth: { autoRefreshToken: false, persistSession: false } });
}

/**
 * Admin client with the service role key. Server-only. Used ONLY for creating,
 * resetting and deleting student accounts, after checking the caller is a teacher.
 */
export function createAdminClient() {
  if (DEMO) return createDemoClient(null) as unknown as ReturnType<typeof serviceClient>;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!serviceKey) throw new Error("SUPABASE_SERVICE_ROLE_KEY is missing from the environment variables.");
  return serviceClient(serviceKey);
}
