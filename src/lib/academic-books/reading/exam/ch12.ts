/** Reading book, Chapter 12 exam practice: multiple choice (one answer and two answers), 13 questions. */
import type { Block } from "../../types";
import { X } from "../../exam";

export const EXAM_12: Block[] = [
  {
    k: "panel",
    tone: "exam",
    title: "Exam practice",
    sub: "A full Passage 2: 13 questions, 20 minutes",
    body: [
      { k: "p", text: "Multiple-choice questions follow the order of the passage, except a final question about the whole text. Answer each question from the passage before you read the options (R-15). For Choose TWO letters, each correct letter scores one mark, in either order." },
      {
        k: "passage",
        id: "Passage 12.4",
        title: "The sound of a healthy reef",
        sub: "Reading Passage 2",
        paras: [
          { text: "Divers often describe the underwater world as silent, but a healthy coral reef is one of the noisiest places on Earth. Shrimps snap their claws with a sound like frying fat, fish grunt, croak and whistle to attract partners or defend territory, and sea urchins scrape at the rock as they feed. Together these sounds create a constant background noise that can be heard several kilometres away. For many years, this noise was regarded as of little scientific interest. Recent research suggests that it may be one of the reef's most important features." },
          { text: "The reason lies in the early life of reef fish. Most species lay their eggs in open water, and the young drift away from the reef for weeks, carried by currents. To survive, they must find a reef again, and experiments have shown that they use sound to do so. When researchers placed underwater speakers in open water and played recordings of reef noise, young fish gathered around the speakers in far larger numbers than around silent ones. Some species even appear able to tell the sounds of different kinds of reef apart, choosing the sound of the habitat in which they will live as adults." },
          { text: "This ability has become a cause for concern. Over the past few decades, rising sea temperatures have caused repeated episodes of coral bleaching, in which corals lose the algae that live inside them and provide most of their food. Bleached corals often die, and the animals that depend on them leave or disappear. Recordings made before and after severe bleaching show that damaged reefs are much quieter, and that the variety of sounds is reduced. A degraded reef therefore becomes harder for young fish to find, which may slow its recovery: fewer young fish arrive, so fewer adults are present to graze the seaweed that competes with new corals." },
          { text: "In 2019 a team of marine biologists tested whether this cycle could be reversed. On patches of dead coral in a damaged part of a reef, they built small piles of coral rubble and placed loudspeakers beside some of them that played the sounds of a healthy reef. Other patches had speakers that played nothing, and a third group had no speakers at all. Over six weeks, the patches with sound attracted twice as many young fish as the silent patches, and the number of species present was about fifty per cent higher. The fish that arrived included species that feed on seaweed, clean other fish of parasites, and dig in the sand, so the new communities included most of the roles found on a healthy reef." },
          { text: "The researchers were careful not to overstate their result. Sound, they pointed out, can bring fish to a damaged reef, but it cannot make the reef a good place to live. If the water remains too warm or too polluted, the fish that arrive will not survive or breed. The experiment also lasted only six weeks, and it is not known whether the communities it created will last once the speakers are removed. Some ecologists have raised another concern: that drawing young fish into poor habitat might act as a trap, attracting them away from healthier reefs nearby where they would have had a better chance of surviving. Some researchers also worry that loud speakers could disturb animals that were never the target of the work." },
          { text: "Despite these reservations, the method is being tested as part of wider programmes to restore damaged reefs. Its main attraction is cost. Underwater speakers are cheap compared with other restoration techniques, such as growing young corals in nurseries and attaching them to the reef by hand, and they can be moved easily from one site to another. Researchers see sound not as a replacement for these methods but as a way of making them more effective, by ensuring that newly planted corals are quickly surrounded by the fish that keep reefs healthy." },
          { text: "The work has also changed how scientists monitor reefs. Surveying a reef traditionally requires divers to count fish and corals, which is slow, expensive and possible only for short periods. A hydrophone, an underwater microphone, can record a reef continuously for months, and computer programs can now analyse the recordings to estimate how many animals are present. Listening, it seems, may become one of the simplest ways to check whether a reef is alive. Such monitoring is cheap, and it can continue through storms and at night, when divers cannot work." },
        ],
      },
      {
        k: "exam",
        id: "Exam 12",
        title: "The sound of a healthy reef",
        source: "Questions 14–26 are based on Reading Passage 12.4.",
        time: "20 minutes",
        groups: [
          {
            from: 14,
            to: 18,
            instr: X.mcq(),
            items: [
              { q: "What does the writer say about reef noise in the first paragraph?", opts: ["It is louder at night than during the day.", "It was once thought to be unimportant.", "It is mainly produced by shrimps.", "It can disturb divers working on the reef."] },
              { q: "The experiments with speakers in open water showed that young fish", opts: ["are attracted to the sound of a reef.", "can hear sounds from several kilometres away.", "avoid places with artificial noise.", "learn reef sounds from adult fish."] },
              { q: "According to the third paragraph, a quiet reef may recover slowly because", opts: ["bleached corals produce less food for fish.", "warm water prevents fish from breeding.", "there are not enough fish to control seaweed.", "seaweed makes the reef quieter still."] },
              { q: "In the 2019 experiment, the patches with sound", opts: ["contained only fish that feed on seaweed.", "were built from living coral.", "had more kinds of fish than the silent patches.", "attracted fish for a few days only."] },
              { q: "What is the writer's main purpose in the passage?", opts: ["to argue that sound should replace other methods of reef restoration", "to describe research into the role of sound on reefs and its possible uses", "to explain why coral bleaching has become more frequent", "to compare the cost of different ways of protecting reefs"] },
            ],
            answers: [
              "**B** {{this noise was regarded as of little scientific interest}}",
              "**A** {{young fish gathered around the speakers in far larger numbers than around silent ones}}. B is the noise's range, not what the fish experiment showed.",
              "**C** {{fewer adults are present to graze the seaweed that competes with new corals}}",
              "**C** {{the number of species present was about fifty per cent higher}}. A is wrong: only does not fit a list of three roles.",
              "**B** The passage moves from sound and young fish, to the experiment, its limits, its uses and monitoring. A is contradicted: {{not as a replacement for these methods}}.",
            ],
          },
          {
            from: 19,
            to: 20,
            instr: [...X.multi("TWO", "A–E"), "Which **TWO** concerns about the 2019 experiment are mentioned in the passage?"],
            items: [{ q: "", span: 2, opts: ["The speakers may harm the hearing of fish.", "The new fish communities may not last.", "Fish may be drawn away from better habitats.", "The speakers are too expensive to use widely.", "The species that arrived were not typical of reefs."] }],
            answers: [
              "**B** {{it is not known whether the communities it created will last once the speakers are removed}} (B and C in either order)",
              "**C** {{attracting them away from healthier reefs nearby}}",
            ],
          },
          {
            from: 21,
            to: 22,
            instr: [...X.multi("TWO", "A–E"), "Which **TWO** advantages of using speakers are mentioned by the writer?"],
            items: [{ q: "", span: 2, opts: ["They are inexpensive.", "They can be relocated without difficulty.", "They help corals to grow faster.", "They reduce the need for divers.", "They can be used in polluted water."] }],
            answers: [
              "**A** {{Underwater speakers are cheap}} (A and B in either order)",
              "**B** {{they can be moved easily from one site to another}}. D belongs to hydrophones, which record, not to speakers.",
            ],
          },
          {
            from: 23,
            to: 26,
            instr: X.short("2"),
            items: [
              { q: "What do corals lose during bleaching?" },
              { q: "In the 2019 experiment, on what kind of coral were the piles of rubble built?" },
              { q: "Where are young corals grown before they are attached to a reef by hand?" },
              { q: "What device can record a reef for months at a time?" },
            ],
            answers: [
              "**(the) algae** {{corals lose the algae that live inside them}}",
              "**dead coral** {{On patches of dead coral}}",
              "**(in) nurseries** {{growing young corals in nurseries and attaching them to the reef by hand}}",
              "**(a) hydrophone** {{A hydrophone, an underwater microphone, can record a reef continuously for months}}",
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
            "Question 15, option B, is true about reef noise but is not what the experiment showed. Right information in the wrong place is the most common multiple-choice trap.",
            "Questions 21–22, option D, belongs to hydrophones in the last paragraph, not to speakers. Check that each option describes the thing the question asks about.",
            "Question 18 is about the whole passage. A purpose that the writer explicitly rejects (sound as a replacement) cannot be the main purpose.",
          ] },
        ],
      },
    ],
  },
];
