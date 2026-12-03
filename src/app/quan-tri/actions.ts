"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

async function adminClient() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Chưa đăng nhập.");
  const { data: p } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (p?.role !== "admin") throw new Error("Chỉ quản trị mới làm được việc này.");
  return supabase;
}

export async function setTeacherStatus(teacherId: string, status: "active" | "rejected" | "pending") {
  const supabase = await adminClient();
  await supabase.from("profiles").update({ status }).eq("id", teacherId).eq("role", "teacher");
  revalidatePath("/quan-tri");
}

export async function setPublished(postId: string, published: boolean) {
  const supabase = await adminClient();
  await supabase
    .from("posts")
    .update({ published, published_at: published ? new Date().toISOString() : null })
    .eq("id", postId);
  revalidatePath("/quan-tri");
  revalidatePath("/");
  revalidatePath("/tin-tuc");
}

export async function deletePost(postId: string) {
  const supabase = await adminClient();
  await supabase.from("posts").delete().eq("id", postId);
  revalidatePath("/quan-tri");
  revalidatePath("/");
}
