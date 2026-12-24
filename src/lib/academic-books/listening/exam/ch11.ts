/** Listening book, Chapter 11 exam practice: a complete Part 4 with flow-chart and summary completion. */
import { X } from "../../exam";
import { listenExam } from "./make";

export const EXAM_11 = listenExam({
  chapter: 11,
  part: 4,
  title: "From wastewater to drinking water",
  intro: "You will hear part of a lecture on how some cities turn used water back into drinking water.",
  lead: "Part 4 often uses a flow-chart for a process and a summary for the rest of the lecture. Use L-18: read the arrows of the flow-chart as a sequence and predict each missing word, then listen for the stages in order. In the summary, the words around each gap are paraphrases, so listen for the idea, then write the word you actually hear. There is no pause in Part 4.",
  speakers: { Lecturer: "female, British, university lecturer" },
  lines: [
    { who: "Lecturer", text: "Today I want to look at one of the most sensitive questions in water management: whether cities should treat their wastewater so thoroughly that it can be returned to the drinking supply. Engineers call this potable reuse, and it is no longer an experiment. Singapore, parts of California and Windhoek, the capital of Namibia, have used it for years." },
    { who: "Lecturer", text: "Why would any city want to do this? The short answer is that the usual sources are under strain. Rivers that once flowed all year now run low for months, groundwater is being pumped out faster than rain can replace it, and populations in dry regions are still growing. A city of a million people produces several hundred million litres of wastewater every day. Most of it is cleaned and then simply let go, and it is that water which planners now see as a resource rather than a waste product." },
    { who: "Lecturer", text: "Let me start with the process itself. Wastewater first goes through the conventional treatment that any city provides. Large objects are removed by screens, and then the water rests in settling tanks, where solids sink to the bottom. After that, bacteria are used to break down most of the remaining organic material. At this point the water is clean enough to be released into a river, and in most cities, that is exactly what happens." },
    { who: "Lecturer", text: "For potable reuse, three further stages follow. The first is microfiltration: the water is pushed through fibres full of tiny holes, which remove fine particles and most bacteria. The second, and the most important, is reverse osmosis. Here the water is forced at high pressure through a membrane that lets water molecules pass but stops salts, viruses and even many medicines. The third stage uses ultraviolet light, combined with a small amount of hydrogen peroxide, to destroy any chemicals that slipped through the membrane." },
    { who: "Lecturer", text: "The water that comes out is actually purer than most tap water, so pure, in fact, that minerals have to be added back. Without them it would slowly dissolve the metal pipes that carry it to people's homes." },
    { who: "Lecturer", text: "Throughout the process, the water is tested continuously. Sensors at each stage measure how much material is getting through, and if any reading goes above the limit, the plant stops sending water onwards automatically until the fault has been found and repaired. In Windhoek, which has the longest record, there has been no case of illness linked to the recycled supply in more than fifty years." },
    { who: "Lecturer", text: "In many schemes, the treated water is not sent directly to taps. It is first pumped into a reservoir or underground, where it mixes with natural water for several months before it is taken out and treated again. Engineers will tell you this step adds little to safety. Its real value is psychological: it puts a natural barrier between the toilet and the tap in people's minds." },
    { who: "Lecturer", text: "And that brings me to the biggest obstacle, which is not technical at all. Surveys show that the main reason people reject recycled water is disgust, not any calculation of risk. In one Australian city, a well-designed scheme was abandoned in 2006 after residents voted against it, even though the drought had left the reservoirs at less than a fifth of their capacity." },
    { who: "Lecturer", text: "Singapore shows a different approach. The government gave the water a brand name, NEWater, opened a visitor centre where people could see the process, and, crucially, ministers were filmed drinking it. Researchers believe this kind of public trust took about a decade to build." },
    { who: "Lecturer", text: "What about cost? Reverse osmosis uses a great deal of energy, so recycled water is more expensive than water from a river or a lake. However, it typically uses only about half the energy needed to remove salt from seawater, which is the alternative for many coastal cities. And unlike rainfall, wastewater is available in every season: the more people a city has, the more of it there is." },
    { who: "Lecturer", text: "So for planners, the question is changing. It is less about whether the water is safe, and more about how to earn the confidence of the people who will drink it." },
  ],
  groups: [
    {
      from: 31,
      to: 35,
      instr: X.complete("flow-chart", "1", "recording"),
      notes: {
        title: "Potable reuse: the treatment process",
        lines: [
          "Screens remove large objects",
          "↓",
          "Solids sink in **31** __ tanks",
          "↓",
          "**32** __ break down organic material (water could now go into a river)",
          "↓",
          "Microfiltration removes fine particles and most bacteria",
          "↓",
          "Reverse osmosis: high **33** __ pushes water through a membrane",
          "↓",
          "Ultraviolet **34** __ and hydrogen peroxide destroy remaining chemicals",
          "↓",
          "**35** __ are added to protect the pipes",
        ],
      },
      items: [{ q: "31" }, { q: "32" }, { q: "33" }, { q: "34" }, { q: "35" }],
      answers: [
        "**settling** {{the water rests in settling tanks, where solids sink to the bottom}}",
        "**bacteria** {{bacteria are used to break down most of the remaining organic material}}",
        "**pressure** {{the water is forced at high pressure through a membrane}}",
        "**light** {{uses ultraviolet light, combined with a small amount of hydrogen peroxide}}",
        "**minerals** {{minerals have to be added back}}",
      ],
    },
    {
      from: 36,
      to: 40,
      instr: X.complete("summary", "1", "recording"),
      notes: {
        title: "Acceptance and cost",
        lines: [
          "Storing treated water in a reservoir or underground does little for safety; its main benefit is **36** __.",
          "People mostly reject recycled water because of **37** __ rather than risk.",
          "In Singapore, trust grew after **38** __ were seen drinking the water; it took around ten years.",
          "Recycled water costs more than river water because reverse osmosis needs a lot of **39** __,",
          "but it is cheaper than removing salt from seawater, and it is available in every **40** __.",
        ],
      },
      items: [{ q: "36" }, { q: "37" }, { q: "38" }, { q: "39" }, { q: "40" }],
      answers: [
        "**psychological** {{Its real value is psychological}}",
        "**disgust** {{the main reason people reject recycled water is disgust, not any calculation of risk}}",
        "**ministers** {{ministers were filmed drinking it}}",
        "**energy** {{Reverse osmosis uses a great deal of energy}}",
        "**season** {{wastewater is available in every season}}",
      ],
    },
  ],
});
