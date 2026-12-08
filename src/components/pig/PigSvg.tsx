import { MOUTHS, scaleOf, type Mood } from "@/lib/pig/engine";

/** The pig in its pen. Grows with its weight; the mouth and brows show its mood. */
export default function PigSvg({ kg, mood, motion, className = "" }: { kg: number; mood: Mood; motion?: "hop" | "wobble" | null; className?: string }) {
  const s = scaleOf(kg);
  return (
    <svg viewBox="0 0 300 230" className={className} role="img" aria-label={`A pig weighing ${kg.toFixed(1)} kg, looking ${mood}`}>
      <rect x="0" y="0" width="300" height="128" fill="#e2f3ff" />
      <rect x="0" y="128" width="300" height="102" fill="#f1fad6" />
      <circle cx="252" cy="34" r="16" fill="#ffe27a" stroke="#17152b" strokeWidth="2" />
      {/* fence */}
      <g fill="#ffe8da" stroke="#17152b" strokeWidth="2">
        <rect x="-4" y="74" width="308" height="9" rx="3" />
        <rect x="-4" y="102" width="308" height="9" rx="3" />
        {[18, 88, 200, 270].map((x) => (
          <rect key={x} x={x} y="58" width="12" height="70" rx="3" />
        ))}
      </g>
      <ellipse cx="56" cy="204" rx="40" ry="8" fill="#8a6a4d" opacity=".45" />
      {/* the scale the pig stands on */}
      <rect x="70" y="204" width="160" height="10" rx="5" fill="#17152b" opacity=".2" />
      <g style={{ transform: `scale(${s})`, transformOrigin: "150px 205px", transition: "transform 1s cubic-bezier(.3,1.5,.5,1)" }}>
        <g className={motion === "hop" ? "pig-hop" : motion === "wobble" ? "pig-wobble" : ""}>
          <ellipse cx="150" cy="205" rx="66" ry="7" fill="#17152b" opacity=".15" />
          <path className="pig-tail" d="M206 150 q14 -6 10 -16 q-4 -8 -10 -2 q-4 6 4 8" fill="none" stroke="#d8627e" strokeWidth="4" strokeLinecap="round" />
          <rect x="108" y="170" width="16" height="32" rx="7" fill="#d8627e" />
          <rect x="176" y="170" width="16" height="32" rx="7" fill="#d8627e" />
          <ellipse cx="160" cy="152" rx="58" ry="40" fill="#f4a3b5" stroke="#17152b" strokeWidth="2" />
          <rect x="122" y="172" width="16" height="32" rx="7" fill="#f4a3b5" stroke="#17152b" strokeWidth="2" />
          <rect x="190" y="172" width="16" height="32" rx="7" fill="#f4a3b5" stroke="#17152b" strokeWidth="2" />
          <path d="M88 88 l-6 -26 l24 14z" fill="#d8627e" stroke="#17152b" strokeWidth="2" strokeLinejoin="round" />
          <path d="M140 84 l14 -22 l2 28z" fill="#d8627e" stroke="#17152b" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="118" cy="120" r="38" fill="#f4a3b5" stroke="#17152b" strokeWidth="2" />
          <ellipse cx="94" cy="132" rx="8" ry="5" fill="#d8627e" opacity=".45" />
          <ellipse cx="146" cy="132" rx="8" ry="5" fill="#d8627e" opacity=".45" />
          {mood === "sleepy" ? (
            <g stroke="#2a1a1f" strokeWidth="3" strokeLinecap="round" fill="none">
              <path d="M99 113 q5 4 10 0" />
              <path d="M129 113 q5 4 10 0" />
            </g>
          ) : (
            <g>
              <ellipse className="pig-eye" cx="104" cy="112" rx="4.5" ry="5.5" fill="#2a1a1f" />
              <ellipse className="pig-eye" cx="134" cy="112" rx="4.5" ry="5.5" fill="#2a1a1f" />
            </g>
          )}
          {(mood === "grumpy" || mood === "confused") && (
            <g stroke="#2a1a1f" strokeWidth="2.5" strokeLinecap="round">
              <line x1="97" y1="101" x2="110" y2="105" />
              <line x1="141" y1="101" x2="128" y2="105" />
            </g>
          )}
          <ellipse cx="119" cy="130" rx="15" ry="11" fill="#d8627e" stroke="#17152b" strokeWidth="2" />
          <ellipse cx="114" cy="130" rx="2.6" ry="4" fill="#9c3b55" />
          <ellipse cx="124" cy="130" rx="2.6" ry="4" fill="#9c3b55" />
          <path d={MOUTHS[mood] ?? MOUTHS.happy} fill="none" stroke="#9c3b55" strokeWidth="3" strokeLinecap="round" />
        </g>
      </g>
      {mood === "sleepy" && (
        <text x="160" y="70" fontFamily="var(--font-patrick), cursive" fontSize="22" fill="#5e5a72">
          z z z
        </text>
      )}
    </svg>
  );
}
