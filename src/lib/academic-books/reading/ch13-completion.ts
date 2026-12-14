/** Reading book, Chapter 13: Completion questions. */
import type { LangChapterBody } from "../types";

export const COMPLETION: LangChapterBody = {
  kicker: "Part C · Question types",
  intro: [
    "Completion questions give you a sentence, a summary, notes, a table or a flow-chart with gaps, and ask you to fill them with words from the passage or from a list. They are the most mechanical question type, and the one where careful students should lose nothing: the answer is always in the passage, and grammar tells you what kind of word it is.",
    "R-17 covers sentences and summaries with words from the passage, R-18 summaries with a word list, and R-19 notes, tables and flow-charts.",
  ],
  covers: [
    "Word limits: ONE WORD ONLY, NO MORE THAN TWO WORDS.",
    "Predicting the word class and form from the gap.",
    "Word lists: why grammar removes half the options.",
    "Following a process in a flow-chart.",
  ],
  units: [
    {
      code: "R-17",
      title: "Sentence and summary completion",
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
                "Read the instructions twice: how many words, and must they come from the passage?",
                "For each gap, predict the word class: noun, verb, adjective, number. Is a noun singular or plural?",
                "Find the place: summaries usually cover one part of the passage, in order.",
                "Copy the word exactly as it appears, with its spelling; do not change its form unless the instruction allows.",
                "Read the completed sentence: is it grammatical, and does it say what the passage says?",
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
              id: "Passage 13.1",
              title: "The slow welcome of the potato",
              paras: [
                { label: "A", text: "The potato was first grown in the Andes mountains of South America, where farmers developed hundreds of varieties suited to different heights and climates. Spanish ships brought it to Europe in the second half of the sixteenth century." },
                { label: "B", text: "For a long time, Europeans were suspicious of it. The plant belongs to the same family as several poisonous species, and its leaves are indeed toxic. Some people believed that eating the tubers caused disease, and in many places the potato was grown only as food for animals." },
                { label: "C", text: "Attitudes changed slowly, often because of hunger. The potato produces far more food per hectare than wheat, and it grows underground, where it was safer from the armies that destroyed crops in the fields. In France, the pharmacist Antoine-Augustin Parmentier spent years promoting it after eating potatoes as a prisoner of war." },
                { label: "D", text: "Success brought its own danger. In Ireland, many poor families came to depend on a single variety. When a plant disease known as blight arrived in the 1840s, the crop failed for several years, and around a million people died in the famine that followed." },
              ],
            },
            {
              k: "table",
              head: ["Summary (ONE WORD ONLY from the passage)", "Answer"],
              rows: [
                ["The potato came from South America, where many __ were grown.", "varieties"],
                ["In Europe, the plant's __ were known to be poisonous.", "leaves"],
                ["At first it was often used to feed __.", "animals"],
                ["Compared with __, it gave much more food from the same land.", "wheat"],
                ["In Ireland, reliance on one variety ended in disaster when __ arrived.", "blight"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Look at gap 2. The passage says its leaves are indeed toxic, and the gap needs a plural noun to agree with were. Gap 1 needs varieties, not variety, because many comes before it. At Band 9, completion questions are lost only to form, so read every completed sentence as a piece of grammar." },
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
                ["tubers (gap 2)", "leaves", "The tubers were only believed to cause disease."],
                ["variety (gap 1)", "varieties", "many needs a plural."],
                ["the animals (ONE WORD ONLY)", "animals", "the counts as a word."],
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
              id: "13.1",
              title: "Sentence completion",
              instr: "Use Passage 13.1. Write NO MORE THAN TWO WORDS from the passage.",
              items: [
                "The potato reached Europe on __.",
                "Because it grows underground, the potato was safer from __.",
                "Parmentier first ate potatoes while he was a __ of war.",
                "The Irish famine killed around __ people.",
              ],
              answers: [
                "Spanish ships ({{Spanish ships brought it to Europe}})",
                "the armies / armies ({{safer from the armies that destroyed crops}})",
                "prisoner ({{as a prisoner of war}})",
                "a million ({{around a million people died}})",
              ],
            },
          ],
        },
      ],
    },
    {
      code: "R-18",
      title: "Summaries with a word list",
      kicker: "Question type · Reading",
      topic: "Question types",
      blocks: [
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            { k: "p", text: "When the summary gives a list of words to choose from, the words usually do not appear in the passage: they are paraphrases. The list is longer than the number of gaps, and several words are grammatically possible but wrong in meaning. Sort the list by word class first; then decide by meaning." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Worked example",
          body: [
            { k: "p", text: "Use Passage 13.1. Complete the summary with words from the box: **A distrust B famine C yields D enthusiasm E soldiers F illness G poverty H taste**." },
            {
              k: "table",
              head: ["Summary", "Answer", "Passage"],
              rows: [
                ["At first the potato met with widespread 1 __ in Europe,", "A distrust", "Europeans were suspicious of it"],
                ["partly because some feared it caused 2 __.", "F illness", "eating the tubers caused disease"],
                ["Its high 3 __ eventually made it popular,", "C yields", "far more food per hectare"],
                ["and it was hidden from 4 __ under the ground.", "E soldiers", "safer from the armies"],
              ],
            },
            { k: "p", text: "D enthusiasm fits the grammar of gap 1 but is the opposite of the meaning. B famine and G poverty belong to paragraph D, not to this part of the summary. H taste is not mentioned." },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Every correct answer in this summary is a paraphrase: distrust for suspicious, illness for disease, yields for food per hectare, soldiers for armies. This is where Academic IELTS Vocabulary pays off in Reading: the noun forms and topic synonyms in that book are exactly the words in a summary box." },
          ],
        },
      ],
    },
    {
      code: "R-19",
      title: "Notes, tables and flow-charts",
      kicker: "Question type · Reading",
      topic: "Question types",
      blocks: [
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            { k: "p", text: "Notes and tables organise information by category; flow-charts organise it by sequence. The headings and arrows tell you what kind of answer each gap needs, and the order usually follows the passage. In a flow-chart, look for sequence signals in the passage: first, then, once, after, finally." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Worked example",
          body: [
            {
              k: "passage",
              id: "Passage 13.2",
              title: "From waste paper to new paper",
              paras: [
                { label: "A", text: "Recycling paper begins with collection and sorting, since different grades of paper are used for different products. Office paper, for example, is kept apart from newspapers and cardboard." },
                { label: "B", text: "The sorted paper is then mixed with water in a large machine called a pulper, which breaks it down into a soft mass of fibres known as pulp. Screens remove pieces of plastic, staples and other materials that are not paper." },
                { label: "C", text: "Once the pulp is clean, ink must be removed. Air is blown through the mixture, and the ink particles stick to the bubbles and rise to the surface as a foam, which is skimmed off. This stage is called de-inking." },
                { label: "D", text: "Finally, the pulp is spread on a moving mesh, where most of the water drains away, and the sheet passes between heated rollers that press and dry it. Each time paper is recycled its fibres become shorter, which is why paper cannot be recycled for ever." },
              ],
            },
            {
              k: "table",
              head: ["Flow-chart (ONE WORD ONLY)", "Answer"],
              rows: [
                ["Paper is collected and 1 __ by grade.", "sorted"],
                ["↓ Mixed with water in a 2 __ to make pulp.", "pulper"],
                ["↓ 3 __ remove plastic and staples.", "Screens"],
                ["↓ Air carries ink to the surface as 4 __.", "foam"],
                ["↓ Pulp is drained on a mesh and dried by heated 5 __.", "rollers"],
              ],
            },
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
                ["bubbles (gap 4)", "foam", "The ink rises as a foam."],
                ["sorting (gap 1)", "sorted", "is collected and … needs a past participle; the passage form sorted fits."],
                ["Skipping a stage because the passage describes it in two sentences.", "Following every sequence signal.", "Each arrow is one stage."],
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
              id: "13.2",
              title: "Notes",
              instr: "Use Passage 13.2. Write ONE WORD ONLY from the passage.",
              items: [
                "Office paper is kept separate from newspapers and __.",
                "The soft mass of fibres is called __.",
                "Removing ink is known as __.",
                "Paper cannot be recycled for ever because its fibres become __.",
              ],
              answers: [
                "cardboard ({{kept apart from newspapers and cardboard}})",
                "pulp ({{a soft mass of fibres known as pulp}})",
                "de-inking ({{This stage is called de-inking}})",
                "shorter ({{its fibres become shorter}})",
              ],
            },
          ],
        },
      ],
    },
  ],
};
