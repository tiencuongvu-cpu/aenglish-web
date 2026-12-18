/** Reading book, Chapter 7 exam practice: a full passage with 13 questions in the real test format. */
import type { Block } from "../../types";
import { X } from "../../exam";

export const EXAM_7: Block[] = [
  {
    k: "panel",
    tone: "exam",
    title: "Exam practice",
    sub: "A full Passage 1: 13 questions, 20 minutes",
    body: [
      { k: "p", text: "This is a whole passage of the real length (about 800 words) with the mix of questions you meet in the test: True/False/Not Given first, then note completion. Time yourself: 20 minutes, no dictionary. Use the five steps from R-08 on every statement, then check your answers and the evidence in the key." },
      {
        k: "passage",
        id: "Passage 7.4",
        title: "From grasshopper to swarm",
        sub: "Reading Passage 1",
        paras: [
          { text: "For most of its life, the desert locust is an unremarkable insect. It lives alone in the dry lands that stretch from West Africa to India, avoids other locusts and is coloured a dull green or brown that hides it among desert plants. In this solitary phase it behaves much like any other grasshopper. Yet under certain conditions the same species can change its appearance, its behaviour and even the shape of its body, and join swarms that contain hundreds of millions of insects and travel more than a hundred kilometres in a day." },
          { text: "The trigger for this change is crowding. After a long dry period, heavy rain allows desert plants to grow over a wide area, and locusts breed rapidly. When the vegetation then begins to dry out, the insects are forced together in the few places where green plants remain. Laboratory studies have shown that repeated touching of the hind legs, which happens constantly in a crowd, is enough to begin the change. Within a few hours, locusts that were avoiding one another start to be attracted to each other. Researchers have linked this sudden shift to a rise in serotonin, a chemical that also carries signals in the human brain." },
          { text: "The young locusts that hatch in these crowded conditions look very different from their solitary parents. Instead of green, they are bright yellow and black, colours that warn birds and other predators that they may taste unpleasant, since crowded locusts eat plants that are poisonous to many animals. They also march together in bands across the ground before their wings are fully grown. Once they become adults, the bands take to the air as swarms." },
          { text: "A single swarm can cover several hundred square kilometres, and each square kilometre may hold between 40 and 80 million insects. Because an adult locust eats roughly its own weight in fresh food every day, a swarm of this size can consume as much food in a day as several million people. Farmers in affected regions can lose an entire season's harvest in a few hours, and the damage is not limited to crops: pasture for cattle, goats and camels is eaten too." },
          { text: "For centuries, communities had little defence other than to beat drums, light fires or dig trenches to trap marching bands. Modern control relies mainly on chemical sprays applied from vehicles or aircraft, but spraying a swarm once it has formed is expensive and often too late to prevent serious losses. For this reason, the international effort against locusts now concentrates on early warning: finding and treating the first groups of crowded locusts before they can form swarms." },
          { text: "This work is coordinated by the Food and Agriculture Organization of the United Nations, which has run a desert locust information service since the 1970s. Survey teams in more than twenty countries record the locusts they find, together with rainfall and the state of the vegetation, and send their observations to a central office in Rome. There, forecasters combine the reports with satellite images that show where the ground is green and where rain is likely to fall. Every month the service publishes a bulletin describing the current situation and predicting where outbreaks may develop over the next six weeks." },
          { text: "Technology has made surveys much faster. Until the early 2000s, survey teams wrote their observations on paper and sent them by radio, so the central office often received them days or weeks later. Today teams enter their data into hand-held devices that send it by satellite as soon as it is recorded. More recently, some countries have begun testing drones to search areas that are difficult to reach by road, although these are not yet used on a large scale." },
          { text: "The system does not always succeed. In 2019 and 2020, unusually heavy rain linked to cyclones in the Arabian Sea allowed locusts to breed for several generations in remote desert areas where surveys were difficult. Swarms then spread into East Africa, where Kenya experienced its worst locust invasion in seventy years. Even so, experts argue that the response showed how much the warning system had improved: governments were alerted months in advance, control operations treated more than two million hectares, and the losses, though severe, were far smaller than those of earlier plagues." },
          { text: "Scientists are now looking for ways to make control less damaging to the environment. Chemical sprays can harm bees, birds and the people who apply them, so researchers have developed a treatment based on a fungus that infects locusts but leaves other insects unharmed. It works more slowly than chemicals, taking up to two weeks to kill the insects, which makes it most useful against young locusts in the early stages of an outbreak. Others are studying the chemical signals locusts use to find each other, in the hope that one day it might be possible to stop crowded locusts from changing phase at all." },
        ],
      },
      {
        k: "exam",
        id: "Exam 7",
        title: "From grasshopper to swarm",
        source: "Questions 1–13 are based on Reading Passage 7.4.",
        time: "20 minutes",
        groups: [
          {
            from: 1,
            to: 7,
            instr: X.tfng(1),
            items: [
              { q: "In its solitary phase, the desert locust is difficult for predators to see." },
              { q: "Locusts begin to change phase when they are touched on the hind legs again and again." },
              { q: "Serotonin was first identified in studies of locusts." },
              { q: "The bright colours of crowded locusts help them to find each other." },
              { q: "Young locusts can move as a group before they are able to fly." },
              { q: "Locust swarms damage food for animals as well as food for people." },
              { q: "Spraying a swarm from an aircraft is cheaper than spraying it from a vehicle." },
            ],
            answers: [
              "**TRUE** {{coloured a dull green or brown that hides it among desert plants}}: hides it = difficult to see.",
              "**TRUE** {{repeated touching of the hind legs, which happens constantly in a crowd, is enough to begin the change}}.",
              "**NOT GIVEN** The passage says serotonin {{also carries signals in the human brain}}, but not where it was first identified.",
              "**FALSE** The colours {{warn birds and other predators}}; crowding, not colour, brings locusts together.",
              "**TRUE** {{march together in bands across the ground before their wings are fully grown}}.",
              "**TRUE** {{pasture for cattle, goats and camels is eaten too}}.",
              "**NOT GIVEN** Sprays are {{applied from vehicles or aircraft}}, and spraying is {{expensive}}, but the two costs are never compared.",
            ],
          },
          {
            from: 8,
            to: 13,
            instr: X.complete("notes", "1"),
            notes: {
              title: "The desert locust information service",
              lines: [
                "**Organisation:** run by the FAO, with a central office in **8** __",
                "**Survey teams** record locusts, rainfall and the condition of the **9** __",
                "**Forecasters** add **10** __ images of green ground and likely rain",
                "**Output:** a bulletin every **11** __, with a forecast for six weeks",
                "**Since the early 2000s:** data entered into hand-held **12** __ and sent at once",
                "**New method being tested:** **13** __ for areas without roads",
              ],
            },
            items: [{ q: "8" }, { q: "9" }, { q: "10" }, { q: "11" }, { q: "12" }, { q: "13" }],
            answers: [
              "**Rome** {{send their observations to a central office in Rome}}",
              "**vegetation** {{together with rainfall and the state of the vegetation}}: condition = state.",
              "**satellite** {{satellite images that show where the ground is green}}",
              "**month** {{Every month the service publishes a bulletin}}",
              "**devices** {{teams enter their data into hand-held devices}}",
              "**drones** {{some countries have begun testing drones to search areas that are difficult to reach by road}}",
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
            "Question 3 is the classic background-knowledge trap. You may know about serotonin from biology, but the passage says nothing about its discovery: Not Given.",
            "Question 4 is False, not Not Given: the passage gives the purpose of the colours (warning predators), which contradicts the statement's purpose.",
            "Question 7 compares two methods the passage names but never compares. A comparison the passage does not make is Not Given.",
            "Question 11: the answer must be a word from the passage, in the form the passage uses. Every month fits the note exactly; monthly is not in the passage and is marked wrong.",
          ] },
        ],
      },
    ],
  },
];
