"use server";

import { usesOffer } from "@/lib/course/price-tokens";
import { revalidatePath, revalidateTag } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { SETTINGS_TAG } from "@/lib/content/cache";
import { normalizePricing, offerOpen } from "@/lib/course/pricing";
import { SERIES } from "@/lib/course/series";
import { getSettings } from "@/lib/content/settings";

type Result = { ok?: string; error?: string } | undefined;

/** Admin > Prices and offers: one save changes every price on the site (courses, register form, points, banner date, FAQ). */
export async function savePricing(_prev: Result, formData: FormData): Promise<Result> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "You are not signed in." };
  const { data: me } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (me?.role !== "admin") return { error: "Only the admin can change prices." };

  let raw: unknown;
  try {
    raw = JSON.parse(String(formData.get("value") ?? ""));
  } catch {
    return { error: "Something went wrong reading the form. Please try again." };
  }
  const value = normalizePricing(raw);
  if (SERIES.some((s) => value[s.id] < 1000)) return { error: "Each course price must be at least 1,000đ." };
  if (value.offer.enabled && value.offer.starts && value.offer.starts > value.offer.ends) return { error: "The offer's last day must be on or after its first day." };

  // The points limit is also checked by the database when a student uses points (redeem_points).
  // A limit other than 20% needs database update 023 (points_cap); until then keep 20%.
  if (value.pointsMax !== 20) {
    const { error } = await supabase.rpc("points_cap");
    if (error) return { error: "The points limit can stay at 20% for now: changing it needs a small database update first. Everything else can be saved." };
  }

  const { error } = await supabase.from("site_settings").upsert({ key: "pricing", value, updated_at: new Date().toISOString() }, { onConflict: "key" });
  if (error) return { error: error.message };
  revalidateTag(SETTINGS_TAG);
  revalidatePath("/", "layout");
  return { ok: "Saved. Every price on the website now uses these numbers." };
}

/** "Put it on the banner" on the prices page: the AI draft replaces the banner words; links, colours and switches stay. */
export async function applyPromoDraft(draft: { badge: string; title: string; highlight: string; text: string; points: string[]; ctaLabel: string }): Promise<Result> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "You are not signed in." };
  const { data: me } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (me?.role !== "admin") return { error: "Only the admin can change the banner." };
  const t = (v: unknown, n: number) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, n);
  const { promo, pricing } = await getSettings();
  const open = offerOpen(pricing);
  const value = {
    ...promo,
    badge: t(draft.badge, 40),
    title: t(draft.title, 90),
    highlight: t(draft.highlight, 40),
    text: t(draft.text, 320),
    points: (Array.isArray(draft.points) ? draft.points : []).map((p) => t(p, 60)).filter(Boolean).slice(0, 4),
    ctaLabel: t(draft.ctaLabel, 30) || promo.ctaLabel,
    until: promo.until,
  };
  // A banner written with offer codes hides by itself when the offer ends, so it needs no end date; one written
  // with plain words about the offer stops on the offer's last day.
  const words = [value.badge, value.title, value.highlight, value.text, ...value.points].join(" ");
  value.until = usesOffer(words) ? "" : open ? pricing.offer.ends : promo.until;
  if (!value.title) return { error: "This draft has no headline. Try again." };
  const { error } = await supabase.from("site_settings").upsert({ key: "promo", value, updated_at: new Date().toISOString() }, { onConflict: "key" });
  if (error) return { error: error.message };
  revalidateTag(SETTINGS_TAG);
  revalidatePath("/", "layout");
  return { ok: "The banner at the top of the home page now says this." };
}
