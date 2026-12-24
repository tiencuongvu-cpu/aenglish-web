/** Reading book, Chapter 9 exam practice: matching headings on a full passage, 13 questions. */
import type { Block } from "../../types";
import { X } from "../../exam";

export const EXAM_9: Block[] = [
  {
    k: "panel",
    tone: "exam",
    title: "Exam practice",
    sub: "A full Passage 1: 13 questions, 20 minutes",
    body: [
      { k: "p", text: "In the test, a headings task usually comes first, before the passage itself. Follow the method from R-11: read the headings, skim each paragraph and say its main idea in a few words, then match. Two headings are not used." },
      {
        k: "passage",
        id: "Passage 9.4",
        title: "Keepers of the light",
        sub: "Reading Passage 1",
        paras: [
          { label: "A", text: "For more than two thousand years, sailors approaching a dangerous coast at night have looked for a light. The earliest lighthouses were simply fires burning on hilltops or towers, and the most famous of them, the Pharos of Alexandria, was said to be visible from many kilometres out at sea. Yet for most of history such lights were rare. Until the eighteenth century, the majority of the world's coasts were completely dark, and ships that could not reach harbour before nightfall often waited offshore until morning rather than risk the rocks. Some ports lit fires on nearby hills, but these were easily mistaken for the lights of a town, and in wet weather they often went out altogether." },
          { label: "B", text: "The great age of lighthouse building began in the late eighteenth and nineteenth centuries, driven by the rapid growth of trade. As more and heavier ships crossed the oceans, the cost of shipwrecks in lives and cargo rose sharply, and governments and merchants agreed to share the cost of lighting the coasts. In Britain, ships paid a small fee, known as light dues, each time they entered a port, and the money was used to build and run lighthouses. Hundreds were constructed in this period, many on isolated rocks that could only be reached in calm weather." },
          { label: "C", text: "Building on such sites was an extraordinary engineering challenge. Workers could often land on a rock for only a few hours at low tide, and storms regularly destroyed what they had built. The engineer John Smeaton, who rebuilt a lighthouse on a reef off the south-west coast of England in the 1750s, solved part of the problem by cutting the stones so that they locked into each other like the pieces of a puzzle, and by using a type of lime mortar that set under water. His tower stood for more than 120 years and was finally replaced only because the rock beneath it, not the tower itself, had begun to wear away. Smeaton also tested different kinds of lime mortar until he found one that would set hard even under seawater, an idea that was later taken up by the cement industry." },
          { label: "D", text: "The light itself changed just as dramatically. Early lighthouses burned wood, coal or candles, which produced smoky, weak light. In 1822 the French physicist Augustin Fresnel designed a lens made of many rings of glass prisms, which gathered the light from a single lamp and focused it into a powerful horizontal beam. A Fresnel lens could make a lamp visible at a distance of more than thirty kilometres, and it was soon adopted around the world. Lighthouses also began to flash in distinct patterns, so that a sailor who counted the flashes could tell exactly which lighthouse he was looking at." },
          { label: "E", text: "Behind every light were the keepers who tended it. Their work was repetitive and exacting: the lamp had to be lit at sunset, the wick trimmed and the fuel refilled through the night, and the lens polished every morning so that no salt or soot reduced its power. On remote rock stations, keepers spent weeks at a time with only two or three colleagues, cut off from their families. Records kept by lighthouse authorities show that boredom and isolation were constant complaints, but they also show remarkable loyalty: many keepers stayed in the service for thirty years or more, and the job was often passed from father to son." },
          { label: "F", text: "In the twentieth century, the need for keepers gradually disappeared. Electric lamps that switched on and off automatically replaced oil, and from the 1960s onwards lighthouses were connected to central control rooms that could check them from a distance. One by one, the keepers left. Britain's last staffed lighthouse was automated in 1998, and most other countries followed a similar timetable. Today satellite navigation tells a ship's crew their position to within a few metres, and some sailors ask whether lighthouses are needed at all." },
          { label: "G", text: "Lighthouse authorities argue that they are. Electronic systems can fail, and a light remains a simple, reliable check that every sailor understands. Many lights have nevertheless been switched off or reduced in power, and hundreds of lighthouse buildings have been sold. Some have become museums, holiday homes or hotels, and in several countries volunteers now care for towers that would otherwise fall into ruin. For the communities beside them, lighthouses have become something they never were for the sailors who first relied on them: symbols of local history, and reasons for tourists to visit." },
        ],
      },
      {
        k: "exam",
        id: "Exam 9",
        title: "Keepers of the light",
        source: "Questions 1–13 are based on Reading Passage 9.4.",
        time: "20 minutes",
        groups: [
          {
            from: 1,
            to: 7,
            instr: X.headings(1, "A", "G", "i–ix"),
            box: {
              title: "List of headings",
              items: [
                "**i** A new role for old buildings",
                "**ii** Paying for a network of lights",
                "**iii** A life of routine and separation",
                "**iv** The danger of storms to modern ships",
                "**v** How technology removed a profession",
                "**vi** Seas without signals",
                "**vii** A stronger and more recognisable light",
                "**viii** Overcoming a difficult location",
                "**ix** The world's tallest lighthouses",
              ],
            },
            items: [{ q: "Paragraph **A**" }, { q: "Paragraph **B**" }, { q: "Paragraph **C**" }, { q: "Paragraph **D**" }, { q: "Paragraph **E**" }, { q: "Paragraph **F**" }, { q: "Paragraph **G**" }],
            answers: [
              "**vi** {{the majority of the world's coasts were completely dark}}. The Pharos is an example, not the main idea.",
              "**ii** {{governments and merchants agreed to share the cost of lighting the coasts}}",
              "**viii** {{Building on such sites was an extraordinary engineering challenge}}",
              "**vii** {{a powerful horizontal beam}} (stronger) and {{flash in distinct patterns}} (more recognisable). The heading needs both halves of the paragraph.",
              "**iii** {{Their work was repetitive and exacting}} … {{cut off from their families}}",
              "**v** {{the need for keepers gradually disappeared}}",
              "**i** {{Some have become museums, holiday homes or hotels}}. The paragraph's first sentences defend lighthouses, but the paragraph is mostly about what the buildings are now used for.",
            ],
          },
          {
            from: 8,
            to: 13,
            instr: X.complete("sentences", "2n"),
            items: [
              { q: "In Britain, the money for lighthouses came from __ charged to ships arriving in port." },
              { q: "Smeaton's stones were shaped so that they fitted together like __." },
              { q: "Smeaton's tower was replaced because of damage to __." },
              { q: "Fresnel's lens could be seen from more than __ away." },
              { q: "Every morning, the keepers had to clean the __." },
              { q: "In Britain, the final lighthouse with keepers lost them in __." },
            ],
            answers: [
              "**light dues** {{a small fee, known as light dues}}",
              "**(a) puzzle** {{like the pieces of a puzzle}}. Pieces of a puzzle is three words.",
              "**the rock** {{because the rock beneath it, not the tower itself, had begun to wear away}}",
              "**thirty kilometres / 30 kilometres** {{at a distance of more than thirty kilometres}}",
              "**lens** {{the lens polished every morning}}",
              "**1998** {{Britain's last staffed lighthouse was automated in 1998}}",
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
            "Heading ix is a word trap for paragraph A (the famous Pharos), and heading iv is a word trap for paragraph C (storms). Each picks up one detail, not the paragraph.",
            "Paragraph G starts with an argument for lighthouses, then turns. The main idea is often after the turn: test the heading against the whole paragraph.",
            "Question 9: the sentence already contains like, so the gap needs only (a) puzzle. Copying pieces of a puzzle breaks the two-word limit.",
          ] },
        ],
      },
    ],
  },
];
