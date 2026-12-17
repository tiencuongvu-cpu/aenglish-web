/** Chapter workshops for Speaking. Original material written for Aenglish. See ./types.ts. */
import type { Workshop } from "./types";

const S_TEACHER = (warm: string, focus: string): Workshop["teacher"] => [
  ["0–10", "Warm-up", `${warm} Students speak in pairs for 2 minutes without notes.`],
  ["10–25", "The ladder", "Play or read aloud the Band 6, 7 and 8 answers without their bands. Pairs rank them and note what the stronger speaker does that the weaker one doesn't. Reveal the bands and the examiner's notes."],
  ["25–35", "Errors", "Students correct the error sentences, then say the correct versions aloud twice, focusing on the sounds in the 'why' column."],
  ["35–50", "Extend", `Teach the extension moves from 'Developing and linking ideas'. ${focus}`],
  ["50–75", "Exam practice", "Groups of three: examiner, candidate, timekeeper. The examiner asks the 'Your turn' questions and one follow-up; the timekeeper notes pauses and extension moves. Rotate roles."],
  ["75–85", "Self-check", "Each student records one answer on their phone, listens back and ticks the self-check list. They choose one thing to fix and record it again."],
  ["85–90", "Homework", "Learn five phrases from the bank. Record the next unit's questions and keep the best version in a speaking diary."],
].map(([time, stage, what]) => ({ time, stage, what }));

