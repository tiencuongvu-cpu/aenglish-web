import { redirect } from "next/navigation";

/** The account button on ADSAT's static pages: remembers the school and opens the right dashboard. */
export const dynamic = "force-dynamic";
export function GET() {
  redirect("/site/adsat");
}
