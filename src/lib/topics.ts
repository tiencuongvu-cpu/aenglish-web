import type { Post } from "./posts";

/**
 * Lesson topics (IELTS-style themes) for the Library filter.
 * Topics are worked out from each post's title, excerpt and text, so new lessons get topics
 * automatically and no database change is needed. Strong words in the title/excerpt count most.
 * TOPIC_OVERRIDES fixes a lesson whose automatic topics are wrong (key = post slug).
 */
export const TOPICS = [
  { id: "environment", label: "Environment & climate", words: ["climate", "pollution", "polluted", "plastic", "recycl", "solar", "wind power", "wind turbine", "renewable", "electric car", "electric bus", "electric vehicle", "carbon", "emission", "waste", "throw away", "rubbish", "coal", "energy", "glacier", "ice", "dam", "clean air", "air quality", "forest"] },
  { id: "nature", label: "Animals & nature", words: ["animal", "bee", "bird", "tortoise", "turtle", "macaw", "puffin", "elephant", "leopard", "tiger", "penguin", "coral", "species", "wildlife", "bug", "insect", "ocean", "sea life", "marine", "mangrove", "river", "volcano", "earthquake", "nature", "national park", "reef"] },
  { id: "health", label: "Health & medicine", words: ["health", "disease", "vaccine", "vaccin", "malaria", "measles", "hiv", "tb ", "tuberculosis", "trachoma", "guinea worm", "medicine", "doctor", "hospital", "sleep", "exercise", "placebo", "antibiotic", "drown", "cancer", "gut", "microbe", "bacteria", "healthy", "move more", "lives saved", "lives"] },
  { id: "science", label: "Science & technology", words: ["science", "scientist", "technology", "invent", "engineer", "robot", "self-driving", "driverless", "artificial intelligence", "algorithm", "internet", "data centre", "satellite", "space", "gene", "dna", "research", "printing press", "machine", "screen"] },
  { id: "education", label: "Education & learning", words: ["school", "teacher", "classroom", "student", "education", "learn", "reading for pleasure", "curriculum", "university", "museum", "lesson", "children's reading"] },
  { id: "work", label: "Work & money", words: ["work", "job", "office", "four-day", "salary", "money", "poverty", "economy", "price", "cost", "advertis", "market", "shop", "business", "company", "happiness"] },
  { id: "society", label: "Society & people", words: ["society", "gender", "equal", "women", "family", "ageing", "older", "population", "prison", "crime", "volunteer", "charity", "hunger", "poverty", "community", "social media", "bubble", "tourist", "children"] },
  { id: "culture", label: "History & culture", words: ["history", "ancient", "century", "tradition", "culture", "museum", "music", "song", "story of", "journey of", "maps", "printing press", "time took control", "clock"] },
  { id: "food", label: "Food & drink", words: ["food", "eat", "meat", "plant-based", "vegetable", "fruit", "tea", "chocolate", "farm", "hunger", "drink", "rainbow", "maize", "cook"] },
  { id: "places", label: "Cities & travel", words: ["city", "cities", "town", "travel", "tourist", "tourism", "holiday", "building", "bicycle", "bus", "road", "transport", "noise", "rooftop"] },
  { id: "language", label: "Language & the mind", words: ["language", "bilingual", "brain", "memory", "remember", "forget", "think", "mind", "word"] },
] as const;

export type TopicId = (typeof TOPICS)[number]["id"];
export const TOPIC_LABEL = Object.fromEntries(TOPICS.map((t) => [t.id, t.label])) as Record<TopicId, string>;
export const isTopic = (s: string | undefined | null): s is TopicId => !!s && s in TOPIC_LABEL;

