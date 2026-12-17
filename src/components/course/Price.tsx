import Link from "next/link";
import { OFFER, offerOpen, offerPrice, vnd, type Course } from "@/lib/course/catalogue";

/** A course's price, with the spring offer while it runs (until 31 Dec 2026, Hà Nội time). */
export default function Price({ course, size = "md", now }: { course: Course; size?: "md" | "lg"; now?: Date }) {
  const open = offerOpen(now);
  const big = size === "lg" ? "text-4xl" : "text-2xl";
  return (
    <div>
      {open ? (
        <>
          <p className="text-sm text-mute">
            <span className="line-through">{vnd(course.price)}</span> <span className="chip ml-1 bg-tang-500 px-2 py-0.5 text-xs font-bold">−{OFFER.pct}%</span>
          </p>
          <p className={`font-display font-bold ${big}`}>{vnd(offerPrice(course.price))}</p>
          <p className="text-xs font-semibold text-ink-2">Spring offer: register by {OFFER.label}</p>
        </>
      ) : (
        <p className={`font-display font-bold ${big}`}>{vnd(course.price)}</p>
      )}
      <p className="mt-1 text-xs text-mute">
        per course · up to {OFFER.pointsMax}% more off with{" "}
        <Link href="/points" className="font-semibold underline">
          Aenglish points
        </Link>
      </p>
    </div>
  );
}
