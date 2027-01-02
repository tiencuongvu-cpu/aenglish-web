import { cookies } from "next/headers";
import { DEMO, DEMO_COOKIE } from "@/lib/demo/mode";
import { createClient } from "@/lib/supabase/server";

/** Ends the session of the platform this request belongs to. Server actions and route handlers only (it clears cookies). */
export async function endSession() {
  if (DEMO) {
    (await cookies()).delete(DEMO_COOKIE);
    (await cookies()).delete("an_demo_hint");
    return;
  }
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();
  await supabase.auth.signOut();
  // The admin may be signed in on both platforms with the same account: leave both. A different account stays.
  for (const s of ["aenglish", "adsat"] as const) {
    const other = await createClient(s), { data } = await other.auth.getSession();
    if (session && data.session?.user.id === session.user.id) await other.auth.signOut({ scope: "local" });
  }
}
