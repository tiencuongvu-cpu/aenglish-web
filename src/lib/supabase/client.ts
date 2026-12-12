import { createBrowserClient } from "@supabase/ssr";

function browserClient() {
  return createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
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
