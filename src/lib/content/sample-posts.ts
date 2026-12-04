/**
 * Sample posts for the demo (supabase/demo-data.sql is generated from this file
 * with `node --experimental-strip-types scripts/build-demo-sql.ts`) and for demo mode.
 *
 * Post bodies use the An English lesson format (see src/lib/lesson.ts):
 *   blank line = new block · "## " heading · "- " bullet · "> " tip box
 *   "word :: meaning :: example" vocabulary cards
 *   "? question" followed by "( ) wrong" / "(x) right" = interactive quiz question
 */

export type SamplePost = {
  kind: "news" | "blog" | "shoutout";
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  level: string | null;
  author: "an" | "ha";
  published: boolean;
  /** how many hours ago it was published */
  hoursAgo: number;
};

export const NEWS_LESSON_BODY = `Artificial intelligence is changing the way we work, shop and study. But who teaches children how it actually works? In Colombia, the answer will soon be their own teachers.

In late November, Google.org, the charity arm of Google, announced more than one million US dollars for four projects in Colombia. The biggest of these will train 1,600 school teachers in two northern regions, Atlántico and Bolívar. After the training, the teachers are expected to bring lessons about AI to around 40,000 students.

The training uses a free programme called Experience AI, which was created by the Raspberry Pi Foundation and Google DeepMind. It gives teachers ready-made lesson plans, slides, worksheets and videos. In Colombia, students aged 11 to 14 will use the Spanish-language version. A local charity, Fundación Pies Descalzos, will organise the project in schools.

Why train teachers instead of students directly? One teacher can reach dozens of students every year, and keep doing so for many years. Teachers also know their students, their language and their community, so they can explain new ideas in a way that makes sense locally.

The money will also support other groups. Around 15,000 small businesses will learn how to use AI tools, and 300 young people in the countryside will receive digital skills training.

Training alone, however, may not be enough to guarantee good teaching. Teachers will also need time, equipment and continued support. Still, the project shows a growing belief that understanding AI should be part of every child's education, not only something for engineers.

## Key vocabulary

announce :: to tell the public officially :: Google.org announced more than one million US dollars.
region :: a large area of a country :: two northern regions, Atlántico and Bolívar
be expected to :: people think it will happen :: The teachers are expected to bring lessons about AI to students.
ready-made :: already prepared and ready to use :: ready-made lesson plans
community :: the people who live in one area :: their language and their community
equipment :: the tools and machines you need :: time, equipment and continued support
guarantee :: to make sure something will happen :: Training alone may not be enough to guarantee good teaching.
belief :: an idea that you think is true :: a growing belief that understanding AI matters

## Check your understanding

? The first paragraph mainly introduces the question of…
(x) who will teach children how AI works.
( ) how AI is changing the way people shop.
( ) why children prefer learning with AI.
( ) which new jobs engineers will do.

? How many students are the trained teachers expected to reach?
( ) 1,600
( ) 15,000
(x) around 40,000
( ) 300

? Who created Experience AI?
( ) Fundación Pies Descalzos
( ) Google.org on its own
(x) the Raspberry Pi Foundation and Google DeepMind
( ) a group of Colombian schools

? According to the writer, one advantage of training teachers is that…
( ) the training costs nothing.
(x) one teacher can reach many students over many years.
( ) students no longer need to study AI themselves.
( ) schools will not need any equipment.

? In the last paragraph, the writer suggests that…
( ) the project will certainly succeed.
(x) teachers will need more than training.
( ) only engineers really need to understand AI.
( ) one million dollars is too little money.

## Grammar spot: the passive in news writing

News writers often use the passive when the person who does the action is unknown, obvious or less important than the action itself.

- Experience AI **was created** by the Raspberry Pi Foundation and Google DeepMind.
- The teachers **are expected** to bring lessons about AI to around 40,000 students.
- Digital skills training **will be given** to 300 young people.

## Talk about it (IELTS Speaking Part 3)

- Should AI be taught as a separate subject, or as part of other subjects?
- Who should be responsible for teaching young people about AI: schools, parents or technology companies?
- Why might teachers in rural areas find it harder to teach about technology?
- Is it a good idea for technology companies to pay for education projects? Why or why not?

> Useful language: *I'd argue that…* · *On the other hand…* · *It depends on…* · *A good example of this is…*

## Write about it

**IELTS Writing Task 2 (40 minutes, at least 250 words).** Some people think technology companies should pay for training teachers to teach about artificial intelligence. Others believe this should be the responsibility of governments. Discuss both views and give your own opinion.

**B1 option (about 100 words).** Write an article for a school website: "How should young people learn about AI?"

> Submit your writing and a 2-minute speaking recording in your class dashboard. Your teacher will mark it and send feedback.

Source of facts: EdTech Innovation Hub, 2 December 2026. Text written by An English.`;

