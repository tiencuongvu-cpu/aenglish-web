import type { Task1Prompt } from "../types";

/** More Task 1 prompts added 25 Dec 2026 for mocks 91+ (original). */
export const TASK1_PROCESS_D: Task1Prompt[] = [
  {
    id: "t1-process-12",
    task: 1,
    type: "process",
    topic: "technology",
    title: "How instant noodles are made",
    prompt: "The diagram below shows how instant noodles are produced in a factory.",
    visuals: [
      {
        kind: "process",
        title: "Producing instant noodles",
        steps: [
          { label: "Mixing", note: "Wheat flour, water and salt are mixed into a dough.", icon: "mixer" },
          { label: "Rolling", note: "The dough is pressed between rollers into a thin sheet.", icon: "roller" },
          { label: "Cutting", note: "The sheet is cut into long, wavy strands.", icon: "knife" },
          { label: "Steaming", note: "The noodles are steamed for about 2 minutes.", icon: "steam" },
          { label: "Shaping", note: "They are cut into portions and placed in square moulds.", icon: "mould" },
          { label: "Frying", note: "The blocks are fried in oil at about 150°C for 1–2 minutes to remove water.", icon: "flame" },
          { label: "Cooling and checking", note: "The blocks are cooled by fans and checked for weight and shape.", icon: "check" },
          { label: "Packing", note: "Each block is packed with a sachet of flavouring and sealed.", icon: "packet" },
          { label: "Distribution", note: "Boxes are loaded onto lorries and sent to shops.", icon: "truck" },
        ],
      },
    ],
    plan: {
      thinking: [
        "A man-made, linear process with 9 stages, from raw ingredients (flour, water, salt) to packets delivered to shops.",
        "Group the stages: making the noodles (mixing, rolling, cutting); cooking and shaping (steaming, shaping, frying); finishing (cooling and checking, packing, distribution).",
        "Key feature: the noodles are cooked twice, first by steaming and then by frying, which removes the water so they keep for a long time.",
        "Use the passive and a range of sequencers. Do not copy the labels word for word.",
      ],
      thesis: "Instant noodles are made in nine stages: a dough is turned into strands, the strands are steamed, shaped and fried, and the finished blocks are checked, packed and sent to shops.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase the prompt.", develop: ["how instant noodles are produced in a factory → 'the industrial process used to manufacture instant noodles'"] },
        { role: "Overview", idea: "Nine stages, start and end, cooked twice.", develop: ["Flour, water and salt → packets in shops.", "Steaming then frying."] },
        { role: "Body 1", idea: "Mixing to steaming.", develop: ["Dough.", "Rollers, thin sheet.", "Wavy strands.", "Steamed about 2 minutes."] },
        { role: "Body 2", idea: "Shaping to distribution.", develop: ["Portions in square moulds.", "Fried at about 150°C for 1–2 minutes.", "Fans, weight and shape checks.", "Flavour sachet, sealed, lorries."] },
      ],
      language: ["are combined to form", "is pressed between rollers", "is sliced into", "are steamed", "are deep-fried", "are inspected for", "are sealed", "are dispatched to"],
    },
    samples: [
      {
        approach: "Make the noodles, cook them, finish them",
        text: `The diagram illustrates the industrial process used to manufacture instant noodles, from the raw ingredients to the finished packets.

Overall, there are nine stages, beginning with the mixing of flour, water and salt and ending with the delivery of packed noodles to shops. A notable feature of the process is that the noodles are cooked twice, first by steam and then in hot oil.

In the first stage, wheat flour, water and salt are combined to form a dough, which is then pressed between a series of rollers until it becomes a thin sheet. This sheet is sliced into long, wavy strands, and the strands are steamed for approximately two minutes.

Next, the cooked noodles are divided into individual portions and placed in square moulds, which give each block its familiar shape. The blocks are then deep-fried at around 150°C for one to two minutes, a step that removes most of the water. After being cooled by fans, they are inspected to make sure that their weight and shape are correct. Finally, each block is packed together with a small sachet of flavouring and sealed, before the boxes are loaded onto lorries and dispatched to shops.`,
        notes: {
          ta: "All nine stages are covered accurately, including the timings and temperature. The overview identifies the start and end points and a clear key feature (the noodles are cooked twice), which shows real analysis rather than a list.",
          cc: "The stages are grouped into two logical body paragraphs. Sequencers are varied ('In the first stage', 'Next', 'then', 'After being cooled', 'Finally'), and reference words ('This sheet', 'the strands', 'The blocks') link the steps smoothly.",
          lr: "Precise, natural process vocabulary: 'manufacture', 'combined to form a dough', 'a series of rollers', 'sliced into long, wavy strands', 'individual portions', 'deep-fried', 'inspected', 'dispatched'. The labels are paraphrased rather than copied.",
          gra: "Accurate passives throughout, non-defining relative clauses ('which is then pressed', 'which give each block'), a noun phrase in apposition ('a step that removes most of the water'), a passive gerund ('After being cooled') and 'make sure that'. Error-free.",
        },
        study: {
          grammar: [
            ["Passive gerund after a preposition", "After being cooled by fans, they are inspected", "Joins two passive stages in one sentence."],
            ["Noun phrase in apposition", "a step that removes most of the water", "Adds a comment about the whole stage without starting a new sentence."],
            ["'until' for the end point of a stage", "pressed between a series of rollers until it becomes a thin sheet", "Shows when a stage is finished."],
          ],
          vocab: [
            ["manufacture", "make goods in large numbers in a factory"],
            ["portions", "amounts of food for one person"],
            ["inspected", "looked at carefully to check quality"],
            ["dispatched", "sent to a place"],
            ["sachet", "a small closed packet"],
          ],
          phrases: ["combined to form a dough", "a series of rollers", "long, wavy strands", "individual portions"],
          sentences: ["A notable feature of the process is that the noodles are cooked twice, first by steam and then in hot oil."],
        },
      },
      {
        approach: "Stage by stage, focusing on water and time",
        text: `The diagram shows the stages involved in producing instant noodles in a factory.

It is clear that the process is linear and consists of nine steps, transforming three simple ingredients into sealed packets ready for sale. The central part of the process involves cooking the noodles and then frying them, so that they can be stored for a long time and prepared quickly at home.

The process starts with mixing wheat flour, water and salt into a dough. The dough is fed between rollers, which flatten it into a thin sheet, and this is cut into long strands with a wavy shape. These raw noodles are then cooked by steam for about two minutes.

Once steamed, the noodles are cut into equal portions and pressed into square moulds. At this point, they are fried in oil heated to roughly 150°C for between one and two minutes, which dries them out. The fried blocks are subsequently cooled by fans and checked for both weight and shape, and any that fail this inspection are presumably removed. In the last two stages, every block is sealed in a packet with a sachet of flavouring, and the boxes are transported by lorry to shops.`,
        notes: {
          ta: "Every stage is reported with its details, and the overview explains the purpose of the key stages (cooking then frying so the noodles last and cook quickly). The comment on failed blocks is clearly marked as an inference with 'presumably', so it does not misreport the diagram.",
          cc: "Clear progression with a wide range of linking ('The process starts with', 'then', 'Once steamed', 'At this point', 'subsequently', 'In the last two stages'). Each body paragraph matches a group named in the overview.",
          lr: "Flexible and precise: 'transforming three simple ingredients', 'fed between rollers', 'flatten it into a thin sheet', 'equal portions', 'dries them out', 'fail this inspection', 'transported by lorry'.",
          gra: "Wide, accurate range: a present participle clause ('transforming three simple ingredients'), 'so that' for purpose, reduced clauses ('Once steamed', 'oil heated to roughly 150°C'), relative clauses with 'which' and 'any that fail', and passives with adverbs. Error-free.",
        },
        study: {
          grammar: [
            ["Reduced time clause 'Once' + past participle", "Once steamed, the noodles are cut into equal portions", "Shorter than 'Once they have been steamed'."],
            ["'so that' for purpose", "so that they can be stored for a long time and prepared quickly at home", "Explains why a stage is done."],
            ["Reduced relative clause with a past participle", "they are fried in oil heated to roughly 150°C", "Shortens 'oil which is heated to'."],
          ],
          vocab: [
            ["linear", "going in one line from start to finish, not in a circle"],
            ["transforming", "changing completely"],
            ["subsequently", "after that"],
            ["presumably", "used when you think something is probably true"],
            ["inspection", "a careful check"],
          ],
          phrases: ["sealed packets ready for sale", "fed between rollers", "flatten it into a thin sheet", "transported by lorry"],
          sentences: ["The central part of the process involves cooking the noodles and then frying them, so that they can be stored for a long time and prepared quickly at home."],
        },
      },
    ],
  },
];
