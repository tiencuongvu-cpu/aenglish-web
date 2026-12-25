import type { Task2Prompt } from "../types";

const PROBLEM_SOLUTION =
  "This question has two parts. Answer BOTH, one per body paragraph. The best essays link them: each solution should answer a problem you explained, so the essay reads as one logical argument.";

/** More Task 2 prompts added 25 Dec 2026 for mocks 91+ (original). */
export const TASK2_PROBLEM_D: Task2Prompt[] = [
  {
    id: "t2-problem-19",
    task: 2,
    type: "problem",
    topic: "globalisation",
    title: "Too many tourists in popular places",
    prompt:
      "Some of the world's most popular tourist destinations are now overcrowded with visitors for much of the year.\n\nWhat problems does this cause? What measures could be taken to solve them?",
    plan: {
      thinking: [
        PROBLEM_SOLUTION,
        "Problems: damage to historic sites and nature, rising rents as homes become holiday rentals, local residents pushed out, traffic and rubbish, worse experience for tourists themselves.",
        "Solutions: limit numbers (timed tickets, daily caps), tourist taxes spent on repairs and local services, rules on short-term rentals, promote less famous places and off-peak seasons.",
        "Link each solution to a problem: caps → damage; rental rules → housing; taxes → costs; spreading visitors → crowding.",
      ],
      thesis: "Overcrowding damages heritage sites and makes life harder for local people, but these problems can be reduced by managing visitor numbers and making tourism pay for its costs.",
      paragraphs: [
        { role: "Introduction", idea: "Topic + preview of both parts.", develop: [] },
        { role: "Body 1", idea: "Problems: physical damage, housing, daily life, the visitor experience.", develop: ["Example: a historic old town where homes become holiday flats."] },
        { role: "Body 2", idea: "Solutions matched to the problems.", develop: [] },
        { role: "Conclusion", idea: "Summarise both parts.", develop: [] },
      ],
      language: ["overtourism", "heritage sites", "short-term rentals", "the cost of living", "visitor caps", "a tourist tax", "off-peak seasons", "spread the benefits"],
    },
    samples: [
      {
        approach: "Damage and local life → limits and a tourist tax",
        text: `Cheap flights and social media have turned a number of cities, islands and historic sites into places that are packed with visitors almost all year round. While tourism brings money and jobs, overcrowding on this scale creates serious problems for the places themselves and for the people who live there. However, I believe these problems can be eased by controlling visitor numbers and making sure tourism pays for the damage it causes.

The most visible problem is physical damage. When millions of people walk through an ancient temple or along a narrow mountain path every year, stone steps wear away, paintings fade and plants are trampled, so the very attractions that draw visitors begin to deteriorate. A less obvious but equally serious issue is the effect on residents. In many historic city centres, owners have discovered that they can earn far more by renting flats to tourists for a few nights than to local families for a year. As a result, rents rise, long-term residents are forced to move to the suburbs, and some old neighbourhoods are left with more holiday flats than homes. Those who remain often have to cope with crowded buses, noise late at night and streets full of rubbish. Ironically, even tourists suffer, as it is hard to enjoy a famous view while queuing behind thousands of other people.

There are several practical solutions. To protect fragile sites, authorities can introduce timed tickets and a maximum number of visitors per day, as some famous monuments already do. To protect housing, cities can limit the number of nights a home may be rented out to tourists each year, or require owners to apply for a licence. A modest tourist tax added to hotel bills would also help, provided that the money is spent on repairing heritage sites, cleaning streets and improving public transport for residents. Finally, governments and travel companies can encourage visitors to explore less famous places and to travel outside the busiest months, which would spread both the crowds and the income more evenly.

In conclusion, overcrowding threatens the very places people travel to see and makes daily life difficult for local communities. By limiting visitor numbers, regulating holiday rentals and using tourist taxes wisely, destinations can continue to welcome visitors without being overwhelmed by them.`,
        notes: {
          ta: "Both parts of the question are answered fully and in balance. The problems are explained with clear cause and effect, and every solution is linked directly to one of those problems, which gives the essay a strong, logical line of argument.",
          cc: "Paragraphs are clearly organised: Body 1 moves from visible to less visible problems, and Body 2 uses purpose phrases ('To protect fragile sites', 'To protect housing') that mirror the problems. Linking ('As a result', 'Ironically', 'provided that', 'Finally') is precise and natural.",
          lr: "Precise, wide-ranging vocabulary: 'packed with visitors', 'wear away', 'trampled', 'deteriorate', 'long-term residents', 'cope with', 'fragile sites', 'apply for a licence', 'a modest tourist tax', 'overwhelmed'. Collocations are accurate and natural.",
          gra: "A wide range of complex structures used accurately: 'the very attractions that draw visitors', comparative structures ('far more by renting… than'), passives ('are forced to move', 'are left with'), 'provided that' for a condition, and purpose infinitives at the start of sentences. Error-free.",
        },
        study: {
          grammar: [
            ["'the very' for emphasis", "the very attractions that draw visitors begin to deteriorate", "Stresses the irony that the attractions themselves are harmed."],
            ["'provided that' for a condition", "provided that the money is spent on repairing heritage sites", "Means 'only if'; useful when a solution depends on something."],
            ["Purpose infinitive at the start", "To protect fragile sites, authorities can introduce timed tickets", "Links each solution to the problem it solves."],
          ],
          vocab: [
            ["trampled", "damaged by people walking on it"],
            ["deteriorate", "become worse"],
            ["fragile", "easily damaged"],
            ["licence", "an official document that gives permission to do something"],
            ["overwhelmed", "affected by too much of something"],
          ],
          phrases: ["packed with visitors", "wear away", "long-term residents", "a modest tourist tax"],
          idioms: [["all year round", "during the whole year"]],
          sentences: ["By limiting visitor numbers, regulating holiday rentals and using tourist taxes wisely, destinations can continue to welcome visitors without being overwhelmed by them."],
        },
      },
      {
        approach: "Problems for places, people and visitors → manage demand and spread it",
        text: `In recent decades, international travel has grown so quickly that some well-known destinations now receive far more visitors than they can comfortably handle. This overcrowding causes environmental, social and economic problems, but they can be tackled if governments manage tourist numbers more actively and distribute visitors more evenly.

Firstly, too many visitors can harm the environment and cultural heritage that make a destination special. Beaches become polluted, coral reefs are damaged by divers and boats, and historic buildings suffer from the constant pressure of crowds. Secondly, overcrowding often changes the character of local communities. As traditional shops are replaced by souvenir stalls and fast-food chains aimed at tourists, the places that once served residents disappear. At the same time, the cost of living rises, because businesses can charge tourist prices for everything from coffee to accommodation. Finally, many local people feel that they receive few of the benefits, since much of the profit goes to international hotel chains and online booking companies, while they deal with the traffic and noise. This can lead to resentment towards visitors.

To address these problems, the first step is to control demand. Destinations can set limits on the number of cruise ships, tour buses or daily visitors, and require advance booking for the most fragile attractions, such as nature reserves and ancient sites. Secondly, local authorities can protect the character of historic areas by restricting the conversion of homes and local shops into tourist businesses. Thirdly, it is important to share the benefits of tourism more fairly. Entrance fees and tourist taxes can be used to fund local schools, clinics and transport, so that residents see a direct return. Lastly, by promoting less visited regions and off-peak travel, national tourism boards can reduce pressure on a few famous spots while bringing income to areas that need it.

In conclusion, overcrowding damages the environment, changes local communities and creates unfair costs for residents. Careful limits on numbers, protection for historic areas and a fairer sharing of tourism income would allow popular destinations to remain attractive for both visitors and the people who call them home.`,
        notes: {
          ta: "A well-developed answer to both parts. Three distinct problems (environmental, social, economic) are explained with examples, and the solutions respond to each of them in turn, so the essay fully covers the task with relevant, extended ideas.",
          cc: "Clear, logical structure with sequencing in both body paragraphs ('Firstly… Secondly… Finally'; 'the first step… Secondly… Thirdly… Lastly'), mirrored so the reader can match solutions to problems. Cohesion within sentences ('As traditional shops are replaced', 'At the same time', 'This can lead to') is natural.",
          lr: "Accurate, sophisticated vocabulary: 'comfortably handle', 'cultural heritage', 'coral reefs', 'souvenir stalls', 'resentment', 'control demand', 'advance booking', 'the conversion of homes', 'a direct return', 'the people who call them home'. Word choice is precise and varied.",
          gra: "Wide range of accurate structures: 'so… that' for result, passives ('are damaged by', 'are replaced by'), participle phrases ('aimed at tourists'), 'so that' for purpose, gerunds after prepositions ('by promoting'), and complex noun phrases. Error-free.",
        },
        study: {
          grammar: [
            ["'so' + adverb + 'that' for a result", "international travel has grown so quickly that some well-known destinations now receive far more visitors", "Shows a strong cause and its result."],
            ["Reduced relative clause with a past participle", "souvenir stalls and fast-food chains aimed at tourists", "Shortens 'which are aimed at tourists'."],
            ["'by' + -ing for method", "by promoting less visited regions and off-peak travel", "Shows how a goal can be achieved."],
          ],
          vocab: [
            ["heritage", "buildings, traditions and places that are important to a country's history"],
            ["resentment", "a feeling of anger because something seems unfair"],
            ["conversion", "the act of changing something into something else"],
            ["distribute", "spread or share out"],
            ["off-peak", "at a less busy time"],
          ],
          phrases: ["comfortably handle", "the cost of living", "advance booking", "a direct return"],
          idioms: [["call them home", "live there and think of it as home"]],
          sentences: ["As traditional shops are replaced by souvenir stalls and fast-food chains aimed at tourists, the places that once served residents disappear."],
        },
      },
    ],
  },
];
