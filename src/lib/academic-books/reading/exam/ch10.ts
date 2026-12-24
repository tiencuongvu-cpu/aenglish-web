/** Reading book, Chapter 10 exam practice: matching information on a full passage, 13 questions. */
import type { Block } from "../../types";
import { X } from "../../exam";

export const EXAM_10: Block[] = [
  {
    k: "panel",
    tone: "exam",
    title: "Exam practice",
    sub: "A full Passage 2: 13 questions, 20 minutes",
    body: [
      { k: "p", text: "Matching information is usually the hardest task on a passage, because the details are in no particular order. As R-12 recommends, do the summary questions first if they come later: they take you through the passage in order, and you will remember where many details are." },
      {
        k: "passage",
        id: "Passage 10.4",
        title: "Farming the sea",
        sub: "Reading Passage 2",
        paras: [
          { label: "A", text: "Along the coasts of East Asia, seaweed has been part of the diet for thousands of years. Japanese records from the eighth century list it among the goods paid as taxes, and in Korea a soup made with brown seaweed is still traditionally served on birthdays. Until the twentieth century, almost all of this seaweed was gathered from the wild. Today the picture is very different: more than 95 per cent of the world's seaweed comes from farms, and the industry produces over 35 million tonnes a year, most of it in China, Indonesia and South Korea. Although hundreds of species grow in the sea, only a few dozen are farmed, and just a handful make up most of the harvest." },
          { label: "B", text: "The basic method is simple. Young seaweed is grown on ropes in a nursery, often an indoor tank on land, until it is large enough to survive in the sea. The ropes are then tied to lines that are held near the surface by floats and fixed to the seabed with anchors. After a few months, depending on the species and the temperature of the water, the seaweed is harvested by boat. Because it takes all the nutrients it needs from the surrounding water and grows using sunlight, it requires no fresh water, no fertiliser and no land, which makes it unusual among farmed foods. Growth can also be remarkably fast: in good conditions some kelps lengthen by several centimetres a day, and a crop may be ready within a few months of planting." },
          { label: "C", text: "The modern industry owes much to a scientist who never worked on a farm. In 1949 the British researcher Kathleen Drew-Baker, studying a small red seaweed, discovered that it spent part of its life in a form so different that it had been classified as a separate species, living inside shells on the seabed. Japanese farmers had struggled for centuries because they could not predict where the young plants of nori, the seaweed used to wrap sushi, would appear. Drew-Baker's discovery showed them where the missing stage of the life cycle took place, and within a few years they were able to produce young plants in tanks. Production rose rapidly, and she is still honoured at a festival in southern Japan." },
          { label: "D", text: "Interest in seaweed outside Asia has grown for reasons that have little to do with food. As seaweed grows, it absorbs carbon dioxide from the water, and some researchers have suggested that very large farms could help to slow climate change. Others are more cautious. Most farmed seaweed is harvested and eaten within months, so the carbon it absorbs is soon released again, and it is not yet clear how much carbon from wild or farmed seaweed sinks to the deep ocean and stays there. A review published by a group of marine scientists concluded that the climate benefits had been exaggerated, at least for farms of the kind that exist today." },
          { label: "E", text: "The effect on local waters is more certain. Seaweed takes up nitrogen and phosphorus, which enter the sea from farms and towns and can cause harmful blooms of algae. In parts of China, seaweed farms have been placed near fish farms and river mouths precisely to remove these nutrients, and studies have measured clear improvements in water quality. The underwater forests created by seaweed lines also provide shelter for small fish and shellfish, although very large farms can block sunlight and change the movement of water, with less predictable results." },
          { label: "F", text: "For the industry to grow outside Asia, it must overcome several problems. Labour is the largest cost, since planting and harvesting are still done mainly by hand, and wages in Europe and North America are far higher than in the countries where most seaweed is grown. Demand is another obstacle. In most Western countries, seaweed is eaten only in small amounts, and much of the harvest would need to be sold as animal feed, fertiliser or an ingredient in products such as cosmetics, which pay farmers less. Several companies are now developing machines to plant and harvest seaweed automatically, and some are experimenting with farms further from the coast, where there is more space but the sea is rougher. Whether these efforts succeed may depend as much on changing what people eat as on improving the way seaweed is grown." },
        ],
      },
      {
        k: "exam",
        id: "Exam 10",
        title: "Farming the sea",
        source: "Questions 14–26 are based on Reading Passage 10.4.",
        time: "20 minutes",
        groups: [
          {
            from: 14,
            to: 19,
            instr: X.info(2, "A", "F"),
            items: [
              { q: "a doubt about whether seaweed stores carbon for a long time" },
              { q: "an example of seaweed being used in a celebration" },
              { q: "a reason why seaweed farms in the West may earn less money" },
              { q: "a discovery that solved a long-standing problem for farmers" },
              { q: "a possible disadvantage of very large seaweed farms for sea life" },
              { q: "a description of the equipment that holds seaweed in place" },
            ],
            answers: [
              "**D** {{it is not yet clear how much carbon from wild or farmed seaweed sinks to the deep ocean and stays there}}",
              "**A** {{a soup made with brown seaweed is still traditionally served on birthdays}}",
              "**F** {{which pay farmers less}}",
              "**C** {{Japanese farmers had struggled for centuries because they could not predict where the young plants of nori}} … {{would appear}}",
              "**E** {{very large farms can block sunlight and change the movement of water, with less predictable results}}",
              "**B** {{lines that are held near the surface by floats and fixed to the seabed with anchors}}",
            ],
          },
          {
            from: 20,
            to: 26,
            instr: X.complete("summary", "2"),
            notes: {
              title: "Growing and using seaweed",
              lines: [
                "Seaweed is first grown on ropes in a **20** __ before being moved to the sea. Unlike most farmed foods, it needs no **21** __, fertiliser or land. Farming nori became possible after a scientist found the missing part of its **22** __. In China, farms are sometimes placed beside **23** __ and river mouths to clean the water. The biggest cost for farmers outside Asia is **24** __, and Western consumers eat little seaweed, so much of the crop may be sold as **25** __ or fertiliser. To reduce costs, companies are developing **26** __ for planting and harvesting.",
              ],
            },
            items: [{ q: "20" }, { q: "21" }, { q: "22" }, { q: "23" }, { q: "24" }, { q: "25" }, { q: "26" }],
            answers: [
              "**nursery** {{Young seaweed is grown on ropes in a nursery}}",
              "**fresh water** {{it requires no fresh water, no fertiliser and no land}}",
              "**life cycle** {{where the missing stage of the life cycle took place}}",
              "**fish farms** {{seaweed farms have been placed near fish farms and river mouths}}",
              "**labour** {{Labour is the largest cost}}",
              "**animal feed** {{sold as animal feed, fertiliser or an ingredient}}",
              "**machines** {{developing machines to plant and harvest seaweed automatically}}",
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
            "Question 14 and Question 18 both sound like environmental problems. Separate them by the exact idea: carbon staying in the ocean (D) is not the same as blocking sunlight (E).",
            "Question 16: earn less money is a paraphrase of pay farmers less. The money word in the statement leads many readers to Labour is the largest cost, which is about costs, not income.",
            "Question 21: fresh water, not water. Seaweed lives in water, so water alone makes no sense in the summary; read the gap with its sentence.",
          ] },
        ],
      },
    ],
  },
];
