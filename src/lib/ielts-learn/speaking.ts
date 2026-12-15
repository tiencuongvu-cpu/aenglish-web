import type { Lesson } from "./types";


export const SPEAKING_LESSONS: Lesson[] = [
  {
    skill: "speaking",
    slug: "part1",
    title: "Part 1: questions about you",
    blurb: "Four to five minutes of short questions about your life, home, work and interests.",
    what: "The examiner asks simple questions on two or three familiar topics. Answers should be natural and extended a little: two or three sentences, not one word and not a speech.",
    steps: [
      "Answer the question directly first.",
      "Add a reason, a detail or an example (because…, for example…, especially…).",
      "Use a range of tenses naturally: 'I used to…, but now I…'.",
      "Stop after two or three sentences and let the examiner ask the next question.",
    ],
    example: {
      task: "Examiner: Do you like cooking?",
      think: ["Direct answer, then a reason and a detail."],
      answer: "\"Yes, I do, especially at weekends when I have more time. I usually make Vietnamese dishes my mum taught me, like fish soup, but recently I've been trying some Korean recipes too.\"",
    },
    mistakes: [
      { mistake: "One-word or one-sentence answers ('Yes, I like.').", fix: "Always add a reason or an example." },
      { mistake: "Memorised answers that sound like a script.", fix: "Examiners notice. Prepare ideas and vocabulary, not whole answers." },
    ],
    band9: "Band 9 Part 1 answers sound effortless and natural, with idiomatic language used accurately ('I'm not much of a cook, to be honest').",
    check: [{ q: "\"Do you live in a house or a flat?\" Which answer is best?", options: ["A flat.", "I live in a flat on the eighth floor in the city centre, which is handy for work, though it's a bit small.", "I will now describe my home in detail…"], answer: 1, why: "Direct, then a detail and a reason, in natural language." }],
    book: { href: "/books/speaking/2", label: "Speaking book, chapter 2: Part 1 interview" },
    practice: { href: "/speaking?part=1", label: "Practise Part 1" },
  },
  {
    skill: "speaking",
    slug: "part2",
    title: "Part 2: the long turn",
    blurb: "One minute to prepare, then speak for up to two minutes about a task card.",
    what: "You get a card with a topic and three or four prompts. You have one minute to make notes, then speak for one to two minutes. The examiner will not interrupt.",
    steps: [
      "In the minute, write a few key words for each prompt, not sentences.",
      "Start quickly: 'I'd like to talk about…'.",
      "Tell it as a story: set the scene, say what happened, and finish with how you felt or why it matters (often the last prompt).",
      "Keep going until the examiner stops you. If you finish early, add a detail or a comparison.",
    ],
    example: {
      task: "Card: Describe a place you visited that you would like to go back to.",
      think: ["Notes: Da Lat, 2023, with friends, pine forests and cool weather, want to return in winter."],
      answer: "\"I'd like to talk about Da Lat, a city in the Central Highlands that I visited with two friends last year. What struck me first was the weather: after the heat of Hanoi, it felt like stepping into autumn…\"",
    },
    mistakes: [
      { mistake: "Stopping after 40 seconds.", fix: "Use the prompts as a plan and add examples and feelings to fill two minutes." },
      { mistake: "Reading your notes word for word.", fix: "Notes are key words only. Look up and speak." },
    ],
    band9: "Band 9 long turns are coherent stories with precise vocabulary and a range of structures, and they run to the full two minutes without effort.",
    check: [{ q: "What should you write in the preparation minute?", options: ["Full sentences", "Key words for each prompt", "Nothing"], answer: 1, why: "Key words give you a plan without making you read aloud." }],
    book: { href: "/books/speaking/3", label: "Speaking book, chapter 3: Parts 2 and 3" },
    practice: { href: "/speaking?part=2", label: "Practise Part 2" },
  },
  {
    skill: "speaking",
    slug: "part3",
    title: "Part 3: the discussion",
    blurb: "Four to five minutes of more abstract questions linked to the Part 2 topic.",
    what: "The examiner asks broader questions about society, trends and opinions. You need to give opinions, explain reasons, compare and speculate about the future.",
    steps: [
      "Give your opinion clearly ('I'd say…', 'In my view…').",
      "Explain why, and give a general example ('In Vietnam, for instance…').",
      "Show the other side or a condition ('That said…', 'It depends on…').",
      "Speculate when asked about the future ('I imagine…', 'It's likely that…').",
    ],
    example: {
      task: "Examiner: Why do some people prefer to travel abroad rather than in their own country?",
      think: ["Opinion + two reasons + a contrast."],
      answer: "\"I think it's mainly about novelty. Going abroad means a completely different culture and food, which feels more exciting. Also, flights within Asia have become surprisingly cheap. That said, domestic travel is growing in Vietnam because people are rediscovering places like Ha Giang.\"",
    },
    mistakes: [{ mistake: "Talking only about your own life.", fix: "Part 3 asks about people in general. Talk about society, then use yourself as one example." }],
    band9: "Band 9 Part 3 answers develop ideas fully and flexibly, with precise, natural language for opinion, contrast and speculation.",
    check: [{ q: "Part 3 questions are mainly about…", options: ["your daily routine", "society and general ideas", "your Part 2 notes"], answer: 1, why: "Part 3 is a discussion of broader issues." }],
    book: { href: "/books/speaking/3", label: "Speaking book, chapter 3: Parts 2 and 3" },
    practice: { href: "/speaking?part=2", label: "Practise Parts 2 and 3" },
  },
];
