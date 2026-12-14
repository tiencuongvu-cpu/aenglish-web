/**
 * Calibration set for the IELTS Speaking marker (Vu, 15 Dec 2026).
 * Performances written by A* English at every band from 2 to 9 against the public band descriptors,
 * all on the same Part 2 card and two Part 3 questions, so only the quality changes. They are fed
 * to the marker exactly as the browser sends a student's answers: what speech-to-text heard
 * (no punctuation errors, hesitations kept as "um/uh"), seconds spoken, long pauses and the
 * recogniser's confidence. The Band 9 performance uses the bank's own Band 9 answers.
 *
 * Pronunciation can only be estimated from the transcript and confidence, so its intended band
 * follows the confidence we give each performance.
 */
import type { SpeakCriterion, SpokenAnswer } from "@/lib/speaking/types";

export type SpeakingSample = { id: string; setId: string; intended: Record<SpeakCriterion, number>; why: string; answers: SpokenAnswer[] };

const P2 = "Describe a person who has helped you a lot. You should say: who this person is; how you know them; what they did to help you; and explain why their help was important to you.";
const Q1 = "Who do people in your country usually turn to when they need help?";
const Q2 = "Is it better to help people by giving them money or by giving them time?";

const words = (s: string) => (s.match(/[A-Za-z0-9][A-Za-z0-9'’\-%.,]*/g) ?? []).length;
const ans = (part: 1 | 2 | 3, q: string, transcript: string, seconds: number, long_pauses: number, conf: number): SpokenAnswer => ({ part, q, transcript, seconds, words: words(transcript), long_pauses, conf, typed: false });

export const SPEAKING_SAMPLES: SpeakingSample[] = [
  {
    id: "s-band2",
    setId: "p2-helpful-person",
    intended: { fc: 2, lr: 2, gra: 2, pr: 3 },
    why: "Almost no communication: isolated words and memorised fragments, long silences, cannot produce a Part 2 talk.",
    answers: [
      ans(2, P2, "um my mother um she help me um cook um yes my mother um good", 50, 6, 0.55),
      ans(3, Q1, "um family", 12, 2, 0.6),
      ans(3, Q2, "money um yes money", 14, 2, 0.58),
    ],
  },
  {
    id: "s-band3",
    setId: "p2-helpful-person",
    intended: { fc: 3, lr: 3, gra: 3, pr: 4 },
    why: "Short, simple statements with long pauses; very limited vocabulary; only basic sentence forms, frequent errors; Part 2 stops after under 40 seconds.",
    answers: [
      ans(2, P2, "I want to talk about my teacher um her name is Lan she is teach English in my school um she help me study English um she is very kind and um she give me book um I like her very much because she good teacher", 55, 4, 0.66),
      ans(3, Q1, "in Vietnam people um ask family because family is important", 15, 1, 0.68),
      ans(3, Q2, "I think um money is good because people need money for buy food", 16, 1, 0.66),
    ],
  },
  {
    id: "s-band4",
    setId: "p2-helpful-person",
    intended: { fc: 4, lr: 4, gra: 4, pr: 5 },
    why: "Cannot keep going without noticeable pauses; simple linking with repetition; basic vocabulary used repetitively; mostly short sentences with frequent errors; Part 2 under one minute.",
    answers: [
      ans(2, P2, "I want to talk about my uncle he is my father brother um he live in Hanoi and he work in a bank. I know him since I was a child because he usually come to my house in Tet holiday. um last year when I go to Hanoi to study university he help me a lot. He help me find a room and he um give me money and he show me the way to the university. um his help is very important for me because I am alone in Hanoi and I don't know anything so I am very happy and I love my uncle very much", 85, 4, 0.74),
      ans(3, Q1, "In my country um people usually ask their family when they need help because family is very close and um they always help us. Sometime they ask friend also", 22, 1, 0.75),
      ans(3, Q2, "I think give time is better because um money is not everything. If you give time you can talk with them and they feel happy", 20, 1, 0.74),
    ],
  },
  {
    id: "s-band5",
    setId: "p2-helpful-person",
    intended: { fc: 5, lr: 5, gra: 5, pr: 6 },
    why: "Keeps going but relies on repetition and self-correction; over-uses 'and' and 'because'; limited vocabulary with some wrong word choices; basic sentences reasonably accurate, complex ones usually faulty; Part 2 about 1 minute 20.",
    answers: [
      ans(2, P2, "OK so I would like to talk about my aunt, her name is Hoa and she is the younger sister of my mother. Um I know her since I was born because she is my family and she live near my house in my hometown. When I was a high school student I was very bad at English and I was very worried about the exam to go to university. And my aunt she is an English teacher so she teach me English every weekend for free. She give me many exercise and she explain the grammar very careful. Um and because of her help I pass the exam and I can study at university in Hanoi. Her help is very important to me because if she don't help me, I can not pass the exam and maybe I can not study at the university now. So I am very thankful to her and I want to be a good teacher like her.", 95, 2, 0.8),
      ans(3, Q1, "I think in Vietnam people usually turn to their family when they need help, because family is the most important thing in Vietnamese culture. Um but nowadays young people also ask their friends or they search on the internet when they have some problem.", 24, 1, 0.8),
      ans(3, Q2, "In my opinion, it depend on the situation. If people is poor, money is more useful because they need to buy food and pay for the hospital. But um for children, time is better because they need someone to talk and to teach them.", 26, 1, 0.79),
    ],
  },
  {
    id: "s-band6",
    setId: "p2-helpful-person",
    intended: { fc: 6, lr: 6, gra: 6, pr: 6 },
    why: "Willing to speak at length; generally coherent but with some repetition and hesitation; enough vocabulary to discuss the topic with some awkward choices; a mix of simple and complex structures with errors that rarely affect meaning; full Part 2 of about 1 minute 40.",
    answers: [
      ans(2, P2, "I'd like to talk about my high school teacher, Mr Minh, who taught me literature for three years. I knew him because he was my form teacher when I was in grade 10, and I still keep in touch with him now. At that time my family had some financial problems, and I was thinking about leaving school to find a job to help my parents. Um when Mr Minh found out about this, he talked to me after class and he encouraged me to continue studying. He also helped me to apply for a scholarship from a local company, so I didn't have to pay the school fees. Besides, he often lent me books and gave me advice about how to prepare for the university entrance exam. I think his help was really important to me because without him I would probably drop out of school and I wouldn't be a university student today. Um he taught me that education is the best way to change your life, and I always remember that. So whenever I face difficulties, I think about him and I try harder.", 105, 1, 0.84),
      ans(3, Q1, "Well, in Vietnam, I think most people turn to their family first, especially their parents, because family relationships are very close here. Um for example, when young couples need money to buy a house, their parents usually support them. However, for problems about work or study, people tend to ask their friends or colleagues, because they understand the situation better.", 32, 0, 0.85),
      ans(3, Q2, "I think both are important, but in the long term giving time is more valuable. Money can solve a problem immediately, for example when someone is sick and needs to pay for the hospital. But if you spend time to teach someone a skill, they can use it to earn money by themselves, so it's more sustainable. Um that's why I think volunteering is very meaningful.", 34, 0, 0.84),
    ],
  },
  {
    id: "s-band7",
    setId: "p2-helpful-person",
    intended: { fc: 7, lr: 7, gra: 7, pr: 7 },
    why: "Speaks at length without noticeable effort, with a range of connectives and only occasional hesitation; flexible vocabulary with some less common and idiomatic items and a few inappropriate choices; a range of complex structures, frequently error-free, with a few errors; Part 2 about 1 minute 55.",
    answers: [
      ans(2, P2, "The person I'd like to talk about is my cousin Nam, who's about eight years older than me. We grew up in the same neighbourhood, so I've known him for as long as I can remember, and he was always a kind of big brother figure for me. The time he helped me the most was when I was applying for university. I was completely lost, to be honest, because nobody in my immediate family had been to university, so they couldn't really give me any guidance. Nam had just graduated from a university in Ho Chi Minh City, and he basically walked me through the whole process. He helped me choose a major that suited my strengths, he checked my application documents, and he even did a couple of mock interviews with me, which were incredibly useful because I was so nervous. Looking back, his help was important not only because I got into a good university, but also because he showed me how to plan ahead and make decisions on my own. Before that, I tended to just follow what other people told me to do. Now I'm much more independent, and I try to do the same thing for my younger cousins.", 115, 0, 0.88),
      ans(3, Q1, "I'd say family is still the first port of call for most people in Vietnam, mainly because extended families often live quite close together and there's a strong sense of obligation to help each other. That said, I think this is gradually changing in big cities. Young people who move away for work tend to rely more on friends or even online communities, partly because their families are far away and partly because they want to be seen as independent.", 36, 0, 0.88),
      ans(3, Q2, "It really depends on the situation. In an emergency, like a natural disaster, money is obviously more useful, because people need food and shelter straight away. But in the long run, I think giving time usually makes a bigger difference. For instance, if a volunteer spends a few hours a week tutoring a child from a poor family, that child might be able to get a better job in the future, which is something money alone can't really guarantee.", 35, 0, 0.88),
    ],
  },
  {
    id: "s-band8",
    setId: "p2-helpful-person",
    intended: { fc: 8, lr: 8, gra: 8, pr: 8 },
    why: "Fluent, with rare repetition or self-correction; topics developed coherently and appropriately; a wide vocabulary used readily and flexibly with skilful idiomatic use and only occasional inaccuracy; a wide range of structures, mostly error-free; full Part 2 of about two minutes.",
    answers: [
      ans(2, P2, "I'm going to talk about a woman called Mrs Thu, who ran the small bookshop at the end of my street when I was a teenager. I first got to know her because I used to spend hours in her shop after school, reading books I couldn't really afford to buy, and instead of chasing me out, she started recommending things she thought I'd enjoy. What she did for me went way beyond books, though. When I was about fifteen, my parents went through a pretty difficult divorce, and home was quite a tense place to be. Mrs Thu sort of picked up on that, and she let me use the back room of the shop as a quiet place to do my homework. She never pried or asked too many questions, but she was always there if I wanted to talk, and she had this knack for putting things into perspective. The reason her help mattered so much is that it came at a time when I could easily have gone off the rails. Having a calm, reliable adult outside the family, someone who took me seriously, gave me a sense of stability I really needed. It's also why I ended up studying literature, and to this day I still drop by her shop whenever I'm back home.", 120, 0, 0.92),
      ans(3, Q1, "Traditionally, it's always been the family, and that's still largely true when it comes to serious matters like money or illness, because there's a deep-rooted expectation that relatives will look after one another. But I think what's shifting is the everyday stuff. Younger people, especially those who've moved to the cities, are far more likely to turn to friends, colleagues or even online forums, partly out of convenience and partly because they don't want to worry their parents.", 36, 0, 0.92),
      ans(3, Q2, "I don't think it's an either-or choice, but if I had to pick, I'd say time tends to have the more lasting impact. Money is invaluable in a crisis, there's no doubt about that, but it's essentially a short-term fix. Time, on the other hand, whether that's mentoring someone or simply listening to them, can actually change the way a person sees their situation, and that often helps them solve their own problems later on, which is arguably the most useful kind of help there is.", 38, 0, 0.91),
    ],
  },
  {
    id: "s-band9",
    setId: "p2-helpful-person",
    intended: { fc: 9, lr: 9, gra: 9, pr: 9 },
    why: "The bank's own Band 9 long turn and Part 3 answers for this card, at natural speed and high confidence.",
    answers: [ans(2, P2, "@bank:part2:0", 125, 0, 0.95), ans(3, Q1, "@bank:part3:0", 30, 0, 0.95), ans(3, Q2, "@bank:part3:1", 32, 0, 0.95)],
  },
];
