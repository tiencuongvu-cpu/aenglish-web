/** Listening book, Chapter 18: Practice Test 1, a complete Academic Listening test (4 parts, 40 questions, about 25 minutes).
 *  Audio: public/academic-listening/test1-p1.mp3 … test1-p4.mp3, made by scripts/audio/export-book-listening.ts,
 *  render_course.py and frame_ielts.py, so each part plays like the real test. */
import type { Block, LangChapterBody, QGroup } from "../types";
import { X } from "../exam";

type Line = { who?: string; text: string };

function part(o: { n: 1 | 2 | 3 | 4; title: string; intro: string; speakers: Record<string, string>; pause?: number; lines: Line[]; groups: QGroup[] }): Block {
  const from = (o.n - 1) * 10 + 1;
  const kind = { 1: "a conversation in an everyday social context", 2: "a talk in an everyday social context", 3: "a conversation in an educational context", 4: "a lecture on an academic subject" }[o.n];
  if (o.groups[0].from !== from || o.groups[o.groups.length - 1].to !== from + 9) throw new Error(`Test 1 Part ${o.n} is Questions ${from}–${from + 9}`);
  return {
    k: "exam",
    id: `Test 1 · Part ${o.n}`,
    title: o.title,
    source: `Part ${o.n}: ${kind}. ${o.intro}`,
    time: `Questions ${from}–${from + 9}`,
    audio: `/academic-listening/test1-p${o.n}.mp3`,
    groups: o.groups,
    script: { id: `Script T1.${o.n}`, part: o.n, intro: o.intro, speakers: o.speakers, pause: o.pause, lines: o.lines },
  };
}

const map = (x: number, y: number, w: number, h: number, label: string) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#f8f6f1" stroke="#3a3a4a" stroke-width="2"/>` +
  `<text x="${x + w / 2}" y="${y + h / 2 + 7}" text-anchor="middle" font-size="20" font-weight="700" fill="#3a3a4a">${label}</text>`;

const FARM = `<svg viewBox="0 0 600 420" xmlns="http://www.w3.org/2000/svg" font-family="inherit" role="img" aria-label="Map of Hillcrest Community Farm">
<rect x="0" y="0" width="600" height="420" fill="#fff"/>
<rect x="10" y="10" width="580" height="350" rx="6" fill="#fbfdf8" stroke="#3a3a4a" stroke-width="3"/>
<rect x="275" y="110" width="50" height="250" fill="#ece7dc"/>
<text x="300" y="250" text-anchor="middle" font-size="12" fill="#3a3a4a" transform="rotate(-90 300 250)">main path</text>
<ellipse cx="300" cy="62" rx="55" ry="38" fill="#dcebf5" stroke="#3a3a4a" stroke-width="1.5"/>
<text x="300" y="67" text-anchor="middle" font-size="14" fill="#3a3a4a">Pond</text>
${map(30, 30, 150, 90, "C")}${map(30, 150, 200, 110, "B")}${map(30, 280, 150, 60, "A")}
${map(186, 36, 52, 52, "G")}${map(362, 36, 52, 52, "H")}
${map(420, 30, 150, 90, "D")}${map(370, 150, 200, 110, "E")}${map(420, 280, 150, 60, "F")}
<rect x="275" y="354" width="50" height="12" fill="#fff"/>
<path d="M300 405 V368" stroke="#3a3a4a" stroke-width="2"/><path d="M292 376 L300 364 L308 376" fill="none" stroke="#3a3a4a" stroke-width="2"/>
<text x="300" y="418" text-anchor="middle" font-size="13" fill="#3a3a4a">Main gate (from the car park)</text>
</svg>`;

