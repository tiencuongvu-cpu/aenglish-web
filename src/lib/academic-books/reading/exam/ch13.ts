/** Reading book, Chapter 13 exam practice: flow-chart, table and sentence completion, 13 questions. */
import type { Block } from "../../types";
import { X } from "../../exam";

export const EXAM_13: Block[] = [
  {
    k: "panel",
    tone: "exam",
    title: "Exam practice",
    sub: "A full Passage 1: 13 questions, 20 minutes",
    body: [
      { k: "p", text: "Three completion tasks on one passage, as in many real Passage 1s. Check the word limit for each task (they differ), predict the kind of word for every gap, and copy the words exactly: a wrong spelling or an extra word loses the mark." },
      {
        k: "passage",
        id: "Passage 13.4",
        title: "The blue that travelled the world",
        sub: "Reading Passage 1",
        paras: [
          { text: "Of all the colours used to dye cloth, none has a longer or more remarkable history than indigo. Fragments of cotton dyed with it, found in Peru, are about six thousand years old, and the dye was used in ancient Egypt, India, China and West Africa. For most of that time it came from plants, above all from a shrub called Indigofera tinctoria, which grows in hot climates and was cultivated on a large scale in India. The English word indigo itself comes from a Greek word meaning 'from India'. The dye was so valuable that traders sometimes called it blue gold." },
          { text: "What makes indigo unusual is that the colour does not exist in the plant. The leaves are green and contain only a colourless chemical. To produce the dye, workers first cut the plants and pack the leaves into large tanks of water, where they are left to soak and ferment for between ten and fifteen hours. During this time the colourless chemical is released into the water, which turns a yellowish green. The liquid is then drained into a second tank and beaten vigorously with paddles, or stirred by machines in later centuries, for two to three hours. This brings air into contact with the liquid, and as the chemical combines with oxygen it changes into insoluble blue particles. When the beating stops, these particles slowly sink to the bottom of the tank as a thick blue mud, known as the sediment. The water is removed, and the sediment is boiled to stop further fermentation, pressed and cut into small cakes, which are dried in the shade." },
          { text: "Dyeing cloth with indigo involves a second change. The blue powder will not dissolve in water, so dyers must first convert it back into its soluble form in a dye bath, traditionally by adding substances such as lime and fermenting fruit or bran. When a piece of cloth is lifted out of this bath, it is not blue but yellow-green. Only as it meets the air does it turn blue, often within a minute. To produce a deep colour, the cloth is dipped and aired many times; some traditional Japanese workshops dip cloth more than twenty times. Because the dye sits mostly on the surface of the fibres rather than inside them, indigo fades gradually with washing and wear, a quality that is now valued in denim." },
          { text: "For centuries, natural indigo was so valuable that it was called 'blue gold'. European demand rose sharply after sea routes to India opened in the sixteenth century, and later plantations were established in the Caribbean and in the southern colonies of North America, where the crop was grown by enslaved workers. In Bengal in the nineteenth century, British planters forced local farmers to grow indigo instead of rice, often at a loss, and in 1859 the farmers rose up and refused to plant it. The protest, now known as the Indigo Revolt, led to an official inquiry and is remembered as an early example of organised resistance to colonial rule. After the inquiry, indigo growing in Bengal declined steeply, and much of the crop moved to other regions." },
          { text: "The end of the trade came from a laboratory. In 1878 the German chemist Adolf von Baeyer succeeded in making indigo from other chemicals, although his method was too expensive to use in industry. After almost twenty years of further research, a German chemical company began selling synthetic indigo in 1897. It was chemically identical to the natural dye, purer and cheaper, and it could be produced in any quantity. Within about fifteen years the Indian indigo industry had largely collapsed. Today almost all the indigo used in the world is synthetic, much of it for the denim used in jeans, and the industry produces tens of thousands of tonnes every year." },
          { text: "Synthetic indigo has its own problems. Its production uses chemicals derived from oil, and the dyeing process can release large amounts of polluted water, particularly in countries where environmental rules are weak. These concerns have led to renewed interest in plant indigo, and small farms in India, Japan and Central America now supply designers and artists who want a natural product. Scientists are also exploring new methods, including the use of bacteria that can produce the dye without harmful chemicals. It is unlikely that any of these will soon replace synthetic indigo, but they suggest that the long story of this colour is not yet over." },
        ],
      },
      {
        k: "exam",
        id: "Exam 13",
        title: "The blue that travelled the world",
        source: "Questions 1–13 are based on Reading Passage 13.4.",
        time: "20 minutes",
        groups: [
          {
            from: 1,
            to: 5,
            instr: X.complete("flow-chart", "1"),
            notes: {
              title: "Making indigo dye from plants",
              lines: [
                "Leaves are packed into tanks of water and left to **1** __ for 10–15 hours",
                "↓",
                "The water becomes yellowish green",
                "↓",
                "The liquid is beaten so that **2** __ reaches it",
                "↓",
                "Blue particles form and sink, forming a **3** __",
                "↓",
                "This is **4** __ to stop fermentation, then pressed and cut into cakes",
                "↓",
                "The cakes are dried in the **5** __",
              ],
            },
            items: [{ q: "1" }, { q: "2" }, { q: "3" }, { q: "4" }, { q: "5" }],
            answers: [
              "**ferment** {{left to soak and ferment}}. Soak also fits the grammar, so either word is accepted.",
              "**air** {{This brings air into contact with the liquid}}. Oxygen also appears, but the step describes the beating, which brings air.",
              "**sediment** {{known as the sediment}}. Mud is also accepted.",
              "**boiled** {{the sediment is boiled to stop further fermentation}}",
              "**shade** {{dried in the shade}}",
            ],
          },
          {
            from: 6,
            to: 9,
            instr: X.complete("table", "2n"),
            notes: {
              title: "Indigo through history",
              lines: [
                "**6,000 years ago** · Peru · oldest known cloth dyed with indigo, made of **6** __",
                "**16th century** · Europe · demand rose after new **7** __ to India",
                "**1859** · Bengal · farmers refused to plant indigo: the **8** __",
                "**1897** · Germany · a chemical company began selling **9** __",
              ],
            },
            items: [{ q: "6" }, { q: "7" }, { q: "8" }, { q: "9" }],
            answers: [
              "**cotton** {{Fragments of cotton dyed with it}}",
              "**sea routes** {{after sea routes to India opened}}",
              "**Indigo Revolt** {{now known as the Indigo Revolt}}",
              "**synthetic indigo** {{began selling synthetic indigo in 1897}}",
            ],
          },
          {
            from: 10,
            to: 13,
            instr: X.complete("sentences", "2"),
            items: [
              { q: "Cloth taken out of an indigo dye bath is at first __ in colour." },
              { q: "Indigo fades over time because the dye stays on the __ of the fibres." },
              { q: "Von Baeyer's 1878 method was not used in industry because it was too __." },
              { q: "Some scientists hope to make indigo using __ rather than harmful chemicals." },
            ],
            answers: [
              "**yellow-green** {{it is not blue but yellow-green}}. A hyphenated word counts as one word.",
              "**surface** {{the dye sits mostly on the surface of the fibres}}",
              "**expensive** {{his method was too expensive to use in industry}}",
              "**bacteria** {{the use of bacteria that can produce the dye without harmful chemicals}}",
            ],
          },
        ],
      },
      {
        k: "panel",
        tone: "think",
        title: "After the test: where the marks went",
        body: [
          { k: "bullets", items: [
            "Flow-charts follow the passage in order, but not every sentence becomes a step. Read the arrows: the step after beating must be about what forms and sinks.",
            "Question 10: yellow-green is one hyphenated word, so it fits ONE or TWO WORDS. Copy the hyphen.",
            "Question 9: indigo alone is too vague for the table, which needs the new product. Synthetic indigo is two words, inside the limit.",
          ] },
        ],
      },
    ],
  },
];
