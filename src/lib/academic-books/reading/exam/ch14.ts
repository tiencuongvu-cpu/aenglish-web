/** Reading book, Chapter 14 exam practice: diagram labelling and short answers, 13 questions. */
import type { Block } from "../../types";
import { X } from "../../exam";

const WINDCATCHER = `<svg viewBox="0 0 600 360" xmlns="http://www.w3.org/2000/svg" font-family="inherit" font-size="13" role="img" aria-label="Cross-section of a windcatcher above a house">
<defs><marker id="wa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#3a3a4a"/></marker></defs>
<rect x="0" y="0" width="600" height="360" fill="#fff"/>
<line x1="0" y1="300" x2="600" y2="300" stroke="#3a3a4a" stroke-width="2"/>
<rect x="250" y="40" width="70" height="140" fill="#f3efe6" stroke="#3a3a4a" stroke-width="2"/>
<line x1="285" y1="60" x2="285" y2="180" stroke="#3a3a4a" stroke-width="1.5" stroke-dasharray="4 3"/>
<rect x="250" y="52" width="10" height="34" fill="#fff" stroke="#3a3a4a"/>
<rect x="310" y="52" width="10" height="34" fill="#fff" stroke="#3a3a4a"/>
<rect x="150" y="180" width="300" height="120" fill="#f8f6f1" stroke="#3a3a4a" stroke-width="2"/>
<rect x="200" y="262" width="90" height="12" fill="#cfe3f0" stroke="#3a3a4a"/>
<rect x="420" y="200" width="30" height="34" fill="#fff" stroke="#3a3a4a"/>
<path d="M190 330 H470" stroke="#7fb2d6" stroke-width="10"/>
<path d="M245 300 V325" stroke="#7fb2d6" stroke-width="5"/>
<path d="M150 69 H240" stroke="#3a3a4a" stroke-width="2.5" marker-end="url(#wa)"/>
<text x="150" y="60">wind</text>
<path d="M268 95 V250" stroke="#3a3a4a" stroke-width="2" marker-end="url(#wa)"/>
<path d="M300 250 C 360 250 390 215 445 215" stroke="#c0532d" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#wa)"/>
<path d="M455 217 H520" stroke="#c0532d" stroke-width="2" marker-end="url(#wa)"/>
<text x="345" y="60" font-weight="700">1 ________</text><path d="M342 62 L322 66" stroke="#3a3a4a"/>
<text x="345" y="140" font-weight="700">2 ________</text><path d="M342 136 L322 130" stroke="#3a3a4a"/>
<text x="40" y="262" font-weight="700">3 ________</text><path d="M135 258 L198 266" stroke="#3a3a4a"/>
<text x="40" y="350" font-weight="700">4 ________</text><path d="M135 346 L188 332" stroke="#3a3a4a"/>
<text x="470" y="200" font-weight="700">5 ________</text>
<text x="470" y="240" fill="#c0532d">warm air out</text>
<text x="330" y="292" fill="#555">living room</text>
</svg>`;

