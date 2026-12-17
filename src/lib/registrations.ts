/** Course registrations sent from /courses/register (kept in "messages", topic "course"). */
import { courseBySlug, OFFER, offerPrice, type Course } from "@/lib/course/catalogue";

export type RegStatus = "new" | "contacted" | "placed" | "declined";
export const REG_STATUS_LABEL: Record<RegStatus, string> = { new: "New", contacted: "Contacted", placed: "Placed in a class", declined: "Declined" };

/** The registration's price: the course price, less the early-bird offer if they registered before it ended. */
export function registrationPrice(details: Record<string, unknown> | null, createdAt: string): { course: Course | undefined; list: number; early: number; amount: number } {
  const course = courseBySlug(String(details?.course ?? ""));
  const list = course?.price ?? Number(details?.price ?? 0);
  const at = String(details?.registeredAt ?? createdAt);
  const early = list && (Number(details?.offer ?? 0) > 0 || new Date(at).getTime() <= new Date(OFFER.ends).getTime()) ? list - offerPrice(list) : 0;
  return { course, list, early, amount: list - early };
}

export const isRegistration = (m: { topic?: string | null; details?: unknown }) =>
  m.topic === "course" && (m.details as { kind?: string } | null)?.kind === "course-registration";
