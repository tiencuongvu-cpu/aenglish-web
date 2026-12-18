/** Scholarship card shape and status labels: no server imports, so client components can use them. */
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
