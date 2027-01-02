/**
 * Checks the "Write with AI" helpers and the weekly story email WITHOUT a real AI: first with no AI
 * key (every helper must return a clearly labelled ready-made text), then with a fake AI that answers
 * good, messy, broken and "busy" replies. Run: npx jiti scripts/check-content-ai.ts
 */
import { readFileSync, readdirSync } from "node:fs";

let bad = 0;
const ok = (cond: unknown, m: string) => {
  if (cond) console.log("✓", m);
  else {
    bad++;
    console.error("✗", m);
  }
};

const LESSON_FILE = readdirSync("content/news-2026").find((f) => f.startsWith("01-"))!;
const raw = readFileSync(`content/news-2026/${LESSON_FILE}`, "utf8");
const front = Object.fromEntries([...raw.matchAll(/^(\w+): (.*)$/gm)].map((m) => [m[1], m[2]]));
const lessonBody = raw.replace(/^---[\s\S]*?---\n/, "");

async function main() {
  // No key: make sure nothing reaches a real AI.
  for (const k of ["GEMINI_API_KEY", "GOOGLE_AI_API_KEY", "WRITING_AI_API_KEY", "AI_API_KEY", "GROQ_API_KEY", "GROQ", "GROK", "GROK_API_KEY"]) delete process.env[k];
  process.env.CONTENT_AI_DAILY_LIMIT = "100";
  const ai = await import("../src/lib/content-ai");
  const story = await import("../src/lib/story-email");
  const fmt = await import("../src/lib/story-email-format");
  const { isRealEmail } = await import("../src/lib/contact-email");
  const { parseLesson } = await import("../src/lib/lesson");

  // ---------------------------------------------------------------- pure helpers
  const messy = "# Title\n### Why it matters\nSome text.\n* one\n* two\n[x] right\n[ ] wrong\n\n\n\n```\n";
  const tidy = ai.tidyLessonText(messy);
  ok(!/^#(?!# )/m.test(tidy) && !/^###/m.test(tidy) && tidy.includes("## Title") && tidy.includes("## Why it matters"), "tidy: # and ### become ## headings");
  ok(tidy.includes("- one\n- two"), "tidy: * bullets become - bullets");
  ok(tidy.includes("(x) right") && tidy.includes("( ) wrong"), "tidy: [x] options become (x)");
  ok(!tidy.includes("```") && !/\n{3,}/.test(tidy), "tidy: code fences and extra blank lines removed");
  ok(ai.lessonChecks("? Q one?\n( ) a\n( ) b").some((n) => n.includes("exactly one right answer")), "checks: question without (x) is reported");
  ok(ai.lessonChecks("? Q?\n( ) a\n(x) b").length === 0, "checks: a good question passes");
  ok(ai.compareStructure(lessonBody, lessonBody).length === 0, "structure: same lesson = no warnings");
  const broken = lessonBody.replace(/^\(x\) .*$/m, "( ) changed").replace(/^pollinator :: .*$/m, "");
  const warn = ai.compareStructure(lessonBody, broken);
  ok(warn.some((w) => w.includes("quiz")) && warn.some((w) => w.includes("pollinator")), "structure: lost (x) and word card are reported");
  ok(ai.quickTidy("i think  that the the bees are important ,and i like them") === "I think that the bees are important, and I like them", "quick tidy: capitals, i → I, doubled word, spaces");
  ok(ai.quickTidy("? keep this exact?\n( ) the the") === "? keep this exact?\n( ) the the", "quick tidy: exercise lines are not touched");
  ok(ai.quickTidy("Email us at hello@aenglish.online or visit aenglish.online today") === "Email us at hello@aenglish.online or visit aenglish.online today", "quick tidy: emails and web addresses stay intact");
  ok(ai.stripLinks("? Q\n( ) a\n(x) b (https://x.example)") === "? Q\n( ) a\n(x) b ", "links: quiz options ( ) survive link removal");
  ok(ai.stripLinks("See https://evil.example/x and https://aenglish.online/level-test.", "https://aenglish.online").includes("https://aenglish.online/level-test") && !ai.stripLinks("See https://evil.example/x").includes("evil"), "links: only our own site's links are kept");

  // ---------------------------------------------------------------- no AI key: ready-made texts
  const blog = await ai.writePost({ kind: "blog", brief: "learning phrasal verbs for B1 students", level: "B1", length: "medium", tone: "friendly" });
  ok(!blog.ai && blog.title && blog.body.includes("## ") && blog.notes[0] === ai.FALLBACK_NOTE, "no key: study tip gives a labelled template");
  const shout = await ai.writePost({ kind: "shoutout", brief: "Lan, grade 9, went from Band 5.5 to 6.5 in Speaking practice", length: "short" });
  ok(!shout.ai && shout.body.includes("Lan, grade 9"), "no key: Hall of Fame note uses the facts");
  const imp = await ai.improveText({ how: "grammar", text: "i like  english", lessonFormat: false });
  ok(!imp.ai && imp.body === "I like english" && imp.notes[0].includes("Quick tidy"), "no key: improve falls back to a labelled quick tidy");
  const facts = { first: "Minh Anh", headline: "", strengths: ["Your Speaking fluency is your strongest area."], weaknesses: [], nextSteps: ["Plan one main idea per paragraph."], writing: [6], speaking: [6.5], lessons: { done: 4, avgPct: 80, latest: "Bees" }, week: { days: 2, streak: 3 } };
  for (const k of ["praise", "advice", "reminder"] as const) {
    const n = await ai.draftNote(k, facts, "", "");
    ok(!n.ai && n.body.includes("Minh Anh") && n.notes[0] === ai.FALLBACK_NOTE, `no key: ${k} note is ready-made and uses the name`);
  }
  const reply = await ai.draftReply({ name: "Hoàng Thị Lan", topic: "Joining a course", message: "Is there a B1 class?", brief: "", current: "", signer: "An Vũ", facts: "" }, "https://aenglish.online");
  ok(!reply.ai && reply.body.startsWith("Hi Lan,") && reply.body.includes("level-test") && reply.body.includes("[Write your answer here.]"), "no key: reply template with placeholder and level check link");
  const site = await ai.draftSiteText({ section: "Home", label: "Headline", current: "learn english  with news", brief: "", short: true, context: "" });
  ok(!site.ai && site.body === "Learn english with news", "no key: site text gets a quick tidy");
  const siteEmpty = await ai.draftSiteText({ section: "Home", label: "Headline", current: "", brief: "", short: true, context: "" });
  ok(!siteEmpty.body && siteEmpty.notes[0].includes("no suggestion"), "no key: empty site text says there is no suggestion");

  const lf = story.lessonFacts({ slug: front.slug, title: front.title, level: front.level, excerpt: front.excerpt, body: lessonBody });
  ok(lf.words.length === 3 && lf.words[0].word === "pollinator", "story email: 3 key words from the lesson");
  ok(!!lf.question && lf.question.endsWith("?"), `story email: discussion question found (${lf.question})`);
  ok(lf.opening.startsWith("Can an insect have rights?"), "story email: opening of the story");
  const fb = await story.draftStoryEmail(lf, "Teacher An");
  ok(!fb.ai && fb.body.startsWith("Hi {name},") && fb.body.includes(`/library/${front.slug}`) && fb.body.includes("/word-game") && fb.body.includes("**pollinator**"), "no key: ready-made story email has name, words and both links");
  const html = fmt.storyEmailHtml("Subject <b>", fb.body, "Minh Anh", `https://aenglish.online/library/${front.slug}`);
  ok(html.includes("Hi Minh Anh,") && html.includes("Subject &lt;b&gt;") && html.includes("<b>pollinator</b>") && html.includes("<li") && html.includes('href="https://aenglish.online/word-game"'), "email html: name filled, escaped, bold, list, links");
  ok(html.includes("/student?tab=work#weekly-email") && fmt.storyEmailText(fb.body, "Lan").includes("switch it off"), "email: unsubscribe line in HTML and text");
  ok(!fmt.storyEmailHtml("s", "<script>alert(1)</script>", "x").includes("<script>"), "email html: no raw HTML from the text");
  ok(isRealEmail("a@gmail.com") && !isRealEmail("minhanh@students.aenglish.online") && !isRealEmail(""), "real email check");

  // ---------------------------------------------------------------- a fake AI
  process.env.GROK = "fake-key";
  let reply2: unknown = null;
  let status = 200;
  let calls = 0;
  let lastBody = "";
  globalThis.fetch = (async (_url: string, init?: { body?: string }) => {
    calls++;
    lastBody = String(init?.body ?? "");
    const content = typeof reply2 === "string" ? reply2 : JSON.stringify(reply2);
    return new Response(JSON.stringify({ choices: [{ message: { content } }] }), { status, headers: { "content-type": "application/json" } });
  }) as typeof fetch;

  reply2 = {
    title: "“Phrasal verbs made easy”",
    excerpt: "Five phrasal verbs for school life. More at https://spam.example",
    body: "# Phrasal verbs made easy\nPhrasal verbs are everywhere.\n\n### Five to learn\n* look up\n* give up\n\nlook up :: find information :: I look up new words.\ngive up :: stop trying :: Don't give up!\n\n## Quick check\n? What does give up mean?\n( ) start\n(x) stop trying\n( ) look\n\n> Learn three a week.",
  };
  const w = await ai.writePost({ kind: "blog", brief: "phrasal verbs for B1 students", level: "B1", length: "medium", tone: "friendly" });
  ok(w.ai && w.title === "Phrasal verbs made easy" && !w.excerpt?.includes("spam"), "fake AI: title quotes and links removed");
  ok(w.body.startsWith("## Phrasal verbs made easy") && w.body.includes("- look up") && w.notes.length === 0, "fake AI: markdown tidied into the lesson format, no warnings");
  ok(parseLesson(w.body).some((b) => b.type === "quiz") && parseLesson(w.body).some((b) => b.type === "vocab"), "fake AI: quiz and word cards parse");
  ok(JSON.parse(lastBody).max_tokens <= 2600 && JSON.parse(lastBody).messages[1].content.length < 3000, `fake AI: small request for Groq (${JSON.parse(lastBody).messages[1].content.length} chars)`);

  reply2 = { title: "Hi", excerpt: "x", body: "too short" };
  const w2 = await ai.writePost({ kind: "blog", brief: "phrasal verbs for B1 students" });
  ok(!w2.ai, "fake AI: an answer that fails the schema → ready-made text");
  reply2 = "this is not json";
  ok(!(await ai.writePost({ kind: "shoutout", brief: "Lan got Band 7 in writing practice" })).ai, "fake AI: not JSON → ready-made text");

  reply2 = { title: "Well done, Lan!", excerpt: "Lan reached Band 6.5.", body: "## Big news\n\nLan practised every day and reached Band 6.5 in our Speaking practice. Her teacher is very proud of her hard work.\n\nKeep going, Lan!" };
  const s2 = await ai.writePost({ kind: "shoutout", brief: "Lan reached 6.5" });
  ok(s2.ai && !s2.body.includes("##"), "fake AI: Hall of Fame note has no headings");

  // Improve a real news lesson: the fake AI "forgets" an exercise.
  reply2 = { text: broken };
  const im = await ai.improveText({ how: "rewrite", text: lessonBody.slice(0, 5000), lessonFormat: true, level: "B1" });
  ok(im.ai && im.notes.some((n) => n.includes("pollinator")), "fake AI: improve warns when a word card is lost");
  reply2 = { text: "I like English very much." };
  const im2 = await ai.improveText({ how: "grammar", text: "i like english very much", lessonFormat: false });
  ok(im2.ai && im2.body === "I like English very much." && im2.notes.length === 0, "fake AI: grammar fix");
  reply2 = { text: "Hi." };
  ok(!(await ai.improveText({ how: "rewrite", text: "This is a long paragraph with many words that should not become one word.", lessonFormat: false })).ai, "fake AI: improve that cuts almost everything → quick tidy instead");

  reply2 = { text: "Well done, Minh Anh! Your speaking fluency is really strong now. Keep practising one Part 2 card a day. Visit https://x.example" };
  const n2 = await ai.draftNote("praise", facts, "", "");
  ok(n2.ai && !n2.body.includes("x.example"), "fake AI: note drafted, link removed");
  ok(JSON.parse(lastBody).messages[1].content.includes("Speaking practice bands (newest first): 6.5"), "fake AI: note prompt has the student's bands");

  reply2 = { subject: "Your question about classes", body: "Hi Lan,\n\nThank you for your message. We have a B1 class on [day and time]. Take the level check: https://aenglish.online/level-test\n\nBest wishes,\nAn Vũ" };
  const r2 = await ai.draftReply({ name: "Hoàng Thị Lan", topic: "Joining a course", message: "Is there a B1 class?", brief: "", current: "", signer: "An Vũ", facts: "" }, "https://aenglish.online");
  ok(r2.ai && r2.subject === "Re: Your question about classes" && r2.body.includes("https://aenglish.online/level-test") && r2.notes.some((n) => n.includes("square brackets")), "fake AI: reply keeps our link, adds Re:, flags placeholders");

  reply2 = { text: "Learn English from real news, one story a week\nsecond line" };
  const st = await ai.draftSiteText({ section: "Home", label: "Big headline", current: "Learn english", brief: "", short: true, context: "" });
  ok(st.ai && !st.body.includes("\n"), "fake AI: one-line site text stays one line");

  reply2 = { subject: "Why does a bee need a lawyer?", intro: "Hello students, Stingless bees in the Amazon are now the first insects with legal rights. See https://fake.example for more.", question: "Should animals have rights" };
  const se = await story.draftStoryEmail(lf, "Teacher An");
  ok(se.ai && se.subject === "Why does a bee need a lawyer?", "fake AI: story email subject");
  ok(!se.body.includes("fake.example") && !se.body.includes("Hello students") && se.body.includes("Should animals have rights?"), "fake AI: story email greeting/links removed, question mark added");
  ok(se.body.includes(`https://aenglish.online/library/${front.slug}`) && se.body.includes("https://aenglish.online/word-game") && se.body.includes("**habitat**"), "fake AI: our links and 3 key words are always in the body");

  // Busy (429): ready-made text, and the provider is paused (no more calls for a while).
  status = 429;
  const busy = await ai.writePost({ kind: "blog", brief: "how to remember new words" });
  ok(!busy.ai && busy.notes[0] === ai.FALLBACK_NOTE, "fake AI busy (429): ready-made text");
  const before = calls;
  await ai.writePost({ kind: "blog", brief: "how to remember new words" });
  ok(calls === before, "after a 429 the busy AI is not asked again straight away");

  // Daily budget
  status = 200;
  const chat = await import("../src/lib/ai/chat");
  ok(chat.budgetUsed("content-ai") > 0, `daily budget is counted (${chat.budgetUsed("content-ai")} used)`);

  console.log(bad ? `\n${bad} check(s) failed` : "\nAll checks passed.");
  process.exit(bad ? 1 : 0);
}

main();
