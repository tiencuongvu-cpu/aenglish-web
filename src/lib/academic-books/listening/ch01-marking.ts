/** Listening book, Chapter 1: How Listening is marked. */
import type { LangChapterBody } from "../types";

export const MARKING: LangChapterBody = {
  kicker: "Part A · The test and Band 9",
  intro: [
    "Before you practise, you need to know exactly what is being measured. IELTS Listening has no examiner's opinion in it: forty questions, one mark each, and a table that turns your total into a band. This makes it the most predictable skill in the test, and the one where a careful student can reach Band 9.",
    "L-01 explains the format and the score table, and what a Band 9 listener actually does differently. L-02 takes a real-looking answer sheet that scored 35 (Band 8) and finds where the five lost marks went. You will see that most of them were heard correctly and lost afterwards.",
  ],
  covers: [
    "The four parts of the test, the timing and the one-listening rule.",
    "The score table: how many correct answers you need for Bands 6 to 9.",
    "What Band 9 means in Listening: 39 or 40 out of 40.",
    "Where Band 7 and Band 8 candidates lose marks: hearing, choosing, and writing.",
    "How to analyse your own answer sheet after every practice test.",
  ],
  units: [
    {
      code: "L-01",
      title: "The test, the score and what Band 9 needs",
      kicker: "Format and score · Listening",
      topic: "The test",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Guess before you read on. **(1)** How many times do you hear each recording? **(2)** How many correct answers out of 40 do you need for Band 7? **(3)** For Band 9?" },
            { k: "p", text: "**(1)** Once only. **(2)** About 30. **(3)** 39 or 40. Many students are surprised that Band 7 allows ten wrong answers but Band 9 allows only one. The step from 8 to 9 is about the last four or five marks." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            { k: "p", text: "The test has **four parts** with **ten questions each**, about 30 minutes of recordings in total. The parts get harder: Part 1 is an everyday conversation between two people (booking, enquiring, registering); Part 2 is one person talking about a place, a service or an event; Part 3 is a discussion between two to four people in an education or training setting; Part 4 is a lecture on an academic subject." },
            { k: "p", text: "You hear each recording **once**. Before each part you have about 30 seconds to read the questions (45 seconds before Part 4), and at the end of each part you have half a minute to check your answers. On paper you then have ten minutes at the end to transfer your answers to the answer sheet, while on computer you type as you go and have two minutes to check. Answers are marked right or wrong: spelling must be correct, the word limit must be kept, and singular and plural count. British and American spellings are both accepted, and numbers can be written in figures or words, though figures are safer." },
            { k: "p", text: "The score table changes slightly from test to test, but this is the usual guide, and it is the table the site's practice tests use:" },
            {
              k: "table",
              head: ["Correct answers", "Band", "Correct answers", "Band"],
              rows: [
                ["39 to 40", "9", "30 to 31", "7"],
                ["37 to 38", "8.5", "26 to 29", "6.5"],
                ["35 to 36", "8", "23 to 25", "6"],
                ["32 to 34", "7.5", "18 to 22", "5.5"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "plan",
          title: "What a Band 9 listener does",
          body: [
            {
              k: "bullets",
              items: [
                "Reads every question before the recording and predicts the kind of answer (a number, a name, a plural noun).",
                "Knows where the recording is at every moment by following signposts, so one missed answer never costs the next three.",
                "Waits for the speaker's final answer: does not write the first number or name that sounds right.",
                "Hears the idea, not the words: expects the question to be a paraphrase of what is said.",
                "Writes every answer with perfect spelling, the right number of words and the right ending (-s, -ed).",
                "Checks every answer against the question during transfer time: grammar, word limit, spelling.",
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "A Band 7 listener understands most of the recording. So does a Band 9 listener. The difference is not how much English they understand but how few marks they throw away. At 30 correct answers, ten marks are missing; at 39, only one. The rest of this book is about those nine marks: knowing where to listen, refusing the distractor, and writing the answer perfectly." },
            { k: "p", text: "This also means the Listening test rewards the other books in this series. Spelling and plural nouns are vocabulary (Academic IELTS Vocabulary); hearing a paraphrase is knowing a word family; and choosing the right form for a gap (a noun, an -ing form) is grammar (Academic IELTS Grammar, Part B)." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Band 8 or Band 9: what makes the difference",
          body: [
            { k: "p", text: "Moving from Band 8 to Band 9 means finding the last four or five marks. Most of them are heard correctly and then lost on paper, or lost to a speaker who changes their mind." },
            {
              k: "table",
              head: ["", "Band 8", "Band 9"],
              rows: [
                ["Score", "35 or 36 out of 40: four or five marks lost.", "39 or 40 out of 40: one mark lost at most."],
                ["Where marks go", "Spelling, plurals and word limits; an answer the speaker corrected a moment later; one missed answer in Part 4.", "Every answer is checked for spelling, form and word limit, and every correction in the recording is followed."],
                ["Following", "Occasionally loses the place in a fast section and misses the next answer.", "Reads ahead to the next question and never gets stuck on one that has already passed."],
                ["Distractors", "Usually avoids them, but sometimes writes the first number or name that is heard.", "Waits for the final answer: hears the change of mind, the 'actually' and the 'no, sorry'."],
              ],
            },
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
                ["Waiting to hear the exact words of the question.", "Listening for the same idea in other words.", "The recording almost always paraphrases."],
                ["Stopping to think about a missed answer.", "Moving on at once to the next question.", "One missed answer must not become three."],
                ["Writing answers in pencil notes and copying later without checking.", "Checking spelling, plurals and word limits during transfer.", "Most lost marks at Band 8 are lost here."],
                ["Practising only by doing full tests.", "Doing tests, then analysing every wrong answer by type.", "A test shows the score; analysis raises it."],
              ],
            },
          ],
        },
      ],
    },
    {
      code: "L-02",
      title: "From 6.5 to 9: where the marks go",
      kicker: "Analysing an answer sheet · Listening",
      topic: "The test",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Listen to the recording below once and answer questions 1 to 5, as in Part 1. Write **ONE WORD AND/OR A NUMBER** for each answer. Then compare your answers with Minh's answer sheet in the worked example." },
            {
              k: "script",
              id: "Recording 1.1",
              audio: "/academic-listening/rec-1-1.mp3",
              title: "Joining a sports centre",
              sub: "Part 1 style · a receptionist and a caller",
              lines: [
                { who: "Receptionist", text: "Good morning, Riverside Sports Centre. How can I help?" },
                { who: "Caller", text: "Hi, I'd like to join the centre. Could I do that over the phone?" },
                { who: "Receptionist", text: "Of course. Can I take your surname first?" },
                { who: "Caller", text: "Yes, it's Phelps. P-H-E-L-P-S." },
                { who: "Receptionist", text: "And your first name?" },
                { who: "Caller", text: "Laura. L-A-U-R-A." },
                { who: "Receptionist", text: "Thank you. And what's your address, Laura?" },
                { who: "Caller", text: "Flat 4, 27 Kingsley Road. That's K-I-N-G-S-L-E-Y." },
                { who: "Receptionist", text: "Lovely. Now, we have three types of membership. Off-peak is eighteen pounds a month, but you can only come before four in the afternoon. Standard is thirty pounds, and Premium is forty-five, which includes classes." },
                { who: "Caller", text: "I work during the day, so off-peak is no good. I'll take Standard, I think. Actually, no, I really want to do the yoga classes, so I'd better go for Premium." },
                { who: "Receptionist", text: "Good choice. And when would you like to start? We can do the first of next month, that's the first of March." },
                { who: "Caller", text: "I'm away that week, so could I start on the eighth?" },
                { who: "Receptionist", text: "The eighth of March. No problem. Last thing: how did you hear about us?" },
                { who: "Caller", text: "My colleague recommended you. She comes here every week." },
              ],
            },
            {
              k: "exercise",
              id: "1.1",
              title: "Membership form",
              instr: "Complete the form. Write ONE WORD AND/OR A NUMBER for each answer.",
              items: [
                "Name: Laura __",
                "Address: Flat 4, 27 __ Road",
                "Membership type: __",
                "Start date: __ March",
                "Heard about the centre from a __",
              ],
              answers: [
                "Phelps ({{it's Phelps. P-H-E-L-P-S.}})",
                "Kingsley ({{K-I-N-G-S-L-E-Y}})",
                "Premium (not Standard: the caller changes her mind: {{Actually, no, I really want to do the yoga classes, so I'd better go for Premium.}})",
                "8th / 8 (not the first: {{could I start on the eighth?}})",
                "colleague ({{My colleague recommended you.}})",
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            { k: "p", text: "Every wrong answer has a cause, and the causes fall into four groups. **Not heard**: the answer went past while you were still on the last question. **Distractor**: you heard a wrong answer that was offered first and then changed. **Not recognised**: the answer was said in different words from the question. **Written wrongly**: you knew the answer but spelled it wrongly, broke the word limit, or missed a plural." },
            { k: "p", text: "For most students at 6.5 to 7.5, the biggest group is not the first. It is the last three, and they can all be trained." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Worked example: Minh's answer sheet",
          body: [
            { k: "p", text: "Minh scored 35 out of 40 (Band 8) in a practice test. These are five of the answers he lost, with the cause of each." },
            {
              k: "table",
              head: ["Minh wrote", "Correct", "Cause", "Fix"],
              rows: [
                ["Kingsly", "Kingsley", "Written wrongly (spelling)", "Write spelled names letter by letter as you hear them."],
                ["Standard", "Premium", "Distractor", "Wait for the final choice: actually, no, I'd better …"],
                ["1st", "8th", "Distractor", "The first date was offered and refused."],
                ["colleagues", "colleague", "Written wrongly (plural)", "Listen for the ending; one colleague recommended."],
                ["(blank)", "a later answer", "Not heard", "He was still thinking about the previous question."],
              ],
            },
            { k: "p", text: "Four of the five lost marks were heard. Only one was really a listening problem. With those four marks Minh would have had 39: Band 9." },
          ],
        },
        {
          k: "panel",
          tone: "plan",
          title: "Step by step: analyse every practice test",
          body: [
            {
              k: "bullets",
              items: [
                "Mark the test, then read the script with the recording once more.",
                "For each wrong answer, find the evidence in the script and write the cause: not heard, distractor, not recognised or written wrongly.",
                "Count each cause. The biggest number tells you which chapter of this book to study next.",
                "Keep a list of every word you misspelled and test yourself on it before the next test.",
                "Record the score and the causes in the tracker in Appendix D.",
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Students at Band 6.5 often say “I need more practice”. Students who reach Band 9 usually say something more precise: “I lose marks on Part 4 plurals” or “I fall for the first date offered”. A precise diagnosis leads to a precise fix, and the score moves quickly." },
          ],
        },
        {
          k: "panel",
          tone: "try",
          title: "Practice",
          body: [
            {
              k: "exercise",
              id: "1.2",
              title: "Name the cause",
              instr: "Use Recording 1.1. For each wrong answer, say which of the four causes it is.",
              items: [
                "Address: Kingsly Road",
                "Membership type: Standard",
                "Start date: 1st March",
                "Heard about the centre from a colleagues",
                "Name: Laura Felps",
              ],
              answers: [
                "Written wrongly: the name was spelled out ({{K-I-N-G-S-L-E-Y}}).",
                "Distractor: Standard was chosen first, then changed ({{I'd better go for Premium}}).",
                "Distractor: the first was offered, but the caller asked to {{start on the eighth}}.",
                "Written wrongly: the form needs one word in the singular ({{My colleague recommended you.}}).",
                "Written wrongly: the surname was spelled out ({{P-H-E-L-P-S}}).",
              ],
            },
          ],
        },
      ],
    },
  ],
};