export const SPEAKING_WORKSHOPS: Record<"p1" | "p23", Workshop> = {
  p1: {
    ladder: [
      {
        band: 6,
        text: "Q: Do you have many friends?\nA: Yes, I have many friends. I have friends in my class and friends in my neighbourhood. I think friends are very important.\n\nQ: How do you usually spend time with your friends?\nA: We usually go to the coffee shop. We talk and play games on the phone. Sometimes we go to the cinema.\n\nQ: Is it easy to make new friends?\nA: Er … I think it is not easy. Because when you are adult, you are busy, you have work, so … it is difficult to meet new people.\n\nQ: What makes someone a good friend?\nA: A good friend is a person who is kind and helpful. When I have problem, they help me.",
        notes: [
          "Willing to speak at length, but answers are short lists; hesitation before the main idea; 'Because' starts a fragment.",
          "Enough words for familiar topics, but general ('very important', 'kind and helpful') and little paraphrase.",
          "Mostly simple sentences; errors ('when you are adult', 'I have problem') but meaning is clear.",
          "Generally clear, but flat word stress and missing final sounds make some words harder to catch.",
        ],
        lift: "Give each answer one reason or one real detail from your life instead of a list, and avoid starting with 'Because'.",
      },
      {
        band: 7,
        text: "Q: Do you have many friends?\nA: I'd say I have quite a lot of friends, but only a few close ones. Most of my close friends are people I've known since secondary school.\n\nQ: How do you usually spend time with your friends?\nA: We usually meet at a café at the weekend and chat for a few hours. Sometimes we go on a short trip outside the city, which is a nice change from studying.\n\nQ: Is it easy to make new friends?\nA: Not really, at least not for adults. At school you see the same people every day, so it happens naturally, but when you're working you have to make more effort, like joining a club.\n\nQ: What makes someone a good friend?\nA: I think the most important thing is that they're reliable. A good friend is someone who helps you when you have a problem, not only when everything is fine.",
        notes: [
          "Speaks at length without noticeable effort; answers are extended with a reason or contrast.",
          "Some less common items ('reliable', 'make more effort'); paraphrases well.",
          "A mix of complex structures ('someone who …', 'when you're working …') with few errors.",
          "Easy to understand; some use of stress and intonation to show meaning.",
        ],
        lift: "Add one specific, personal example (who, when, what happened) to at least two answers, and use a wider range of natural phrases.",
      },
      {
        band: 8,
        text: "Q: Do you have many friends?\nA: I've got quite a wide circle of friends, but only three or four I'd call really close. They're the people I could ring at two in the morning if something went wrong.\n\nQ: How do you usually spend time with your friends?\nA: Mostly we just meet up at a café at the weekend and talk for hours. Every so often we take a day trip out of the city, which is a nice break from our routine.\n\nQ: Is it easy to make new friends?\nA: It was much easier at school, because you were thrown together with the same people every day. As an adult, I think you have to make a conscious effort, like joining a club or saying yes to invitations even when you'd rather stay at home.\n\nQ: What makes someone a good friend?\nA: For me, it's reliability. A good friend turns up when things go wrong, not just when they're going well. A friend of mine stayed with me at the hospital all night once, and that meant more than any present could.",
        notes: [
          "Fluent and well-organised; answers extended naturally with reasons, contrasts and a real example.",
          "Wide, flexible range ('thrown together', 'a conscious effort'); idiomatic phrases used accurately.",
          "Wide range of structures, the great majority error-free.",
          "Easy to understand throughout; chunks words naturally and uses stress for emphasis.",
        ],
        lift: "Keep the same quality while sounding even more effortless: fewer fillers, more precise stress on key words, as in the Band 9 answers.",
      },
    ],
    errors: [
      { wrong: "Because I like it.", right: "I like it because … / Mainly because …", why: "On its own, 'Because …' sounds unfinished; give the main idea first." },
      { wrong: "When I have problem, they help me.", right: "When I have a problem, they help me.", why: "A singular countable noun needs 'a'." },
      { wrong: "I very like coffee.", right: "I really like coffee. / I like coffee very much.", why: "'Very' doesn't go before a verb." },
      { wrong: "My friend is very funny and I feel very funny with her.", right: "My friend is very funny and I have a lot of fun with her.", why: "'Funny' = makes people laugh; 'fun' = enjoyable." },
      { wrong: "I usually play with my friends at weekend.", right: "I usually hang out with my friends at the weekend.", why: "Adults 'hang out / spend time', not 'play'; 'at the weekend' (UK)." },
      { wrong: "Yes. (end)", right: "Yes, definitely. I … because …", why: "A one-word answer gives the examiner nothing to assess: add a reason or detail." },
      { wrong: "/frend/ → /fren/, /laɪk/ → /laɪ/", right: "friend, like (say the final /d/ and /k/)", why: "Vietnamese learners often drop final consonants; it makes words hard to recognise." },
      { wrong: "/ˈsɪks/ for 'six' and 'sick' alike", right: "six /sɪks/, sick /sɪk/", why: "Final clusters (-ks, -st, -nt) need every sound." },
      { wrong: "In my opinion, I think that …", right: "I'd say … / For me, …", why: "Repeated and formal; natural speech uses short openers." },
      { wrong: "Talking speed: very fast, no pauses, flat tone", right: "Pause after the main idea; stress the key word.", why: "Speed is not fluency: clear chunks and stress help the listener." },
    ],
    frame: [
      { step: "1. Answer", prompt: "Direct answer in the first few words: 'Yes, quite a lot …' / 'Not really …'" },
      { step: "2. Reason", prompt: "Why? '… mainly because …'" },
      { step: "3. Detail", prompt: "A real detail: when, who, where, how often." },
      { step: "4. (Optional) contrast or change", prompt: "'… but these days …' / '… although …'" },
      { step: "Length", prompt: "Two to four sentences, about 20 seconds. Stop naturally." },
    ],
    bank: [
      { job: "Opening an answer", items: ["I'd say …", "For me, it's definitely …", "Not really, to be honest.", "It depends, actually."] },
      { job: "Giving a reason", items: ["… mainly because …", "The main reason is that …", "I think that's partly because …"] },
      { job: "Adding a detail", items: ["For example, last weekend I …", "A friend of mine, for instance, …", "Every so often, we …"] },
      { job: "Contrast and change", items: ["When I was younger, … but these days …", "… although I'd like to … more often.", "It used to be …, whereas now …"] },
    ],
    teacher: S_TEACHER("Ask each student two quick questions about friends and family.", "Practise 'answer + reason + detail' with five new Part 1 questions; partners say which move was missing."),
    followUps: [
      { q: "Do you prefer to have a few close friends or many friends?", hint: "Choose one, give a reason, then a short example from your life." },
      { q: "Have your friendships changed since you left school?", hint: "Use 'used to … but now …' and say why." },
      { q: "Do you keep in touch with friends online?", hint: "Name the app or way, how often, and one good or bad point." },
      { q: "Would you lend money to a friend?", hint: "'It depends' + when you would + when you wouldn't." },
    ],
  },

  p23: {
    ladder: [
      {
        band: 6,
        text: "I want to talk about my teacher, her name is Ms Hoa. She was my English teacher in high school. She helped me a lot.\n\nShe is very kind and friendly. She always helped students when we have problems. When I was in grade 10, I was very bad at English. I could not speak and my score was low. Ms Hoa gave me extra lessons after school, and she gave me many books to read. She also encouraged me a lot.\n\nAfter one year, my English was better and I got a good score in the exam. So I was very happy. I think she is a very good teacher and I want to be like her.\n\nI feel very thankful to her because without her, I cannot study English well.",
        notes: [
          "Keeps going for most of the time but relies on short sentences and 'and'; the story is general and ends early.",
          "Adequate but simple and repetitive ('very kind', 'very bad', 'very happy').",
          "Simple structures; tense errors ('helped … when we have', 'I cannot study').",
          "Understandable, but limited intonation; final sounds sometimes dropped.",
        ],
        lift: "Tell one specific moment in detail (what she did, what you thought) and keep past tenses consistent.",
      },
      {
        band: 7,
        text: "I'd like to talk about my English teacher at high school, Ms Hoa, who helped me a lot when I was about fifteen.\n\nAt that time I was really weak at English. I could understand some grammar, but I was too shy to speak and my test scores were getting worse. Ms Hoa noticed this and offered to give me extra lessons after school twice a week, without charging anything.\n\nIn those lessons, she didn't just teach me grammar. She made me talk about my hobbies and things I'd watched, even if I made lots of mistakes. At first I found it embarrassing, but gradually I started to feel more confident. She also lent me simple English story books, which helped me build my vocabulary.\n\nBy the end of the year, my score had improved a lot and, more importantly, I wasn't afraid to speak any more. I still feel grateful to her, because she showed me that mistakes are a normal part of learning, and that's why I'm still studying English today.",
        notes: [
          "Speaks at length with clear organisation; time order and linking are natural, with some repetition.",
          "Good range for the topic ('gradually', 'grateful', 'build my vocabulary').",
          "Range of complex structures (past perfect, relative clauses), mostly accurate.",
          "Easy to understand; some effective use of stress.",
        ],
        lift: "Add one vivid detail (a moment, a sentence she said, a feeling) and reflect more deeply on why she mattered.",
      },
      {
        band: 8,
        text: "The person I'd like to talk about is Ms Hoa, my English teacher in high school, who honestly changed the way I think about learning.\n\nWhen I started Grade 10, English was my worst subject. I could just about manage the grammar exercises, but I was terrified of speaking, and every time she asked me a question my mind went completely blank. My marks were slipping, and I'd more or less decided I was 'bad at languages'.\n\nWhat made her different was that she noticed the fear rather than the mistakes. She asked me to stay behind twice a week, free of charge, and instead of drilling grammar she just got me talking: about football, about the films I'd seen, about anything at all. She never corrected me in the middle of a sentence; she'd write down a few mistakes and go through them at the end. Slowly, almost without noticing, I started to enjoy it.\n\nBy the end of the year my marks had gone up considerably, but the real change was in my confidence. She taught me that making mistakes is simply part of the process, and that idea has stayed with me. It's a big part of why I'm aiming for Band 8 now rather than giving up.",
        notes: [
          "Fluent and coherent; ideas developed with a clear turning point and natural linking.",
          "Wide, precise and idiomatic ('my mind went completely blank', 'slipping').",
          "Wide range of structures, mostly error-free.",
          "Easy to follow; uses chunking and stress to tell the story.",
        ],
        lift: "Make the reflection at the end a little richer and more personal, as the Band 9 talk does (what you now do differently).",
      },
    ],
    errors: [
      { wrong: "She always helped students when we have problems.", right: "She always helped students when they had problems.", why: "Keep the story in the past; 'students … they'." },
      { wrong: "I feel very thankful because without her I cannot study English well.", right: "… without her I couldn't have learnt English so well.", why: "Imagined past: 'couldn't have + past participle'." },
      { wrong: "She is a person who is very kind and very helpful.", right: "She was incredibly patient, and she noticed things other teachers missed.", why: "Show the quality with a detail instead of repeating 'very'." },
      { wrong: "First … Second … Third … Finally …", right: "At that time … What made her different was … In the end …", why: "Story signals sound natural; essay-style numbering sounds memorised." },
      { wrong: "I want to talk about my mother. My mother is a housewife. My mother cooks …", right: "My mother … She … Someone like that …", why: "Use pronouns and reference to avoid repeating the noun." },
      { wrong: "Stopping after 1 minute 20", right: "Plan four parts and go into the 'explain' point in depth.", why: "Short talks lose Fluency marks: aim for the full 2 minutes." },
      { wrong: "She helped me a lot. (repeated)", right: "She went out of her way to … / She made a real difference to …", why: "Paraphrase the cue card's words." },
      { wrong: "/ˈhelpt/ said as /help/", right: "helped /helpt/, changed /tʃeɪndʒd/", why: "Pronounce the -ed endings: /t/, /d/ or /ɪd/." },
      { wrong: "Part 3: 'Yes, I think so.'", right: "Yes, I think so, mainly because … For example … On the other hand …", why: "Part 3 needs an opinion with reasons, examples and some balance." },
      { wrong: "Part 3: 'In my country, everybody always …'", right: "In Vietnam, many people tend to …", why: "Avoid overgeneralising: use 'many', 'tend to', 'generally'." },
    ],
    frame: [
      { step: "1-minute notes: Who / what", prompt: "Name + one line of background (when, where you met)." },
      { step: "The situation", prompt: "What was the problem or the starting point?" },
      { step: "The key moment", prompt: "One specific scene: what they did, what was said, how you felt." },
      { step: "The result", prompt: "What changed: short-term and long-term." },
      { step: "Explain (the last point)", prompt: "Why it matters to you now: a lesson, a habit, a decision. Spend most time here." },
      { step: "Part 3", prompt: "Opinion → reason → example → other view → short conclusion." },
    ],
    bank: [
      { job: "Starting the talk", items: ["The person I'd like to talk about is …, who …", "I'm going to tell you about …, because …"] },
      { job: "Setting the scene", items: ["At that time, I was …", "This was back when I was …", "Things weren't going very well, because …"] },
      { job: "The turning point", items: ["What made a real difference was …", "That's when things started to change.", "I'll never forget the day she …"] },
      { job: "Reflecting", items: ["Looking back, the most important thing was …", "It taught me that …", "That's a big part of why I …"] },
      { job: "Part 3 discussion", items: ["I think it depends on …", "On the one hand …, but on the other …", "Take … for example.", "So overall, I'd say …"] },
    ],
    teacher: S_TEACHER("Students write the names of three people who helped them and tell a partner about one in 30 seconds.", "Practise the Part 2 shape with a 1-minute plan, then extend each Part 3 answer with 'reason, example, other view'."),
    followUps: [
      { q: "(After Part 2) Do you still keep in touch with this person?", hint: "One sentence answer plus a detail: how often, how." },
      { q: "Part 3: Should schools teach young people how to help others?", hint: "Opinion → how (volunteering, projects) → example → possible problem." },
      { q: "Part 3: Why do some people find it hard to ask for help?", hint: "Two reasons (pride, culture), an example, and what could change." },
      { q: "Part 3: Will technology make people more or less helpful in the future?", hint: "Speculate: 'It's likely that …' + both sides + your view." },
      { q: "Part 3: Who should help elderly people: families or the government?", hint: "Compare both, give a Vietnamese example, then balance them." },
    ],
  },
};
