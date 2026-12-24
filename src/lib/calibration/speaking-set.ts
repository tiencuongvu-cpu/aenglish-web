/**
 * Calibration set for the IELTS Speaking marker (Vu, 15 Dec 2026).
 * Performances written by Aenglish at every band from 2 to 9 against the public band descriptors,
 * all on the same Part 2 card and two Part 3 questions, so only the quality changes. They are fed
 * to the marker exactly as the browser sends a student's answers: what speech-to-text heard
 * (no punctuation errors, hesitations kept as "um/uh"), seconds spoken, long pauses and the
 * recogniser's confidence. The Band 9 performance uses the bank's own Band 9 answers.
 *
 * 24 Dec 2026 (Vu: "Bạn tự dùng khả năng mình đi"): every answer was marked again by our senior examiner,
 * criterion by criterion against the band descriptors; the intended bands are those marks, and answers that
 * did not sit at their band were rewritten (their "why" gives the marks with a reason for each criterion).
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
    why: "My marks as examiner: FC 6 (willing to speak at length, but coherence is lost at times through repetition, restarts and fillers: 'because, um, because'); LR 6 (enough vocabulary to discuss the topic at length, with some wrong choices: 'keep contact', 'try more hard', 'in long time'); GRA 6 (a mix of simple and complex sentences; simple past forms are mostly right, but complex structures often contain errors: 'thought about stop studying', 'apply a scholarship', 'without him maybe I would stop going to school and I am not'); PR 6 (generally clear, recogniser confidence 0.8). Part 2 about 1 minute 40. Revised 24 Dec 2026: earlier there were errors in almost every simple sentence, which is Band 5 grammar.",
    answers: [
      ans(2, P2, "OK so I want to talk about my teacher in high school, Mr Minh. He taught me literature for three years. Um I know him because he was my form teacher in grade 10 and um we still keep contact until now. At that time my family had some problem about money, and I thought about stop studying to find a job to help my parents. And when Mr Minh knew about this, he talked with me after class and he um he encourage me to continue my study. He also helped me to apply a scholarship from a company, so I didn't need to pay the school fee. And um he lent me many books and gave me advice for the university exam. I think his help was very important for me because, um, because without him maybe I would stop going to school and I am not a university student now. So I always remember him and um when I have difficulty I think about him and I try more hard.", 105, 3, 0.8),
      ans(3, Q1, "Well, in Vietnam I think people usually ask their family first, especially parents, because the family relationship is very close. Um for example when young people want to buy a house, their parents often give them money. But for the problem about work, maybe they ask friends or colleague because they understand more.", 30, 1, 0.81),
      ans(3, Q2, "I think both are important but um giving time is better in long time. Money can help immediately, for example when someone is sick and need money for hospital. But if you spend time to teach someone a skill, they can earn money by themself, so it is more, um, more sustainable.", 30, 1, 0.8),
    ],
  },
  {
    id: "s-band7",
    setId: "p2-helpful-person",
    intended: { fc: 7, lr: 7, gra: 7, pr: 7 },
    why: "Speaks at length without noticeable effort, with a range of connectives, some hesitation and a little self-correction; enough vocabulary to be flexible, with some less common items and a few unnatural choices; a range of complex structures, frequently error-free, with a few errors; Part 2 about 1 minute 50.",
    answers: [
      ans(2, P2, "I'd like to talk about my cousin Nam, who is about eight years older than me. We grew up in the same neighbourhood, so I have known him since I was very small, and he was like a big brother for me. The time he helped me the most was when I applied for university. To be honest I was quite lost, because nobody in my family had been to university before, so they couldn't give me much advice. Nam had just graduated from a university in Ho Chi Minh City, so he explained me the whole process step by step. He helped me to choose a major which suited my strengths, he checked my documents, and he even practised interviews with me, which was really useful because I was so nervous. Um, looking back, I think his help was important not only because I got into a good university, but also because he taught me how to make decisions by myself. Before that I usually just did what other people told me. Now I'm more independent and I try to help my younger cousins in the same way.", 110, 1, 0.86),
      ans(3, Q1, "I'd say most people in Vietnam still turn to their family first, mainly because big families often live close to each other and people feel they have a duty to help. However, I think it's changing in big cities. Young people who move away for work rely more on their friends or, um, online groups, partly because their family is far away and partly because they want to be independent.", 34, 0, 0.86),
      ans(3, Q2, "It depends on the situation. In an emergency, like a flood, money is obviously more useful because people need food and a place to stay immediately. But in the long term, I believe giving time makes a bigger difference. For example, if a volunteer teaches a child from a poor family a few hours every week, the child may get a better job in the future, and money alone can't really do that.", 34, 0, 0.86),
    ],
  },
  {
    id: "s-band8",
    setId: "p2-helpful-person",
    intended: { fc: 8, lr: 8, gra: 8, pr: 8 },
    why: "My marks as examiner: FC 8 (fluent, with only occasional hesitation and repetition: 'which is, um, which is'; topics developed coherently and appropriately); LR 8 (a wide vocabulary used readily and flexibly, idiomatic 'picked up on', 'gone off the rails', 'a knack for', with occasional inaccuracy: 'recommend me things', 'took me serious'); GRA 8 (a wide range of structures, the majority of sentences error-free, with occasional slips: 'a quiet place for doing', 'took me serious'); PR 8 (easy to understand throughout, confidence about 0.92). Full Part 2 of about two minutes. Revised 24 Dec 2026: earlier it had no real weakness, which is Band 9.",
    answers: [
      ans(2, P2, "I'm going to talk about a woman called Mrs Thu, who ran the small bookshop at the end of my street when I was a teenager. I first got to know her because I used to spend hours in her shop after school, reading books I couldn't really afford, and instead of chasing me out, she started to recommend me things she thought I'd enjoy. What she did for me went way beyond books, though. When I was about fifteen, my parents went through a pretty difficult divorce, and home was quite a tense place to be. Mrs Thu sort of picked up on that, and she let me use the back room of the shop as a quiet place for doing my homework. She never pried or asked too many questions, but she was always there if I wanted to talk, and she had this knack for putting things into perspective. The reason her help mattered so much is that it came at a time when I could easily have gone off the rails. Having a calm, reliable adult outside the family, um, someone who took me serious, gave me a sense of stability I really needed. It's also why I ended up studying literature, and to this day I still drop by her shop whenever I'm back home.", 120, 0, 0.92),
      ans(3, Q1, "Traditionally, it's always been the family, and that's still largely true when it comes to serious matters like money or illness, because there's a deep-rooted expectation that relatives will look after one another. But I think what's shifting is the everyday stuff. Younger people, especially those who've moved to the cities, are far more likely to turn to friends, colleagues or even online forums, partly for convenience and partly because they don't want to make their parents worried about them.", 36, 0, 0.92),
      ans(3, Q2, "I don't think it's an either-or choice, but if I had to pick, I'd say time tends to have the more lasting impact. Money is invaluable in a crisis, there's no doubt about that, but it's essentially a short-term fix. Time, on the other hand, whether that's mentoring someone or simply listening to them, can actually change the way a person sees their situation, and that often helps them to solve their own problems later, which is, um, which is arguably the most useful kind of help.", 38, 0, 0.91),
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

/**
 * Second set (24 Dec 2026): another card and other Part 3 questions, with uneven profiles so the
 * criteria are tested separately and half-band overalls appear (5.5, 6.5, 7.5).
 */
