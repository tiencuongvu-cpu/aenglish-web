/* eslint-disable */
import { demoData } from "@/lib/demo/client";
import { toStory } from "@/lib/pig/coach";
const posts = (demoData() as any).posts.filter((p: any) => p.published && p.kind === "news")
  .sort((a: any, b: any) => String(b.published_at).localeCompare(String(a.published_at))).slice(0, 12);
console.log(JSON.stringify(posts.map(toStory)));
