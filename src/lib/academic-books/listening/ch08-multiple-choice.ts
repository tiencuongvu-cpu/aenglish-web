/** Listening book, Chapter 8: Multiple choice. */
import type { LangChapterBody } from "../types";

export const MULTIPLE_CHOICE: LangChapterBody = {
  kicker: "Part C · Question types",
  intro: [
    "Multiple-choice questions are where strong listeners lose the most marks, because every option is designed to be heard. In a typical question all three options are mentioned, two are rejected or are true of something else, and one answers the question. You cannot choose by recognising words; you have to follow what is said about each option.",
    "L-13 covers the standard type: one answer from A, B or C. L-14 covers the type where you choose two or three answers from a list of five to seven, which appears often in Parts 2 and 3.",
  ],
  covers: [
    "Reading the question stem first: what exactly is being asked?",
    "Shortening each option to a key idea before you listen.",
    "Tracking each option as it is mentioned: accepted, rejected, or about something else.",
    "Choosing two or three from a list: answers in any order.",
    "Options that are true but do not answer the question.",
  ],
  units: [
    {
      code: "L-13",
      title: "One answer from three",
      kicker: "Multiple choice · Listening",
      topic: "Question types",
      blocks: [
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            { k: "p", text: "Read the **stem** (the question) more carefully than the options. Is it asking for a reason, a problem, a recommendation, a feeling, a past or future fact? An option can be true and mentioned and still be wrong because it answers a different question." },
            { k: "p", text: "Then reduce each option to two or three key words and think of a paraphrase for each. While you listen, put a small tick, a cross or a question mark next to each option as it comes up. The option still standing at the end is the answer." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Worked example",
          body: [
            {
              k: "script",
              id: "Recording 8.1",
              audio: "/academic-listening/rec-8-1.mp3",
              title: "A presentation on urban trees",
              sub: "Part 3 · two students, Chloe and Josh",
              lines: [
                { who: "Josh", text: "So, for the presentation, should we start with the cooling effect of trees? That's the most dramatic data." },
                { who: "Chloe", text: "It is, but our tutor said the audience will be mostly first-year planning students. I think they need the basic definitions first, otherwise the data won't mean much." },
                { who: "Josh", text: "Fair enough. Definitions first, then cooling." },
                { who: "Chloe", text: "What surprised you most in the reading?" },
                { who: "Josh", text: "I expected the air quality benefits to be huge, but the effect on pollution is actually quite small. What really surprised me was the effect on mental health. People living near green streets reported far less stress." },
                { who: "Chloe", text: "Same. And the cost of maintenance was lower than I'd assumed." },
                { who: "Josh", text: "Which part are you least confident about?" },
                { who: "Chloe", text: "The map. I've got the data, but I'm not sure how to make it clear on one slide. The script I can manage, and the timing will be fine if we practise." },
              ],
            },
            {
              k: "table",
              head: ["Question", "A", "B", "C", "Answer"],
              rows: [
                ["Why do they begin with definitions?", "Their tutor insisted.", "The audience is new to the subject.", "The data is unreliable.", "B"],
                ["What surprised Josh most?", "the small effect on pollution", "the effect on mental health", "the low cost of maintenance", "B"],
                ["What is Chloe least confident about?", "presenting the map", "writing the script", "keeping to time", "A"],
              ],
            },
            { k: "p", text: "Question 1: the tutor is mentioned (A) but only as the source of information about the audience; the reason is that the audience needs basic definitions (B). Question 2: A is said by Josh but as something he expected to be different, not his biggest surprise; C is Chloe's surprise, not his. Question 3: all three are mentioned; only the map is something she is not sure about." },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Notice who says what. In Part 3 conversations, an option is often true of the other speaker. A Band 9 listener tracks speakers as well as options: when the question asks about Josh, Chloe's opinion is a distractor even when it is correct." },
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
                ["Choosing the option whose words you heard.", "Choosing the option that answers the stem.", "All options are usually heard."],
                ["Choosing the other speaker's view.", "Checking who holds the view.", "Chloe's surprise is not Josh's."],
                ["Choosing what someone expected.", "Choosing what actually happened.", "I expected … but is a classic distractor."],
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
              id: "Recording 8.2",
              audio: "/academic-listening/rec-8-2.mp3",
              title: "A part-time job",
              sub: "Part 1 · two friends",
              lines: [
                { who: "Hannah", text: "How's the new job at the bookshop?" },
                { who: "Ben", text: "Good, mostly. The pay isn't great, but I knew that before I started. The hours are fine too. The thing I find hard is standing up all day. My feet are killing me by six o'clock." },
                { who: "Hannah", text: "Why did you choose it, then?" },
                { who: "Ben", text: "Well, it's close to the university, which helps, but mainly I wanted to practise talking to customers. I'm hoping to work in marketing, and that experience will look good." },
                { who: "Hannah", text: "Will you stay there next year?" },
                { who: "Ben", text: "I'd like to, but only on Saturdays. My final year will be too busy for weekday shifts." },
              ],
            },
            {
              k: "exercise",
              id: "8.1",
              title: "Choose A, B or C",
              instr: "Use Recording 8.2. Choose the correct letter, A, B or C, and give the evidence.",
              items: [
                "What does Ben find difficult about the job? A the low pay B the long hours C being on his feet",
                "Why did Ben choose the job? A It is near the university. B He wants customer experience. C He loves books.",
                "Next year Ben plans to A leave the job. B work only at weekends. C work more hours.",
              ],
              answers: [
                "C ({{The thing I find hard is standing up all day.}}; the pay was expected and the hours are fine)",
                "B ({{mainly I wanted to practise talking to customers}}; the location only helps)",
                "B ({{only on Saturdays}})",
              ],
            },
          ],
        },
      ],
    },
    {
      code: "L-14",
      title: "Two or three answers from a list",
      kicker: "Multiple choice, more than one answer · Listening",
      topic: "Question types",
      blocks: [
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            { k: "p", text: "Here you choose, for example, TWO letters from A to E. Each correct letter scores one mark, and the two letters can be written in either order. The options are usually mentioned in a different order from the list, and the wrong ones are often mentioned too: as possibilities that are rejected, as things that used to be true, or as things that other people think." },
            { k: "p", text: "Before you listen, read all the options and group them if you can. While you listen, cross out options as they are rejected; you are often more certain about what is wrong than about what is right." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Worked example",
          body: [
            {
              k: "script",
              id: "Recording 8.3",
              audio: "/academic-listening/rec-8-3.mp3",
              title: "Changes at the leisure centre",
              sub: "Part 2 · a centre manager",
              lines: [
                { who: "Manager", text: "I'd like to tell you about the changes we're making this year. Many of you asked for a longer opening day, and from April we'll open at six in the morning instead of seven." },
                { who: "Manager", text: "We had also hoped to build a second pool, but the cost turned out to be far too high, so that plan has been put on hold." },
                { who: "Manager", text: "What we are doing is replacing all the changing rooms, which are now nearly thirty years old. That work starts in May." },
                { who: "Manager", text: "Some members have asked whether prices will go up. I'm pleased to say they won't, at least until next year. And the café will stay as it is; we know how popular it is." },
              ],
            },
            {
              k: "table",
              head: ["Option", "What is said", "Answer?"],
              rows: [
                ["A longer opening hours", "open at six instead of seven", "Yes"],
                ["B a second pool", "put on hold", "No"],
                ["C new changing rooms", "replacing all the changing rooms", "Yes"],
                ["D higher prices", "they won't", "No"],
                ["E a new café", "will stay as it is", "No"],
              ],
            },
            { k: "p", text: "Question: Which TWO changes will happen this year? Answers: **A and C**, in either order." },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Every option in Recording 8.3 is mentioned, and three are rejected with very ordinary words: on hold, won't, stay as it is. Band 9 listeners give as much attention to the negative as to the positive. A Band 7 listener hears second pool and writes B." },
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
                ["Writing both answers on one line (AC).", "One letter in each numbered space.", "Each answer is marked separately."],
                ["Choosing an option because it was planned.", "Checking whether it will actually happen.", "had hoped to, put on hold, won't."],
                ["Stopping after two ticks.", "Listening to the end of the section.", "The second answer is often the last one mentioned."],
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
              id: "Recording 8.4",
              audio: "/academic-listening/rec-8-4.mp3",
              title: "Advice for a first conference",
              sub: "Part 3 · a tutor and a student",
              lines: [
                { who: "Tutor", text: "My main advice for your first conference is to plan which talks you'll go to before you arrive. The programme is huge, and you'll waste time otherwise." },
                { who: "Student", text: "Should I print my slides as handouts?" },
                { who: "Tutor", text: "People rarely read them, so I wouldn't bother. What's more useful is to bring business cards, or at least have your contact details ready on your phone." },
                { who: "Student", text: "And should I try to see every poster?" },
                { who: "Tutor", text: "No, that's impossible. Do talk to the people presenting the two or three most relevant ones, though. That's where you'll make real contacts." },
              ],
            },
            {
              k: "exercise",
              id: "8.2",
              title: "Choose THREE letters, A to F",
              instr: "Use Recording 8.4. Which THREE things does the tutor recommend? A plan which talks to attend B print handouts C have contact details ready D visit every poster E speak to some poster presenters F arrive early",
              items: ["First answer", "Second answer", "Third answer"],
              answers: [
                "A ({{plan which talks you'll go to before you arrive}})",
                "C ({{have your contact details ready on your phone}})",
                "E ({{Do talk to the people presenting the two or three most relevant ones}}). B is rejected ({{I wouldn't bother}}), D is impossible, and F is not mentioned. A, C and E may be in any order.",
              ],
            },
          ],
        },
      ],
    },
  ],
};
