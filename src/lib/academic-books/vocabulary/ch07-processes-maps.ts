/** Vocabulary book, Chapter 7: Processes and maps. */
import type { LangChapterBody } from "../types";

export const PROCESSES_MAPS: LangChapterBody = {
  kicker: "Part B · Vocabulary for Writing Task 1",
  intro: [
    "Processes and maps have no numbers, so the vocabulary has to do all the work. A process report needs precise action verbs, mostly in the passive, and a clear set of sequencers. A natural cycle needs verbs of growth and transformation. A map report needs words for location and words for the changes that turned one place into another.",
    "V-21 covers man-made processes, V-22 natural cycles and life cycles, and V-23 maps. All three are taken from the eleven process and eleven map models in Academic IELTS Writing & Speaking.",
  ],
  covers: [
    "Action verbs for man-made processes: collect, sort, shred, melt, filter, package.",
    "Sequencers that are more than First, Second, Third.",
    "Verbs for natural processes: evaporate, condense, hatch, emerge, develop into.",
    "Location: to the north of, in the north-west corner, beside, opposite.",
    "Change on maps: was replaced by, was demolished, was converted into, made way for.",
  ],
  sources: [{ label: "Writing Task 1 (process and map)", codes: ["T1-79", "T1-80", "T1-81", "T1-82", "T1-84", "T1-85", "T1-86", "T1-87", "T1-90", "T1-92", "T1-95", "T1-99"] }],
  units: [
    {
      code: "V-21",
      title: "Process verbs and sequencing",
      kicker: "Task 1 · Processes",
      topic: "Man-made processes",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Put these stages of recycling cans in order and add a sequencer to each: **shred the cans · collect the cans · melt the pieces · roll the ingots into sheets**." },
            { k: "p", text: "Answer, based on T1-80 · Model A: First, the cans are collected. After that, they are shredded. These pieces are then melted, and the ingots are then rolled into thin sheets." },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Key words",
          body: [
            {
              k: "table",
              head: ["Stage", "Verbs (usually passive)"],
              rows: [
                ["collect and move", "collect, gather, pick, transport, deliver, take (by lorry) to"],
                ["sort and clean", "sort, grade, wash, filter, remove, skim away"],
                ["break and mix", "shred, crush, grind, break down, mix, blend"],
                ["heat and cool", "heat, steam, melt, boil, dry, cool"],
                ["shape and finish", "roll, press, pour into moulds, shape, seal, label, package"],
                ["end", "distribute, send for sale, put on sale"],
              ],
            },
            {
              k: "table",
              head: ["Sequencers", "Notes"],
              rows: [
                ["The process begins when / with …", "first sentence of the body"],
                ["After that, / After this, / Next,", "start of a sentence, with a comma"],
                ["… are then …", "then inside the sentence, before the main verb"],
                ["Once …, / When …,", "one stage finishes before the next"],
                ["before being + past participle", "two stages in one sentence"],
                ["In the final stage, / Lastly,", "the end"],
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
                {
                  code: "T1-80",
                  where: "A",
                  quote: "The cans are then taken by lorry to a recycling plant, where any steel items are removed with magnets and the aluminium cans are washed.",
                  mark: ["are then taken by lorry", "are removed with magnets", "are washed"],
                },
                {
                  code: "T1-80",
                  where: "A",
                  quote: "These pieces are melted in a furnace at a temperature of about 750°C, and the molten aluminium is poured into moulds to form solid blocks known as ingots.",
                  mark: ["are melted", "is poured into moulds", "known as"],
                },
                {
                  code: "T1-84",
                  where: "B",
                  quote: "Once dry, the tea is sorted into grades based on the size and quality of the leaves, before being sealed in airtight packets.",
                  mark: ["Once dry", "before being sealed"],
                },
                { code: "T1-86", where: "A", quote: "In the final stage, it is poured into jars, which are labelled and sent for sale.", mark: ["In the final stage", "sent for sale"] },
              ],
            },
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
                ["Firstly, people collect the cans. Secondly, people shred them.", "First, the cans are collected. After that, they are shredded.", "Use the passive: who does it is not important."],
                ["The tea is dry.", "The tea is dried.", "dry = adjective; is dried = passive verb."],
                ["The leaves then are rolled.", "The leaves are then rolled.", "then goes after be in the passive."],
                ["Next, the paper mixes with water.", "Next, the paper is mixed with water.", "The paper does not do it by itself."],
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
              id: "7.1",
              title: "Passive process verbs",
              instr: "Put the verb in brackets into the passive.",
              items: [
                "First, young leaves __ by hand. (pick)",
                "The paper __ according to type and grade. (sort)",
                "The rice __ with water to make a batter. (grind)",
                "Before bottling, the honey __ to remove wax. (filter)",
                "Finally, the jars __ and __ for sale. (label, send)",
              ],
              answers: ["are picked", "is sorted", "is ground", "is filtered", "are labelled … sent"],
            },
          ],
        },
      ],
    },
    {
      code: "V-22",
      title: "Natural cycles and life cycles",
      kicker: "Task 1 · Natural processes",
      topic: "Cycles",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Why does a report on the water cycle use mostly **active** verbs, while a report on recycling uses mostly **passive** verbs?" },
            { k: "p", text: "In a natural process, nobody does the action: water **evaporates**, vapour **condenses**, eggs **hatch**. In a man-made process, people or machines act on something, so the passive fits." },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Key words",
          body: [
            {
              k: "words",
              rows: [
                ["evaporate", "verb", "change from liquid into gas", "the sun heats the sea, causing water to [[evaporate]]"],
                ["condense", "verb", "change from gas into liquid", "As this vapour rises, it cools and [[condenses]]."],
                ["soak into", "phrasal verb", "go slowly into something wet", "the rest [[soaks into]] the soil"],
                ["hatch", "verb", "come out of an egg", "these [[hatch]] into larvae"],
                ["emerge", "verb", "come out", "the young turtles [[emerge]] at night"],
                ["develop into / turn into / become", "verb", "change into a new form", "[[develop]] from an egg [[into]] an adult"],
                ["reach maturity", "phrase", "become an adult", "It takes 20 to 30 years to [[reach maturity]]."],
                ["the cycle begins anew / repeats itself", "phrase", "it starts again", "the cycle [[begins anew]]"],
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
                {
                  code: "T1-79",
                  where: "A",
                  quote: "Water rises into the air as vapour, condenses into clouds, falls back to the Earth as precipitation and eventually returns to the sea, after which the cycle repeats itself.",
                  mark: ["condenses into clouds", "the cycle repeats itself"],
                  note: "A perfect overview sentence for a cycle: four active verbs in order, then the cycle restarts.",
                },
                {
                  code: "T1-81",
                  where: "A",
                  quote: "The eggs are kept warm by the sand for about 60 days, after which the young turtles, known as hatchlings, emerge at night and crawl down the beach into the sea.",
                  mark: ["known as hatchlings", "emerge"],
                },
                {
                  code: "T1-85",
                  where: "A",
                  quote: "Overall, the mosquito passes through four main stages: egg, larva, pupa and adult.",
                  mark: ["passes through four main stages"],
                },
                {
                  code: "T1-81",
                  where: "A",
                  quote: "Overall, the cycle can be divided into two phases: a short phase on land, during which eggs are laid and hatch, and a much longer phase at sea, during which the turtles grow into adults.",
                  mark: ["can be divided into two phases", "grow into adults"],
                },
              ],
            },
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
                ["The eggs are hatched into larvae.", "The eggs hatch into larvae.", "Natural changes are active."],
                ["Water is evaporated by itself.", "Water evaporates.", "No passive without an agent."],
                ["The larva becomes to a pupa.", "The larva becomes a pupa. / turns into a pupa.", "become + noun, no to."],
                ["one larva, two larvas", "one larva, two larvae", "Learn irregular plurals in the diagram: larva → larvae, pupa → pupae."],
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
              id: "7.2",
              title: "Active or passive?",
              instr: "Choose the correct form.",
              items: [
                "Plants (release / are released) moisture from their leaves.",
                "When the clouds are heavy, the water (falls / is fallen) as rain.",
                "The eggs (keep / are kept) warm by the sand.",
                "Each larva (sheds / is shed) its skin four times.",
                "The turtles (mate / are mated) at sea.",
              ],
              answers: ["release", "falls", "are kept", "sheds", "mate"],
            },
          ],
        },
      ],
    },
    {
      code: "V-23",
      title: "Location, direction and change on maps",
      kicker: "Task 1 · Maps",
      topic: "Maps",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Find three different verbs for change in this sentence: **The large factory was demolished and replaced by three buildings … The warehouse was converted into an arts centre.** (T1-99 · Model A)" },
            { k: "p", text: "Answer: was demolished · (was) replaced by · was converted into." },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Key words",
          body: [
            {
              k: "table",
              head: ["Meaning", "Words"],
              rows: [
                ["where", "in the north / north-west corner, in the centre, to the east of, beside, next to, opposite, along the northern edge"],
                ["new", "was built, was constructed, was added, was opened, appeared"],
                ["gone", "was demolished, was removed, was cleared, disappeared"],
                ["different use", "was converted into, became, was turned into, was given over to, now houses"],
                ["one thing instead of another", "was replaced by, made way for"],
                ["bigger / smaller", "was extended, was expanded, was enlarged; was reduced (in size)"],
                ["no change", "remained unchanged, stayed the same, did not change"],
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
                {
                  code: "T1-90",
                  where: "A",
                  quote: "Half of the woodland in the north-west corner was cleared to make way for a new science building.",
                  mark: ["in the north-west corner", "was cleared to make way for"],
                },
                {
                  code: "T1-90",
                  where: "A",
                  quote: "The library in the centre of the campus was replaced by a larger learning centre, which extends further to the north and south than the old library did.",
                  mark: ["was replaced by"],
                },
                {
                  code: "T1-92",
                  where: "A",
                  quote: "To the north of it, the two farm buildings beside the lane were also converted: the barns now house battery storage, while the farmhouse has become a visitor centre.",
                  mark: ["To the north of it", "were also converted", "now house", "has become"],
                },
                {
                  code: "T1-95",
                  where: "A",
                  quote: "As a result, the rice fields were reduced to well under half their original size and now occupy only the southern part of this area.",
                  mark: ["were reduced to well under half their original size", "now occupy"],
                },
                {
                  code: "T1-99",
                  where: "A",
                  quote: "The only features that remained unchanged were the railway line in the north and the canal itself.",
                  mark: ["remained unchanged"],
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "Tenses on maps",
          body: [
            { k: "p", text: "Past map → present map: past simple passive (**was built**) for the changes, present simple for what is there now (**now house**, **now occupy**). Present → future plan: **will be built**, **is planned to**, **is set to become**." },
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
                ["The factory was disappeared.", "The factory disappeared. / The factory was demolished.", "disappear is never passive."],
                ["The library was replaced with a learning centre (meaning).", "The library was replaced by a learning centre.", "replaced by + the new thing."],
                ["In the north of the river there is a park.", "North of the river / To the north of the river, there is a park.", "in the north of = inside that area."],
                ["The farm was converted to a park and it became a park.", "The farm was converted into a park.", "One verb is enough."],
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
              id: "7.3",
              title: "Change on the map",
              instr: "Complete each sentence with one word.",
              items: [
                "The old car park __ way for a new hotel.",
                "The warehouse was __ into an arts centre.",
                "A café was built to the east __ the main building.",
                "The rice fields were __ in size by more than half.",
                "The railway line remained __.",
              ],
              answers: ["made", "converted", "of", "reduced", "unchanged"],
            },
          ],
        },
      ],
    },
  ],
  review: [
    {
      k: "panel",
      tone: "try",
      title: "Chapter review",
      body: [
        {
          k: "exercise",
          id: "7.4",
          title: "Write it up",
          instr: "Write one overview sentence for each diagram. Model answers are in the key.",
          lines: true,
          items: [
            "A process with eight stages that turns waste paper into new paper, in two phases.",
            "A map: a farm in 2010 and the same land in 2025, with solar panels in the west and nature in the east.",
          ],
          answers: [
            "Overall, there are eight stages in the process, which can be divided into two phases: in the first, waste paper is collected and cleaned until it becomes pulp, while in the second, this pulp is turned back into sheets of paper.",
            "Overall, the farm was transformed into a site with two clear functions: the western half is now used to produce energy, while the eastern half has been given over to nature.",
          ],
        },
      ],
    },
  ],
};