const PART_1 = part({
  n: 1,
  title: "Lost property",
  intro: "You will hear a woman phoning a railway lost property office about a bag she left on a train.",
  speakers: { Officer: "male, British, lost property officer", Caller: "female, American" },
  pause: 21,
  lines: [
    { who: "Officer", text: "Good morning, Western Rail lost property. How can I help?" },
    { who: "Caller", text: "Oh, hello. I left a bag on one of your trains yesterday, and I'm hoping someone handed it in." },
    { who: "Officer", text: "Right, I'll take some details and check our records. Can I have your name first?" },
    { who: "Caller", text: "It's Sarah Whitcombe. That's W-H-I-T-C-O-M-B-E." },
    { who: "Officer", text: "Thank you. And what kind of bag was it?" },
    { who: "Caller", text: "It's a rucksack, a grey one. Not very big. It has a small red label on the front with the maker's name." },
    { who: "Officer", text: "Is there anything else on it that would help us recognise it? A name tag, perhaps, or a key ring?" },
    { who: "Caller", text: "There used to be a name tag, but it came off months ago. There's a small tear near the top, though, where the zip meets the side. I keep meaning to get it repaired." },
    { who: "Officer", text: "That's useful. Staff check things like that, because we get a lot of grey rucksacks, as you can imagine." },
    { who: "Officer", text: "A grey rucksack. And which train were you on?" },
    { who: "Caller", text: "The one from Bristol to London. I normally catch the seven fifteen, but yesterday I was running late, so it was the seven forty-five." },
    { who: "Officer", text: "The seven forty-five from Bristol. Do you remember where you put the bag? Under the seat, or on the floor?" },
    { who: "Caller", text: "No, I put it on the rack above my seat. That's why I forgot it, really. I couldn't see it when I got off." },
    { who: "Officer", text: "That happens a lot. Can you tell me what was in it?" },
    { who: "Caller", text: "My laptop, which is the main thing I'm worried about, and an umbrella. I thought my purse was in there too, but I found it in my coat pocket last night, thank goodness." },
    { who: "Officer", text: "Was the laptop in a case of its own?" },
    { who: "Caller", text: "Yes, a black one. It has my company's name on it. I've already told my manager, and she said the computer is protected by a password, so at least nobody can get into it." },
    { who: "Officer", text: "That's sensible. Did you leave anything else, like a coat or a book?" },
    { who: "Caller", text: "No, just the bag. I checked everything else when I got home." },
    { who: "Officer", text: "So a laptop and an umbrella. And a phone number where we can contact you?" },
    { who: "Caller", text: "My work number is 0117 496 0328, but I'm not always at my desk, so it's better to use my mobile. That's oh seven nine three one, double four eight, two six oh." },
    { who: "Officer", text: "Thank you. Now, I'm afraid there's nothing on our system yet, but things from yesterday's trains are often still being sorted. Let me explain what happens next." },
    { who: "Caller", text: "OK." },
    { who: "Officer", text: "Anything that's handed in stays at the station where the train finished, so in your case that's London Paddington. We used to send items to our central office after a week, but that changed in January. Now we keep them at the station for fourteen days." },
    { who: "Caller", text: "Fourteen days. And do I have to pay anything to get it back?" },
    { who: "Officer", text: "There's a small handling charge. It was two pounds until last year, but it's now three pounds fifty for each item." },
    { who: "Caller", text: "That's fine. What do I need to bring with me?" },
    { who: "Officer", text: "You'll need photo ID, so a passport or a driving licence. And because there's a laptop involved, we'll also ask for proof of your address, so bring a recent bill, a gas or electricity bill, with your name on it." },
    { who: "Caller", text: "And when is the office open? I work during the week." },
    { who: "Officer", text: "Monday to Friday it's open from eight until six, and on Saturdays from nine, but it closes at one. It's closed on Sundays." },
    { who: "Caller", text: "So I could come on Saturday morning. Thank you so much for your help." },
    { who: "Officer", text: "One more thing. If you can't come yourself, someone else can collect it for you, but they'll need a letter from you and their own photo ID as well as yours." },
    { who: "Caller", text: "No, I'll come myself. I'd like to check the laptop's still working before I take it home." },
    { who: "Officer", text: "You're welcome. We'll text you as soon as it turns up." },
  ],
  groups: [
    {
      from: 1,
      to: 6,
      instr: X.complete("form", "1n", "recording"),
      notes: {
        title: "Western Rail: lost property report",
        lines: [
          "Name: Sarah **1** __",
          "Item: grey **2** __ with a small red label",
          "Train: the **3** __ from Bristol to London",
          "Where left: on the **4** __ above the seat",
          "Contents: a laptop and an **5** __",
          "Contact number: **6** __",
        ],
      },
      items: [{ q: "1" }, { q: "2" }, { q: "3" }, { q: "4" }, { q: "5" }, { q: "6" }],
      answers: [
        "**Whitcombe** {{That's W-H-I-T-C-O-M-B-E.}}",
        "**rucksack** {{It's a rucksack, a grey one.}}",
        "**7.45** (7:45) {{it was the seven forty-five}}: the seven fifteen is the train she normally catches.",
        "**rack** {{I put it on the rack above my seat}}",
        "**umbrella** {{and an umbrella}}: the purse was {{in my coat pocket}}.",
        "**07931 448260** {{oh seven nine three one, double four eight, two six oh}}: double four is 44. The work number is not the one to use.",
      ],
    },
    {
      from: 7,
      to: 10,
      instr: X.complete("notes", "1n", "recording"),
      notes: {
        title: "What happens next",
        lines: [
          "Items are kept at the station for **7** __ days",
          "Handling charge: £**8** __ per item",
          "Bring photo ID and a recent **9** __ as proof of address",
          "Office hours: Saturday 9 a.m. until **10** __ p.m.",
        ],
      },
      items: [{ q: "7" }, { q: "8" }, { q: "9" }, { q: "10" }],
      answers: [
        "**14/fourteen** {{Now we keep them at the station for fourteen days.}} A week was the old rule.",
        "**3.50** {{it's now three pounds fifty for each item}}: £2 is the old charge.",
        "**bill** {{so bring a recent bill}}",
        "**1/one** {{and on Saturdays from nine, but it closes at one}}",
      ],
    },
  ],
});

