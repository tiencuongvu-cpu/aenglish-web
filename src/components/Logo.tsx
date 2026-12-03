import Link from "next/link";

export default function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="flex items-center gap-2.5" aria-label="An English – trang chủ">
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
        <rect width="34" height="34" rx="10" fill="#3343d6" />
        <path d="M9 24.5 15.2 9.5h3.6L25 24.5h-3.7l-1.3-3.4h-6l-1.3 3.4H9Zm6.1-6.4h3.8L17 13.1l-1.9 5Z" fill="#fff" />
        <circle cx="26.5" cy="8" r="3.2" fill="#ff6a3d" />
      </svg>
      <span className="text-lg font-extrabold tracking-tight text-ink">
        An <span className="text-brand-600">English</span>
      </span>
    </Link>
  );
}