export const EXAM_14: Block[] = [
  {
    k: "panel",
    tone: "exam",
    title: "Exam practice",
    sub: "A full Passage 1: 13 questions, 20 minutes",
    body: [
      { k: "p", text: "In the test, a diagram task usually covers one or two paragraphs that describe how something is built or how it works. Find that part of the passage first, then follow the description and the drawing together, as R-20 shows." },
      {
        k: "passage",
        id: "Passage 14.4",
        title: "Catching the wind",
        sub: "Reading Passage 1",
        paras: [
          { text: "Long before electric air conditioning, people living in the hot, dry regions of the Middle East found a way to cool their homes using nothing but the wind. In cities such as Yazd, in central Iran, the skyline is still dominated by tall rectangular towers rising above the roofs. These are windcatchers, known in Persian as badgir, and some of the oldest surviving examples are several hundred years old. Similar structures are found from Egypt to Pakistan and along the southern coast of the Arabian Gulf, where they were once a common feature of merchants' houses. The towers vary a great deal in size and shape. Some rise only a few metres above the roof, while the tallest, in the garden of a historic house in Yazd, is more than thirty metres high. Square towers are the most common, but six-sided and eight-sided towers can be found in some districts." },
          { text: "A windcatcher works by changing the movement of air. At the top of the tower are tall, narrow openings called vents. In the simplest design, the vents face the direction of the prevailing wind, the wind that blows most often in that place. Air entering the vents has nowhere to go except downwards, so it is forced into a vertical passage, the shaft, which carries it down into the room below. In more complex towers, the shaft is divided by internal walls into several channels, so that air can enter on one side while it leaves on another, whatever the direction of the wind." },
          { text: "The air arriving in the room is not only moving but also cooler. In many traditional houses, the shaft ends just above a shallow pool in the floor of the main room. As the air passes over the water, some of the water evaporates, and evaporation takes heat from the surrounding air. In the most sophisticated systems, the pool is fed by a qanat, an underground canal that brings water from the mountains, often many kilometres away. Because the qanat runs deep below the surface, its water stays cool even in summer, and the air above it is cooled further still. The pool also had a social role. In summer the room above it was often where the family gathered in the afternoon, and on the hottest nights some households slept there." },
          { text: "Moving air must also be able to leave the building. Warm air in the room, which is lighter than cool air, rises and escapes through windows placed high in the walls or through an opening onto a central courtyard. This creates a continuous flow: cool air arrives from the tower while warm air leaves on the other side of the room. Even on days with little wind, a tower can keep air moving, because the sun heats the side of the tower facing it, warming the air inside so that it rises and draws air up out of the house." },
          { text: "Measurements in traditional houses show that this system can make a room as much as ten degrees cooler than the air outside, although the effect depends greatly on the weather and on the design of the building. Windcatchers work best in dry climates, where evaporation is rapid. In humid regions, the air already holds a great deal of water and evaporation is slow, so the cooling effect is much smaller. The shape of the vents matters too. Towers with vents on all four sides perform well where the wind changes direction often, while towers that open on one side only are more effective where it almost always blows from the same direction." },
          { text: "During the twentieth century, many windcatchers were blocked up or demolished as electric air conditioning became widespread, and the skills needed to build them began to disappear. Recently, however, architects have returned to the idea. Buildings that use passive cooling, which needs no power, can cut energy use sharply in hot countries, where air conditioning may account for half of all the electricity used in summer. Modern versions, made from metal or plastic rather than mud brick, have been fitted to schools, offices and even a supermarket in the United Kingdom, where they provide fresh air without the noise of fans. Researchers are also testing designs that combine the old principle with new technology, such as fine water sprays at the top of the shaft, or panels that store heat during the day and release it at night." },
        ],
      },
      {
        k: "exam",
        id: "Exam 14",
        title: "Catching the wind",
        source: "Questions 1–13 are based on Reading Passage 14.4.",
        time: "20 minutes",
        groups: [
          {
            from: 1,
            to: 5,
            instr: X.label("diagram", "1"),
            figure: { svg: WINDCATCHER, caption: "How a traditional windcatcher cools a house" },
            items: [{ q: "openings at the top of the tower" }, { q: "the passage that carries air down" }, { q: "where the air is cooled by evaporation" }, { q: "the underground water supply" }, { q: "where warm air leaves the room" }],
            answers: [
              "**vents** {{At the top of the tower are tall, narrow openings called vents}}",
              "**shaft** {{a vertical passage, the shaft, which carries it down into the room below}}",
              "**pool** {{the shaft ends just above a shallow pool in the floor of the main room}}",
              "**qanat** {{a qanat, an underground canal that brings water from the mountains}}. Canal is also accepted.",
              "**windows** {{escapes through windows placed high in the walls}}",
            ],
          },
          {
            from: 6,
            to: 9,
            instr: X.short("3"),
            items: [
              { q: "What is the Persian name for a windcatcher?" },
              { q: "What divides the shaft of a more complex tower into channels?" },
              { q: "Where does the water in a qanat come from?" },
              { q: "What heats the tower on days with little wind?" },
            ],
            answers: [
              "**badgir** {{known in Persian as badgir}}",
              "**internal walls** {{divided by internal walls into several channels}}",
              "**(the) mountains** {{brings water from the mountains}}",
              "**the sun** {{the sun heats the side of the tower facing it}}",
            ],
          },
          {
            from: 10,
            to: 13,
            instr: X.tfng(1),
            items: [
              { q: "Windcatchers were once found mainly in the homes of poor families." },
              { q: "A windcatcher always makes a room ten degrees cooler than the outside air." },
              { q: "Windcatchers are less effective in places where the air is damp." },
              { q: "The windcatchers on the supermarket in the United Kingdom are made of metal." },
            ],
            answers: [
              "**FALSE** {{where they were once a common feature of merchants' houses}}",
              "**FALSE** {{as much as ten degrees cooler}} … {{the effect depends greatly on the weather}}: as much as is a maximum, not always.",
              "**TRUE** {{In humid regions}} … {{the cooling effect is much smaller}}: humid = damp.",
              "**NOT GIVEN** Modern versions are {{made from metal or plastic}}; the passage does not say which material the supermarket used.",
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
            "Diagram answers are nouns, and the passage usually introduces them with called, known as or a comma: openings called vents, the shaft, a qanat.",
            "Question 2 asks for the shaft, not the channels. The shaft is the whole passage; channels appear only in complex towers.",
            "Question 11 is a qualifier trap from Chapter 5: as much as gives a maximum, so always contradicts it.",
          ] },
        ],
      },
    ],
  },
];
