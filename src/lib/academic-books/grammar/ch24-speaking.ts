/** Grammar book, Chapter 24: Grammar for Speaking. */
import type { LangChapterBody } from "../types";

export const SPEAKING: LangChapterBody = {
  kicker: "Part F · Grammar in the test",
  intro: [
    "Spoken grammar is not written grammar said aloud. A Band 9 speaker uses shorter clauses, contractions, more tenses and natural ellipsis (Probably less than in the past.), and still makes almost no errors. The Speaking descriptor for Grammatical Range and Accuracy at Band 9 asks for a full range of structures, used naturally and appropriately, with consistently accurate structures apart from the slips that native speakers also make.",
    "Each part of the test pulls toward particular grammar. Part 1 is about you now, so present habits and likes dominate. Part 2 is a story or a description, so narrative tenses carry it. Part 3 is about society and the future, so speculation, conditionals and comparison do the work. This chapter takes each part in turn, using the site's Band 9 answers.",
  ],
  covers: [
    "Part 1: present simple and tend to for habits, would rather and I'm into for likes, and the one-clause reason.",
    "Short, natural answers: ellipsis, so and not, contractions.",
    "Part 2: past simple, past continuous, past perfect and used to in one story.",
    "Part 2: description with relative clauses and which for comment.",
    "Part 3: will probably, might, could, I'd imagine; second conditionals; comparison with than and rather than.",
    "A Band 9 checklist for each part.",
  ],
  sources: [
    { label: "Speaking Part 1", codes: ["P1-01", "P1-02", "P1-03", "P1-06", "P1-08", "P1-11", "P1-12", "P1-16"] },
    { label: "Speaking Part 2 and Part 3", codes: ["P2-01", "P2-02", "P2-03", "P2-04", "P2-06", "P2-08", "P2-13", "P2-16"] },
  ],
  units: [
    {
      code: "G-59",
      title: "Part 1: present habits, likes and quick reasons",
      kicker: "Present forms and reasons · Speaking Part 1",
      topic: "Speaking",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Answer the question **“Do you like parks?”** in two sentences. Then compare with P1-11 · Q1B: **“The parks near me are quite small and usually crowded, so I'd rather go to a café.”**" },
            { k: "p", text: "One sentence does three things: a fact about now (present simple + usually), a result (so), and a preference (I'd rather + base verb). Part 1 rewards answers that are short, direct and grammatically varied, not long speeches." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "**Habits:** present simple with a frequency word (usually, always, once a month or so) or **tend to + verb**. Use the present continuous only for something temporary now (I'm working part-time this year). **Past habits** that have stopped take **used to + verb**." },
            { k: "p", text: "**Likes and preferences:** I enjoy / I love + -ing; I'm into / I'm a big fan of + noun; **I'd rather + base verb (than + base verb)**; **I prefer + -ing / noun (to + -ing / noun)**." },
            { k: "p", text: "**Quick reasons:** add one clause with because, so, which or mainly because. In speech, short answers with ellipsis are natural and correct: Yes, mostly of food and places when I travel. (= I take photos mostly of food and places.) Do not answer every question with a full formal sentence; that sounds memorised." },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "Form and patterns",
          body: [
            {
              k: "formula",
              rows: [
                ["present simple + usually / always", "We [[usually]] meet at a café at the weekend", "Regular habit"],
                ["tend to + verb", "names [[tend to]] go in one ear and out the other", "General pattern, softer than always"],
                ["used to + verb", "I [[used to]] work part-time in a café", "Past habit or state that has stopped"],
                ["I'd rather + base verb", "so [[I'd rather]] go to a café", "Preference"],
                ["clause, which + comment", "[[which]] saves me a lot of time in the morning", "Adds a reason or result"],
                ["Ellipsis", "Yes, [[mostly of food and places]] when I travel.", "Short natural answer"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "From the Band 9 models",
          body: [
            {
              k: "cites",
              items: [
                { code: "P1-01", where: "Q2A", quote: "We usually meet at a café at the weekend and just talk for hours.", mark: ["usually meet"] },
                { code: "P1-03", where: "Q4A", quote: "I'm great with faces, but names tend to go in one ear and out the other.", mark: ["tend to go"], note: "tend to with an idiom: natural and precise." },
                { code: "P1-03", where: "Q4B", quote: "I think it's because I used to work part-time in a café, where I had to remember regular customers' names and orders.", mark: ["used to work", "where I had to"] },
                { code: "P1-11", where: "Q1B", quote: "The parks near me are quite small and usually crowded, so I'd rather go to a café.", mark: ["so I'd rather go"] },
                { code: "P1-16", where: "Q1B", quote: "I tend to stick to neutral colours like black, white and navy because they all go together, which saves me a lot of time in the morning.", mark: ["because", "which saves"], note: "A reason and then a comment on the whole habit." },
                { code: "P1-12", where: "Q1A", quote: "Museums that are just rows of objects behind glass with tiny labels tend to bore me after about twenty minutes.", mark: ["that are just rows of objects behind glass with tiny labels"], note: "A relative clause makes the dislike specific." },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "A Band 6 Part 1 answer is often correct but flat: I like parks. I go to the park on Sunday. It is relaxing. The Band 9 answers above use the same everyday grammar (present simple, so, because) but combine it with tend to, used to, I'd rather and which in a way that sounds natural, not prepared. Range in Part 1 means flexibility with ordinary structures, not rare ones." },
          ],
        },
        {
          k: "panel",
          tone: "trap",
          title: "Common mistakes",
          body: [
            {
              k: "mistakes",
              rows: [
                ["I am usually go to the gym.", "I usually go to the gym.", "No be with a present simple verb."],
                ["I'm used to go swimming as a child.", "I used to go swimming as a child.", "used to + verb = past habit; be used to + -ing = accustomed."],
                ["I'd rather to stay home.", "I'd rather stay home.", "No to after would rather."],
                ["I prefer stay home than go out.", "I prefer staying home to going out. / I'd rather stay home than go out.", "Two different patterns."],
                ["I am liking it.", "I like it.", "like is not normally continuous."],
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
              id: "24.1",
              title: "Answer in one or two sentences",
              instr: "Answer each Part 1 question using the structure given.",
              items: [
                "Do you cook at home? (tend to)",
                "Did you play sport as a child? (used to)",
                "Do you prefer mornings or evenings? (I'd rather … than …)",
                "How often do you read? (frequency word + which)",
              ],
              answers: [
                "Not as much as I'd like. On weekdays I tend to eat out near work, but I cook at the weekend.",
                "Yes, I used to play badminton with my dad almost every evening.",
                "Evenings, definitely. I'd rather stay up late than get up early.",
                "Most nights, usually just before bed, which helps me switch off.",
              ],
              lines: true,
            },
          ],
        },
      ],
    },
    {
      code: "G-60",
      title: "Part 2: narrative tenses and description",
      kicker: "Narrative tenses · Speaking Part 2",
      topic: "Speaking",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "How many tenses are in this sentence from P2-13 · Model B? **“I'd been saving for about three months, and I remember counting the notes on my bed the night before I went to buy it.”**" },
            { k: "p", text: "Three: past perfect continuous (I'd been saving: the longer activity before the event), present simple (I remember: the speaker now), and past simple (I went: the event). A Part 2 story moves between times, and the tenses tell the listener where they are." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "**Past simple** carries the main events in order. **Past continuous** sets the background or an action in progress when something happened (we reached the peak just as the clouds were clearing). **Past perfect** goes back to an earlier time (Most of our English lessons before that had been about grammar exercises). **used to / would** describe repeated past habits. **Present** forms frame the story from now (I'd like to talk about …, I remember, It still reminds me …)." },
            { k: "p", text: "For **description** of a person, place or object, use relative clauses (who used to live two floors below us; which my aunt brought back) and a comment clause with which. End with the present: why it matters to you now." },
            { k: "p", text: "Do not try to use every tense. Use the past perfect only when you go back in time, and the past continuous only for background. Accuracy matters more than variety, but a two-minute story told only in the past simple will not reach Band 8 or 9." },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "Form and patterns",
          body: [
            {
              k: "table",
              head: ["Tense", "Job in the story", "From the models"],
              rows: [
                ["Present (frame)", "Introduce and reflect", "I'd like to talk about …; it still reminds me that …"],
                ["used to + verb", "A past state or habit", "who used to live two floors below us"],
                ["Past simple", "Main events", "We set off before dawn …"],
                ["Past continuous", "Background, action in progress", "just as the clouds were clearing"],
                ["Past perfect", "Earlier than the story", "Most of our English lessons before that had been about …"],
                ["Past perfect continuous", "A longer activity before an event", "I'd been saving for about three months"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "From the Band 9 models",
          body: [
            {
              k: "cites",
              items: [
                { code: "P2-01", where: "A", quote: "I'd like to talk about Mr Long, who used to live two floors below us when I was growing up.", mark: ["who used to live", "when I was growing up"], note: "Frame, relative clause with used to, and a past continuous time clause." },
                { code: "P2-03", where: "A", quote: "Most of our English lessons before that had been about grammar exercises and vocabulary lists, but Ms Trang wanted us to actually use the language.", mark: ["had been about"], note: "Past perfect for the time before the story." },
                { code: "P2-16", where: "B", quote: "We set off before dawn, and after about seven hours of climbing, we finally reached the peak just as the clouds were clearing.", mark: ["set off", "reached", "were clearing"] },
                { code: "P2-16", where: "A", quote: "When I asked her about it, she told me the photographer's dog had just run past and knocked over a chair.", mark: ["had just run past"] },
                { code: "P2-13", where: "B", quote: "I'd been saving for about three months, and I remember counting the notes on my bed the night before I went to buy it.", mark: ["I'd been saving", "I remember counting"] },
                { code: "P2-13", where: "B", quote: "It was the first thing I ever bought with money I'd earned myself, and riding it still reminds me that I can work towards something and get it on my own.", mark: ["I'd earned", "still reminds me"], note: "The story ends in the present: why it matters now." },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "In P2-16 · Model B, the listener can see the scene because of one past continuous clause: just as the clouds were clearing. In P2-13 · Model B, I'd been saving tells the listener how much effort lay behind a simple purchase. The tenses are not decoration; they add meaning that the past simple cannot. That is the difference between “a range of structures” (Band 7) and a range used “naturally and appropriately” (Band 9)." },
          ],
        },
        {
          k: "panel",
          tone: "trap",
          title: "Common mistakes",
          body: [
            {
              k: "mistakes",
              rows: [
                ["Last year I go to Da Lat with my friends.", "Last year I went to Da Lat with my friends.", "Keep the story in the past."],
                ["When I arrived, the train already left.", "When I arrived, the train had already left.", "Earlier event: past perfect."],
                ["While I walked home, it started to rain.", "While I was walking home, it started to rain.", "Background in progress: past continuous."],
                ["She is my teacher when I was ten.", "She was my teacher when I was ten.", "Finished past situation."],
                ["I had gone there and I had seen …", "I went there and saw …", "Past perfect only for an earlier time, not for every event."],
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
              id: "24.2",
              title: "Tell it with the right tenses",
              instr: "Complete the story with the verbs in brackets.",
              items: [
                "I (live) in Hue until I was twelve, and my grandmother (live) next door.",
                "One evening we (sit) on the steps when the power (go) off.",
                "She (already / light) a candle before I even (stand) up.",
                "I (wait) for that moment all day, because she (promise) to tell me a story.",
                "Even now, the smell of candles (remind) me of her.",
              ],
              answers: [
                "lived; lived (or used to live)",
                "were sitting; went",
                "had already lit; stood",
                "had been waiting; had promised",
                "reminds",
              ],
            },
          ],
        },
      ],
    },
    {
      code: "G-61",
      title: "Part 3: speculation, conditionals and comparison",
      kicker: "Speculation and comparison · Speaking Part 3",
      topic: "Speaking",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Answer: **“How will cities change in the future?”** Then compare with P2-08 · P3Q3: **“Public transport will probably shape cities more, with denser areas around stations.”** and **“Sensors may control traffic lights and lighting, and deliveries might be made by drones.”**" },
            { k: "p", text: "Part 3 questions ask about people in general and about the future, so nobody knows the answer for certain. The grammar of Part 3 is the grammar of likelihood: will probably, may, might, could, and comparison of now with then." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "**Speculate at the right strength** (G-57 for writing): will (sure), will probably / is likely to (quite sure), may / could / might (possible). Put probably after will and before won't: will probably shape; probably won't disappear. In speech, I think, I suspect and I'd imagine frame the guess." },
            { k: "p", text: "**Use conditionals for reasons and solutions:** first conditional for real possibilities (if it overheats, …); second conditional for imagined changes (If the government made …, people would …). **could** suggests a solution politely (Families could also plan one fixed activity at the weekend)." },
            { k: "p", text: "**Compare** (Chapter 17): more … than they were a generation ago; less than in the past; rather than; far more refreshing than. Part 3 often asks how things have changed or which is better, and the comparative is the most direct way to answer." },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "Form and patterns",
          body: [
            {
              k: "formula",
              rows: [
                ["will probably + verb", "Public transport [[will probably]] shape cities more", "Likely future"],
                ["may / might + verb (passive)", "deliveries [[might be made]] by drones", "Possible future"],
                ["could + verb", "Families [[could]] also plan one fixed activity", "Suggested solution"],
                ["if + present, I'm not sure I'd …", "[[if]] it overheats …, [[I'm not sure I'd]] call it beautiful", "Condition + cautious opinion"],
                ["more … than + clause", "much more involved … [[than they were]] a generation ago", "Change over time"],
                ["X rather than Y", "used for shops and apartments [[rather than]] parks", "Contrast two choices"],
                ["Ellipsis", "[[Probably less than in the past.]]", "Short spoken answer"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "From the Band 9 models",
          body: [
            {
              k: "cites",
              items: [
                { code: "P2-08", where: "P3Q3A", quote: "Public transport will probably shape cities more, with denser areas around stations.", mark: ["will probably shape"] },
                { code: "P2-08", where: "P3Q3B", quote: "Sensors may control traffic lights and lighting, and deliveries might be made by drones.", mark: ["may control", "might be made"] },
                { code: "P2-08", where: "P3Q2A", quote: "A glass tower might be impressive, but if it overheats and needs huge air conditioning, I'm not sure I'd call it beautiful.", mark: ["might be", "if it overheats", "I'm not sure I'd call"], note: "Concession, condition and a cautious opinion in one turn." },
                { code: "P2-04", where: "P3Q4A", quote: "Families could also plan one fixed activity at the weekend, like a walk or a trip to the market, so it becomes a habit rather than something they never get round to.", mark: ["could also plan", "rather than"] },
                { code: "P2-04", where: "P3Q1B", quote: "But there's also been a positive change: fathers are much more involved in raising children now than they were a generation ago.", mark: ["much more involved", "than they were a generation ago"] },
                { code: "P2-06", where: "P3Q3B", quote: "But if I've been stuck at my desk all day, meeting a friend for a walk is far more refreshing than sitting alone with my phone.", mark: ["if I've been stuck", "far more refreshing than"], note: "A real condition with the present perfect, and an -ing subject in a comparison." },
                { code: "P2-02", where: "P3Q2A", quote: "Probably less than in the past.", mark: ["Probably less than in the past."], note: "Ellipsis: a complete, natural answer to the question before it." },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "P2-08 · P3Q2A could have said “Glass towers are not beautiful.” Instead the speaker concedes (might be impressive), sets a condition (if it overheats and needs huge air conditioning) and gives a cautious opinion (I'm not sure I'd call it beautiful). That is three structures in one natural sentence, and it shows the examiner a speaker who can think in English, not only report." },
            { k: "p", text: "Band 9 Part 3 answers also know when to be short. Probably less than in the past. is a full answer, followed by a reason. Ellipsis like this is a sign of fluency, not of weak grammar." },
          ],
        },
        {
          k: "panel",
          tone: "trap",
          title: "Common mistakes",
          body: [
            {
              k: "mistakes",
              rows: [
                ["In the future, people will can work from home.", "In the future, people will be able to work from home.", "No will + can."],
                ["Probably cities will become bigger.", "Cities will probably become bigger.", "probably after will."],
                ["If the government would build more parks, people would be happier.", "If the government built more parks, people would be happier.", "No would in the if clause."],
                ["Fathers are more involved than before time.", "Fathers are more involved than they used to be / than in the past.", "than + clause or time phrase."],
                ["It maybe will change.", "It may change. / Maybe it will change.", "may (verb) vs maybe (adverb)."],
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
              id: "24.3",
              title: "Answer Part 3",
              instr: "Answer each question in two or three sentences, using at least one of the structures given.",
              items: [
                "Will people still read printed books in the future? (will probably / might)",
                "How has shopping changed in your country? (more … than / rather than)",
                "What could be done to reduce traffic in big cities? (could / if … would)",
              ],
              answers: [
                "I think they will, but probably fewer people. E-books are convenient, but many people still prefer the feel of paper, so printed books might become more of a gift or a hobby.",
                "People shop online far more than they did ten years ago, especially for clothes and electronics. Markets are still busy, but younger people tend to order on their phones rather than go out.",
                "Cities could invest more in metro lines and buses. If public transport were cheaper and more frequent, I think many people would leave their motorbikes at home.",
              ],
              lines: true,
            },
          ],
        },
        {
          k: "panel",
          tone: "learn",
          title: "Band 9 checklist for Speaking",
          body: [
            {
              k: "bullets",
              items: [
                "Part 1: present simple and tend to for habits, I'd rather for preferences, one reason clause, short answers where natural.",
                "Part 2: past simple for events, past continuous for background, past perfect for earlier time, a present ending.",
                "Part 3: will probably, may, might and could at the right strength, a conditional for a solution, a comparison for change.",
                "Contractions and ellipsis are natural; errors are not. Fix a slip by saying the sentence again.",
              ],
            },
          ],
        },
      ],
    },
  ],
};
