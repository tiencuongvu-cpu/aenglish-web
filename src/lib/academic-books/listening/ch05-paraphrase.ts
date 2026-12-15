/** Listening book, Chapter 5: Paraphrase in listening. */
import type { LangChapterBody } from "../types";

export const PARAPHRASE: LangChapterBody = {
  kicker: "Part B · Core skills",
  intro: [
    "In Part 1 the answers are often said almost as they are written: a name, a date, a price. From Part 2 onwards this changes. The question gives you one way of saying an idea, and the recording gives you another, and you get the mark only if you recognise that they mean the same thing.",
    "This chapter shows the five ways recordings paraphrase, with a Part 4 style lecture where every answer is reached through one of them. It links closely to the Vocabulary book, whose word families and synonym tables are the raw material of paraphrase.",
  ],
  covers: [
    "Synonyms: rise → increase, go up, grow.",
    "Changed word class: popular → popularity; decide → decision.",
    "Changed structure: it was difficult to → I struggled to; caused by → the result of.",
    "General and specific: vehicles → cars and lorries; a building material → concrete.",
    "Negative and positive: not expensive → cheap; rarely → not often.",
  ],
  units: [
    {
      code: "L-09",
      title: "Hearing the same idea in different words",
      kicker: "Paraphrase · Listening",
      topic: "Core skills",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Match each question phrase with what a speaker might say. **(1)** the population declined **(2)** a lack of funding **(3)** widely used **(4)** not visible to the eye" },
            { k: "p", text: "(a) there simply wasn't enough money (b) you can't see it without a microscope (c) numbers fell sharply (d) almost everyone relies on it. **Answers:** 1c, 2a, 3d, 4b. None of the pairs shares a single important word." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            {
              k: "table",
              head: ["Type", "Question", "Recording"],
              rows: [
                ["Synonym", "The project was expensive.", "The project was costly."],
                ["Word class", "the importance of sleep", "sleep matters more than people think"],
                ["Structure", "Farmers were forced to move.", "Farmers had no choice but to leave."],
                ["General / specific", "household waste", "food scraps, plastic packaging and old newspapers"],
                ["Negative / positive", "The method is unreliable.", "You can't always trust the results."],
              ],
            },
            { k: "p", text: "The answer word itself is usually said as it is (you write what you hear). It is the words **around** the answer that change. So the skill is to recognise the moment when the recording reaches the idea of the question, even though the words are different." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Worked example",
          body: [
            {
              k: "script",
              id: "Recording 5.1",
              audio: "/academic-listening/rec-5-1.mp3",
              title: "The history of the bicycle",
              sub: "Part 4 style · a lecture",
              lines: [
                { who: "Lecturer", text: "Today I want to look at how the bicycle developed in the nineteenth century. The earliest machine, built in Germany in 1817, had no pedals at all. Riders pushed it along with their feet, a little like a child's balance bike today." },
                { who: "Lecturer", text: "Pedals arrived in the 1860s, but they were fixed directly to the front wheel. To go faster, makers simply made that wheel bigger, which produced the famous high-wheeler. It was quick, but falls from such a height were frequent and often serious, so it never appealed to more than a small group of young, athletic men." },
                { who: "Lecturer", text: "The real breakthrough came in the 1880s with the so-called safety bicycle. It had two wheels of equal size and a chain driving the back wheel, so speed no longer depended on the size of the front wheel." },
                { who: "Lecturer", text: "The final piece was the air-filled tyre, which made riding on rough roads far more comfortable. Within a few years cycling had become a mass activity, and for many women in particular the bicycle offered a degree of independent travel that had simply not been available to them before." },
              ],
            },
            {
              k: "table",
              head: ["Question", "Paraphrase in the recording", "Answer"],
              rows: [
                ["The first bicycle was moved by the rider's __.", "Riders pushed it along with their feet", "feet"],
                ["The high-wheeler was dangerous because riders often had __.", "falls from such a height were frequent", "falls"],
                ["The safety bicycle used a __ to power the rear wheel.", "a chain driving the back wheel", "chain"],
                ["Riding became more comfortable thanks to the __ tyre.", "the air-filled tyre … far more comfortable", "air-filled"],
                ["The bicycle gave many women new __.", "a degree of independent travel … not been available to them before", "independence"],
              ],
            },
            { k: "p", text: "Look at the last answer. The recording says independent travel, but the gap needs a noun after new: independence. When the question changes the word class, write the form the gap needs; the meaning is the same. This happens rarely, and only when the instruction allows any words; when it says words from the recording, use the exact word." },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Part 4 decides most Band 8 and Band 9 scores. Its ten questions come quickly, with no break, and every one is paraphrased. A wide vocabulary of synonyms and word families is therefore a listening skill as much as a writing one: the Band 9 listener has met dangerous, risky, serious, falls and accidents together many times, so they are recognised at once." },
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
                ["Waiting for the word dangerous.", "Listening for the idea: falls, serious, injuries.", "The question word is rarely said."],
                ["Writing back wheel in a gap after the.", "Checking what the gap needs: a __ to power the rear wheel → chain.", "Rear = back: that is the paraphrase, not the answer."],
                ["Changing the form of the word when the instruction says words from the recording.", "Writing the recording's word when the instruction requires it.", "Read the instruction carefully."],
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
              id: "5.1",
              title: "Match the paraphrase",
              instr: "Use Recording 5.1. Find the words in the recording that express each idea.",
              items: [
                "The first bicycle could not be pedalled.",
                "The high-wheeler was popular with only a few riders.",
                "With the safety bicycle, the front wheel's size no longer controlled speed.",
                "Cycling quickly became common.",
              ],
              answers: [
                "{{had no pedals at all}}",
                "{{never appealed to more than a small group of young, athletic men}}",
                "{{speed no longer depended on the size of the front wheel}}",
                "{{cycling had become a mass activity}}",
              ],
            },
          ],
        },
      ],
    },
  ],
};
