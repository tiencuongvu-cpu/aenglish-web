/**
 * Calibration set for the IELTS Writing marker (Vu, 15 Dec 2026).
 * Answers written by Aenglish at every band from 1 to 9, against the public band descriptors,
 * all on two questions from our bank, so only the quality changes. The Band 9 answers are the
 * bank's own Band 9 samples. The site marks this set with the live AI examiner and compares the
 * result with the intended bands (see run.ts and /admin/calibration).
 *
 * 24 Dec 2026 (Vu: "Bạn tự dùng khả năng mình đi"): every answer was marked again by our senior examiner,
 * criterion by criterion against the band descriptors; the intended bands are those marks, and answers that
 * did not sit at their band were rewritten (their "why" gives the marks with a reason for each criterion).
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
    why: "About 270 words. A relevant position, but it is only partly clear ('partly agree') and several ideas are listed rather than developed (creativity, culture); mechanical linking (Firstly, Secondly, Moreover, In addition, Furthermore); adequate but repetitive vocabulary ('important' six times); a mix of simple and complex sentences with regular errors (comma splices, 'it look', 'handwriting help', 'exams is') that rarely block meaning.",
    text: `Nowadays, computers are used in almost every area of life, so some people think that schools should stop teaching children to write by hand and teach them how to type instead. I partly agree with this idea, but I think handwriting is still important.

Firstly, typing is a very important skill for students today. Most of the jobs in the future will need computer skills, so if students can type fast, they will find a job more easily. Secondly, typing is faster than writing, students can write more ideas in a short time. Moreover, it is easy to correct mistakes on a computer, while on paper you have to cross out the wrong words and it look untidy.

However, handwriting also has many benefits for children. When children write by hand, they remember the information better than when they type, because they need to concentrate more. In addition, handwriting help children to develop their creativity and it is a part of our culture. Many important exams in Vietnam is still done on paper, so students must be able to write quickly and clearly by hand, otherwise they will get a low mark.

Furthermore, not all students have a computer at home. In the countryside, many families are poor and they cannot buy a computer for their children. If schools only teach typing, these students cannot practise at home and they will be left behind.

In conclusion, typing is an important skill in the modern world, but I believe handwriting is also important. Schools should teach both of them, so that students can use both skills in their study and their future work.`,
  },
  {
    id: "w2-band7",
    promptId: "t2-opinion-01",
    intended: { ta: 7, cc: 7, lr: 7, gra: 7 },
    why: "About 300 words. A clear position, developed in each main paragraph, though the last body paragraph is thin and one claim over-generalises ('everyone'); clear progression with a range of linkers and some over-use; adequate to good vocabulary with a few less common items and some slips ('most of communication', 'a clear handwriting'); frequent error-free complex sentences, with a comma splice and an agreement error.",
    text: `These days, some people believe that schools should stop teaching handwriting and spend the time on teaching children to type. Although typing is clearly a necessary skill in the modern world, I disagree that it should replace handwriting completely.

The main reason why handwriting should stay in schools is its effect on learning. When children write by hand, they have to concentrate on every letter, which helps them to remember new words and ideas better. For example, a pupil who copies new vocabulary into a notebook will usually remember it longer than a pupil who types it, because writing is slower and requires more attention. Therefore, if schools remove handwriting, children may find it more difficult to learn the basic skills which all other subjects depend on.

Admittedly, typing has become an essential skill for nearly every job. Most of communication at work, such as emails and reports, is done on a computer, and many exams are also taken on computers nowadays. As a result, students who cannot type quickly will be at a disadvantage, they may not finish their tests on time. However, this only shows that typing should be added to the curriculum, not that handwriting should be taken out. Schools could teach typing in computer lessons once children can already write well by hand.

Moreover, handwriting is still needed in daily life. People often need to write a quick note, fill in a form or sign a document, and in these situations a computer is not always available. Everyone needs to have a clear handwriting for these reasons.

In conclusion, while typing is an important skill for the future, I believe it should be taught together with handwriting rather than instead of it, because writing by hand play a key role in children's learning.`,
  },
  {
    id: "w2-band8",
    promptId: "t2-opinion-01",
    intended: { ta: 8, cc: 8, lr: 8, gra: 8 },
    why: "About 300 words. My marks as examiner: TR 8 (a clear, well-developed position with relevant, extended support, but the fourth paragraph is only listed, not developed); CC 8 (logical progression and well-managed paragraphing, linking slightly mechanical in places: 'Yet', 'therefore'); LR 8 (wide and mostly precise vocabulary, with occasional wrong collocation or preposition: 'pay attention on', 'risk to be judged'); GRA 8 (a wide range, the majority of sentences error-free, with occasional errors: 'Almost all professional writing are', 'risk to be judged'). Revised 24 Dec 2026 so it no longer reads as Band 9.",
    text: `As screens replace paper in almost every area of life, it has been suggested that schools should stop teaching children to write by hand and train them to type instead. In my view, this would be a mistake: typing deserves a firm place in the curriculum, but as an addition to handwriting, not a substitute for it.

The most compelling reason to keep handwriting lessons lies in the way young children learn. Forming a letter by hand forces a child to pay attention on its shape and on the order of letters in a word, and this slow, physical effort seems to make the word stay longer in memory. A seven-year-old practising new spelling words with a pencil is, in effect, repeating each word several times, whereas the same child tapping keys can produce a correct word without really thinking about it. Abandoning handwriting at this stage would therefore weaken the basis of literacy on which later learning is built.

This is not to deny that typing has become essential. Almost all professional writing are now produced on a keyboard, and as more examinations move online, pupils who type slowly risk to be judged on their speed rather than their ideas. Yet the logical response is to teach both skills one after the other. Once children can write fluently by hand, usually by the age of eight or nine, touch-typing could be introduced as a regular part of computing lessons, so that they leave primary school able to use either method with confidence.

Handwriting also keeps a practical value. People still need a pen to write down a phone number or sign a document, especially when technology is not available.

In conclusion, the choice between handwriting and typing is a false one. Schools should equip children with both, but they should continue to begin with the pen, since it is handwriting that lays the foundation for everything else.`,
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
    why: "About 175 words. The overview only states that all figures rose and misses the key contrast between the countries; the data is accurate but reported country by country, year by year, like a list; linking is clear but repetitive (and, then, it); adequate vocabulary that repeats increase/rise; some errors (rised, reached to, it increase)",
    text: `The line graph shows the percentage of households which had internet access in Sweden, Italy, Mexico and India from 2000 to 2020.

Overall, the percentage of internet access increased in all four countries during the period.

In 2000, Sweden had the highest percentage of households with internet access, at 48%, and it rose quickly to 72% in 2004 and 84% in 2008. After that, the increase was slower and it reached 97% in 2020. Italy started at 18% and it increased steadily during the period. It went up to 47% in 2008 and then 79% in 2016, and finally it was 88% at the end.

Mexico and India had a much lower percentage than the other two countries. Mexico was 5% in 2000 and it increased to 30% in 2012, then it rised faster and reached to 62% in 2020. India only had 1% in 2000 and the number did not change much until 2008. However, from 2012 it increase quickly and reached 38% in 2020, which was the lowest figure in the graph.`,
  },
  {
    id: "w1-band7",
    promptId: "t1-line-01",
    intended: { ta: 7, cc: 7, lr: 7, gra: 7 },
    why: "About 175 words. My marks as examiner: TA 7 (a clear overview of the main trend and the top and bottom countries, but it misses how differently the countries grew, and the final comparison is less sharp than it could be); CC 7 (logical grouping and a clear progression, though linking within paragraphs is fairly predictable: 'and after that', 'then'); LR 7 (sufficient data vocabulary with some flexibility, but some less precise choices: 'a more steady increase', 'the number' for a percentage); GRA 7 (a variety of complex structures, frequently error-free, with a few errors: two comma splices). Revised 24 Dec 2026 to sit clearly at Band 7.",
    text: `The line graph illustrates the proportion of households with internet access in four countries, namely Sweden, Italy, Mexico and India, between 2000 and 2020.

Overall, internet access increased significantly in all four countries over the period. Sweden had the highest level of access throughout, while India remained the lowest.

In 2000, almost half of the households in Sweden had internet access, compared with just 18% in Italy. Sweden's figure rose sharply to 84% by 2008, and after that the growth slowed down, reaching 97% in 2020. Italy experienced a more steady increase, the number climbed to 47% in 2008 and then 88% at the end of the period.

Mexico and India started from a much lower base, at 5% and 1% respectively. The figure for Mexico grew gradually to 30% in 2012 before rising more rapidly to 62% in 2020. In India, access was almost unchanged until 2008, when it was only 4%, however it increased quickly in the last twelve years and finished at 38%, which was still lower than Mexico and Italy.`,
  },
  {
    id: "w1-band8",
    promptId: "t1-line-01",
    intended: { ta: 8, cc: 8, lr: 8, gra: 8 },
    why: "About 175 words. My marks as examiner: TA 8 (a clear overview and well-selected, accurate key features, but Mexico's growth is described without the comparison that would make it fully extended); CC 8 (logical grouping and clear referencing, with one unclear reference: 'it was only 4%' after 'India's figures'); LR 8 (a wide range of data vocabulary used flexibly, with occasional less precise or less natural choices: 'the most steady growth', 'very small'); GRA 8 (a wide range of structures, the majority error-free, with an occasional slip in agreement: 'India's figures ... it was', 'it roughly doubled'). Revised 24 Dec 2026 so it no longer reads as Band 9.",
    text: `The line graph charts the percentage of homes with internet access in Sweden, Italy, Mexico and India at four-year intervals between 2000 and 2020.

Overall, connectivity grew in all four countries over the two decades, and the ranking between them never changed. Sweden led from start to finish and came close to universal access, whereas India remained well behind the others despite faster growth at the end of the period.

In 2000, almost half of Swedish households (48%) were already connected, a figure far above those of Italy (18%), Mexico (5%) and India (1%). Swedish access then rose steeply to 84% in 2008 before levelling off, finishing the period at 97%.

The other three countries followed rather different paths. Italy recorded the most steady growth, gaining around 15 percentage points in each interval to reach 88%. Mexico's rate climbed from 5% to 62%, with the biggest gains in the final eight years. India's figures, meanwhile, remained very small until 2008, when it was only 4%, but then it roughly doubled every four years, finishing at 38%, which was still less than half of the Italian level.`,
  },
  {
    id: "w1-band9",
    promptId: "t1-line-01",
    intended: { ta: 9, cc: 9, lr: 9, gra: 9 },
    why: "The bank's own Band 9 sample for this question.",
    text: "@bank:0",
  },
];
