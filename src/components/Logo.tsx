import Link from "next/link";

/** Speech-bubble mark + wordmark. "light" is for dark backgrounds. */
export default function Logo({ href = "/", light = false }: { href?: string; light?: boolean }) {
  return (
    <Link href={href} className="group flex items-center gap-2.5" aria-label="An English home">
      <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true" className="transition group-hover:-rotate-6">
        <path
          d="M9 3h22a6 6 0 0 1 6 6v15a6 6 0 0 1-6 6H19l-8 7v-7H9a6 6 0 0 1-6-6V9a6 6 0 0 1 6-6Z"
          fill="#4433f0"
          stroke={light ? "#fbf7ef" : "#17152b"}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <text x="19.5" y="24" textAnchor="middle" fill="#fff" fontSize="20" fontStyle="italic" fontWeight="700" style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}>
          a
        </text>
        <circle cx="31" cy="8.5" r="4.2" fill="#d6f57d" stroke={light ? "#fbf7ef" : "#17152b"} strokeWidth="2" />
      </svg>
      <span className={`font-display text-[21px] leading-none font-semibold tracking-tight ${light ? "text-paper" : "text-ink"}`}>
        An <em className={`font-medium ${light ? "text-lime-300" : "text-brand-600"}`}>English</em>
      </span>
    </Link>
  );
}
