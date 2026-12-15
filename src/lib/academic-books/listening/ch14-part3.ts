/** Listening book, Chapter 14: Part 3. */
import type { LangChapterBody } from "../types";

export const PART3: LangChapterBody = {
  kicker: "Part D · The four parts of the test",
  intro: [
    "Part 3 is a discussion in an academic setting: two students planning a project, or a student and a tutor talking about an assignment. It is often the hardest part for Band 7 and 8 candidates, because the answers depend on opinions, agreement and changes of mind, not on facts that are simply stated.",
    "The key question in Part 3 is not what was said but who finally decided what. This chapter shows how to track both speakers and wait for the agreement.",
  ],
  covers: [
    "Tracking two speakers: who suggests, who agrees, who objects.",
    "The language of agreement, doubt and changing your mind.",
    "Questions about one speaker's opinion and questions about a shared decision.",
    "A complete Part 3 with a full analysis.",
  ],
  units: [
    {
      code: "L-22",
      title: "Managing Part 3",
      kicker: "Part 3 · Listening",
      topic: "The four parts",
      blocks: [
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            { k: "p", text: "Read each question and underline whose view it asks for. What does Ruth think about …? asks for one speaker. What do the students decide …? needs both. An idea that one speaker suggests and the other rejects is the most common distractor in Part 3." },
            { k: "p", text: "Listen for the moment of agreement. Phrases such as That makes sense, Let's go with that, You've convinced me and Fair enough usually mark the answer. Phrases such as I'm not sure, The trouble is and Wouldn't it be better to usually mark an option that is about to be rejected." },
          ],
        },
        {
          k: "table",
          head: ["Function", "What speakers say"],
          rows: [
            ["Suggesting", "What if we …? · How about …? · We could always …"],
            ["Doubting", "I'm not sure that would work. · The trouble is … · Mm, maybe, but …"],
            ["Rejecting", "That's not really practical. · I'd rather not. · Let's leave that out."],
            ["Agreeing", "That makes sense. · Fair enough. · Let's go with that. · You've convinced me."],
            ["Changing your mind", "Actually, on second thoughts … · I take your point. · I was going to …, but …"],
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "A complete Part 3",
          body: [
            {
              k: "script",
              id: "Recording 14.1",
              audio: "/academic-listening/rec-14-1.mp3",
              title: "Planning a presentation on food waste",
              sub: "Part 3 · two students, Lena and Omar, Questions 21 to 26",
              lines: [
                { who: "Lena", text: "So, we need to choose a focus for the presentation. I was thinking about food waste in supermarkets." },
                { who: "Omar", text: "Mm, maybe, but everyone does supermarkets. What about university canteens? We could actually collect our own data." },
                { who: "Lena", text: "That's true, and the tutor did say she wanted original data. OK, let's go with canteens." },
                { who: "Omar", text: "How should we collect it? I thought we could interview the kitchen staff." },
                { who: "Lena", text: "The trouble is they're really busy at lunchtime, and they might not want to admit to wasting food. What if we weighed what's left on the trays instead?" },
                { who: "Omar", text: "That would be more reliable, I suppose. And the canteen manager has already said we can use the scales. Fair enough, weighing it is." },
                { who: "Lena", text: "For the slides, I'd like to open with a striking figure, something about how much food is thrown away globally." },
                { who: "Omar", text: "I'd rather open with a photo of our own canteen bins. It's more personal, and the audience will recognise it." },
                { who: "Lena", text: "You've convinced me. The global figure can come later, when we compare our results." },
                { who: "Omar", text: "What did you think of the article on portion sizes that the tutor recommended?" },
                { who: "Lena", text: "I found it useful, but the data is quite old. It's from before most canteens offered smaller plates." },
                { who: "Omar", text: "I hadn't noticed that. I thought the methods section was the best part, actually. It explains exactly how they measured the waste." },
                { who: "Lena", text: "True. We could follow their method, then, and that would also make our results easier to compare." },
              ],
            },
            {
              k: "table",
              head: ["Question", "Answer", "Why"],
              rows: [
                ["21 The students decide to focus on A supermarkets B canteens C restaurants", "B", "let's go with canteens; supermarkets is rejected"],
                ["22 They will collect data by A interviewing staff B weighing waste C using a questionnaire", "B", "weighing it is; interviews are rejected"],
                ["23 Why do they reject interviews? A staff are busy and may not be honest B the manager refused C it takes too long", "A", "they're really busy … might not want to admit"],
                ["24 The presentation will begin with A a global statistic B a photograph C their results", "B", "Omar suggests the photo; Lena: You've convinced me"],
                ["25 Lena's criticism of the article is that A it is too long B its data is out of date C its method is unclear", "B", "the data is quite old"],
                ["26 Omar thinks the best part of the article is A the method B the conclusion C the data", "A", "the methods section was the best part"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Five of the six questions in Recording 14.1 have a wrong option that a speaker actually says: supermarkets, interviews, the global figure, and in Question 26 the data that Lena criticised. A Band 7 listener writes down the first idea they hear. A Band 9 listener holds each idea as provisional until the other speaker answers it." },
            { k: "p", text: "Question 25 and Question 26 also test whose view it is. Lena criticises the data, and Omar praises the method. If you mix up the speakers, you lose both marks, so note a letter for each speaker beside the question as you listen: L for Lena, O for Omar." },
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
                ["Q21 A (Lena mentions supermarkets first).", "B", "Omar rejects it, and Lena agrees."],
                ["Q24 A (Lena says she'd like a global figure).", "B", "She changes her mind: You've convinced me."],
                ["Q26 C (Lena talks about the data).", "A", "The question asks about Omar."],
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
              k: "script",
              id: "Recording 14.2",
              audio: "/academic-listening/rec-14-2.mp3",
              title: "A tutorial on a dissertation plan",
              sub: "Part 3 · a tutor and a student, Questions 27 to 30",
              lines: [
                { who: "Tutor", text: "I've read your plan, Kofi. The topic is good, but I think twenty interviews is too many for the time you have." },
                { who: "Kofi", text: "I was worried about that too. Would twelve be enough?" },
                { who: "Tutor", text: "Twelve would be fine, as long as you choose people from different age groups." },
                { who: "Kofi", text: "I was also going to include a survey of two hundred people." },
                { who: "Tutor", text: "I'd drop that. It would take weeks to analyse, and the interviews will give you richer material anyway." },
                { who: "Kofi", text: "I take your point. What about the literature review? I've only got eight sources so far." },
                { who: "Tutor", text: "Eight is a bit thin. Aim for about fifteen, and make sure at least half are from the last five years." },
                { who: "Kofi", text: "And the deadline for the first draft is still the end of March?" },
                { who: "Tutor", text: "It's been moved to the tenth of April, because of the holiday." },
              ],
            },
            {
              k: "exercise",
              id: "14.1",
              title: "What did they agree?",
              instr: "Use Recording 14.2. Write ONE WORD AND/OR A NUMBER.",
              items: [
                "Number of interviews Kofi will now do:",
                "The interviewees must come from different __ groups.",
                "The tutor advises Kofi not to do a __.",
                "Target number of sources for the literature review:",
                "New first-draft deadline: __ April",
              ],
              answers: [
                "12 ({{Twelve would be fine}})",
                "age ({{choose people from different age groups}})",
                "survey ({{I'd drop that}}; the survey of two hundred people)",
                "15 ({{Aim for about fifteen}})",
                "10 / 10th ({{It's been moved to the tenth of April}})",
              ],
            },
          ],
        },
      ],
    },
  ],
};