const PART_2 = part({
  n: 2,
  title: "Hillcrest Community Farm",
  intro: "You will hear the manager of a community farm talking to a group of visitors at the start of an open day.",
  speakers: { Manager: "male, American, farm manager" },
  pause: 8,
  lines: [
    { who: "Manager", text: "Good morning, everyone, and welcome to Hillcrest Community Farm. I'm Daniel, and I manage the farm with a small team of staff and about two hundred volunteers. Before you go off and explore, I'd like to tell you a little about the farm and how to find your way around." },
    { who: "Manager", text: "A lot of people assume the farm started as a school project. We do work with local schools a great deal now, but that's not how it began. In 1982 the field was going to be sold for housing, and a group of residents raised the money to buy it and keep it as open land. The training scheme for young people that many of you have heard about came much later, in the nineties." },
    { who: "Manager", text: "People are often surprised by how we pay for everything. You might expect the vegetables we grow to bring in most of our money, but they only cover a small part of our costs. Donations help, of course, but the thing that really keeps us going is the café, which is busy every day of the year." },
    { who: "Manager", text: "There's one new attraction this year. We had hoped to plant an orchard, but that's been put off until next autumn. What we have managed to do is build a play area for children under five, which opened in March. And if you're wondering about the beehives, they've been here for over twenty years." },
    { who: "Manager", text: "Most of what you'll see today is looked after by volunteers. Some of them come in every day, and others for a few hours a month. Several of our volunteers first came here as visitors, just like you, so if you enjoy your day, there's a form in the café, and we'd love to hear from you." },
    { who: "Manager", text: "Now, a couple of requests. The animals are very friendly, and you're welcome to touch them, but please wash your hands at the sinks outside each barn afterwards. You'll see signs to remind you." },
    { who: "Manager", text: "Please don't give the animals anything to eat, even if they look hungry. They're on special diets, and food from visitors can make them quite ill." },
    { who: "Manager", text: "Apart from that, feel free to wander. You don't have to stay on the paths, so do walk on the grass if you like. Dogs, I'm afraid, aren't allowed on the farm, except for guide dogs. And the maps by the gate are free, so please take one." },
    { who: "Manager", text: "If you look at your map, you'll see we're standing at the main gate, at the bottom. As you come through the gate, the café is immediately on your right, so you can't miss it." },
    { who: "Manager", text: "From here the main path goes straight up the middle of the farm to the pond. On your left, the first building you pass is the farm office, which is the smaller one. Halfway along, also on the left, is the large barn where the goats and sheep are kept." },
    { who: "Manager", text: "Opposite the barn, on the other side of the main path, is the farm shop, where you can buy our vegetables, eggs and honey." },
    { who: "Manager", text: "If you carry on past the barn, the vegetable garden is in the top left-hand corner of the farm. Our volunteers are working there this morning, and they'll be happy to show you what's growing." },
    { who: "Manager", text: "The new play area is right next to the pond, on the side nearest the vegetable garden. The beehives are on the other side of the pond, to the right, and we ask you not to go too close to them. And the picnic area is in the top right-hand corner, if you've brought your lunch." },
    { who: "Manager", text: "Right, that's everything. Enjoy your day, and do come and find me if you have any questions. I'll be in the farm office for most of the morning." },
  ],
  groups: [
    {
      from: 11,
      to: 13,
      instr: X.mcq("A, B or C"),
      items: [
        { q: "The farm was first set up in order to", opts: ["provide food for local schools.", "train young people in farming.", "stop the land being used for housing."] },
        { q: "Most of the farm's income now comes from", opts: ["the café.", "donations.", "selling vegetables."] },
        { q: "What is new at the farm this year?", opts: ["an orchard", "a play area", "beehives"] },
      ],
      answers: [
        "**C** {{the field was going to be sold for housing, and a group of residents raised the money to buy it}}. The schools and the training scheme came later.",
        "**A** {{the thing that really keeps us going is the café}}",
        "**B** {{build a play area for children under five, which opened in March}}: the orchard {{been put off}}, and the beehives are old.",
      ],
    },
    {
      from: 14,
      to: 15,
      instr: X.multi("TWO", "A–E"),
      box: { items: ["**A** keep dogs on a lead", "**B** wash their hands after touching the animals", "**C** stay on the paths", "**D** not feed the animals", "**E** buy a map"] },
      items: [{ q: "Which **TWO** things does the manager ask visitors to do?", span: 2 }],
      answers: [
        "**B** (in either order) {{please wash your hands at the sinks outside each barn afterwards}}",
        "**D** (in either order) {{Please don't give the animals anything to eat}}. A, C and E are wrong: dogs {{aren't allowed on the farm}}, {{You don't have to stay on the paths}} and the maps {{are free}}.",
      ],
    },
    {
      from: 16,
      to: 20,
      instr: X.map("map", "A–H").map((t) => t.replace("next to Questions.", "next to Questions 16–20.")),
      figure: { svg: FARM, caption: "Hillcrest Community Farm" },
      items: [{ q: "café" }, { q: "goat and sheep barn" }, { q: "farm shop" }, { q: "vegetable garden" }, { q: "play area" }],
      answers: [
        "**F** {{As you come through the gate, the café is immediately on your right}}",
        "**B** {{Halfway along, also on the left, is the large barn}}: A is {{the farm office, which is the smaller one}}.",
        "**E** {{Opposite the barn, on the other side of the main path, is the farm shop}}",
        "**C** {{the vegetable garden is in the top left-hand corner of the farm}}",
        "**G** {{right next to the pond, on the side nearest the vegetable garden}}: H is the beehives and D the picnic area.",
      ],
    },
  ],
});

