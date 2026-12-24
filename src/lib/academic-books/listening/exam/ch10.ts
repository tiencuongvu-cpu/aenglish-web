/** Listening book, Chapter 10 exam practice: a complete Part 2 with plan labelling and note completion. */
import { X } from "../../exam";
import { listenExam } from "./make";

const room = (x: number, y: number, w: number, h: number, label: string, big = true) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f8f6f1" stroke="#3a3a4a" stroke-width="2"/>` +
  `<text x="${x + w / 2}" y="${y + h / 2 + 6}" text-anchor="middle" font-size="${big ? 20 : 13}" font-weight="${big ? 700 : 400}" fill="#3a3a4a">${label}</text>`;

const PLAN = `<svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg" font-family="inherit" role="img" aria-label="Plan of the ground floor of the Harbourside Museum">
<rect x="0" y="0" width="600" height="400" fill="#fff"/>
<rect x="10" y="10" width="580" height="330" fill="#fff" stroke="#3a3a4a" stroke-width="3"/>
${room(10, 10, 190, 110, "A")}${room(10, 120, 190, 110, "B")}${room(10, 230, 190, 110, "C")}
${room(230, 10, 140, 90, "G")}
<rect x="230" y="125" width="140" height="125" fill="#e7f1e4" stroke="#3a3a4a" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="300" y="192" text-anchor="middle" font-size="14" fill="#3a3a4a">Courtyard</text>
<rect x="255" y="285" width="90" height="30" fill="#fff" stroke="#3a3a4a" stroke-width="1.5"/>
<text x="300" y="305" text-anchor="middle" font-size="13" fill="#3a3a4a">Reception</text>
${room(400, 10, 190, 82, "D")}${room(400, 92, 190, 82, "E")}${room(400, 174, 190, 82, "F")}${room(400, 256, 190, 84, "H")}
<rect x="270" y="334" width="60" height="12" fill="#fff"/>
<path d="M300 385 V350" stroke="#3a3a4a" stroke-width="2"/><path d="M292 358 L300 346 L308 358" fill="none" stroke="#3a3a4a" stroke-width="2"/>
<text x="300" y="398" text-anchor="middle" font-size="13" fill="#3a3a4a">Main entrance (Quay Street)</text>
</svg>`;

