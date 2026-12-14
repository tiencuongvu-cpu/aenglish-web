/** Reading book, Chapter 12: Multiple choice. */
import type { LangChapterBody } from "../types";

export const MULTIPLE_CHOICE: LangChapterBody = {
  kicker: "Part C · Question types",
  intro: [
    "Reading multiple choice gives you a question or an unfinished sentence and four options. Three of them are built to look right: they use words from the passage, they are true but do not answer the question, or they go one step further than the passage does.",
    "R-15 deals with questions on details. R-16 deals with questions about the whole passage: the writer's purpose and the best title.",
  ],
  covers: [
    "Reading the question stem before the options.",
    "The three kinds of wrong option.",
    "Questions on the whole passage: purpose, attitude and title.",
  ],
  units: [
    {
      code: "R-15",
      title: "Multiple choice on details",
      kicker: "Question type · Reading",
      topic: "Question types",
      blocks: [
        {
          k: "panel",
          tone: "plan",
          title: "Step by step",
          body: [
            {
              k: "bullets",
              items: [
                "Read the stem only, and turn it into a question you could answer without options.",
                "Find the place in the passage and answer the question in your own words.",
                "Now read the options and choose the one closest to your answer.",
                "Check each wrong option: is it not in the passage, in the passage but not the answer, or too strong?",
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Worked example",
          body: [
            {
              k: "passage",
              id: "Passage 12.1",
              title: "The dance of the honeybee",
              paras: [
                { label: "A", text: "When a honeybee finds a good source of food, it returns to the hive and performs a dance on the surface of the comb. The Austrian scientist Karl von Frisch spent decades studying these movements, and in 1973 he shared a Nobel Prize for showing that they carry precise information." },
                { label: "B", text: "In the so-called waggle dance, the bee runs in a straight line while shaking its body, then circles back and repeats. The angle of the straight run shows the direction of the food in relation to the sun, and the length of the waggle shows the distance: the longer the waggle, the further away the food." },
                { label: "C", text: "Von Frisch's conclusions were challenged at first. Some researchers argued that bees found food mainly by smell, and that the dance was not necessary. Later experiments, in which scientists moved food sources and recorded where newly recruited bees searched, showed that the bees did use the information in the dance, although smell also played a part." },
                { label: "D", text: "The dance is not perfect. Bees often make small errors in direction, and some researchers think this may be useful, spreading foragers over a wider area around a rich source. What is remarkable is not that the code is exact, but that an insect with a brain smaller than a grain of rice uses a symbolic code at all." },
              ],
            },
            {
              k: "table",
              head: ["Question", "Answer", "Why the others are wrong"],
              rows: [
                ["1 The length of the waggle shows A the quality of the food B the distance to the food C the direction of the sun D the number of bees needed", "B", "A, D: not mentioned. C: the angle shows direction, in relation to the sun."],
                ["2 Early critics of von Frisch believed that A bees could not see the sun B smell was more important than the dance C the dance was too complex D bees could not learn", "B", "bees found food mainly by smell, and … the dance was not necessary"],
                ["3 Later experiments showed that A smell plays no part B bees use the dance and smell C the dance is always accurate D von Frisch was wrong", "B", "the bees did use the information in the dance, although smell also played a part. A and D contradict this; C is contradicted by paragraph D: The dance is not perfect."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "In Question 3, option A sounds like a natural conclusion from the experiments, and option C picks up the idea of precise information from paragraph A. A Band 9 reader answers the question from the passage before reading the options, so the options cannot lead them away." },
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
                ["Choosing the option with the most passage words.", "Choosing the option with the passage's meaning.", "Word-match options are usually wrong."],
                ["Choosing a true statement that answers a different question.", "Checking the option answers this stem.", "True is not enough."],
                ["Choosing always or completely when the passage says often or partly.", "Matching the strength of the passage.", "See Chapter 5."],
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
              id: "12.1",
              title: "Choose A, B, C or D",
              instr: "Use Passage 12.1. Choose the correct letter and copy the words that prove it.",
              items: [
                "The direction of the food is shown by A the speed of the dance B the angle of the straight run C the number of circles D the sound of the waggle",
                "Some researchers think errors in the dance A make the hive less efficient B are caused by poor eyesight C may help bees use a food source well D show that the code is not symbolic",
                "The writer finds it most remarkable that bees A dance at all B use a symbolic code C have small brains D make few errors",
              ],
              answers: [
                "B ({{The angle of the straight run shows the direction of the food}})",
                "C ({{spreading foragers over a wider area around a rich source}})",
                "B ({{uses a symbolic code at all}})",
              ],
            },
          ],
        },
      ],
    },
    {
      code: "R-16",
      title: "The writer's purpose and the best title",
      kicker: "Question type · Reading",
      topic: "Question types",
      blocks: [
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            { k: "p", text: "Some multiple-choice questions ask about the passage as a whole: What is the writer's main purpose? Which is the best title? These are usually the last question on a passage, and they are best answered last, when you know the passage well." },
            { k: "p", text: "The right answer covers the whole passage. Wrong answers usually cover only one paragraph, or are too general, or describe a purpose the writer does not have (to persuade, when the writer only describes)." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Worked example",
          body: [
            { k: "p", text: "Use Passage 12.1. Which is the best title for the passage?" },
            {
              k: "table",
              head: ["Option", "Verdict"],
              rows: [
                ["A  The life of Karl von Frisch", "Only paragraph A, and only one fact about his life."],
                ["B  How bees use smell to find food", "Only part of paragraph C."],
                ["C  A code in the hive: how bees share information", "Covers A to D: the dance, how it works, the evidence, its limits."],
                ["D  Insects and the environment", "Far too general."],
              ],
            },
            { k: "p", text: "The answer is C. Now the purpose: the writer's aim is to explain how the waggle dance communicates information and why it is remarkable, not to argue for or against a theory. Verbs in purpose questions matter: explain, describe, argue, compare, criticise, evaluate." },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Your skimming map from Chapter 2 answers these questions almost by itself: line up the functions of the paragraphs and ask what they add up to. Band 9 readers leave these questions to the end, then check the chosen title against every paragraph." },
          ],
        },
        {
          k: "panel",
          tone: "try",
          title: "Practice",
          body: [
            {
              k: "exercise",
              id: "12.2",
              title: "Purpose and title",
              instr: "Use the passages in this book. Choose the best answer and say why the others are wrong.",
              items: [
                "Passage 6.1 (Whose objects?): the writer's main purpose is to A describe famous museums B argue that the right to decide matters more than where objects are shown C list objects that have been returned D defend museum directors",
                "Passage 10.1 (Building with wood again): the best title is A The history of steel B Timber towers: promise and doubts C How to prevent fires D Forests of the world",
              ],
              answers: [
                "B: A and C are not in the passage; D is the view the writer rejects.",
                "B: the passage gives the benefits (B, C, D) and a warning (E); A, C and D cover one paragraph or none.",
              ],
            },
          ],
        },
      ],
    },
  ],
};