const PART_3 = part({
  n: 3,
  title: "A project on citizen science",
  intro: "You will hear two environmental science students, Maya and Josh, discussing their project on citizen science with their tutor, Dr Price.",
  speakers: { "Dr Price": "male, British, university tutor", Maya: "female, American, student", Josh: "male, British, student" },
  pause: 15,
  lines: [
    { who: "Dr Price", text: "Come in, both of you. So, you've chosen citizen science for your project. Remind me how you got onto that topic." },
    { who: "Maya", text: "Well, it was really my idea. I've been sending in records to a national butterfly survey since I was at school, so I've seen how these projects work from the inside. It wasn't on our course last year at all, which is partly why it interested me." },
    { who: "Dr Price", text: "I did mention it briefly in a lecture, but I'm glad you've taken it further. Josh, what's your angle?" },
    { who: "Josh", text: "I'm interested in whether the data is actually useful. People assume the big problem is accuracy, but the studies we've read show that volunteers with a bit of training are surprisingly reliable. What worries me more is that most people send in a handful of records and then just stop. Keeping them involved is the real challenge." },
    { who: "Maya", text: "One project we read about found that more than half its volunteers sent in only one record. Ever." },
    { who: "Dr Price", text: "That doesn't surprise me. It's much easier to sign up than to keep going for a whole season." },
    { who: "Dr Price", text: "That's a good point, and it's not discussed nearly enough. Now, you've drafted a questionnaire for other students. I've had a look, and I think twenty-five questions is far too many. People will give up halfway through. I'd cut it to ten or twelve." },
    { who: "Maya", text: "We wondered about that. We could still keep a couple of open questions at the end." },
    { who: "Dr Price", text: "You could, though that's less important than the length. And you don't need to do it face to face; an online form is fine for this." },
    { who: "Josh", text: "OK. Then there's the case study. We started looking at the national bird count, but it's huge, and it's been written about so much." },
    { who: "Maya", text: "We also thought about one of the big international apps, the ones where you photograph a plant and it tells you the species. But again, there's already a lot of research on those." },
    { who: "Josh", text: "So we've more or less agreed on the river project here in the city, where volunteers test the water every month. The organisers have said we can interview them, which the national projects would never do." },
    { who: "Dr Price", text: "I think that's the right choice. It's small enough for you to say something new. Now, let's go through your plan for the report, section by section." },
    { who: "Josh", text: "Before we do that, can I check the deadline? The handbook says the end of April, but someone told me it had moved." },
    { who: "Dr Price", text: "No, it's still the thirtieth of April. You may be thinking of the presentations, which have moved to the following week." },
    { who: "Maya", text: "The introduction we're quite happy with." },
    { who: "Dr Price", text: "So am I. I don't think you need to change it at all." },
    { who: "Josh", text: "The literature review is the problem. It's nearly three thousand words." },
    { who: "Dr Price", text: "Which is about twice what it should be. You'll need to cut it by half, and keep only the studies you actually use later." },
    { who: "Maya", text: "Then the method. We've written a lot about how we coded the answers to the open questions." },
    { who: "Dr Price", text: "That detail is useful, but it interrupts the report. Put it in an appendix, and keep a short summary in the main text." },
    { who: "Josh", text: "The survey results are thin at the moment. We've only had forty responses." },
    { who: "Dr Price", text: "Yes, you'll need more than that before you can draw any conclusions. Try to get at least another twenty." },
    { who: "Maya", text: "For the case study, we're a bit worried about the interviews, because the organisers want to see what we write about them." },
    { who: "Dr Price", text: "Send me that section before you share it with them, and I'll check it. It's important to get the permissions right." },
    { who: "Josh", text: "And finally the conclusion. We'd thought about writing that first, to give us a direction." },
    { who: "Maya", text: "But looking at it now, the conclusion and the recommendations say almost the same thing." },
    { who: "Dr Price", text: "Then put them together as one section. That will save you words for the literature review, too." },
  ],
  groups: [
    {
      from: 21,
      to: 24,
      instr: X.mcq("A, B or C"),
      items: [
        { q: "Why did Maya choose citizen science as a topic?", opts: ["She has taken part in a project herself.", "It was covered on a course she took.", "Dr Price suggested it to the students."] },
        { q: "What is Josh's main concern about citizen science?", opts: ["Volunteers do not continue for long.", "Volunteers' records are often inaccurate.", "Volunteers need too much training."] },
        { q: "What does Dr Price say about the students' questionnaire?", opts: ["It should be shorter.", "It should include more open questions.", "It should be done face to face."] },
        { q: "The students have decided that their case study will be", opts: ["a national bird count.", "a local river project.", "an international plant app."] },
      ],
      answers: [
        "**A** {{I've been sending in records to a national butterfly survey since I was at school}}. It {{wasn't on our course}}, and Dr Price only {{mention it briefly in a lecture}}.",
        "**A** {{most people send in a handful of records and then just stop}}: accuracy is what {{People assume}}.",
        "**A** {{I'd cut it to ten or twelve}}: the open questions are {{less important than the length}}.",
        "**B** {{we've more or less agreed on the river project here in the city}}",
      ],
    },
    {
      from: 25,
      to: 30,
      instr: ["What do the students decide to do with each section of their report?", "Choose **SIX** answers from the box and write the correct letter, **A–G**, next to Questions 25–30."],
      box: {
        title: "Decisions",
        items: [
          "**A** make it shorter",
          "**B** move part of it to an appendix",
          "**C** collect more data for it",
          "**D** combine it with another section",
          "**E** ask the tutor to check it",
          "**F** write it first",
          "**G** leave it as it is",
        ],
      },
      items: [{ q: "introduction" }, { q: "literature review" }, { q: "method" }, { q: "survey results" }, { q: "case study" }, { q: "conclusion" }],
      answers: [
        "**G** {{I don't think you need to change it at all.}}",
        "**A** {{You'll need to cut it by half}}",
        "**B** {{Put it in an appendix, and keep a short summary in the main text.}}",
        "**C** {{Try to get at least another twenty.}}",
        "**E** {{Send me that section before you share it with them, and I'll check it.}}",
        "**D** {{Then put them together as one section.}} F is wrong: writing it first was only an idea they {{thought about}}.",
      ],
    },
  ],
});

