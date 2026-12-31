"use server";

import { BI_MAX } from "@/lib/bilingual";
import { teacherCtx } from "@/lib/teacher-ctx";
import { translateText } from "@/lib/translate";

/** The translate buttons on texts for parents (BiText). Teachers and the admin only; saves and sends nothing. */
export async function translateDraft(text: string, to: "en" | "vi"): Promise<{ text?: string; notes?: string[]; error?: string }> {
  try {
    await teacherCtx();
  } catch (e) {
    return { error: (e as Error).message };
  }
  const src = String(text ?? "").trim();
  if (!src) return { error: "Write the text first." };
  if (src.length > BI_MAX) return { error: `This text is too long to translate (the most is ${BI_MAX} characters).` };
  const r = await translateText(src, to === "en" ? "en" : "vi");
  return r ?? { error: `The AI is busy or today's AI limit is used up. Try again in a minute, or write the ${to === "vi" ? "Vietnamese" : "English"} part yourself.` };
}
