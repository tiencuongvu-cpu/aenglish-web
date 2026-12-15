/** Listening book, Chapter 10: Maps, plans and diagrams. */
import type { LangChapterBody } from "../types";

export const MAPS: LangChapterBody = {
  kicker: "Part C · Question types",
  intro: [
    "Map and plan questions ask you to follow directions and match places to letters on a picture. Diagram questions ask you to label the parts of a machine or the stages of a process. Both test the language of position and movement, and both are much easier if you find your starting point before the recording begins.",
    "In the printed book the maps are shown as grids; the online version shows the same layout. In the real test the picture is a drawing, but the language is exactly the same.",
  ],
  covers: [
    "Finding the starting point and the direction you are facing.",
    "Language of position: opposite, next to, between, in the corner, beyond.",
    "Language of movement: go past, turn left, take the path, follow the wall.",
    "Labelling a diagram: parts, functions and the order of a process.",
  ],
  units: [
    {
      code: "L-16",
      title: "Map and plan labelling",
      kicker: "Maps and plans · Listening",
      topic: "Question types",
      blocks: [
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            { k: "p", text: "Before the recording, find **the starting point** (usually the entrance or You are here), decide which way is north or up, and notice the features that are already named: these are the landmarks the speaker will use. Each answer is then a short journey: from a named place, which way, how far." },
            {
              k: "table",
              head: ["Position", "Movement", "Distance and order"],
              rows: [
                ["opposite, facing, across from", "go straight ahead, carry on", "just past, beyond, a little further"],
                ["next to, beside, alongside", "turn left / right, take the first left", "halfway along, at the end of"],
                ["between A and B", "go through, cross over", "the first / second building on your left"],
                ["in the corner, at the far end", "follow the path round", "before you reach, just after"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Worked example",
          body: [
            { k: "p", text: "Plan of a science park. North is at the top. The **entrance** is in the middle of the south side." },
            {
              k: "table",
              head: ["West", "Centre", "East"],
              rows: [
                ["A", "Lake", "B"],
                ["C", "Main Building", "D"],
                ["E", "F", "G"],
                ["Car park", "Entrance", "Bus stop"],
              ],
            },
            {
              k: "script",
              id: "Recording 10.1",
              audio: "/academic-listening/rec-10-1.mp3",
              title: "Finding your way around the science park",
              sub: "Part 2 · a site guide",
              lines: [
                { who: "Guide", text: "As you come through the entrance, straight ahead of you is the reception building, just before you reach the main building." },
                { who: "Guide", text: "If you turn right at reception and walk towards the bus stop, the first building you come to, in the south-east corner, is the energy lab." },
                { who: "Guide", text: "The café is on the west side of the main building, so it's on your left as you walk north towards the lake." },
                { who: "Guide", text: "Finally, the visitor centre is on the far side of the lake, in the north-east corner of the park, overlooking the water." },
              ],
            },
            {
              k: "table",
              head: ["Place", "Letter", "How you know"],
              rows: [
                ["Reception", "F", "straight ahead from the entrance, before the main building"],
                ["Energy lab", "G", "turn right towards the bus stop; south-east corner"],
                ["Café", "C", "west side of the main building; on your left walking north"],
                ["Visitor centre", "B", "far side of the lake, north-east corner"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Band 9 listeners move their pencil on the map as the speaker moves. They do not try to remember the directions and solve them afterwards. If you lose your place, go back to the last named landmark (the lake, the bus stop) and start again from there." },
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
                ["Confusing left and right after a turn.", "Turning the map in your mind, or your pencil on the page.", "Left is the speaker's left as they walk."],
                ["Ignoring the starting point.", "Finding the entrance before the recording.", "Every direction starts from somewhere."],
                ["Reading north as the direction you are facing.", "Checking the compass on the map.", "Maps are not always drawn with north at the top."],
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
              id: "Recording 10.2",
              audio: "/academic-listening/rec-10-2.mp3",
              title: "The science park: more places",
              sub: "Part 2 · the same guide",
              lines: [
                { who: "Guide", text: "Two more places you'll need. The library is directly opposite the café, on the other side of the main building." },
                { who: "Guide", text: "And the first aid room is in the south-west corner, next to the car park." },
                { who: "Guide", text: "The meeting rooms used to be next to the energy lab, but they've moved to the north-west corner, beside the lake, directly north of the café." },
              ],
            },
            {
              k: "exercise",
              id: "10.1",
              title: "Label the plan",
              instr: "Use the plan in the worked example and Recording 10.2. Write the correct letter, A to G.",
              items: ["Library", "First aid room", "Meeting rooms"],
              answers: [
                "D ({{directly opposite the café, on the other side of the main building}}; the café is C, so the library is on the east side)",
                "E ({{in the south-west corner, next to the car park}})",
                "A ({{directly north of the café}}, in the north-west corner; next to the energy lab is where they {{used to be}})",
              ],
            },
          ],
        },
      ],
    },
    {
      code: "L-17",
      title: "Diagram and process labelling",
      kicker: "Diagrams · Listening",
      topic: "Question types",
      blocks: [
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            { k: "p", text: "A diagram shows a machine, a structure or a process with some parts labelled and some numbered. The speaker describes it in a logical order: from top to bottom, from the outside in, or from the first stage to the last. The answers are usually nouns (the names of parts or materials) and are often spelled out if they are technical." },
            { k: "p", text: "Before you listen, follow the arrows or lines on the diagram and say to yourself what each labelled part probably does. The speaker will describe parts by what they do, and that is your clue to which one is being named." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Worked example",
          body: [
            {
              k: "script",
              id: "Recording 10.3",
              audio: "/academic-listening/rec-10-3.mp3",
              title: "A solar water heater",
              sub: "Part 4 style · a lecture",
              lines: [
                { who: "Lecturer", text: "The heater has four main parts. On the roof is the collector, a flat panel of black tubes that absorbs heat from the sun." },
                { who: "Lecturer", text: "Cold water enters the system at the bottom of the storage tank, which is placed above the collector." },
                { who: "Lecturer", text: "From the bottom of the tank, the cold water flows down to the collector, where it is heated. As it warms, it becomes lighter and rises through a pipe back into the top of the tank. No pump is needed: this natural movement is called the thermosiphon effect." },
                { who: "Lecturer", text: "Hot water is drawn off from the top of the tank. Finally, the tank is wrapped in a layer of insulation, usually foam, to keep the water warm overnight." },
              ],
            },
            {
              k: "table",
              head: ["Label", "Answer", "Clue"],
              rows: [
                ["1 the panel that absorbs heat", "collector", "On the roof is the collector"],
                ["2 where cold water enters", "(bottom of the) tank", "enters … at the bottom of the storage tank"],
                ["3 the movement of warm water", "thermosiphon (effect)", "this natural movement is called"],
                ["4 the layer around the tank", "insulation / foam", "wrapped in a layer of insulation"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Technical words like thermosiphon worry students, but the recording always defines them, usually with called, known as or which is. A Band 9 listener expects the definition and writes the new word as it sounds, then checks the spelling against the parts of the word they know (thermo-, as in thermometer)." },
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
                ["Labelling by order of mention without looking at the picture.", "Matching the function to the part.", "Speakers sometimes go back."],
                ["Leaving a technical word blank.", "Writing it as it sounds.", "A reasonable spelling of a defined word may be right."],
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
              id: "10.2",
              title: "Complete the process",
              instr: "Use Recording 10.3. Write ONE WORD ONLY for each answer.",
              items: [
                "The collector is made of black __.",
                "Cold water flows from the tank down to the __.",
                "Warm water rises because it becomes __.",
                "Hot water leaves from the __ of the tank.",
              ],
              answers: [
                "tubes ({{a flat panel of black tubes}})",
                "collector ({{flows down to the collector}})",
                "lighter ({{it becomes lighter and rises}})",
                "top ({{Hot water is drawn off from the top of the tank.}})",
              ],
            },
          ],
        },
      ],
    },
  ],
};