const PART_4 = part({
  n: 4,
  title: "Bioluminescence in the ocean",
  intro: "You will hear part of a lecture on light produced by living things in the sea.",
  speakers: { Lecturer: "female, American, university lecturer" },
  lines: [
    { who: "Lecturer", text: "Good afternoon. Today's lecture is about bioluminescence, the ability of living things to produce their own light. Most of you will have seen fireflies, but on land bioluminescence is actually quite rare. In the ocean it's a completely different story." },
    { who: "Lecturer", text: "First, a definition. Bioluminescence is light produced by a chemical reaction inside a living organism. A substance called luciferin combines with oxygen, helped by an enzyme, and the energy released comes out as light rather than heat. That's why it's sometimes called cold light." },
    { who: "Lecturer", text: "In the sea, by far the most common colour is blue. That isn't an accident. Blue light travels further through water than any other colour, so it's the most useful. Red light, by contrast, disappears within a few metres of the surface. Estimates vary, but around three quarters of the animals living in deep water can produce light of some kind." },
    { who: "Lecturer", text: "That figure may seem surprisingly high. But remember that below about a thousand metres, no sunlight reaches the water at all. For animals living there, the only light they will ever see is the light that other animals make, so it is hardly surprising that so many of them have found ways to use it." },
    { who: "Lecturer", text: "So what do they use it for? The first use is finding food. The best-known example is the anglerfish, which has a long spine on its head with a glowing tip. It holds this tip in front of its mouth as a lure, and smaller fish that swim towards the light are simply swallowed." },
    { who: "Lecturer", text: "The second use is defence. Many squid escape predators by squirting ink, but ink is useless in total darkness. So the vampire squid does something different: instead of ink, it releases a cloud of glowing mucus, which confuses the attacker while the squid swims away." },
    { who: "Lecturer", text: "A third use is rather clever. It's called counter-illumination. Imagine a predator looking up from below. Any animal above it appears as a dark shape against the faint light coming down from the surface. Some fish and shrimp have lights on their undersides that match that light from the surface exactly, so they cast no shadow and become almost invisible." },
    { who: "Lecturer", text: "And finally, communication. Just as fireflies do on land, some marine worms produce patterns of flashes. Each species has its own pattern, and they use it to attract a mate." },
    { who: "Lecturer", text: "In one case, off the coast of Bermuda, the worms appear in large numbers a few days after each full moon, almost to the minute, and the sea is filled with green flashes for about half an hour. Divers and boat trips now visit specially to see it." },
    { who: "Lecturer", text: "Now, why does any of this matter to people? Bioluminescence has turned out to be extremely useful in research. A protein from one species of jellyfish glows green, and scientists can attach it to other molecules. This makes it possible to label cells and watch them under the microscope as they grow and divide. The discovery won a Nobel Prize in 2008." },
    { who: "Lecturer", text: "There are environmental uses too. Certain glowing bacteria become dimmer when they're exposed to toxins. Water companies use them as a quick test: if a sample makes the bacteria fade, they know something harmful is present." },
    { who: "Lecturer", text: "Some researchers are now looking further ahead. They've put the genes for bioluminescence into plants, and a few imagine that one day glowing trees could replace street lamps in our cities. It's an appealing idea." },
    { who: "Lecturer", text: "However, we're a long way from that. People often assume the main obstacle is cost, but the plants are actually cheap to grow. The real problem is that the light they produce is far too dim to be practical. You can see it in a dark room, but you certainly couldn't read by it, let alone light a road." },
    { who: "Lecturer", text: "Next week, we'll look at how deep-sea animals detect light, and at the eyes that have evolved to see it." },
  ],
  groups: [
    {
      from: 31,
      to: 40,
      instr: X.complete("notes", "1", "recording"),
      notes: {
        title: "Bioluminescence in the ocean",
        lines: [
          "**What it is**",
          "Light produced by a chemical **31** __ inside a living organism",
          "Most common colour in the sea: **32** __, as it travels furthest through water",
          "**How sea animals use it**",
          "Food: the anglerfish uses a glowing tip as a **33** __",
          "Defence: the vampire squid releases glowing **34** __ instead of ink",
          "Counter-illumination: lights underneath match the light from the **35** __, so there is no shadow",
          "Communication: some worms flash in patterns to attract a **36** __",
          "**How people use it**",
          "Research: a jellyfish protein is used to label **37** __ under the microscope",
          "Water testing: some bacteria grow dimmer when exposed to **38** __",
          "Future: glowing trees might replace street **39** __",
          "Main problem at present: the light is too **40** __",
        ],
      },
      items: [{ q: "31" }, { q: "32" }, { q: "33" }, { q: "34" }, { q: "35" }, { q: "36" }, { q: "37" }, { q: "38" }, { q: "39" }, { q: "40" }],
      answers: [
        "**reaction** {{light produced by a chemical reaction inside a living organism}}",
        "**blue** {{by far the most common colour is blue}}: red light {{disappears within a few metres}}.",
        "**lure** {{It holds this tip in front of its mouth as a lure}}",
        "**mucus** {{instead of ink, it releases a cloud of glowing mucus}}",
        "**surface** {{match that light from the surface exactly}}",
        "**mate** {{they use it to attract a mate}}",
        "**cells** {{This makes it possible to label cells}}",
        "**toxins** {{become dimmer when they're exposed to toxins}}",
        "**lamps** {{glowing trees could replace street lamps}}",
        "**dim** {{far too dim to be practical}}: cost is what {{People often assume}}.",
      ],
    },
  ],
});