/** Fixes for lessons where the automatic topics are not quite right. */
export const TOPIC_OVERRIDES: Record<string, TopicId[]> = {
  "2026-02-north-sea-offshore-wind": ["environment"],
  "2026-02-olympic-hockey-climate-scientist": ["environment", "science"],
  "2026-04-edmonton-plastic-bags": ["environment"],
  "2026-06-kenya-teens-exhaust-filter": ["environment", "science"],
  "2026-07-eu-bans-destroying-unsold-clothes": ["environment"],
  "2026-10-bleached-coral-recovers-by-touch": ["nature"],
  "2026-01-good-night-sleep-well": ["health"],
  "2026-01-story-of-the-bicycle": ["culture", "places"],
  "2026-12-the-silk-roads": ["culture", "work"],
  "2026-12-do-trees-talk": ["science", "nature"],
  "2026-12-almost-alive-synthetic-cell": ["science", "nature"],
  "2026-12-roman-telescope-first-images": ["science"],
  "2026-12-economy-of-expectations": ["work", "society"],
  "2026-12-buy-now-pay-later": ["work", "society"],
  "2026-02-tragedy-of-the-commons": ["environment", "society"],
  "2026-03-drinking-the-sea": ["environment", "science"],
  "2026-03-the-journey-of-tea": ["food", "culture"],
  "2026-03-light-pollution": ["environment", "nature"],
  "2026-04-water-is-life": ["nature", "health"],
  "2026-04-online-or-classroom": ["education", "science"],
  "2026-04-space-junk": ["science", "environment"],
  "2026-05-too-many-tourists": ["places", "society"],
  "2026-06-the-printing-press": ["culture", "science"],
  "2026-08-whats-the-weather-like": ["nature"],
  "2026-08-rivers-of-ice": ["environment", "nature"],
  "2026-08-the-story-of-chocolate": ["food", "culture"],
  "2026-10-music-and-memory": ["language", "culture"],
};

const norm = (s: string) =>
  ` ${s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9'\- ]+/g, " ")
    .replace(/\s+/g, " ")} `;

const count = (hay: string, w: string) => {
  // Match at a word start (" bee" matches "bees" but not "been"? -> also check next char for short words).
  let n = 0;
  let i = hay.indexOf(` ${w}`);
  while (i !== -1) {
    const next = hay[i + w.length + 1] ?? " ";
    if (w.length > 4 || /[ s]/.test(next)) n++;
    i = hay.indexOf(` ${w}`, i + 1);
  }
  return n;
};

const cache = new Map<string, TopicId[]>();

/** The one or two topics a post belongs to (empty for Hall of Fame notes). */
export function topicsOf(post: Pick<Post, "slug" | "kind" | "title" | "excerpt" | "body">): TopicId[] {
  if (post.kind === "shoutout") return [];
  if (TOPIC_OVERRIDES[post.slug]) return TOPIC_OVERRIDES[post.slug];
  const key = `${post.slug}:${post.title}:${post.excerpt.length}:${post.body.length}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const head = norm(`${post.title} ${post.excerpt}`);
  // Only the reading text, not the IELTS practice sections, which use general exam words.
  const text = norm(post.body.split(/\n##\s*IELTS/i)[0].slice(0, 6000));
  const scored = TOPICS.map((t) => ({
    id: t.id as TopicId,
    score: t.words.reduce((s, w) => s + count(head, w) * 6 + Math.min(count(text, w), 4), 0),
  }))
    .filter((t) => t.score >= 4)
    .sort((a, b) => b.score - a.score);
  const best = scored[0]?.score ?? 0;
  const out = scored.filter((t, i) => i === 0 || (i === 1 && t.score >= best * 0.6)).map((t) => t.id);
  cache.set(key, out);
  return out;
}

/** Keyword search: every word must appear somewhere; title hits rank highest. Returns 0 for no match. */
export function searchScore(post: Pick<Post, "title" | "excerpt" | "body" | "level">, q: string): number {
  const words = norm(q).trim().split(" ").filter((w) => w.length > 1);
  if (!words.length) return 1;
  const title = norm(post.title);
  const excerpt = norm(post.excerpt);
  const body = norm(post.body);
  let score = 0;
  for (const w of words) {
    const s = (title.includes(w) ? 10 : 0) + (excerpt.includes(w) ? 4 : 0) + (body.includes(` ${w}`) ? 1 : 0);
    if (!s) return 0;
    score += s;
  }
  return score;
}
