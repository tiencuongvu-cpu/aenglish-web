import Link from "next/link";
import PriceForm from "@/components/admin/PriceForm";
import { requireRole } from "@/lib/auth";
import { getSettings } from "@/lib/content/settings";
import { COURSES } from "@/lib/course/catalogue";

export const metadata = { title: "Prices and offers" };

export default async function PricesPage() {
  const { supabase } = await requireRole("admin");
  const [{ pricing, promo }, cap] = await Promise.all([getSettings(), supabase.rpc("points_cap")]);
  const bannerText = promo.enabled ? [promo.title, promo.text].filter(Boolean).join(" ") : "";

  return (
    <>
      <div>
        <p className="eyebrow">Prices and offers</p>
        <h1 className="h1 mt-2">Course prices, the offer and points</h1>
        <p className="mt-2 max-w-2xl text-mute">
          Change a number and press <b>Save prices</b>. The{" "}
          <Link href="/courses" target="_blank" className="font-bold text-brand-700 underline">courses page</Link>, every course page, the register form, the points page and the home page use the new prices straight away. New fee bills use the price a student saw when they registered.
        </p>
      </div>
      <PriceForm
        initial={pricing}
        courses={COURSES.map((c) => ({ slug: c.slug, name: c.name, series: c.series }))}
        bannerText={bannerText}
        capReady={!cap.error}
      />
    </>
  );
}
