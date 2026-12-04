import { createBrowserClient } from "@supabase/ssr";
import { createDemoClient } from "@/lib/demo/client";
import { DEMO } from "@/lib/demo/mode";

function browserClient() {
  return createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
}

export function createClient() {
  if (DEMO) return createDemoClient(null) as unknown as ReturnType<typeof browserClient>;
  return browserClient();
}