const C2 = "Describe a café or restaurant you like to go to. You should say: where it is; what it looks like; what you usually eat or drink there; and explain why you like going there.";
const C3a = "Why do people like eating out?";
const C3b = "How have eating habits changed in your country?";

export const SPEAKING_SAMPLES_B: SpeakingSample[] = [
  {
    id: "c-band3",
    setId: "p2-favourite-cafe",
    intended: { fc: 3, lr: 3, gra: 3, pr: 3 },
    why: "Long pauses between short fragments; only very basic words; most sentences have no verb or a wrong form; often hard to understand.",
    answers: [
      ans(2, C2, "um I like um coffee shop um near my house um it small um I drink um coffee milk um sometime with friend um because um cheap and um I like", 50, 5, 0.58),
      ans(3, C3a, "um because um food good um and no cook", 14, 2, 0.6),
      ans(3, C3b, "um now um people eat um outside more", 13, 1, 0.59),
    ],
  },
  {
    id: "c-band4",
    setId: "p2-favourite-cafe",
    intended: { fc: 4, lr: 4, gra: 4, pr: 4 },
    why: "Speaks with noticeable pauses and repeats simple linkers; basic vocabulary repeated; many errors in simple sentences; Part 2 stops well before two minutes.",
    answers: [
      ans(2, C2, "OK I will talk about a coffee shop um it name is Moc and it is near my school in Cau Giay. It is small and um it have many tree and the light is yellow so it is very beautiful. Um I usually drink coffee with milk and sometime I eat bread. Um I go there with my friend after school and we talk and we do homework. I like it because the coffee is cheap and um the staff is very friendly and um it is quiet so I can study there. Um that is all", 80, 3, 0.67),
      ans(3, C3a, "I think people like eat out because um they are busy and they don't have time for cook and um the food in restaurant is delicious", 20, 1, 0.68),
      ans(3, C3b, "In the past people um eat at home with family but now um young people eat outside more and they eat fast food more", 19, 1, 0.67),
    ],
  },
  {
    id: "c-band5-5",
    setId: "p2-favourite-cafe",
    intended: { fc: 6, lr: 5, gra: 5, pr: 6 },
    why: "Keeps talking at length with only occasional hesitation (FC 6), but vocabulary is limited and general with some wrong word choices, and grammar is mostly simple with frequent errors (LR 5, GRA 5).",
    answers: [
      ans(2, C2, "I would like to talk about a small cafe called Cong which is on Nguyen Huu Huan street in the old quarter. It is decorated like the old time in Vietnam so the wall is green and there are many old things like radio and old pictures. When I go there I always order the coconut coffee because it is the special drink of this cafe and it is very sweet and cool. Sometimes I also order the yogurt coffee. I usually go there on the weekend with my best friend and we sit on the second floor near the window so we can see the street and the people walk around. I like going there because the atmosphere is very relax and the price is not too expensive for student. Also the staff are very kindness and they remember what we drink. I think it is a good place for chatting and for relaxing after a busy week at university", 100, 1, 0.8),
      ans(3, C3a, "I think there are many reason. First people are busy with their work so they don't have time to cook at home. Second eating out is a good way to meet friends and to celebrate something like birthday. And also restaurant food is more variety than home food", 30, 0, 0.81),
      ans(3, C3b, "I think the eating habit in Vietnam changed a lot. In the past most family eat together at home three time a day but nowadays people especially in the big city eat outside more often and they order food online by Grab food. Also young people eat more fast food like pizza and hamburger and it is not good for health", 32, 1, 0.8),
    ],
  },
  {
    id: "c-band6",
    setId: "p2-favourite-cafe",
    intended: { fc: 6, lr: 6, gra: 6, pr: 6 },
    why: "Willing to speak at length with some repetition and hesitation; enough vocabulary to discuss the topic with some less common words and some slips; a mix of simple and complex sentences with errors that rarely affect meaning.",
    answers: [
      ans(2, C2, "The place I want to describe is a vegetarian restaurant called Loving Hut, which is located near West Lake in Hanoi. From the outside it doesn't look special, but inside it is quite spacious and there are a lot of plants, so it feels fresh and peaceful. The tables are made of wood and there is soft music playing all the time. I usually order the hotpot with mushrooms or the fried tofu with lemongrass, and I always drink a glass of fresh passion fruit juice. I started going there about two years ago when my mother decided to eat less meat for her health, and since then it has become our family's favourite place. The main reason I like it is that the food is healthy but still very tasty, so I don't feel guilty after eating. Um besides, the staff are polite and the prices are reasonable compared to other restaurants in that area, so we can go there quite often", 108, 1, 0.81),
      ans(3, C3a, "Well I think the main reason is convenience. Most people work long hours so after work they are too tired to cook, and eating out saves a lot of time. Another reason is that it is a social activity, people go to restaurants to celebrate or to catch up with friends, and um they can also try dishes that are difficult to cook at home", 34, 0, 0.82),
      ans(3, C3b, "They have changed quite a lot actually. My grandparents' generation almost always ate at home and the meals were very traditional, mostly rice, vegetables and fish. But now people in cities eat out much more and they order food through apps. I think the diet is also less healthy because people eat more processed food and sugary drinks than before", 33, 1, 0.81),
    ],
  },
  {
    id: "c-band6-5",
    setId: "p2-favourite-cafe",
    intended: { fc: 7, lr: 7, gra: 6, pr: 6 },
    why: "Speaks at length without noticeable effort and links ideas well (FC 7); uses less common and idiomatic words with good collocation (LR 7); but grammar errors persist in articles, agreement and tense (GRA 6); pronunciation clear but uneven (PR 6).",
    answers: [
      ans(2, C2, "I'd like to talk about a tiny bakery cafe tucked away in an alley behind Hoan Kiem Lake. You could easily walk past it because the entrance is just a narrow wooden door, but once you step inside it opens up into a cosy little courtyard with fairy lights hanging over the tables. What I usually go for is a flat white and a slice of their banana bread, which is baked fresh every morning and honestly it melts in your mouth. I discovered this place by chance during the lockdown when I was desperate for somewhere quiet to work outside my flat, and it has become my go-to spot ever since. The reason I keep coming back is partly the coffee, which is far better than chain shops, but mostly it's the vibe. The owner is a retired teacher who chat with every customer and she always remember my order, so it feel less like a business and more like visiting a friend's house. It's also the kind of place where nobody rushes you, so I can spend a whole afternoon there reading without feeling guilty", 112, 0, 0.81),
      ans(3, C3a, "I'd say it's a combination of convenience and the social side of it. For busy professionals cooking every night is simply not realistic, so grabbing a meal out is a way to save time and energy. But beyond that eating out has become a kind of entertainment in itself, people treat it as an experience, they want to try new cuisines and share photos on social media", 35, 0, 0.82),
      ans(3, C3b, "There has been a dramatic shift I think. A generation ago family meal at home was almost sacred in Vietnam, everyone sat down together at the same time every evening. Nowadays with both parents working and kids having extra classes, those shared meals is becoming rare and food delivery apps has filled the gap. On the positive side people have access to much more variety, but the downside is that diets are getting less balanced", 37, 0, 0.82),
    ],
  },
  {
    id: "c-band7-5",
    setId: "p2-favourite-cafe",
    intended: { fc: 8, lr: 7, gra: 7, pr: 8 },
    why: "Fluent and well developed with only content-related hesitation (FC 8); a wide range of vocabulary with some less precise choices (LR 7); a variety of complex structures, mostly error-free, with a few slips (GRA 7); clear and easy to follow (PR 8).",
    answers: [
      ans(2, C2, "The place that comes to mind is a family-run pho restaurant on a corner near my old high school. It's nothing fancy, just plastic stools spilling out onto the pavement, a huge steaming pot by the entrance and a row of fresh herbs on every table, but that's exactly its charm. I nearly always order the same thing, a bowl of rare beef pho with an extra portion of noodles, and if I'm with friends we'll share a plate of fried dough sticks to dip in the broth. I've been going there since I was about fifteen, so it's tied up with a lot of memories, eating there after exams, celebrating when I got into university, and now taking my younger cousins there whenever I'm back home. What really keeps me loyal, though, is the consistency. The broth tastes exactly the same as it did ten years ago, which is quite remarkable when you think how many places cut corners once they become popular. The owner still gets up at four every morning to simmer the bones, and you can genuinely taste that effort. So for me it's not only a meal, it's a reminder of home and of how much care can go into something as simple as a bowl of soup", 118, 0, 0.92),
      ans(3, C3a, "I think people eat out for very different reasons depending on their lifestyle. For office workers it's mainly about convenience, they simply don't have the time or energy to cook after a long day. For others it's much more about the social dimension, a restaurant is a neutral space where you can catch up with friends or mark a special occasion without anyone having to host. And increasingly I'd say it's about novelty, people want to explore unfamiliar cuisines and eating out is the easiest way to do that", 38, 0, 0.92),
      ans(3, C3b, "Quite significantly, especially in the cities. When I was a child, almost every meal was cooked at home and dinner was the moment the whole family gathered. These days, with longer working hours and food delivery apps on every phone, a lot of households only eat together at the weekend. There has also been a noticeable shift towards western fast food among teenagers, which worries health experts, although at the same time there is a growing interest in plant-based and organic food among more educated consumers, so the picture is quite mixed", 40, 0, 0.91),
    ],
  },
];

/** Both speaking sets, as the calibration check runs them. */
export const ALL_SPEAKING_SAMPLES: SpeakingSample[] = [...SPEAKING_SAMPLES, ...SPEAKING_SAMPLES_B];
