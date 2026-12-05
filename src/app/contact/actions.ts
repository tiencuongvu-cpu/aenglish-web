"use server";

import { createClient } from "@/lib/supabase/server";
import { DEMO } from "@/lib/demo/mode";

export type ContactState = { error?: string; ok?: string } | undefined;
const TOPICS = ["course", "level", "teach", "general"];

export async function sendMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const get = (k: string) => String(formData.get(k) ?? "").trim();
  // A hidden field that people never see; bots often fill it in.
  if (get("website")) return { ok: "Thank you! Your message has been sent." };
  const name = get("name");
  const email = get("email");
  const topic = TOPICS.includes(get("topic")) ? get("topic") : "general";
  const body = get("body");
  if (!name || !email || !body) return { error: "Please fill in your name, email and message." };
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { error: "Please check your email address." };
  if (body.length < 5) return { error: "Your message is a little short. Tell us a bit more." };
  if (body.length > 4000 || name.length > 120) return { error: "Your message is too long. Please keep it under 4,000 characters." };

  if (DEMO) return { ok: "Thank you! (Demo mode: messages are not saved.)" };

  const supabase = await createClient();
  const { error } = await supabase.from("messages").insert({ name, email, topic, body });
  if (error) return { error: "Sorry, we could not send your message. Please try again or email us." };
  return { ok: `Thank you, ${name.split(" ").pop()}! We will reply to ${email} soon.` };
}