export const SAMPLE_POSTS: SamplePost[] = [
  {
    kind: "news",
    title: "Teaching the Teachers: AI Lessons Come to Colombian Classrooms",
    slug: "teaching-the-teachers-ai-colombia",
    excerpt: "1,600 teachers in Colombia will learn to teach AI. Why start with teachers, not students?",
    body: NEWS_LESSON_BODY,
    level: "B1–B2",
    author: "an",
    published: true,
    hoursAgo: 20,
  },
  {
    kind: "shoutout",
    title: "Bình just scored IELTS 8.0!",
    slug: "shoutout-binh-ielts-8",
    excerpt: "Up from 7.0 to 8.0 after ten weeks of Writing and Speaking practice in the C1 class. Brilliant work, Bình!",
    body: "Bình from our IELTS C1 class has just received an overall IELTS score of 8.0, a full band higher than last time.\n\nBình's secret: every week, rewrite your essay using the teacher's feedback, and record your Speaking answers at least three times before you submit.",
    level: null,
    author: "an",
    published: true,
    hoursAgo: 2,
  },
  {
    kind: "shoutout",
    title: "Well done, Minh Anh: Writing up from 5.5 to 6.5 in four weeks",
    slug: "shoutout-minh-anh-writing",
    excerpt: "Minh Anh handed in all four essays, fixed every mistake from the feedback and jumped a whole band.",
    body: "Minh Anh (IELTS B1–B2, Cohort 1) handed in all four Writing Task 2 essays and rewrote each one using the teacher's comments.\n\nHer Writing score went from 5.5 to 6.5. Congratulations from the whole class!",
    level: null,
    author: "an",
    published: true,
    hoursAgo: 48,
  },
  {
    kind: "shoutout",
    title: "A2 Key class: 4 out of 4 on time, all week",
    slug: "shoutout-a2-key-class",
    excerpt: "Ms Hà is proud of the whole A2 Key class for working hard and meeting every deadline.",
    body: "This week, all four students in the A2 Key class handed in their Reading task on time. Ms Hà gives a special mention to Phương Vy for the most careful work.",
    level: null,
    author: "ha",
    published: true,
    hoursAgo: 26,
  },
  {
    kind: "shoutout",
    title: "Speaking Club: Quốc Bảo spoke for two minutes without notes",
    slug: "shoutout-quoc-bao-speaking",
    excerpt: "A big step forward in IELTS Speaking Part 2.",
    body: 'Quốc Bảo answered the full two minutes on "Describe a useful app" without looking at his notes once.',
    level: null,
    author: "an",
    published: true,
    hoursAgo: 72,
  },
  {
    kind: "blog",
    title: "5 common IELTS Writing Task 2 mistakes (and how to fix them)",
    slug: "5-writing-task-2-mistakes",
    excerpt: "Going off topic, long introductions, no examples, repeating words and new ideas in the conclusion.",
    body: "Most Writing Task 2 essays lose marks for the same five reasons. The good news: all of them are easy to fix once you can spot them.\n\n## 1. Going off topic\n\nYou answer a slightly different question from the one in the task. Before you write, underline the key words in the question and check your plan against them.\n\n## 2. A long introduction\n\nTwo sentences are enough: paraphrase the question, then give your position.\n\n## 3. No examples\n\nEvery body paragraph needs one specific example. News stories are a great source.\n\n## 4. Repeating the same words\n\nUse synonyms and pronouns. Keep a list of topic words from each week's lesson.\n\n## 5. New ideas in the conclusion\n\nThe conclusion only sums up and repeats your position. No new arguments.\n\n> Try it: take your last essay and check it against these five points before you submit the next one.",
    level: "B1–B2",
    author: "an",
    published: true,
    hoursAgo: 120,
  },
  {
    kind: "blog",
    title: "Learn vocabulary from the news: meet every word three times",
    slug: "learn-vocabulary-from-the-news",
    excerpt: "Read it, hear it, use it: a simple way to remember new words without learning lists by heart.",
    body: "Lists of words are easy to make and hard to remember. Words you meet in a story, again and again, stay with you.\n\n## Time 1: read it\n\nRead the week's news lesson and underline five new words. Guess the meaning from the context before you check.\n\n## Time 2: hear it\n\nPress Listen on the lesson page, or find another news report that uses the same words.\n\n## Time 3: use it\n\nWrite two sentences about your own life with each word, then say them out loud.\n\n> Three short meetings beat one long study session.",
    level: "A2–C1",
    author: "an",
    published: true,
    hoursAgo: 168,
  },
  {
    kind: "blog",
    title: "IELTS Speaking Part 3: longer, smarter answers with PEEL",
    slug: "speaking-part-3-peel",
    excerpt: "Point, Explain, Example, Link: a four-step frame for clear and natural answers.",
    body: "In Part 3 the examiner wants you to discuss ideas, not just give facts. PEEL helps you build an answer of about 40–60 seconds.\n\n- **Point:** give your main idea in one sentence.\n- **Explain:** say why.\n- **Example:** add an example from real life or the news.\n- **Link:** connect back to the question.\n\n> Example: \"I'd argue that schools should teach AI. Teachers can explain how it works, not just how to use it. In Colombia, for instance, 1,600 teachers are being trained to do exactly that. So schools are probably the best place to start.\"",
    level: "B1–C1",
    author: "an",
    published: true,
    hoursAgo: 216,
  },
  {
    kind: "shoutout",
    title: "Well done, B2 class: 6 out of 6 handed in their Reading",
    slug: "shoutout-b2-class-draft",
    excerpt: "Draft by Ms Hà, waiting for the admin to publish.",
    body: "The whole B2 class handed in this week's Reading task.",
    level: null,
    author: "ha",
    published: false,
    hoursAgo: 0,
  },
];
