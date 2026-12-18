/** Reading book, Chapter 8 exam practice: a full argument passage with 13 questions. */
import type { Block } from "../../types";
import { X } from "../../exam";

export const EXAM_8: Block[] = [
  {
    k: "panel",
    tone: "exam",
    title: "Exam practice",
    sub: "A full argument passage: 13 questions, 20 minutes",
    body: [
      { k: "p", text: "Yes/No/Not Given questions come with passages that argue, so this one argues. Before you answer, skim once and mark every place where the writer gives a personal view, and every place where the writer reports someone else's view (Chapter 6). Then answer in 20 minutes." },
      {
        k: "passage",
        id: "Passage 8.4",
        title: "The case for repair",
        sub: "Reading Passage 2",
        paras: [
          { label: "A", text: "A generation ago, a broken radio or a torn coat was a problem to be solved. Most towns had a shop that mended shoes, another that fixed televisions, and households kept a drawer of tools and spare buttons. Today, for many people in wealthy countries, a broken object is simply a reason to buy a new one. It is tempting to explain this change as a moral failure, the result of a careless, throwaway culture. I think that explanation is too easy. People stopped repairing things largely because repair stopped making economic sense, and if we want them to start again, it is the economics that must change." },
          { label: "B", text: "Consider the price of a new appliance. Over the past forty years, the cost of manufactured goods such as kettles, toasters and vacuum cleaners has fallen steadily compared with average wages, because production has moved to large factories with low labour costs. Repair, by contrast, is still done by hand, by a skilled person, usually in the country where the customer lives. When an hour of a technician's time costs as much as a new toaster, no reasonable person will pay for the repair. The repair shops did not disappear because people became lazy; they disappeared because their customers did the arithmetic." },
          { label: "C", text: "Manufacturers have made the arithmetic worse. Many products are now held together with glue rather than screws, so that they cannot be opened without being damaged. Spare parts are often unavailable, or are sold only to approved repairers at high prices. Some companies have gone further and designed software that stops a device from working when a part has been replaced by an independent repairer. Manufacturers defend these practices on the grounds of safety and quality, and in a few cases, such as batteries that can catch fire if they are badly fitted, the concern is genuine. In most cases, however, it is difficult to see these practices as anything other than a way of protecting the profits made from selling new products." },
          { label: "D", text: "The costs of this system do not appear on the price label. Electronic waste is now one of the fastest-growing kinds of rubbish in the world, and only a small share of it is collected and recycled properly. Much of the rest ends up in places where it is burned or broken apart by hand, exposing workers to toxic metals. Making a new device also has a cost that the buyer rarely thinks about: for a typical smartphone, most of the carbon emissions over its whole life come from manufacturing it, not from charging it. Every year that a phone stays in use is therefore a year in which a new one does not have to be made." },
          { label: "E", text: "Some governments have begun to act. In the European Union, rules introduced in recent years require manufacturers of certain appliances, such as washing machines and refrigerators, to make spare parts available for a fixed number of years and to supply repair information to independent repairers. Several states in the United States have passed similar laws. Supporters call these laws a right to repair. I welcome them, but I do not believe they will be enough on their own. A spare part that is available but costs half the price of a new machine will rarely be bought." },
          { label: "F", text: "What is needed, in my view, is a change in the relative prices of repair and replacement. One way to achieve this is through tax. Sweden, for example, has reduced the tax paid on repairs to bicycles, clothes and shoes, and allows people to claim back part of the cost of having large appliances repaired at home. Critics argue that such measures are too small to make a difference, and it is true that the early evidence of their effect is limited. But the principle is sound. If governments tax labour heavily and materials lightly, they should not be surprised when people choose materials over labour." },
          { label: "G", text: "There is also a role for ordinary citizens. Repair cafés, where volunteers help visitors to fix their own broken objects for free, have spread from the Netherlands to thousands of towns around the world. Their direct effect on the amount of waste is small. Their real value, I would argue, lies elsewhere: they show people that a broken object is not necessarily finished, and they keep alive skills that might otherwise be lost. A society that no longer knows how to repair things is a society that has no choice but to replace them." },
          { label: "H", text: "None of this means that every object should be kept for ever. Old appliances can use far more energy than new ones, and there is a point at which replacing a refrigerator is better for the environment than repairing it. The aim is not to make repair a duty, but to make it a real choice again: one that a sensible person, comparing the costs honestly, might often decide to make." },
        ],
      },
      {
        k: "exam",
        id: "Exam 8",
        title: "The case for repair",
        source: "Questions 14–26 are based on Reading Passage 8.4.",
        time: "20 minutes",
        groups: [
          {
            from: 14,
            to: 18,
            instr: X.ynng(2),
            items: [
              { q: "The decline of repair is mainly the result of people becoming careless about their possessions." },
              { q: "Manufacturers' safety concerns about repairs are never justified." },
              { q: "Most electronic waste is not recycled in a safe way." },
              { q: "Right-to-repair laws are likely to reduce the price of new appliances." },
              { q: "The effect of Sweden's tax changes has already been clearly proved." },
            ],
            answers: [
              "**NO** {{I think that explanation is too easy}}: the writer blames economics, not carelessness.",
              "**NO** {{in a few cases, such as batteries that can catch fire if they are badly fitted, the concern is genuine}}. Never contradicts in a few cases.",
              "**YES** {{only a small share of it is collected and recycled properly}}",
              "**NOT GIVEN** The writer discusses spare parts and repair information, but says nothing about the price of new appliances.",
              "**NO** {{it is true that the early evidence of their effect is limited}}",
            ],
          },
          {
            from: 19,
            to: 22,
            instr: X.mcq(),
            items: [
              { q: "According to paragraph B, repair shops closed because", opts: ["customers no longer had the skills to judge a repair.", "repair work became more expensive than new goods.", "technicians moved to work in large factories.", "people preferred the design of new products."] },
              { q: "What does the writer say about manufacturers in paragraph C?", opts: ["They have been forced to stop using software locks.", "They should sell spare parts only to approved repairers.", "Their main motive is probably commercial.", "They make products that are less safe than before."] },
              { q: "The writer mentions smartphones in paragraph D to show that", opts: ["phones are the largest part of electronic waste.", "charging a phone uses more energy than people think.", "keeping a device longer reduces its environmental cost.", "new phones are more efficient than old ones."] },
              { q: "What is the writer's main point about repair cafés?", opts: ["They have greatly reduced the amount of waste in many towns.", "Their most important effect is on attitudes and skills.", "They should receive financial support from governments.", "They work better in the Netherlands than elsewhere."] },
            ],
            answers: [
              "**B** {{When an hour of a technician's time costs as much as a new toaster, no reasonable person will pay for the repair}}. A is not mentioned; C mixes factories (production) with technicians (repair).",
              "**C** {{it is difficult to see these practices as anything other than a way of protecting the profits made from selling new products}}. Commercial = profits.",
              "**C** {{Every year that a phone stays in use is therefore a year in which a new one does not have to be made}}. B is the opposite: most emissions come from manufacturing, not charging.",
              "**B** {{they show people that a broken object is not necessarily finished, and they keep alive skills that might otherwise be lost}}. A is contradicted: {{Their direct effect on the amount of waste is small}}.",
            ],
          },
          {
            from: 23,
            to: 26,
            instr: X.bank("summary", "A–H"),
            notes: {
              title: "Making repair a real choice",
              lines: [
                "The writer believes that people will repair more only if repair becomes **23** __ compared with buying new goods. Laws that guarantee spare parts are a useful start, but a part that is **24** __ will rarely be bought. Tax is one solution, since many governments currently put a heavy tax on **25** __. Even so, the writer does not want repair to be a **26** __: some old machines should be replaced because they waste energy.",
              ],
            },
            box: { items: ["**A** materials", "**B** cheaper", "**C** duty", "**D** labour", "**E** expensive", "**F** safer", "**G** hobby", "**H** unavailable"] },
            items: [{ q: "23" }, { q: "24" }, { q: "25" }, { q: "26" }],
            answers: [
              "**B** (cheaper) {{a change in the relative prices of repair and replacement}}",
              "**E** (expensive) {{A spare part that is available but costs half the price of a new machine will rarely be bought}}. H is the trap: the part is available.",
              "**D** (labour) {{If governments tax labour heavily and materials lightly}}",
              "**C** (duty) {{The aim is not to make repair a duty}}",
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
            "Question 15 turns on one small word: never. The writer accepts some safety concerns, so a statement that says they are never justified contradicts the writer: No.",
            "Question 17 is Not Given because the writer has no view on new-appliance prices. Do not answer from what seems likely.",
            "Question 22: option A uses the topic of paragraph G (waste) but reverses the writer's claim. Read the sentence after the option's key word.",
            "Question 24: two words fit the grammar (expensive and unavailable). Only meaning decides: the writer's part is available.",
          ] },
        ],
      },
    ],
  },
];
