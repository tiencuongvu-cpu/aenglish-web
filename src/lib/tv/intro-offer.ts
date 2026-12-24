/**
 * What the recorded offer ending of the Aenglish TV intro says (public/tv/intro-offer.mp3, intro.json "endings.offer").
 * The voice cannot change by itself, so the home page plays that ending only while Admin > Prices and offers still
 * matches it; with any other offer the plain intro plays (no wrong numbers). After a new offer, change intro.json,
 * run scripts/audio/build-intro.py and update these values.
 */
import type { Pricing } from "@/lib/course/pricing";

export const INTRO_OFFER_RECORDED = { pct: 30, ends: "2027-03-31", pointsMax: 20 } as const;

export const introOfferMatches = (p: Pricing) =>
  p.offer.pct === INTRO_OFFER_RECORDED.pct && p.offer.ends === INTRO_OFFER_RECORDED.ends && p.pointsMax === INTRO_OFFER_RECORDED.pointsMax;
