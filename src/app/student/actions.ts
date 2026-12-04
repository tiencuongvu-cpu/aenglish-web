"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function joinClass(_prev: unknown, formData: FormData) {
  const code = String(formData.get("code") ?? "").trim().toUpperCase();
  if (!/^[A-Z0-9]{6}$/.test(code)) return { error: "A class code has 6 letters or numbers, for example 3FA9C2." };
  const supabase = await createClient();
  const { error } = await supabase.rpc("join_class", { code });
  if (error) return { error: "We couldn't find a class with that code. Please check it with your teacher." };
  revalidatePath("/student");
  return { ok: "You've joined the class!" };
}