export const TEST_1: LangChapterBody = {
  kicker: "Part F · Practice test",
  intro: [
    "A complete Academic Listening test, written and recorded for this book in the format and at the level of the real test: four parts, 40 questions and about 25 minutes of recordings. Each part plays once only, as in the test, with time to read the questions before you listen, a short break in the middle of Parts 1 to 3, and 30 seconds at the end to check your answers.",
    "Take it in one sitting, without stopping between parts, and write your answers on a separate sheet as you would on the answer sheet. Then mark it with the key, convert your score with the table in Chapter 1, and read the scripts to find exactly where each wrong answer was. The L-25 plan shows how to turn a test into your next week of practice.",
  ],
  covers: [
    "Part 1: a phone call to a lost property office, Questions 1–10.",
    "Part 2: a talk at a community farm, with a map, Questions 11–20.",
    "Part 3: two students and their tutor planning a project, Questions 21–30.",
    "Part 4: a lecture on bioluminescence in the ocean, Questions 31–40.",
  ],
  units: [
    {
      code: "L-27",
      title: "Practice Test 1",
      kicker: "Full test · about 25 minutes",
      topic: "Practice test",
      blocks: [
        { k: "p", text: "**Time: about 25 minutes, plus time to check.** Play the four recordings one after another without stopping, and answer as you listen. In the computer-delivered test you type your answers as you go and have two minutes at the end to check them; in the paper test you have ten minutes at the end to copy your answers onto the answer sheet." },
        { k: "p", text: "Spelling counts, and every answer must keep to the word limit in its instructions. The scripts are in the answer key: read them only after you have marked your answers." },
        PART_1,
        { k: "newpage" },
        PART_2,
        { k: "newpage" },
        PART_3,
        { k: "newpage" },
        PART_4,
      ],
    },
  ],
};
