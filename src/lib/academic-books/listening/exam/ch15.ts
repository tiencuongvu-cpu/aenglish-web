/** Listening book, Chapter 15 exam practice: a complete Part 4 with note completion. */
import { X } from "../../exam";
import { listenExam } from "./make";

export const EXAM_15 = listenExam({
  chapter: 15,
  part: 4,
  title: "How sea turtles find their way",
  intro: "You will hear part of a lecture in a biology course about how sea turtles navigate.",
  lead: "This is a complete Part 4 of the kind you met in L-23: one lecturer, ten gaps, no pause. The headings of the notes are your map: when the lecturer says moving on or the second explanation, look at the next heading. Every answer is ONE WORD ONLY, so a gap that seems to need two words means you have chosen the wrong part of the phrase.",
  speakers: { Lecturer: "male, British, university lecturer" },
  lines: [
    { who: "Lecturer", text: "Good afternoon. In the last lecture we looked at how birds migrate. Today I want to turn to one of the most remarkable navigators in the animal world: the sea turtle, and in particular the loggerhead turtle." },
    { who: "Lecturer", text: "Loggerheads are large animals. An adult can weigh well over a hundred kilograms, and it gets its name from its unusually broad head, which carries the powerful jaws it uses to crush crabs and shellfish. It is found in warm and temperate seas all over the world, but much of what we know about its navigation comes from the population that nests in the south-eastern United States, so that is the one I'll concentrate on today." },
    { who: "Lecturer", text: "Let's begin with the problem the turtle has to solve. A female loggerhead hatches on a beach, for example in Florida, crawls into the sea and then spends years, sometimes decades, travelling around the whole North Atlantic. And yet, when she is ready to lay her own eggs, she comes back to nest on the same stretch of coast where she was born, often within a few kilometres of it. Scientists call this behaviour natal homing." },
    { who: "Lecturer", text: "For a long time, the favourite explanation was smell. The idea was that each beach has its own chemical signature, which the young turtle remembers. Smell probably does help over the last few kilometres, but it cannot explain how a turtle in the middle of the ocean knows which way to swim, thousands of kilometres from any coast." },
    { who: "Lecturer", text: "The explanation most researchers now accept is magnetism. The Earth's magnetic field varies from place to place in two ways: in its strength, and in the angle at which the field lines meet the surface, which is called the inclination. Together, these two values give almost every part of the coast a unique combination, a kind of magnetic address. The theory is that a hatchling learns the address of its home beach before it ever enters the water." },
    { who: "Lecturer", text: "The evidence for this comes from two kinds of study. The first kind used tanks in the laboratory. Young turtles were placed in a pool surrounded by large coils of wire, which allowed researchers to recreate the magnetic field of different locations in the Atlantic. The turtles swam in the direction that, in the real ocean, would have kept them inside the warm current that carries them safely round the ocean. They behaved as if they had a map." },
    { who: "Lecturer", text: "The second kind of evidence came from a much larger natural experiment. The Earth's magnetic field is not fixed; it moves slowly over the years. A team in Florida compared thirty years of nesting records with these small changes. Where the magnetic addresses of two beaches moved closer together, nests became more crowded in the area between them. Where they moved apart, nests were more spread out. The turtles seemed to be following the field, not the sand." },
    { who: "Lecturer", text: "Now, how do turtles sense the field? Honestly, we don't know yet. One theory suggests tiny particles of a magnetic mineral in the turtle's body; another points to chemical reactions in the eye that are affected by magnetism. Neither has been confirmed, and this is one of the most active areas of research at the moment." },
    { who: "Lecturer", text: "Part of the difficulty is that the sense organ, whatever it is, may be extremely small and could be almost anywhere in the body. Compare that with the eye or the ear, which are easy to find and study. Some researchers have spent years looking in the wrong place." },
    { who: "Lecturer", text: "Finally, why does any of this matter beyond biology? There are practical consequences for conservation. Many nesting beaches are now lit by hotels and roads, and those lights confuse hatchlings, so conservation groups ask coastal towns to switch off or shield their lights during the nesting season. But magnetism adds a new concern. Large steel structures, such as sea walls, and electric cables laid along the coast, can change the local magnetic field. If a turtle learns the wrong address as a hatchling, she may return to the wrong beach as an adult, or fail to find a beach at all. For this reason, some scientists argue that the magnetic effects of new coastal building should be assessed before planning permission is given." },
  ],
  groups: [
    {
      from: 31,
      to: 40,
      instr: X.complete("notes", "1", "recording"),
      notes: {
        title: "Navigation in loggerhead turtles",
        lines: [
          "**The problem**",
          "Females return to lay eggs near the beach where they were born: this is called natal **31** __.",
          "**The first explanation: smell**",
          "Each beach has a chemical **32** __; smell may help near the coast but not in the open ocean.",
          "**The accepted explanation: magnetism**",
          "The field differs in strength and in its **33** __.",
          "Each part of the coast has a magnetic **34** __, which hatchlings learn before entering the sea.",
          "**Evidence**",
          "Laboratory: turtles in a pool surrounded by **35** __ of wire swam so as to stay in a warm **36** __.",
          "Florida: over 30 years, nests became more **37** __ where two beaches' magnetic values moved closer.",
          "**How turtles sense the field (not yet known)**",
          "Possibly particles of a magnetic **38** __, or chemical reactions in the eye.",
          "**Conservation**",
          "Coastal towns are asked to reduce **39** __ during the nesting season.",
          "Sea walls and electric **40** __ may change the local field.",
        ],
      },
      items: [{ q: "31" }, { q: "32" }, { q: "33" }, { q: "34" }, { q: "35" }, { q: "36" }, { q: "37" }, { q: "38" }, { q: "39" }, { q: "40" }],
      answers: [
        "**homing** {{Scientists call this behaviour natal homing.}}",
        "**signature** {{each beach has its own chemical signature}}",
        "**inclination/angle** {{which is called the inclination}}",
        "**address** {{a kind of magnetic address}}",
        "**coils** {{surrounded by large coils of wire}}",
        "**current** {{kept them inside the warm current}}",
        "**crowded** {{nests became more crowded in the area between them}}",
        "**mineral** {{tiny particles of a magnetic mineral}}",
        "**lights/lighting** {{switch off or shield their lights during the nesting season}}",
        "**cables** {{electric cables laid along the coast}}",
      ],
    },
  ],
});
