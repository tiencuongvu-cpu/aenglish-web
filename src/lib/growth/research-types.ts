/** Types and labels for Research & Scholarship, safe to use in browser components (no server imports). */
import type { CheckItem } from "./types";

export type Scholarship = {
  id: string;
  ref_key: string | null;
  name: string;
  country: string | null;
  degree: "master" | "phd" | "either";
  intake: string | null;
  opens_on: string | null;
  closes_on: string | null;
  status: "watching" | "preparing" | "submitted" | "interview" | "offer" | "accepted" | "declined" | "skipped";
  requirements: string | null;
  checklist: CheckItem[];
  link: string | null;
  notes: string | null;
};

export type Consent = { id: string; student_id: string; study: string; given_by: string; given_on: string; withdrawn_on: string | null; notes: string | null; name: string };
export type Sample = { id: string; code: string; study: string; student_id: string; ai_band: number | null; rater1_band: number | null; rater2_band: number | null; notes: string | null; created_at: string; active: boolean };

export const SCH_STATUS_LABEL: Record<Scholarship["status"], string> = {
  watching: "Watching",
  preparing: "Preparing",
  submitted: "Submitted",
  interview: "Interview",
  offer: "Offer",
  accepted: "Accepted",
  declined: "Not this time",
  skipped: "Skipped",
};
export const SCH_STATUS_STYLE: Record<Scholarship["status"], string> = {
  watching: "bg-white",
  preparing: "bg-butter-300",
  submitted: "bg-sky-100",
  interview: "bg-lilac-100",
  offer: "bg-lime-300",
  accepted: "bg-lime-500 text-white",
  declined: "bg-rose-100",
  skipped: "bg-paper-2 text-mute",
};
