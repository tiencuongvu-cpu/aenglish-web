/**
 * Calibration set for the IELTS Writing marker (Vu, 15 Dec 2026).
 * Answers written by A* English at every band from 1 to 9, against the public band descriptors,
 * all on two questions from our bank, so only the quality changes. The Band 9 answers are the
 * bank's own Band 9 samples. The site marks this set with the live AI examiner and compares the
 * result with the intended bands (see run.ts and /admin/calibration).
 *
 * Intended bands are per criterion: ta (Task Achievement / Task Response), cc, lr, gra.
 */
import type { Criterion } from "@/lib/writing/types";

export type WritingSample = { id: string; promptId: string; intended: Record<Criterion, number>; why: string; text: string };

export const WRITING_SAMPLES: WritingSample[] = [
  // ---------------------------------------------------------------- Task 2: typing instead of handwriting
  {
    id: "w2-band1",
    promptId: "t2-opinion-01",
    intended: { ta: 1, cc: 1, lr: 1, gra: 1 },
    why: "20 words or fewer: Band 1 on every criterion.",
    text: `I agree. Typing is good and handwriting is old. Children like computer very much so it ok.`,
  },
  {
    id: "w2-band2",
    promptId: "t2-opinion-01",
    intended: { ta: 2, cc: 2, lr: 3, gra: 2 },
    why: "About 60 words, almost no link to the question (a memorised paragraph about technology), no position on handwriting, errors in nearly every sentence.",
    text: `Nowaday technology is very important in the life. Many people use computer and phone every day. computer is help people work more fast and good. In my opinion i think technology have many advantage and disadvantage for people. student must study hard for have good job in the future. This is very important problem for every country in the world and goverment should care.`,
  },
  {
    id: "w2-band3",
    promptId: "t2-opinion-01",
    intended: { ta: 3, cc: 3, lr: 3, gra: 3 },
    why: "About 140 words. The topic is recognised but there is no clear position, ideas are repeated or irrelevant, there are no real paragraphs, and errors often get in the way of meaning.",
    text: `Today many school teach student use computer. Some people think school should stop teach write by hand and teach typing. I think this is have good and bad. Typing is fast and student can type many word in one minute, it is very fast than write. Also computer is modern and student like it very much because they can play game and watching video when they is free. But handwriting is also good because handwriting is beautiful and my grandfather write very beautiful letter for me when I am small child. In Vietnam student must write by hand in the exam so they must practise write. So typing is good and handwriting is good. Computer is expensive and some family is poor they can not buy computer for children so it is difficult. This is my opinion about this problem.`,
  },
  {
    id: "w2-band4",
    promptId: "t2-opinion-01",
    intended: { ta: 4, cc: 4, lr: 4, gra: 4 },
    why: "About 210 words. A position appears only at the end, main ideas are hard to find and not supported, linkers are basic and repeated, vocabulary is basic, and errors are frequent.",
    text: `Nowadays, technology is develop very fast and many people use computer in their work. So some people think that schools should stop teaching children to write by hand and teach them typing on keyboard.

Firstly, typing is very useful for children. When they grow up they will work in office and they must use computer every day. If they can type fast, they can finish work fast and the boss will happy. Also, typing is easy than writing because you can delete the wrong word very easy. Children also like computer more than pen.

Secondly, writing by hand is also important. Because when children write by hand, they can remember the word. And handwriting is the culture of our country, many old people still write letter. If children do not write, they will forget how to write and it is not good. In addition, when the computer have no electric, people can not type, so they must write.

In addition, computer is not good for eyes of children if they use too much time. Many children now have glasses because they use phone and computer too much.

In conclusion, typing and handwriting is both important. I think school should teach both of them for children.`,
  },
  {
    id: "w2-band5",
    promptId: "t2-opinion-01",
    intended: { ta: 5, cc: 5, lr: 5, gra: 5 },
    why: "About 250 words. A position is given but the body ideas are thin and partly repetitive, support is general, linking is mechanical, vocabulary is limited and errors are frequent, though meaning is mostly clear.",
    text: `In nowadays, computers are used in every field of life. Therefore, some people believe that schools should not teach handwriting anymore and they should teach typing instead. In my opinion, I disagree with this idea because handwriting still have many benefits.

Firstly, handwriting help children to remember the lesson better. When students write by hand, they have to think about every word, so the knowledge will stay in their brain longer. For example, when I was a student I always wrote the new words many times and I remembered them very well. If students only type, they will forget the lesson quickly because typing is too fast.

Secondly, handwriting is necessary in many situation in our life. For example, people need to write when they fill a form in the bank or when they write a note for their family. Moreover, most of the exam in Vietnam is still written on paper, so students who can not write well will get low mark. Furthermore, writing by hand is a good way to train the patient of children.

On the other hand, typing is also an important skill in the modern world. Most of the jobs today require people to use computer, so students should learn to type. However, I think schools can teach typing in the computer lesson and they do not need to stop teaching handwriting.

In conclusion, I strongly believe that handwriting should not be replaced by typing because it is good for remembering and it is necessary for life. Schools should continue teach handwriting for children.`,
  },
  {
    id: "w2-band6",
    promptId: "t2-opinion-01",
    intended: { ta: 6, cc: 6, lr: 6, gra: 6 },
    why: "About 280 words. Clear position throughout and relevant ideas, but development is uneven and partly general; linking is accurate but mechanical; vocabulary is adequate with some awkward collocations; a mix of complex and simple sentences with a fair number of errors that rarely block meaning.",
    text: `It is argued that schools should no longer teach children how to write by hand and should focus on keyboard skills instead. Although I agree that typing is an essential skill today, I do not think it should completely replace handwriting.

On the one hand, there are some reasons why typing should be taught at school. Firstly, most of the jobs nowadays are done on computers, so employees who can type quickly will have more advantages than others. Secondly, many international exams, such as IELTS, now have a computer version, and students who type slowly may not finish their essays on time. Therefore, it is reasonable that schools pay more attention to this skill.

On the other hand, I believe handwriting still plays an important role in children's education. The main reason is that writing by hand helps young learners to remember new knowledge more effectively. When a child copies a new word with a pen, he has to focus on each letter, and this process makes the word stay in his memory for a longer time. In contrast, typing is very quick, so children can type a word without really paying attention to it. In addition, handwriting can improve fine motor skills, which are necessary for other activities like drawing or playing instruments.

Moreover, not every family can afford a computer, especially in rural areas. If schools stop teaching handwriting, the children from poor families will have a big disadvantage, because they have no device to practise at home.

In conclusion, while typing is undoubtedly important in the digital age, I believe schools should teach both skills, and handwriting should not be removed from the curriculum, because it brings many benefits for children's learning and development.`,
  },
  {
    id: "w2-band7",
    promptId: "t2-opinion-01",
    intended: { ta: 7, cc: 7, lr: 7, gra: 7 },
    why: "About 300 words. A clear position that is developed in each paragraph; ideas are extended and supported, though one example over-generalises; a range of cohesive devices with slight over-use; some less common vocabulary with a few collocation slips; frequent error-free complex sentences with a few errors.",
    text: `In an increasingly digital world, some people argue that schools should abandon handwriting lessons and teach pupils to type instead. While I accept that keyboard skills have become indispensable, I largely disagree with this view, as handwriting offers learning benefits that typing cannot replace.

The main argument in favour of handwriting is its positive effect on memory and understanding. When children form letters with a pen, they need to concentrate on the shape of each letter and the order of letters in a word, and this slower process seems to help information stay in their long-term memory. A pupil who copies a list of new vocabulary by hand, for instance, is generally more likely to recall it a week later than one who simply types it. As a result, removing handwriting from the curriculum could make it harder for young learners to build the basic literacy on which all other subjects depend.

That said, it would be unrealistic to ignore the importance of typing. The vast majority of written communication in adult life, from emails to reports, now takes place on a keyboard, and an increasing number of examinations are taken on computers. Students who type slowly may therefore be at a disadvantage both in their studies and later in the workplace. However, this is a reason to add typing to the timetable rather than to replace handwriting with it. Touch-typing could be introduced from around the age of nine, when children have already mastered writing by hand.

Furthermore, handwriting remains necessary in many everyday situations, such as taking quick notes in a meeting or filling in official documents, so everyone still needs to be able to write legibly.

In conclusion, although typing is an essential modern skill, it should complement handwriting rather than replace it, since writing by hand plays a key role in how children learn and remember.`,
  },
  {
    id: "w2-band8",
    promptId: "t2-opinion-01",
    intended: { ta: 8, cc: 8, lr: 8, gra: 8 },
    why: "About 310 words. Fully relevant, well-developed position with specific support and only a minor lapse; logical, well-managed cohesion; a wide, precise vocabulary with one or two slips; the majority of sentences error-free with only occasional slips.",
    text: `As screens replace paper in almost every area of life, it has been suggested that schools should stop teaching children to write by hand and train them to type instead. In my view, this would be a mistake: typing deserves a firm place in the curriculum, but as an addition to handwriting, not a substitute for it.

The most compelling reason to keep handwriting lessons lies in the way young children learn. Forming a letter by hand forces a child to attend to its shape, to the sequence of letters in a word and to the movement needed to produce them, and this deliberate, physical effort appears to strengthen memory. A seven-year-old practising new spelling words with a pencil is, in effect, rehearsing each word several times over, whereas the same child tapping keys can produce a correct word without having processed it at all. Abandoning handwriting at this stage would therefore weaken the very foundations of literacy on which later learning is built.

This is not to deny that typing has become essential. Almost all professional writing is now produced on a keyboard, and as more examinations move online, pupils who type hesitantly risk being judged on their speed rather than their ideas. Yet the logical response is to teach both skills in sequence. Once children can write fluently by hand, usually by the age of eight or nine, touch-typing could be introduced as a regular part of their computing lessons, so that they leave primary school able to use either method confidently.

Handwriting also retains a practical value that is easy to overlook. Whether jotting down a phone number, annotating a textbook or signing a document, people still rely on a pen, and they rely on it most when technology is unavailable.

In conclusion, the choice between handwriting and typing is a false one. Schools should equip children with both, but they should continue to begin with the pen, since it is handwriting that lays the groundwork for everything else.`,
  },
  {
    id: "w2-band9",
    promptId: "t2-opinion-01",
    intended: { ta: 9, cc: 9, lr: 9, gra: 9 },
    why: "The bank's own Band 9 sample for this question.",
    text: "@bank:0",
  },
  {
    id: "w2-mixed",
    promptId: "t2-opinion-01",
    intended: { ta: 7, cc: 7, lr: 6, gra: 5 },
    why: "A mixed profile: well-organised, relevant and developed (TR/CC 7), but limited and repetitive vocabulary (LR 6) and frequent grammar errors in complex sentences (GRA 5). Checks that the criteria are marked separately.",
    text: `Some people believe that schools should stop to teach handwriting and teach typing on keyboard instead. In my opinion, I disagree with this idea, because although typing is important, handwriting help children learn better in the early years.

The most important reason is that writing by hand help young children to remember what they learn. When a child write a new word with pencil, he must look carefully at every letter and think about the order of them, so this slow process make the word stay in his memory longer. For example, a child who write new words five times by hand usually remember them better than a child who type them on a computer, because typing is very fast and the child do not need to think about each letter. If school stop teaching handwriting, many children will have problem with spelling and reading, and this problem will affect all other subjects.

However, I also agree that typing is a very important skill nowadays. Most of jobs today need people to use computer, and many exam also is done on computer now. Student who can not type fast will have disadvantage in their study and in their work in the future. But this is a reason to teach typing together with handwriting, not to stop teaching handwriting. School can start to teach typing when children are around nine years old, after they already can write well by hand.

In conclusion, typing is an important skill, but it should be teach together with handwriting and not replace it, because handwriting is very important for children's learning in the early years.`,
  },

  // ---------------------------------------------------------------- Task 1: home internet access (line graph)
  {
    id: "w1-band3",
    promptId: "t1-line-01",
    intended: { ta: 3, cc: 3, lr: 4, gra: 3 },
    why: "About 70 words. Misreads the graph (talks about people, not households), no overview, few and partly wrong figures, opinion added, frequent errors.",
    text: `The graph show internet in four country. Sweden is the best country because it have many people use internet, it is 97% people. India is very low because India is poor country and many people do not have computer, only 1 in 2020. Italy and Mexico is increase. I think in the future all country will have 100% internet because internet is very important.`,
  },
  {
    id: "w1-band4",
    promptId: "t1-line-01",
    intended: { ta: 4, cc: 4, lr: 4, gra: 4 },
    why: "About 125 words, under the minimum. Lists some numbers year by year with mistakes, no overview, basic and repeated vocabulary, frequent errors.",
    text: `The line graph show the percentage of households with internet access in four countries from 2000 to 2020.

In 2000, Sweden was 48%. In 2004 it was 72% and in 2008 it was 84%. Then it increase to 92% in 2012 and 97% in 2020. Italy was 18% in 2000 and it increase to 32% and 47% and 63% and then 88% in 2020.

Mexico is 5% in 2000. It increase slowly to 10% in 2004 and 18% in 2008 and then 30% in 2012. In 2020 Mexico is 62%. India was the lowest. It was 1% in 2000 and 2% in 2004 and it increase to 48% in 2020.

In conclusion, all the countries is increase.`,
  },
  {
    id: "w1-band5",
    promptId: "t1-line-01",
    intended: { ta: 5, cc: 5, lr: 5, gra: 5 },
    why: "About 160 words. Covers all four countries, but recounts numbers mechanically and has no real overview (the last line only says all rose); limited range of data vocabulary; frequent errors that do not block meaning.",
    text: `The line graph illustrates the percentage of households which have internet access in four countries, Sweden, Italy, Mexico and India, from 2000 to 2020.

In 2000, Sweden had the highest percentage of households with internet, at 48%. This figure increased to 72% in 2004 and continued to increase to 84% in 2008. After that, it increased slowly and reached 97% in 2020.

Italy started at 18% in 2000. Then the percentage of Italy increased steadily to 47% in 2008 and 79% in 2016. Finally, it was 88% in 2020.

Mexico and India was lower than Sweden and Italy. In 2000, the percentage of Mexico was 5% and India was only 1%. Mexico increased to 30% in 2012 and 62% in 2020. India increased very slow from 2000 to 2008, only 4% in 2008. But after that it increase quickly and reach 38% in 2020.

In general, all four countries increased their internet access in this period.`,
  },
  {
    id: "w1-band6",
    promptId: "t1-line-01",
    intended: { ta: 6, cc: 6, lr: 6, gra: 6 },
    why: "About 175 words. An overview is there but only partly captures the key features; the data is accurate but the report still reads a little like a list; linking is clear but mechanical; adequate vocabulary with some repetition; some errors.",
    text: `The line graph compares the proportion of households that had access to the internet in Sweden, Italy, Mexico and India between 2000 and 2020.

Overall, the percentage of households with internet access rose in all four countries, and Sweden had the highest figure during the period.

In 2000, nearly half of households in Sweden had internet access (48%), while the figure for Italy was 18%. Over the next eight years, the Swedish figure increased sharply to 84%, and then it grew more slowly to 97% in 2020. Similarly, Italy saw a steady increase and the percentage reached 88% at the end of the period.

On the other hand, Mexico and India started at a very low level, with only 5% and 1% respectively. Mexico's figure increased gradually to 30% in 2012 and then rised more quickly to 62% in 2020. As for India, the percentage remained under 10% until 2012, but after that it increased significantly to 38% in 2020, which was still the lowest of the four countries.`,
  },
  {
    id: "w1-band7",
    promptId: "t1-line-01",
    intended: { ta: 7, cc: 7, lr: 7, gra: 7 },
    why: "About 185 words. Clear overview with the two main features, key features selected and supported with accurate data (one small detail missing); logical grouping with a range of linking; good data vocabulary with a slip or two; frequent error-free complex sentences.",
    text: `The line graph illustrates how the proportion of households with internet access changed in four countries, namely Sweden, Italy, Mexico and India, over a twenty-year period from 2000.

Overall, internet access increased in every country, but there were large differences between them throughout. Sweden remained the most connected country for the whole period, while India stayed in last place despite a rapid rise in the later years.

At the start of the period, almost half of Swedish households were online, compared with 18% in Italy and only 5% and 1% in Mexico and India. The figure for Sweden climbed steeply to 84% by 2008, after which the growth slowed down considerably as it came close to 100%, finishing at 97%.

Italy and Mexico both experienced steady growth. Access in Italy rose by roughly 15 percentage points every four years, reaching 88% in 2020, while Mexico's figure increased more than twelve times to 62%. India, by contrast, showed little change until 2008, when only 4% of homes had internet, but the figure then roughly doubled in each period, ending at 38%.`,
  },
  {
    id: "w1-band8",
    promptId: "t1-line-01",
    intended: { ta: 8, cc: 8, lr: 8, gra: 8 },
    why: "About 190 words. Fully covers the key features with a clear overview and well-selected, accurate figures; very well organised; wide, precise data vocabulary with one slip; nearly all sentences error-free.",
    text: `The line graph charts the percentage of homes with internet access in Sweden, Italy, Mexico and India at four-year intervals between 2000 and 2020.

Overall, connectivity grew in all four nations over the two decades, yet the order between them never changed. Sweden led from start to finish and approached universal access, whereas India, although its growth accelerated sharply after 2012, still lagged well behind the others in 2020.

In 2000, almost half of Swedish households (48%) were already connected, a figure far above those of Italy (18%), Mexico (5%) and India (1%). Swedish access then rose steeply to 84% in 2008 before levelling off as it neared saturation, ending the period at 97%.

The other three countries followed rather different paths. Italy recorded the most consistent growth, gaining around 15 percentage points in each interval to reach 88%. Mexico's rate climbed more than twelvefold, from 5% to 62%, with the fastest gains coming in the final eight years. India's figures, meanwhile, remained negligable until 2008 but then roughly doubled every four years, finishing at 38%, still less than half the Italian level.`,
  },
  {
    id: "w1-band9",
    promptId: "t1-line-01",
    intended: { ta: 9, cc: 9, lr: 9, gra: 9 },
    why: "The bank's own Band 9 sample for this question.",
    text: "@bank:0",
  },
];
