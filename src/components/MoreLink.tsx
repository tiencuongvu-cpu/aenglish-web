import Link from "next/link";

/** How many cards a long list shows first: enough to browse, light enough to open fast on a phone. */
export const FIRST_CARDS = 30;

/** "Show more" under a long list: the same page with more cards, without jumping to the top. */
export default function MoreLink({ href, shown, total }: { href: string; shown: number; total: number }) {
  if (shown >= total) return null;
  return (
    <p className="text-center">
      <Link prefetch={false} scroll={false} href={href} className="btn-ghost">Show all {total}</Link>
      <span className="mt-2 block text-sm text-mute">You see the first {shown}.</span>
    </p>
  );
}
