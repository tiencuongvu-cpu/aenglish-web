"use server";

/**
 * Each teacher's own comment bank (migration 013): comments they save once and click again later.
 * Row Level Security keeps every teacher to their own comments.
 */
import { teacherCtx } from "@/lib/teacher-ctx";

const MIGRATION = "This needs the database update first: run supabase/migrations/013-small-tools.sql in Supabase.";
const LIMIT = 80;

export type MyComment = { id: string; body: string };

export async function myComments(): Promise<MyComment[]> {
  const ctx = await teacherCtx();
  const { data } = await ctx.supabase.from("teacher_comments").select("id, body").eq("teacher_id", ctx.userId).order("created_at", { ascending: false }).limit(LIMIT);
  return (data ?? []) as MyComment[];
}

export async function saveComment(body: string): Promise<{ list?: MyComment[]; error?: string }> {
  const ctx = await teacherCtx();
  const text = body.replace(/\s+/g, " ").trim();
  if (text.length < 2) return { error: "Type or select the comment you want to save first." };
  if (text.length > 600) return { error: "That is too long to save. Select one or two sentences instead." };
  const { count } = await ctx.supabase.from("teacher_comments").select("id", { count: "exact", head: true }).eq("teacher_id", ctx.userId);
  if ((count ?? 0) >= LIMIT) return { error: `You have ${LIMIT} saved comments. Remove one first.` };
  const { error } = await ctx.supabase.from("teacher_comments").insert({ teacher_id: ctx.userId, body: text });
  if (error && !/duplicate|unique/i.test(error.message)) return { error: /teacher_comments/.test(error.message) ? MIGRATION : error.message };
  return { list: await myComments() };
}

export async function removeComment(id: string): Promise<{ list?: MyComment[]; error?: string }> {
  const ctx = await teacherCtx();
  const { error } = await ctx.supabase.from("teacher_comments").delete().eq("id", id).eq("teacher_id", ctx.userId);
  if (error) return { error: error.message };
  return { list: await myComments() };
}
