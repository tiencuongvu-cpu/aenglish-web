import Link from "next/link";
import { vnd, type Course } from "@/lib/course/catalogue";
import { listPrice, offerLabel, offerOpen, offerPrice, type Pricing } from "@/lib/course/pricing";

/** A course's price, with the early-registration offer while it runs. Prices come from Admin > Prices and offers. */
export default function Price({ course, pricing, size = "md", now }: { course: Course; pricing: Pricing; size?: "md" | "lg"; now?: Date }) {
  const open = offerOpen(pricing, now);
  const list = listPrice(course, pricing);
  const big = size === "lg" ? "text-4xl" : "text-2xl";
  return (
    <div>
      {open ? (
        <>
          <p className="text-sm text-mute">
            <span className="line-through">{vnd(list)}</span> <span className="chip ml-1 bg-tang-500 px-2 py-0.5 text-xs font-bold">−{pricing.offer.pct}%</span>
          </p>
          <p className={`font-display font-bold ${big}`} data-price={offerPrice(list, pricing)}>{vnd(offerPrice(list, pricing))}</p>
          <p className="text-xs font-semibold text-ink-2">{pricing.offer.name}: register by {offerLabel(pricing)}</p>
        </>
      ) : (
        <p className={`font-display font-bold ${big}`} data-price={list}>{vnd(list)}</p>
      )}
      {pricing.pointsMax > 0 && (
        <p className="mt-1 text-xs text-mute">
          per course · up to {pricing.pointsMax}% more off with{" "}
          <Link href="/points" className="font-semibold underline">
            Aenglish points
          </Link>
        </p>
      )}
    </div>
  );
}
