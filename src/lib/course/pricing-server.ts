import { getSettings } from "@/lib/content/settings";
import type { Pricing } from "./pricing";

/** The prices and offer the admin set (Admin > Prices and offers), or the defaults. */
export async function getPricing(): Promise<Pricing> {
  return (await getSettings()).pricing;
}
