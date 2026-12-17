/** Course registrations sent from /courses/register (kept in "messages", topic "course"). */
import { courseBySlug, type Course } from "@/lib/course/catalogue";
import { inOffer, listPrice, type Pricing } from "@/lib/course/pricing";

export type RegStatus = "new" | "contacted" | "placed" | "declined";
export const REG_STATUS_LABEL: Record<RegStatus, string> = { new: "New", contacted: "Contacted", placed: "Placed in a class", declined: "Declined" };

/**
 * The registration's price, as it was when they registered: the list price and offer saved with the
 * registration (so a later price change in Admin > Prices and offers never changes a promise already made).
 * Older registrations without those fields use today's settings and whether they registered inside the offer.
 */
export function registrationPrice(details: Record<string, unknown> | null, createdAt: string, pricing: Pricing): { course: Course | undefined; list: number; pct: number; early: number; amount: number } {
  const course = courseBySlug(String(details?.course ?? ""));
  const savedList = Number(details?.price ?? 0);
  const list = savedList > 0 ? savedList : course ? listPrice(course, pricing) : 0;
  const at = new Date(String(details?.registeredAt ?? createdAt));
  const savedPct = details && "offer" in details ? Number(details.offer ?? 0) : NaN;
  const pct = Number.isFinite(savedPct) ? Math.max(0, Math.min(90, savedPct)) : inOffer(pricing, at) ? pricing.offer.pct : 0;
  const early = list && pct ? list - Math.round((list * (100 - pct)) / 100 / 1000) * 1000 : 0;
  return { course, list, pct, early, amount: list - early };
}

export const isRegistration = (m: { topic?: string | null; details?: unknown }) =>
  m.topic === "course" && (m.details as { kind?: string } | null)?.kind === "course-registration";
