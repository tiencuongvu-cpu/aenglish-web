/** Friendly illustrated portrait of An (founder): a smiling girl with dark hair. Not a photo. */
export default function AnAvatar({ size = 48, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} role="img" aria-label="An, smiling">
      <circle cx="32" cy="32" r="32" fill="#fff6d9" />
      {/* hair back */}
      <path d="M13 34c0-14 8-23 19-23s19 9 19 23v16c-4 3-8 4-12 4H25c-4 0-8-1-12-4V34Z" fill="#1d1a22" />
      {/* neck + shirt */}
      <path d="M26 46h12v6H26z" fill="#f1c29e" />
      <path d="M14 64c1-8 8-13 18-13s17 5 18 13H14Z" fill="#3d5dff" />
      {/* face */}
      <ellipse cx="32" cy="33" rx="13" ry="14.5" fill="#f8d2b2" />
      {/* bangs */}
      <path d="M18.5 30c1-9 6.5-14.5 13.5-14.5S44.6 21 45.6 30c-5-1-9-4-11.5-8-2.5 4.5-8 7.5-15.6 8Z" fill="#1d1a22" />
      {/* hair clip star */}
      <path d="m43.5 17.5 1.1 2.4 2.6.3-1.9 1.8.5 2.6-2.3-1.3-2.3 1.3.5-2.6-1.9-1.8 2.6-.3 1.1-2.4Z" fill="#ffc629" stroke="#1d1a22" strokeWidth=".8" strokeLinejoin="round" />
      {/* eyes (smiling) */}
      <path d="M24.5 34.5c1.2-1.6 3.6-1.6 4.8 0M34.7 34.5c1.2-1.6 3.6-1.6 4.8 0" stroke="#1d1a22" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      {/* cheeks */}
      <circle cx="23.5" cy="39" r="2.6" fill="#f59ab0" opacity=".7" />
      <circle cx="40.5" cy="39" r="2.6" fill="#f59ab0" opacity=".7" />
      {/* big smile */}
      <path d="M27 40.5c1.3 3.4 8.7 3.4 10 0Z" fill="#c2415f" stroke="#1d1a22" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  );
}
