/** Listening book, Chapter 6: Real speech. */
import type { LangChapterBody } from "../types";

export const REAL_SPEECH: LangChapterBody = {
  kicker: "Part B · Core skills",
  intro: [
    "IELTS recordings use a range of accents (British, Australian, North American, New Zealand and others) and natural speed. Words run into each other, small words almost disappear, and speakers hesitate, restart and correct themselves. Students who have learned English mainly from written texts often know every word in a sentence and still fail to hear it.",
    "This chapter explains the main features of connected speech and what they do to the words you need to write: final consonants, plural endings, weak forms of small words, and the sounds that change from one accent to another.",
  ],
  covers: [
    "Linking: a consonant at the end of one word joins the vowel of the next.",
    "Weak forms: to, for, of, and, can, a become very short.",
    "Disappearing sounds: the t and d in the middle of a phrase.",
    "Stress: the important word is louder and longer.",
    "Accent differences: the r after a vowel, the vowel in can't and bath, the t in water.",
  ],
  units: [
    {
      code: "L-10",
      title: "Accents, connected speech and weak forms",
      kicker: "Real speech · Listening",
      topic: "Core skills",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Say these phrases at normal speed and notice what happens to the sounds: **next door** · **a cup of tea** · **I can come** · **lots of ideas** · **want to go**." },
            { k: "p", text: "next door sounds like nex door (the t disappears); a cup of tea sounds like a cuppa tea; can becomes a short kn; lots of ideas links into lotsa videas; want to becomes wanna. This is not careless speech. It is how English is spoken by everyone, including examiners and lecturers." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            { k: "p", text: "**Stress and weak forms.** English stresses the words that carry meaning (nouns, main verbs, adjectives, numbers) and squeezes the grammar words between them. So the answer word, which is usually a content word, is stressed and easier to hear; the small words around it are not. Do not try to hear every word. Follow the stressed ones." },
            { k: "p", text: "**Endings.** Final -s, -ed and -t are quiet in fast speech, especially before another consonant: books cost, asked them, last time. Since the answer must have the right ending, use the grammar of the gap (L-03) to decide, and the meaning of the sentence (yesterday → past tense)." },
            { k: "p", text: "**Accents.** The differences that matter most for IELTS are few: many British speakers do not pronounce r after a vowel (car, water, park), while North American speakers do; North American speakers often turn t between vowels into a soft d (water, city, thirty); the vowel in can't, bath and last is long in most British accents and short in North American ones. Neither accent is harder; they are only less familiar." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Worked example",
          body: [
            {
              k: "script",
              id: "Recording 6.1",
              audio: "/academic-listening/rec-6-1.mp3",
              title: "Lost property",
              sub: "Part 1 style · a station officer and a passenger",
              lines: [
                { who: "Officer", text: "Lost property, can I help?" },
                { who: "Passenger", text: "Yes, I left a bag on the train last night. The twenty-thirty from the airport." },
                { who: "Officer", text: "What kind of bag was it?" },
                { who: "Passenger", text: "A dark green rucksack. It's got two side pockets and a broken zip on the front." },
                { who: "Officer", text: "And what was inside?" },
                { who: "Passenger", text: "A laptop, a couple of books and my glasses case. Oh, and a water bottle." },
                { who: "Officer", text: "Right. If it's been handed in, it'll be at the main office, next to the ticket hall. It's open till half past eight." },
              ],
            },
            {
              k: "table",
              head: ["Answer", "What makes it hard to hear", "How to get it"],
              rows: [
                ["20.30", "twenty-thirty runs together; thirty may sound like thirdy", "A train time: predict a 24-hour time."],
                ["rucksack", "dark green rucksack: the k links into the next word", "Stress falls on RUCK; spell it from the vowel sounds."],
                ["pockets", "two side pockets: final s before and", "two needs a plural."],
                ["zip", "a broken zip on: short, unstressed vowel", "broken __ needs a noun: listen for the stressed word."],
                ["glasses", "glasses case: s links to c", "my __ case: the noun before case."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "plan",
          title: "Step by step: training your ear",
          body: [
            {
              k: "bullets",
              items: [
                "After each practice test, choose two minutes of the recording and write down every word (dictation). Compare with the script.",
                "Mark where you missed words. Almost always they are weak forms and linked sounds, not new vocabulary.",
                "Read the script aloud with the recording (shadowing). Copy the rhythm, not only the words.",
                "Listen to different accents every week: British and Australian podcasts, North American lectures, and the site's tests.",
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Band 9 listeners have not learned to hear every sound perfectly; nobody does. They have learned to rely on stress, grammar and prediction to rebuild what they do not hear. Two side pockets is understood as plural because two is stressed and clear, even if the final s is not." },
          ],
        },
        {
          k: "panel",
          tone: "trap",
          title: "Traps",
          body: [
            {
              k: "mistakes",
              rows: [
                ["Panicking when one small word is missed.", "Following the stressed words.", "Grammar words are rarely answers."],
                ["Writing pocket after two.", "Writing pockets.", "Let the grammar decide the ending."],
                ["Thinking an accent is a different language.", "Learning the few sounds that change.", "r, t and a few vowels account for most differences."],
                ["Practising only with British recordings.", "Mixing accents every week.", "The test uses several."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "try",
          title: "Practice",
          body: [
            {
              k: "exercise",
              id: "6.1",
              title: "Rebuild what you hear",
              instr: "Use Recording 6.1. Complete the lost property form with ONE WORD AND/OR A NUMBER.",
              items: [
                "Colour of bag: dark __",
                "Contents: laptop, books, glasses case and a water __",
                "Collect from: main office, next to the __ hall",
                "Office closes at: __",
              ],
              answers: [
                "green ({{A dark green rucksack}})",
                "bottle ({{Oh, and a water bottle.}})",
                "ticket ({{next to the ticket hall}})",
                "8.30 ({{It's open till half past eight.}})",
              ],
            },
          ],
        },
      ],
    },
  ],
};
