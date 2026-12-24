/** Listening book, Chapter 3: Predicting before you listen. */
import type { LangChapterBody } from "../types";

export const PREDICTING: LangChapterBody = {
  kicker: "Part B · Core skills",
  intro: [
    "Before each part of the test you have about 30 seconds to read the questions (45 seconds before Part 4). Most students use this time to read. Band 9 listeners use it to predict: for each gap, what kind of word is missing, and what words the speaker is likely to use instead of the words on the page.",
    "L-05 trains the first kind of prediction: the type of answer (a number, a name, a plural noun, an adjective). L-06 trains the second: the paraphrase you expect to hear. Together they turn a recording you are trying to follow into one you are waiting for.",
  ],
  covers: [
    "Reading a gap for grammar: what fits before and after it.",
    "Reading a gap for meaning: a person, a place, a price, a reason.",
    "Marking your predictions quickly on the question paper.",
    "Predicting synonyms and changed word forms for the key words.",
    "Using the title and the instructions to predict the topic and speakers.",
  ],
  units: [
    {
      code: "L-05",
      title: "Predicting the type of answer",
      kicker: "Prediction · Listening",
      topic: "Core skills",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Without listening, say what kind of word goes in each gap. **(1)** The museum is closed on __. **(2)** Tickets for children cost £__. **(3)** Visitors should not bring large __. **(4)** The café is on the __ floor." },
            { k: "p", text: "**(1)** a day of the week; **(2)** a number; **(3)** a plural noun, probably things like bags; **(4)** an ordinal word (ground, first, second, top). Four predictions, made in ten seconds, before a word has been heard." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            { k: "p", text: "Every gap is part of a sentence, and the sentence limits what can go in it. **Grammar** tells you the word class: after a / an / the comes a noun (or an adjective + noun); after can / will / should comes a verb; after is very comes an adjective. **Meaning** tells you the category: closed on needs a day or date; cost needs a price; on the __ floor needs a floor." },
            { k: "p", text: "Write your prediction in the margin in one or two letters: N (number), £, D (date), n-pl (plural noun), adj, name. When the recording starts, your ear is tuned to that kind of word, and the right one stands out from the talk around it." },
          ],
        },
        {
          k: "panel",
          tone: "plan",
          title: "Step by step",
          body: [
            {
              k: "bullets",
              items: [
                "Read the title and instructions: who is speaking, about what, and how many words.",
                "For each gap, look left and right: the word class.",
                "Then ask what it means: a person, a place, a time, a price, a reason, an object.",
                "Mark it in the margin. Do not try to guess the actual word yet.",
                "If you finish early, read the next part's questions: the recording will not wait.",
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
              k: "script",
              id: "Recording 3.1",
              audio: "/academic-listening/rec-3-1.mp3",
              title: "Visiting the city museum",
              sub: "Part 2 style · a museum guide",
              lines: [
                { who: "Guide", text: "Thank you for calling the Westbridge City Museum information line. The museum is open every day from ten until five, except on Mondays, when we're closed for cleaning and repairs." },
                { who: "Guide", text: "Entry to the permanent galleries is free. For the special exhibition on ancient trade routes, adult tickets are nine pounds and children's tickets are four pounds fifty. Children under five go free." },
                { who: "Guide", text: "For the safety of the collection, please leave large backpacks and suitcases in the cloakroom by the main entrance. Small handbags are fine." },
                { who: "Guide", text: "Our café has views over the river and is on the top floor, next to the shop. The education centre, for school groups, is on the ground floor." },
              ],
            },
            {
              k: "table",
              head: ["Gap", "Prediction", "Answer", "Why the prediction helped"],
              rows: [
                ["closed on __", "a day", "Mondays", "Ten until five is not a day, so the ear ignores it."],
                ["children cost £__", "a number", "4.50", "Nine pounds is for adults; the word children marks the answer."],
                ["large __", "plural noun", "backpacks (or suitcases)", "Both are plural nouns after large; one word is needed."],
                ["the __ floor", "floor word", "top", "Ground floor is the education centre, not the café."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Each answer in Recording 3.1 has a wrong answer of the same type next to it: a time near the day, an adult price near the child's price, a ground floor near the top floor. Prediction alone does not choose between them; it tells you which two words to compare. The other skills in this part of the book (signposts and distractors) make the final choice." },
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
                ["Reading the questions slowly from the start.", "Marking the word type for every gap first.", "Thirty seconds is enough for prediction, not for reading twice."],
                ["Predicting the exact word and waiting for it.", "Predicting the type and listening for any word of that type.", "The exact word is often a surprise."],
                ["Ignoring the words after the gap.", "Reading both sides: large __ in the cloakroom.", "The words after the gap often decide singular or plural."],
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
              id: "Recording 3.2",
              audio: "/academic-listening/rec-3-2.mp3",
              title: "A community garden",
              sub: "Part 2 style · a volunteer organiser",
              lines: [
                { who: "Organiser", text: "Our community garden opened three years ago on land that used to be a car park. We now have forty-two plots, and every one of them is in use." },
                { who: "Organiser", text: "Volunteers meet on Saturday mornings. You don't need any experience, but please wear strong shoes, because the paths can be muddy." },
                { who: "Organiser", text: "We grow mainly vegetables, but last year we planted fruit trees along the southern wall, and we hope to have our first apples next autumn." },
                { who: "Organiser", text: "If you'd like a plot of your own, there's a waiting list. At the moment the wait is about eighteen months." },
              ],
            },
            {
              k: "exercise",
              id: "3.1",
              title: "Predict, then listen",
              instr: "First write the type of answer for each gap. Then use Recording 3.2 to complete the notes with ONE WORD AND/OR A NUMBER.",
              items: [
                "The garden was built on an old __ park.",
                "Number of plots: __",
                "Volunteers should wear strong __.",
                "Fruit trees were planted along the __ wall.",
                "Waiting time for a plot: about __ months",
              ],
              answers: [
                "noun → car ({{land that used to be a car park}})",
                "number → 42 ({{We now have forty-two plots}})",
                "plural noun → shoes ({{please wear strong shoes}})",
                "adjective of direction → southern ({{along the southern wall}})",
                "number → 18 ({{about eighteen months}})",
              ],
            },
          ],
        },
      ],
    },
    {
      code: "L-06",
      title: "Predicting the paraphrase",
      kicker: "Prediction · Listening",
      topic: "Core skills",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "The question says: **The main reason the speaker chose the course was its __.** What might the speaker actually say instead of main reason and chose?" },
            { k: "p", text: "Possible: what really attracted me was …, the thing that decided it for me was …, I went for it mainly because of …. If you are listening only for the words main reason, you will hear none of these." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            { k: "p", text: "The words around a gap are rarely the words you hear. The recording uses a synonym (cheap → inexpensive, affordable), a different word class (popular → popularity, became popular), a different structure (it was difficult to → I struggled to) or an example of a general word (transport → the bus, the tram)." },
            { k: "p", text: "Prediction of the paraphrase means underlining the one or two **key words** that carry the meaning of each question, and thinking of two other ways to say them. Names, numbers and technical terms are usually said as written; ordinary words almost never are." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Worked example",
          body: [
            {
              k: "script",
              id: "Recording 3.3",
              audio: "/academic-listening/rec-3-3.mp3",
              title: "Choosing a summer course",
              sub: "Part 3 style · two students",
              lines: [
                { who: "Anna", text: "So why did you pick the marine biology course in the end? I thought you were set on the one in Edinburgh." },
                { who: "Marcus", text: "I was, at first. The Edinburgh one has a great reputation. But what really won me over was the fieldwork. On the marine course you spend two full weeks on a research boat, and that's something you can't get from a textbook." },
                { who: "Anna", text: "Wasn't it more expensive, though?" },
                { who: "Marcus", text: "A bit, but the department offered me a grant that covers most of the difference, so cost wasn't really a problem." },
                { who: "Anna", text: "And what do you think will be the hardest part?" },
                { who: "Marcus", text: "Honestly, the statistics. I've never been comfortable with numbers, and the final project is all about analysing data." },
              ],
            },
            {
              k: "table",
              head: ["Question key words", "What was said", "Answer"],
              rows: [
                ["main reason … chose", "what really won me over was", "fieldwork"],
                ["financial support from", "the department offered me a grant", "department"],
                ["expects to find most difficult", "the hardest part … Honestly, the statistics", "statistics"],
              ],
            },
            { k: "p", text: "Notice the distractor in the first answer: reputation is mentioned first, as a reason for the other course. The key word main reason was paraphrased as really won me over, and that is where the answer is." },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Paraphrases recordings often use",
          body: [
            {
              k: "register",
              head: ["In the question", "In the recording"],
              rows: [
                ["the main reason", "what really decided it, what won me over, mainly because"],
                ["difficult", "tricky, a challenge, I struggled with, not easy"],
                ["cheap", "reasonably priced, doesn't cost much, affordable, good value"],
                ["popular", "lots of people go, always busy, in demand"],
                ["not allowed", "you can't, please don't, it's forbidden, isn't permitted"],
                ["recommend", "I'd suggest, you should, it's worth, I'd advise"],
              ],
            },
            { k: "p", text: "Appendix C has the full paraphrase bank. The Vocabulary book's chapters on describing and evaluating give many more synonyms in context." },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Part 3 and Part 4 answers are almost never introduced by the question's own words. A Band 7 listener hears statistics, but too late, because they were waiting for difficult. A Band 9 listener has already thought: difficult could be hard, struggle, challenge, not comfortable with. When Marcus says the hardest part, the answer is on its way." },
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
                ["Choosing the first noun after the key word you expected.", "Checking that the noun answers the question's meaning.", "reputation came first but was not Marcus's reason."],
                ["Underlining every word in the question.", "Underlining one or two meaning words.", "Too many key words and none stands out."],
                ["Writing the recording's long phrase.", "Writing the word that fits the gap.", "the department offered me a grant → department."],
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
              id: "3.2",
              title: "Paraphrase and answer",
              instr: "Use Recording 3.3. Write the words in the recording that match the underlined idea, then the answer (ONE WORD).",
              items: [
                "Marcus first **intended** to study in __.",
                "On the course, students spend two weeks on a __.",
                "Marcus says he has never **felt confident** with __.",
                "The final project involves **examining** __.",
              ],
              answers: [
                "I thought you were set on → Edinburgh ({{I thought you were set on the one in Edinburgh}})",
                "spend two full weeks → boat ({{two full weeks on a research boat}})",
                "never been comfortable with → numbers ({{I've never been comfortable with numbers}})",
                "analysing → data ({{all about analysing data}})",
              ],
            },
          ],
        },
      ],
    },
  ],
};
