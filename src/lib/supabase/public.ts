import { createClient as createPlainClient } from "@supabase/supabase-js";
import { createDemoClient } from "@/lib/demo/client";
import { DEMO } from "@/lib/demo/mode";

/**
 * Supabase client for public data (published posts, site text, the pig board), acting as a visitor.
 * It never reads cookies, so results can be cached and shared by every visitor (see src/lib/content/cache.ts).
 */
export function createPublicClient() {
  if (DEMO) return createDemoClient(null) as unknown as ReturnType<typeof plain>;
  return plain();
}

function plain() {
  return createPlainClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
  });
}
