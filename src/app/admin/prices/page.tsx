import Link from "next/link";
import PriceForm from "@/components/admin/PriceForm";
import { requireRole } from "@/lib/auth";
import { getSettings, promoView } from "@/lib/content/settings";
import { priceTokens } from "@/lib/course/pricing";
import { INTRO_OFFER_RECORDED, introOfferMatches } from "@/lib/tv/intro-offer";
import { COURSES } from "@/lib/course/catalogue";

export const metadata = { title: "Prices and offers" };

export default async function PricesPage() {
  const { supabase } = await requireRole("admin");
  const [{ pricing, promo }, cap] = await Promise.all([getSettings(), supabase.rpc("points_cap")]);
  // The banner as visitors see it now (price codes filled in), and whether it shows.
  const banner = promoView(promo, priceTokens(pricing));
  const bannerText = banner.live ? [banner.promo.title, banner.promo.text].filter(Boolean).join(" ") : "";
  const tvNote = introOfferMatches(pricing)
    ? ""
    : `Aenglish TV plays its plain intro now, because its spoken offer ending was recorded for ${INTRO_OFFER_RECORDED.pct}% off until ${INTRO_OFFER_RECORDED.ends} (and up to ${INTRO_OFFER_RECORDED.pointsMax}% with points). Ask Claude to record a new ending if you want the TV to announce this offer.`;

  return (
    <>
      <div>
        <p className="eyebrow">Prices and offers</p>
        <h1 className="h1 mt-2">Course prices, the offer and points</h1>
        <p className="mt-2 max-w-2xl text-mute">
          Change a number and press <b>Save prices</b>. The{" "}
          <Link href="/courses" target="_blank" className="font-bold text-brand-700 underline">courses page</Link>, every course page, the register form, the points page and the home page, including the big banner at the top, use the new prices straight away. New fee bills use the price a student saw when they registered.
        </p>
      </div>
      <PriceForm
        initial={pricing}
        courses={COURSES.map((c) => ({ slug: c.slug, name: c.name, series: c.series }))}
        bannerText={bannerText}
        tvNote={tvNote}
        capReady={!cap.error}
      />
    </>
  );
}