export const EXAM_10 = listenExam({
  chapter: 10,
  part: 2,
  title: "The new Harbourside Museum",
  intro: "You will hear a guide talking to visitors about the ground floor of a museum that has just reopened.",
  lead: "Plan labelling is usually in Part 2. Use L-16: before the recording starts, find where you are standing (here, the main entrance at the bottom of the plan), name the shapes and paths you can see, and follow the guide's movement. Listen for left and right from the speaker's position, and for the places that used to be somewhere else.",
  speakers: { Guide: "male, British, museum guide" },
  pause: 8,
  lines: [
    { who: "Guide", text: "Good morning, and welcome to the Harbourside Museum. As many of you know, the museum has been closed for two years while the building was renovated, and I'm delighted to say that we reopened last month. Before you explore, I'll give you a quick guide to the ground floor. You should all have a plan in your leaflet." },
    { who: "Guide", text: "The building itself is nearly two hundred years old. It was built as a warehouse for the shipping companies on the quay, and if you look up at the ceilings you can still see the iron hooks that were used to lift goods to the upper floors. The renovation took longer than planned, partly because the builders found the remains of an even older wall under the floor, but I think you'll agree the result was worth the wait." },
    { who: "Guide", text: "We're standing just inside the main entrance, on Quay Street, next to the reception desk. If you look at the plan, you'll see that the rooms are arranged around the old courtyard, which now has a glass roof, so it can be used all year round." },
    { who: "Guide", text: "Those of you who visited before the renovation may remember that the café was the first room on your left as you came in. It's moved. Go straight across the courtyard, and the café is the room facing you at the far end. It's quieter there, and it opens onto the garden at the back." },
    { who: "Guide", text: "The room that used to be the café, immediately to your left here, is now the cloakroom, with free lockers for coats and bags. Please leave large bags there before you go into the galleries." },
    { who: "Guide", text: "If you're with children, you'll want the family activity room. It's on the right-hand side of the building, but not the first room or the last. Walk past the first two doors on your right and it's the next one along, the second room from the far end, between the two galleries of model ships." },
    { who: "Guide", text: "The museum shop is the first thing you see on your right as you come through the entrance, so you can't miss it on your way out." },
    { who: "Guide", text: "And finally, our temporary exhibitions. They used to be upstairs, but they now have the large room in the far left-hand corner, at the back of the building, beyond the cloakroom and the fishing gallery on the left. The current exhibition is on lighthouses, and it runs until the end of March." },
    { who: "Guide", text: "Now some practical information. The museum is open every day except Monday, from ten until five. On Thursdays we stay open later, until eight in the evening, and those evenings often include a short talk." },
    { who: "Guide", text: "Entry to the permanent galleries is free, but there's a charge for the temporary exhibition: it's six pounds for adults, and children under sixteen go in free." },
    { who: "Guide", text: "We also run guided tours. They leave from the reception desk at eleven and at two thirty, and they last about forty-five minutes. You don't need to book, but numbers are limited to fifteen, so it's worth arriving early." },
    { who: "Guide", text: "If you'd rather go round on your own, you can borrow an audio guide from reception. It's available in five languages, and there's a shorter version for children, read by pupils from a local school. There's no charge, but we do ask you to leave a form of identification at the desk until you bring it back." },
    { who: "Guide", text: "Everywhere on the ground floor can be reached without steps, and there's a lift to the first floor. Wheelchairs can be borrowed free of charge, and seats are placed in every gallery, so do take a rest whenever you need one." },
    { who: "Guide", text: "If you'd like to look at the museum's collection of old photographs and maps, there's a study room on the first floor. It's open to everyone, but you'll need to make an appointment, which you can do by email or at reception." },
    { who: "Guide", text: "And one last thing: photography is allowed everywhere in the museum except in the temporary exhibition, because some of the items there are on loan from other collections. Enjoy your visit." },
  ],
  groups: [
    {
      from: 11,
      to: 15,
      instr: ["Label the plan below.", "Write the correct letter, **A–H**, next to Questions 11–15."],
      figure: { svg: PLAN, caption: "Harbourside Museum: ground floor" },
      items: [{ q: "café" }, { q: "cloakroom" }, { q: "family activity room" }, { q: "museum shop" }, { q: "temporary exhibition" }],
      answers: [
        "**G** {{Go straight across the courtyard, and the café is the room facing you at the far end.}} C is where it used to be.",
        "**C** {{The room that used to be the café, immediately to your left here, is now the cloakroom}}",
        "**E** {{the second room from the far end}}: on the right, past H and F, before D.",
        "**H** {{the first thing you see on your right as you come through the entrance}}",
        "**A** {{the large room in the far left-hand corner, at the back of the building}}",
      ],
    },
    {
      from: 16,
      to: 20,
      instr: X.complete("notes", "1n", "recording"),
      notes: {
        title: "Visitor information",
        lines: [
          "Open daily except Monday, 10–5; on Thursdays open until **16** __ p.m.",
          "Temporary exhibition: adults £**17** __; free for children under 16",
          "Guided tours: 11.00 and 2.30, for a maximum of **18** __ people",
          "Study room (photographs and maps): visitors need an **19** __",
          "**20** __ is not allowed in the temporary exhibition",
        ],
      },
      items: [{ q: "16" }, { q: "17" }, { q: "18" }, { q: "19" }, { q: "20" }],
      answers: [
        "**8/eight** {{until eight in the evening}}",
        "**6/six** {{it's six pounds for adults}}",
        "**15/fifteen** {{numbers are limited to fifteen}}",
        "**appointment** {{you'll need to make an appointment}}",
        "**photography** {{photography is allowed everywhere in the museum except in the temporary exhibition}}",
      ],
    },
  ],
});
