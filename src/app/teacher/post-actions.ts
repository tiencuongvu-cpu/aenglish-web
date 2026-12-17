"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { slugify } from "@/lib/posts";
import { makeTags, readTags } from "@/lib/tips/taxonomy";

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();

async function ctx() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("You are not signed in.");
  const { data: p } = await supabase.from("profiles").select("role, status").eq("id", user.id).single();
  if (!p || !["teacher", "admin"].includes(p.role) || p.status !== "active") throw new Error("You do not have permission to do this.");
  return { supabase, userId: user.id, isAdmin: p.role === "admin" };
}

/** Teachers save drafts; the admin can publish straight away. */
export async function savePost(_prev: unknown, formData: FormData) {
  const { supabase, userId, isAdmin } = await ctx();
  const title = str(formData, "title");
  if (!title) return { error: "Your post needs a title." };
  const kind = str(formData, "kind") || "blog";
  const publish = isAdmin && formData.get("publish") === "on";
  const { error } = await supabase.from("posts").insert({
    kind,
    title,
    slug: `${slugify(title)}-${Date.now().toString(36).slice(-4)}`,
    excerpt: str(formData, "excerpt"),
    body: str(formData, "body"),
    level: str(formData, "level") || null,
    tags: kind === "blog" ? makeTags(readTags(str(formData, "tags").split(","))) : [],
    author_id: userId,
    published: publish,
    published_at: publish ? new Date().toISOString() : null,
  });
  if (error) return { error: `Could not save: ${error.message}` };
  revalidatePath("/teacher/posts");
  revalidatePath("/admin");
  revalidatePath("/");
  return { ok: publish ? "Published on the website." : "Draft saved. The admin will review and publish it." };
}

export async function deleteDraft(postId: string) {
  const { supabase } = await ctx();
  await supabase.from("posts").delete().eq("id", postId);
  revalidatePath("/teacher/posts");
  revalidatePath("/admin");
}
