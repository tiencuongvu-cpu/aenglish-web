import type { Task1Prompt } from "../types";

/** More Task 1 prompts added 25 Dec 2026 for mocks 91+ (original). */
export const TASK1_MAP_D: Task1Prompt[] = [
  {
    id: "t1-map-12",
    task: 1,
    type: "map",
    topic: "culture",
    title: "A city zoo in 1995 and today",
    prompt: "The maps below show a city zoo in 1995 and today.",
    visuals: [
      {
        kind: "map",
        title: "Riverside City Zoo",
        maps: [
          {
            label: "1995",
            features: [
              { type: "road", x: 0, y: 0, w: 100, h: 6, label: "Park Road" },
              { type: "building", x: 4, y: 8, w: 14, h: 10, label: "Entrance and ticket office" },
              { type: "car", x: 22, y: 8, w: 30, h: 12, label: "Car park" },
              { type: "building", x: 56, y: 8, w: 40, h: 10, label: "Small animal cages" },
              { type: "building", x: 4, y: 22, w: 28, h: 16, label: "Monkey house" },
              { type: "building", x: 36, y: 22, w: 26, h: 16, label: "Elephant house" },
              { type: "water", x: 66, y: 22, w: 30, h: 16, label: "Seal pool" },
              { type: "path", x: 0, y: 40, w: 100, h: 3, label: "Main path" },
              { type: "building", x: 4, y: 46, w: 24, h: 20, label: "Big cat cages" },
              { type: "area", x: 32, y: 46, w: 30, h: 20, label: "Empty land" },
              { type: "building", x: 66, y: 46, w: 30, h: 20, label: "Café and gift shop" },
            ],
          },
          {
            label: "Today",
            features: [
              { type: "road", x: 0, y: 0, w: 100, h: 6, label: "Park Road" },
              { type: "building", x: 4, y: 8, w: 14, h: 10, label: "Entrance and visitor centre" },
              { type: "car", x: 22, y: 8, w: 16, h: 12, label: "Car park" },
              { type: "area", x: 40, y: 8, w: 12, h: 12, label: "Bus stop and bike racks" },
              { type: "trees", x: 56, y: 8, w: 40, h: 10, label: "Butterfly garden" },
              { type: "trees", x: 4, y: 22, w: 28, h: 16, label: "Monkey forest" },
              { type: "field", x: 36, y: 22, w: 26, h: 16, label: "Elephant grassland" },
              { type: "water", x: 66, y: 22, w: 30, h: 16, label: "Seal and penguin coast" },
              { type: "path", x: 0, y: 40, w: 100, h: 3, label: "Main path" },
              { type: "trees", x: 4, y: 46, w: 24, h: 20, label: "Tiger reserve" },
              { type: "building", x: 32, y: 46, w: 14, h: 20, label: "Education centre" },
              { type: "field", x: 48, y: 46, w: 14, h: 20, label: "Children's farm" },
              { type: "building", x: 66, y: 46, w: 30, h: 20, label: "Restaurant and gift shop" },
            ],
          },
        ],
      },
    ],
    plan: {
      thinking: [
        "Past (1995) vs present: use the past simple for 1995 and the present perfect or passive for changes ('has been replaced by', 'was converted into').",
        "Main trend: buildings and cages → open, natural habitats; more space for learning and families; less space for cars.",
        "What stayed: Park Road, the main path, the entrance in the same place, the seal area by the water (now bigger in use: seals and penguins).",
        "Organise by area: the top row near the road; then the animal areas above and below the main path.",
      ],
      thesis: "Over the period, the zoo has changed from a collection of cages and animal houses into a park of open, natural habitats, with more facilities for education and fewer for cars.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["a city zoo in 1995 and today → 'the layout of Riverside City Zoo in 1995 and at present'"] },
        { role: "Overview", idea: "Cages → natural habitats; more education and family space; road, path and entrance unchanged.", develop: ["Biggest change: no cages left.", "Car park smaller."] },
        { role: "Body 1", idea: "Top row: entrance, car park, small animals.", develop: ["Ticket office → visitor centre.", "Car park halved; bus stop and bike racks.", "Small animal cages → butterfly garden."] },
        { role: "Body 2", idea: "Animal areas and facilities.", develop: ["Monkey house → monkey forest; elephant house → grassland.", "Seal pool → seal and penguin coast.", "Big cat cages → tiger reserve.", "Empty land → education centre + children's farm.", "Café → restaurant and gift shop."] },
      ],
      language: ["was replaced by", "has been turned into", "has been reduced in size", "remains in the same position", "natural habitats", "in place of", "has been extended to include"],
    },
    samples: [
      {
        approach: "Cages to habitats, area by area",
        text: `The maps compare the layout of Riverside City Zoo in 1995 with its layout today.

Overall, the zoo has been transformed from a place where animals were kept in cages and buildings into one where they live in open, more natural habitats. In addition, more space is now given to education and families, while less is used for parking. Park Road, the main path and the position of the entrance have remained unchanged.

Along Park Road, the entrance and ticket office of 1995 has become an entrance and visitor centre. The car park next to it has been reduced to roughly half its original size, and the space this freed up is now occupied by a bus stop and bike racks. Further east, the row of small animal cages was removed and replaced by a butterfly garden.

Between the road and the main path, the monkey house has been turned into a monkey forest, the elephant house has made way for an area of grassland, and the seal pool has been developed into a coast for both seals and penguins. South of the path, the big cat cages have been replaced by a tree-covered tiger reserve. The empty land of 1995 is now home to an education centre and a children's farm, and the café and gift shop has been upgraded to a restaurant and gift shop.`,
        notes: {
          ta: "Every change on the maps is reported accurately, together with the features that stayed the same. The overview identifies the main trend (cages to natural habitats) and two further developments (more education and family space, less parking), which shows clear analysis.",
          cc: "The description moves logically through the site from the road to the areas north and south of the main path. Location phrases ('Along Park Road', 'Further east', 'Between the road and the main path', 'South of the path') make the organisation easy to follow.",
          lr: "A wide range of change vocabulary is used naturally and without repetition: 'transformed', 'reduced to roughly half its original size', 'freed up', 'made way for', 'developed into', 'is now home to', 'upgraded'. Labels are paraphrased where possible.",
          gra: "Accurate present perfect passives ('has been reduced', 'has been turned into'), past passives for completed changes, relative clauses ('a place where animals were kept', 'the space this freed up') and well-controlled complex sentences. Error-free.",
        },
        study: {
          grammar: [
            ["Present perfect passive for changes up to now", "the monkey house has been turned into a monkey forest", "Shows a change that is complete and still true today."],
            ["Relative clause with 'where'", "a place where animals were kept in cages and buildings", "Describes a place and what happens there."],
            ["Contact relative clause (no 'that')", "the space this freed up is now occupied by a bus stop and bike racks", "'that' or 'which' can be left out when it is the object."],
          ],
          vocab: [
            ["transformed", "changed completely"],
            ["habitats", "the natural homes of animals or plants"],
            ["occupied", "used or filled"],
            ["upgraded", "made better or bigger"],
            ["layout", "the way the parts of a place are arranged"],
          ],
          phrases: ["reduced to roughly half its original size", "made way for", "is now home to", "have remained unchanged"],
          sentences: ["Overall, the zoo has been transformed from a place where animals were kept in cages and buildings into one where they live in open, more natural habitats."],
        },
      },
      {
        approach: "What stayed, then what changed by purpose",
        text: `The two maps illustrate how Riverside City Zoo has changed between 1995 and the present day.

It is clear that the zoo has been redesigned with animal welfare and visitor learning in mind. All of the cages and animal houses have disappeared and been replaced by open, landscaped enclosures, and new educational facilities have been added. By contrast, the basic structure of the site, with Park Road to the north and the main path running across the middle, is the same as before.

Turning first to the animals, the most noticeable development is that buildings have given way to natural spaces. The monkeys, which used to live in a monkey house, now have a forest, while the elephants have moved from an elephant house onto grassland. Similarly, the big cat cages in the south-west corner have been converted into a tiger reserve planted with trees, and the seal pool has been extended in use to include penguins. Even the small animal cages beside the road have gone, and a butterfly garden stands in their place.

As for facilities, the land that was empty in 1995 is now divided between an education centre and a children's farm. Near the entrance, which now includes a visitor centre, the car park has shrunk considerably to make room for a bus stop and bike racks. Finally, the café and gift shop in the south-east has expanded into a restaurant and gift shop.`,
        notes: {
          ta: "All the changes are covered accurately, and the overview gives a clear purpose-based interpretation (animal welfare and learning) supported by the data, as well as what has stayed the same. Nothing is invented or misreported.",
          cc: "Organisation by purpose (animals, then facilities) is clear and effective, signposted by 'Turning first to the animals' and 'As for facilities'. Cohesive devices such as 'Similarly', 'By contrast', 'Even' and 'Finally' are used accurately.",
          lr: "Precise and varied: 'with animal welfare and visitor learning in mind', 'landscaped enclosures', 'have given way to', 'converted into', 'stands in their place', 'shrunk considerably', 'make room for', 'expanded into'.",
          gra: "Wide, accurate range: 'used to' for a past situation, passives with 'have disappeared and been replaced', relative clauses (defining and non-defining), a participle phrase ('planted with trees') and 'with' + object + participle ('with Park Road to the north and the main path running across the middle'). Error-free.",
        },
        study: {
          grammar: [
            ["'used to' for a past situation", "The monkeys, which used to live in a monkey house, now have a forest", "Contrasts a past situation with the present."],
            ["'with' + noun + participle", "with Park Road to the north and the main path running across the middle", "Adds a description of a place in one phrase."],
            ["Two passives sharing one auxiliary", "All of the cages and animal houses have disappeared and been replaced", "Avoids repeating 'have'."],
          ],
          vocab: [
            ["welfare", "health and happiness"],
            ["enclosures", "areas surrounded by fences where animals are kept"],
            ["landscaped", "designed with plants and natural features"],
            ["considerably", "by a large amount"],
            ["noticeable", "easy to see"],
          ],
          phrases: ["with animal welfare and visitor learning in mind", "have given way to", "stands in their place", "make room for"],
          sentences: ["It is clear that the zoo has been redesigned with animal welfare and visitor learning in mind."],
        },
      },
    ],
  },
];
