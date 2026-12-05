"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

async function adminClient() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("You are not signed in.");
  const { data: p } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (p?.role !== "admin") throw new Error("Only the admin can do this.");
  return supabase;
}

export async function setTeacherStatus(teacherId: string, status: "active" | "rejected" | "pending") {
  const supabase = await adminClient();
  await supabase.from("profiles").update({ status }).eq("id", teacherId).eq("role", "teacher");
  revalidatePath("/admin");
}

export async function setPublished(postId: string, published: boolean) {
  const supabase = await adminClient();
  await supabase
    .from("posts")
    .update({ published, published_at: published ? new Date().toISOString() : null })
    .eq("id", postId);
  revalidatePath("/admin");
  revalidatePath("/");
  revalidatePath("/library");
}

export async function deletePost(postId: string) {
  const supabase = await adminClient();
  await supabase.from("posts").delete().eq("id", postId);
  revalidatePath("/admin");
  revalidatePath("/");
}

export async function setMessageHandled(messageId: string, handled: boolean) {
  const supabase = await adminClient();
  await supabase.from("messages").update({ handled }).eq("id", messageId);
  revalidatePath("/admin");
}

export async function deleteMessage(messageId: string) {
  const supabase = await adminClient();
  await supabase.from("messages").delete().eq("id", messageId);
  revalidatePath("/admin");
}
