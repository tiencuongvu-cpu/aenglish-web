/** Listening book, Chapter 11: Sentence, summary and flow-chart completion; short answers. */
import type { LangChapterBody } from "../types";

export const SENTENCES: LangChapterBody = {
  kicker: "Part C · Question types",
  intro: [
    "These tasks give you someone else's summary of the recording, with words missing. The summary is written in different words from the recording, so every question is a paraphrase task (L-09), and every answer must fit the grammar of the sentence around it.",
    "L-18 covers sentences, summaries and flow-charts. L-19 covers short-answer questions, where there is no sentence to complete: you answer a question in a few words, and the word limit becomes the main trap.",
  ],
  covers: [
    "Reading the whole summary first to understand its line of thought.",
    "The grammar of the gap: noun, verb form, adjective.",
    "Flow-charts: stages in order, and the verbs that link them.",
    "Short answers: answering exactly the question, within the word limit.",
  ],
  units: [
    {
      code: "L-18",
      title: "Sentence, summary and flow-chart completion",
      kicker: "Completion · Listening",
      topic: "Question types",
      blocks: [
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            { k: "p", text: "Read the summary as a short text before you listen. It tells you the topic, the order of ideas and the kind of word each gap needs. A summary is shorter than the recording, so several sentences of speech may become one line; listen for the idea of each line, not its words." },
            { k: "p", text: "A flow-chart shows stages in order with arrows. Each box usually starts with a verb or a time word (first, then, once, after). The speaker uses sequence language too, and the gaps are often the object of an action: the farmers dry the __." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Worked example",
          body: [
            {
              k: "script",
              id: "Recording 11.1",
              audio: "/academic-listening/rec-11-1.mp3",
              title: "How coffee is processed",
              sub: "Part 4 · a lecture",
              lines: [
                { who: "Lecturer", text: "Coffee beans are the seeds of a red fruit known as the coffee cherry. After harvesting, which in most places is still done by hand, the cherries must be processed quickly, or they begin to ferment." },
                { who: "Lecturer", text: "In the dry method, the oldest and simplest, the whole cherries are spread out in the sun for up to four weeks and turned regularly so that they dry evenly." },
                { who: "Lecturer", text: "In the wet method, the skin and most of the fruit are removed by a machine first. The beans are then left in tanks of water for a day or two, which loosens the sticky layer that remains. This method uses a great deal of water, but it generally produces a cleaner, brighter taste." },
                { who: "Lecturer", text: "Whichever method is used, the dried beans are then sorted by size and weight, and only after that are they shipped to roasters around the world." },
              ],
            },
            { k: "p", text: "Flow-chart: Cherries are picked, usually by **(1)** __ → Dry method: cherries dried in the sun and **(2)** __ often → Wet method: skin removed by a **(3)** __, then beans soaked in **(4)** __ → All beans **(5)** __ by size and weight → shipped to roasters" },
            {
              k: "table",
              head: ["Gap", "Answer", "What the gap needed"],
              rows: [
                ["1", "hand", "a noun after by"],
                ["2", "turned", "a past participle, like dried"],
                ["3", "machine", "a noun after a"],
                ["4", "tanks (or water)", "a noun after in; tanks of water fits either"],
                ["5", "sorted", "a past participle after beans"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Gap 2 is where Band 7 and Band 9 separate. The speaker says turned regularly; the chart says __ often. Regularly has become often, and the answer is the verb before it. Only a listener who is matching the idea, and who checks the grammar of the box (dried and __), writes turned." },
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
                ["turn (gap after dried and)", "turned", "Parallel form: dried and turned."],
                ["sort (beans __ by size)", "sorted", "Passive form needs the past participle."],
                ["by hands", "by hand", "A fixed phrase: by hand."],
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
              id: "11.1",
              title: "Summary",
              instr: "Use Recording 11.1. Complete the summary. Write ONE WORD ONLY for each answer.",
              items: [
                "Coffee beans are actually the __ of a fruit.",
                "If cherries are not processed quickly, they start to __.",
                "The dry method can take as long as four __.",
                "Soaking loosens a __ layer on the bean.",
                "The wet method usually gives a cleaner __.",
              ],
              answers: [
                "seeds ({{Coffee beans are the seeds of a red fruit}})",
                "ferment ({{or they begin to ferment}})",
                "weeks ({{for up to four weeks}})",
                "sticky ({{loosens the sticky layer that remains}})",
                "taste ({{a cleaner, brighter taste}})",
              ],
            },
          ],
        },
      ],
    },
    {
      code: "L-19",
      title: "Short-answer questions",
      kicker: "Short answers · Listening",
      topic: "Question types",
      blocks: [
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            { k: "p", text: "Short-answer questions ask What …? Which …? How many …? and give a word limit, usually NO MORE THAN TWO or THREE WORDS. The question word tells you the type of answer: What colour → an adjective; How long → a time; Which equipment → a noun. Answer only what is asked: do not repeat words from the question." },
            { k: "p", text: "Some short-answer tasks ask for a list: Name TWO things …. Each item is one answer, they can be in any order, and the recording often mentions a third thing that is not correct." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Worked example",
          body: [
            {
              k: "script",
              id: "Recording 11.2",
              audio: "/academic-listening/rec-11-2.mp3",
              title: "A volunteer beach clean",
              sub: "Part 2 · an organiser",
              lines: [
                { who: "Organiser", text: "Thank you all for coming. The clean-up will last about three hours, finishing at one o'clock." },
                { who: "Organiser", text: "We'll give you gloves and a litter picker. You'll need to bring sun cream and plenty of water. Please don't bring plastic bags; we use sacks made from recycled material." },
                { who: "Organiser", text: "The most common item we find is cigarette ends, believe it or not, followed by bottle tops. Last year we collected nearly four thousand of them." },
                { who: "Organiser", text: "If you find anything sharp, such as broken glass or a needle, don't touch it. Mark the place with one of these yellow flags and tell a team leader." },
              ],
            },
            {
              k: "table",
              head: ["Question (MAX TWO WORDS)", "Right", "Wrong"],
              rows: [
                ["How long will the clean-up last?", "three hours / 3 hours", "until one o'clock"],
                ["Name TWO things volunteers should bring.", "sun cream; water", "gloves (given to you)"],
                ["What is the most common item found?", "cigarette ends", "bottle tops (second)"],
                ["What should be used to mark sharp objects?", "(yellow) flags", "a team leader"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Short answers reward precise reading of the question word. How long asks for a period, not a finishing time; Which two things should volunteers bring excludes what they will be given. Band 9 listeners underline the question word and the limiting word (bring, most) before they listen." },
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
                ["They should bring sun cream (TWO WORDS)", "sun cream", "Do not repeat the question."],
                ["gloves", "sun cream / water", "Gloves are provided, not brought."],
                ["plenty of water (TWO WORDS)", "water", "Three words break the limit."],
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
              id: "11.2",
              title: "Short answers",
              instr: "Use Recording 11.2. Answer the questions. Write NO MORE THAN TWO WORDS AND/OR A NUMBER.",
              items: [
                "What time does the clean-up end?",
                "What should volunteers NOT bring?",
                "What are the sacks made from?",
                "Roughly how many bottle tops were collected last year?",
              ],
              answers: [
                "1 / one o'clock ({{finishing at one o'clock}})",
                "plastic bags ({{Please don't bring plastic bags}})",
                "recycled material ({{sacks made from recycled material}})",
                "4,000 ({{nearly four thousand of them}})",
              ],
            },
          ],
        },
      ],
    },
  ],
};
