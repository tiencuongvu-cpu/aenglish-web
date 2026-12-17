/** C2 Unit 2, "Cities of tomorrow". Original material, written to the CEFR. The city of Sông Mai and all figures are invented. */
import type { CourseUnit } from "../types";

export const C2_02: CourseUnit = {
  level: "C2",
  no: 2,
  code: "C2-02",
  title: "Cities of tomorrow",
  theme: "Urban futures",
  topic: "places",
  ielts: "Writing Task 1 at Band 9: selecting and grouping the key features of a complex table",
  goals: [
    "read a policy brief on urban growth and match headings, check facts and complete sentences",
    "use fronting, inversion, cleft sentences and end-weight to control what the reader notices",
    "follow a panel discussion on urban density and note precise figures and positions",
    "use the rhythm of formal English: stressed content words, weak forms and well-placed pauses",
    "describe a well-designed public place for two minutes",
    "select the key features of a complex table for a Band 9 Task 1 report, and write a Task 2 essay and a policy recommendation",
  ],

  warmup: {
    intro: "Work in pairs. Picture the city or town where you live twenty-five years from now.",
    questions: [
      "What will be better about it, and what might be worse?",
      "If you were in charge of planning, what is the first thing you would change?",
      "Would you rather live in an apartment in the centre or a house on the edge of the city? Why?",
    ],
  },

  reading: {
    title: "Cooler, denser, fairer: a policy brief for a growing city",
    lead: "Sông Mai is an imagined provincial city used as a case study. This brief sets out how it could grow without repeating the mistakes of the past.",
    paras: [
      "Few decisions shape the lives of ordinary people as profoundly, or for as long, as those made about the form of a city. A road, once built, may carry traffic for a century; a neighbourhood laid out around cars will be difficult to reorganise around people. This brief sets out a strategy for Sông Mai, a provincial city of around 600,000 inhabitants that is expected, on current trends, to reach one million by 2050. Its purpose is not to predict the future but to identify the decisions that will be hardest to reverse, and to recommend how they should be made. The figures used are illustrative rather than official.",
      "Of particular concern is the pattern of growth over the past fifteen years. Rather than becoming denser, the city has spread outwards along its main roads, converting rice fields into low-rise housing estates that are poorly served by public transport. The consequences are predictable. Residents of the new estates depend heavily on motorbikes and, increasingly, on private cars; journeys to work have lengthened; and the cost of extending water, drainage and electricity networks to scattered developments has risen faster than the city's revenue. Sprawl, in short, is not merely an aesthetic problem. It is an expensive one, and its costs are paid for decades.",
      "The obvious alternative is higher density, but density is a word that alarms many residents, who associate it with overcrowding, noise and a loss of light. Such fears are understandable, yet they confuse density with poor design. What makes a dense neighbourhood unpleasant is rarely the number of people living there; it is the absence of shade, open space and safe routes on foot. Well-designed districts in many Asian cities house large numbers of people in mid-rise buildings of six to ten storeys, arranged around courtyards and small parks, with shops and schools within a ten-minute walk. It is this model, rather than either sprawl or isolated tower blocks, that the brief recommends.",
      "Less visible than traffic, but potentially more dangerous, is the problem of urban heat. Hard surfaces such as concrete and asphalt absorb heat during the day and release it at night, so that the centre of a city can be several degrees warmer than the surrounding countryside. In a climate where summer temperatures already exceed 38°C on many days, this difference is far from trivial: it affects sleep, productivity and, in particular, the health of older residents. The measures that reduce it are well understood and relatively cheap: planting street trees, protecting existing lakes and ponds, painting roofs in light colours, and requiring new buildings to allow air to flow between them.",
      "Closely related is the management of water. For much of its history, Sông Mai coped with heavy rain by letting it soak into fields and drain into the river. As those fields have been paved over, the water has had nowhere to go, and flooding after summer storms has become a regular event in several districts. Building ever larger drains is one response, but it simply moves the problem downstream. A more resilient approach treats rainwater as a resource rather than a nuisance: parks designed to flood safely, permeable pavements that let water pass through, and rooftop gardens that slow the flow during storms. Such features also cool the city, so a single investment serves two purposes.",
      "None of these measures will succeed unless the way people move around the city changes. The brief does not recommend banning motorbikes, which remain the most practical form of transport for most households. It does recommend reallocating street space gradually: wider, shaded pavements on the busiest routes, protected lanes for bicycles and electric scooters, and a network of rapid buses running on dedicated lanes. Experience elsewhere suggests that a bus line becomes attractive only when services run at least every ten minutes; anything less frequent, and passengers return to their own vehicles. Only by guaranteeing such frequency from the first day of operation will the city persuade residents that public transport is a genuine alternative.",
      "A further risk is that improvements of this kind benefit some residents far more than others. When a neighbourhood gains trees, parks and a good bus service, property prices tend to rise, and long-standing tenants may find themselves unable to stay. To prevent this, the brief proposes that at least a fifth of the housing in every new district be reserved for households on modest incomes, and that street traders, who give many Vietnamese streets their character, be offered designated spaces rather than simply moved on. A city that becomes greener but less affordable will have solved one problem by creating another.",
      "It is worth remembering that what policies look like on paper and what they achieve in practice can differ considerably. Plans that are imposed without consultation tend to meet resistance, whereas those developed with residents are more likely to be respected once built. The brief therefore recommends that every major project begin with a public exhibition and a period of comment of no less than sixty days, and that pilot schemes, such as closing a single street to traffic on Sunday mornings, be tested on a small scale before being made permanent. Small, visible successes build the trust on which larger changes depend.",
      "Gone are the days when a city could grow simply by adding roads and housing at its edges. The decisions facing Sông Mai over the next decade are, for the most part, not technical; the technical solutions are already known. They are decisions about priorities, about whether the city will be organised around the movement of vehicles or the lives of the people who live in it. The recommendations in this brief rest on a simple conviction: that a city which is cool, compact and fair is not a luxury to be afforded once growth is complete, but the condition on which healthy growth depends.",
    ],
    words: 0,
    tasks: [
      {
        kind: "headings",
        title: "IELTS Reading: Matching headings",
        instruction: "Choose the correct heading for paragraphs B, C, D, E and G from the list of headings. There are more headings than paragraphs.",
        headings: [
          "Making room for rainwater",
          "Why spreading outwards costs more than it seems",
          "Protecting the people improvements might push out",
          "Banning private vehicles from the centre",
          "A hidden threat to health and sleep",
          "Separating crowding from good density",
          "The rising price of farmland",
          "Learning from residents' complaints",
        ],
        items: [
          { para: "Paragraph B", answer: 1 },
          { para: "Paragraph C", answer: 5 },
          { para: "Paragraph D", answer: 4 },
          { para: "Paragraph E", answer: 0 },
          { para: "Paragraph G", answer: 2 },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the text? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "If present trends continue, Sông Mai will have about one million inhabitants by 2050.", answer: "TRUE" },
          { q: "Most new housing in Sông Mai over the past fifteen years has been built in tall apartment blocks.", answer: "FALSE" },
          { q: "The city's revenue has fallen over the past fifteen years.", answer: "NOT GIVEN" },
          { q: "Painting roofs in light colours is the cheapest way to reduce urban heat.", answer: "NOT GIVEN" },
          { q: "Several districts of Sông Mai now flood regularly after summer storms.", answer: "TRUE" },
          { q: "The brief recommends that motorbikes be banned from the busiest routes.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer.",
        items: [
          "A bus line becomes attractive only when services run at least every [[ten minutes|10 minutes]].",
          "At least a fifth of the housing in every new district should be reserved for households on [[modest incomes]].",
          "Every major project should begin with a public exhibition and a period of comment of no less than [[sixty days|60 days]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["sprawl", "noun", "the uncontrolled spread of a city into the land around it", "Decades of sprawl have left the town with no clear centre."],
      ["low-rise", "adj", "(of buildings) having only a few floors", "The village is mostly low-rise, with nothing above three floors."],
      ["storey", "noun", "one level of a building (British spelling)", "Our office is on the top storey of an old warehouse."],
      ["absorb", "verb", "take in heat, liquid or energy", "Dark clothing absorbs more heat than white clothing."],
      ["trivial", "adj", "small and unimportant", "A two-degree rise may sound trivial, but it can change a whole growing season."],
      ["resilient", "adj", "able to recover quickly from damage or difficulty", "The new sea wall should make the harbour more resilient to storms."],
      ["permeable", "adj", "allowing liquid or gas to pass through", "Gravel car parks are permeable, so rain drains away quickly."],
      ["nuisance", "noun", "something annoying that causes problems", "Leaves blocking the drains are a nuisance every autumn."],
      ["reallocate", "verb", "give something to a different use or person", "The school reallocated part of its budget to the library."],
      ["dedicated", "adj", "used only for one particular purpose", "The hospital has a dedicated entrance for ambulances."],
      ["long-standing", "adj", "having existed or lasted for a long time", "The two firms have a long-standing agreement to share data."],
      ["consultation", "noun", "the process of asking people for their opinions before deciding", "The new timetable was introduced without any consultation with parents."],
      ["pilot", "adj", "done on a small scale to test something before it is used widely", "A pilot scheme in two schools showed promising results."],
      ["compact", "adj", "using space efficiently; closely packed together", "A compact town is easier to cross on foot or by bicycle."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word from the list above. Change the form if you need to.",
        items: [
          "The new estate has a [[dedicated]] lane for buses and nothing else.",
          "Concrete [[absorbs]] heat all day and releases it slowly at night.",
          "Before the council changes the market, there will be a full public [[consultation]].",
          "Under the plan, part of the car park will be [[reallocated]] to a children's playground.",
          "The scheme will start as a [[pilot]] in one district before it is extended.",
          "The flood showed that the old drainage system was far from [[resilient]].",
        ],
      },
    ],
  },

  grammar: {
    title: "Information structure: fronting and end-weight",
    notice:
      "Look at how these sentences from the brief begin. What would the usual order be? Why has the writer changed it? Of particular concern is the pattern of growth. / Less visible than traffic, but potentially more dangerous, is the problem of urban heat. / Closely related is the management of water. / Only by guaranteeing such frequency … will the city persuade residents. / Gone are the days when …",
    rules: [
      ["Fronted phrase + be + long subject", "Closely related is the management of water.", "The fronted phrase links back to what came before; the new, heavy topic comes last, where the reader notices it most. Formal written style."],
      ["Comparative fronting", "Less visible than traffic, but potentially more dangerous, is the problem of urban heat.", "Compares the new topic with the last one, then saves the new topic for the end of the sentence."],
      ["Only by / Only when / Not until + inversion", "Only by guaranteeing such frequency from the first day of operation will the city persuade residents", "Emphasises the one condition that must be met. The auxiliary (will, can, did) comes before the subject."],
      ["Cleft sentences: It is … that / What … is", "It is this model, rather than either sprawl or isolated tower blocks, that the brief recommends.", "Puts one element in focus and contrasts it with the alternatives."],
      ["End-weight with it (extraposition)", "It is worth remembering that what policies look like on paper and what they achieve in practice can differ considerably.", "A long clause sounds heavy at the start of a sentence, so it moves to the end and it fills the subject position."],
    ],
    signals: {
      head: ["Fronted element", "Typical frames"],
      rows: [
        ["Adjective or prepositional phrase", "Of particular concern is … / Central to the plan is … / Closely related is …"],
        ["Comparative", "Less visible, but no less important, is … / More worrying still is …"],
        ["Restrictive or negative", "Only by … will … / Not until … did … / Rarely has …"],
        ["Past participle", "Gone are the days when … / Attached to the report is …"],
      ],
    },
    trap: [
      {
        wrong: "Of particular concern the pattern of growth is.",
        right: "Of particular concern is the pattern of growth.",
        why: "After a fronted phrase like this, the verb be comes before the subject, so that the long subject ends the sentence.",
      },
      {
        wrong: "Only by guaranteeing frequency the city will persuade residents.",
        right: "Only by guaranteeing frequency will the city persuade residents.",
        why: "Only + a phrase at the start of the sentence triggers question-style inversion: auxiliary before subject.",
      },
      {
        wrong: "That the city must reduce traffic, protect its lakes and plant thousands of trees over the next decade is clear.",
        right: "It is clear that the city must reduce traffic, protect its lakes and plant thousands of trees over the next decade.",
        why: "A very long subject at the start sounds heavy, a common result of translating \"Việc … là rõ ràng\" word for word. Use it and move the clause to the end.",
      },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the option that is grammatically correct.",
        items: [
          { q: "Only when the buses run every ten minutes ___ leave their motorbikes at home.", options: ["residents will", "will residents", "residents"], answer: 1 },
          { q: "___ is the lack of shade on the new estates.", options: ["Of greatest concern", "It is of greatest concern", "Greatest concerning"], answer: 0 },
          { q: "___ the city needs is not more roads but better buses.", options: ["That", "What", "It"], answer: 1 },
          { q: "It was the residents, not the planners, ___ suggested closing the street on Sundays.", options: ["who", "which", "what"], answer: 0 },
          { q: "Gone ___ when a city could simply build outwards.", options: ["the days were", "the days are", "are the days"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B. One word",
        instruction: "Complete each sentence with ONE word.",
        items: [
          "Central to the plan [[is]] a network of shaded pavements.",
          "Not until the third flood in a year [[did]] the council act.",
          "[[It]] is worth remembering that every road we build today will shape the city for a century.",
          "[[What]] residents want most is shade and safe pavements.",
          "Rarely [[has]] a single policy changed a city so quickly.",
        ],
      },
      {
        kind: "open",
        title: "C. Rewrite for emphasis",
        instruction: "Rewrite each sentence, starting with the words in brackets.",
        items: [
          { q: "The cost of extending water pipes to scattered estates is more worrying than traffic. (More worrying …)", answer: "More worrying than traffic is the cost of extending water pipes to scattered estates." },
          { q: "The city will only win residents' trust by consulting them early. (Only by …)", answer: "Only by consulting residents early will the city win their trust." },
          { q: "That the new park also reduces flooding is remarkable. (It …)", answer: "It is remarkable that the new park also reduces flooding." },
          { q: "The brief recommends mid-rise districts, not tower blocks. (It is …)", answer: "It is mid-rise districts, not tower blocks, that the brief recommends." },
          { q: "A map of the proposed cycle lanes is attached to the report. (Attached to …)", answer: "Attached to the report is a map of the proposed cycle lanes." },
        ],
      },
    ],
  },

  listening: {
    title: "City Forum: up or out?",
    context:
      "You will hear a panel discussion on a radio programme. An urban planner, Dr Ngô Thanh Vân, and a transport economist, Professor Martin Hale, discuss whether growing cities should build upwards or outwards.",
    speakers: {
      Moderator: "male, Vietnamese accent, radio presenter, brisk and friendly",
      "Dr Vân": "female, Vietnamese accent, urban planner, warm and persuasive",
      "Professor Hale": "male, Australian, transport economist, dry and careful",
    },
    script: [
      ["Moderator", "Good evening and welcome to City Forum. Tonight's question is one that every growing city in Vietnam has to face: should we build up, or build out? With me are Dr Ngô Thanh Vân, an urban planner, and Professor Martin Hale, who works on the economics of transport. Dr Vân, let's start with you."],
      ["Dr Vân", "Thank you. My answer, perhaps unsurprisingly, is that we should build up, but not too far up. When people hear the word density, they picture forty-storey towers. That's not what I'm arguing for. The most liveable neighbourhoods I know are mid-rise, roughly six to eight storeys, with shops at street level and a school within walking distance. What makes them work isn't height; it's the fact that daily life can happen on foot."],
      ["Moderator", "Professor Hale, you're more sceptical."],
      ["Professor Hale", "I am, a little. I don't disagree with the vision; it's an attractive one. My concern is cost. Land in city centres is expensive, and building at density needs excellent infrastructure from day one: drains, transport, schools. If those arrive late, and in my experience they usually do, you end up with all the crowding of a dense district and none of the benefits. Building outwards is cheaper up front, which is precisely why governments keep doing it."],
      ["Moderator", "Up front. Is that the key phrase?"],
      ["Professor Hale", "It is, and I'll concede the point Dr Vân is about to make. Over thirty or forty years, sprawl costs more. Every extra kilometre of road, pipe and cable has to be maintained forever. One estimate I worked on for a provincial city suggested that servicing a scattered district cost roughly one and a half times as much per household as servicing a compact one."],
      ["Dr Vân", "Thank you for making my argument for me!"],
      ["Professor Hale", "You're welcome. But the problem is that the savings arrive decades later, and the bills arrive now. Unless you can solve that financing problem, the vision stays on paper."],
      ["Moderator", "So how do you solve it?"],
      ["Dr Vân", "One approach is what's sometimes called land value capture. When the city builds, say, a new bus line, the land near the stops becomes more valuable. The city can recover part of that increase, through a charge on new developments, and use it to pay for the infrastructure. It's not a magic solution, but it does connect the people who benefit with the people who pay."],
      ["Professor Hale", "I'd support that, with one condition: it must be transparent. Publish what's collected and what it's spent on, street by street. If residents think the money is disappearing, they'll oppose every project, however good it is."],
      ["Moderator", "Let's talk about heat, because it's an issue our listeners raise constantly, especially in June and July. Does density make cities hotter?"],
      ["Dr Vân", "It can, if it's badly designed. Packed concrete with no trees is an oven. But density also means you can afford to protect large green spaces elsewhere, rather than paving over everything. In one district we studied, simply planting trees along the main road made the pavement about seven degrees cooler in the afternoon. Shade is the cheapest air conditioning there is, and unlike air conditioning, it doesn't make the street outside any hotter."],
      ["Moderator", "Professor Hale, a final word."],
      ["Professor Hale", "I'd say this: the real choice isn't up versus out. It's planned versus unplanned. A well-planned edge can work; a badly planned centre can fail. What matters is that the infrastructure arrives before the residents do, not ten years after them."],
      ["Dr Vân", "I'd agree with that, though I'd put it slightly differently: people first in the design, infrastructure first in the timetable."],
      ["Moderator", "A neat place to stop. Thank you both."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening: Multiple choice",
        instruction: "Choose the correct answer.",
        items: [
          {
            q: "What kind of neighbourhood does Dr Vân recommend?",
            options: ["towers of around forty storeys with large parks", "mid-rise buildings where daily life can happen on foot", "low-rise estates at the edge of the city"],
            answer: 1,
          },
          {
            q: "Professor Hale's main concern about dense development is that",
            options: ["the infrastructure it needs often arrives late.", "residents dislike living in tall buildings.", "it makes cities hotter in summer."],
            answer: 0,
          },
          {
            q: "Which point does Professor Hale concede?",
            options: ["Building outwards is cheaper in the long term.", "Land value capture rarely works in practice.", "Over several decades, sprawl costs more."],
            answer: 2,
          },
          {
            q: "At the end of the discussion, both speakers agree that",
            options: ["the timing of infrastructure is crucial.", "cities should stop building at their edges.", "height is the main factor in how liveable a district is."],
            answer: 0,
          },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Note completion",
        instruction: "Complete the notes. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.",
        items: [
          "Liveable districts: roughly six to [[eight|8]] storeys",
          "Servicing a scattered district: about [[one and a half|1.5]] times the cost per household",
          "Financing idea: land value [[capture]]",
          "Hale's condition for this idea: it must be [[transparent]]",
          "Trees along one main road: pavement about [[seven degrees|7 degrees]] cooler in the afternoon",
          "Hale: the real choice is planned versus [[unplanned]]",
        ],
      },
    ],
  },

  pron: {
    title: "Rhythm in formal speech",
    explain: [
      "English rhythm is built on stressed syllables. In formal speech the content words (nouns, main verbs, adjectives) are stressed, and the small grammar words between them are reduced: of /əv/, to /tə/, and /ən/, the /ðə/, can /kən/.",
      "Long formal sentences are spoken in chunks, with a short pause after each. A fronted phrase is its own chunk: Of particular CONCERN | is the PATTERN of GROWTH.",
      "A grammar word keeps its strong form when it ends a sentence or is stressed for contrast: What are you thinking OF? /ɒv/. Yes, we CAN. /kæn/",
    ],
    drill: [
      "Of particular CONCERN | is the PATTERN of GROWTH.",
      "CLOSELY RELATED | is the MANAGEMENT of WATER.",
      "LESS VISIBLE than TRAFFIC, | but POTENTIALLY more DANGEROUS, | is the PROBLEM of URBAN HEAT.",
      "ONLY by GUARANTEEING FREQUENCY | will the CITY PERSUADE RESIDENTS.",
      "GONE are the DAYS | when a CITY could GROW | SIMPLY by ADDING ROADS.",
      "SHADE is the CHEAPEST AIR CONDITIONING there IS.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Strong or weak?",
        instruction: "Say each sentence aloud at natural speed. Is the word in capitals said in its strong or its weak form?",
        items: [
          { q: "the management OF water", options: ["strong form", "weak form"], answer: 1 },
          { q: "What are you thinking OF?", options: ["strong form", "weak form"], answer: 0 },
          { q: "We need TO act before the next flood.", options: ["strong form", "weak form"], answer: 1 },
          { q: "\"Can the city afford it?\" \"Yes, it CAN.\"", options: ["strong form", "weak form"], answer: 0 },
          { q: "trees AND parks", options: ["strong form", "weak form"], answer: 1 },
          { q: "That's not the plan we're arguing FOR.", options: ["strong form", "weak form"], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you live in a city, a town or the countryside?",
      "What do you like most about the area where you live?",
      "How do you usually get around your city?",
      "Is there enough green space where you live?",
    ],
    card: {
      cue: "Describe a place in a city that you think is well designed.",
      points: ["where it is and what it is used for", "what its design is like", "who uses it and how"],
      explain: "and explain why you think it works well.",
    },
    notes: [
      "small square, old part of Huế, near aunt's house",
      "courtyard: covered market, primary school, row of cafés",
      "four huge old trees kept; pale stone, not dark concrete",
      "users change through the day: traders, children, families",
      "works: many purposes, modest design, no cars",
    ],
    model: {
      band: "Band 9",
      text:
        "The place I'd like to describe is a small square in the old part of Huế, not far from where my aunt lives. It's not the kind of place that turns up on postcards, which is partly why I'm so fond of it. It's essentially a paved courtyard about the size of two tennis courts, with a covered market along one side, a primary school along another, and a row of little cafés facing them.\n\nWhat strikes you first is how cool it is, even in the middle of summer. There are four enormous old trees, and whoever designed the square had the good sense to build around them rather than cut them down. So by eleven in the morning, when the rest of the city is baking, the whole square is in shade. The paving is a pale stone rather than dark concrete, too, which I gather makes a real difference to the temperature.\n\nAs for who uses it, the honest answer is everyone, just at different times of day. Early in the morning it belongs to the market traders and the older people doing their exercises. Around midday it's full of schoolchildren waiting to be picked up, and in the evening families drift in to eat and chat. Cars aren't allowed in, so parents can let small children run about without keeping one eye on the traffic.\n\nI think it works so well because it wasn't designed for a single purpose. It's a market, a playground and a living room all at once, and the design is modest enough to let people decide how to use it. If I had to sum it up, I'd say it shows that a good public space doesn't need to be grand. It needs shade, somewhere to sit and a reason for people to linger.",
    },
    part3: [
      "What are the biggest challenges facing large cities in Vietnam today?",
      "Should governments encourage people to settle in smaller towns rather than big cities?",
      "How might cities need to change to cope with hotter summers in the future?",
    ],
    phrases: [
      "What strikes you first is …",
      "… had the good sense to …",
      "Early in the morning it belongs to …",
      "The honest answer is …",
      "It's a … and a … all at once.",
      "If I had to sum it up, I'd say …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · IELTS Task 1 (table)",
        task: 1,
        prompt:
          "The table below shows how land in Sông Mai, a provincial city, was used in 2005, 2015 and 2025 (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Land use in Sông Mai (% of the city's total area)",
          head: ["Type of land use", "2005", "2015", "2025"],
          rows: [
            ["Farmland", "48", "36", "25"],
            ["Housing", "18", "27", "34"],
            ["Roads and car parks", "9", "13", "16"],
            ["Industry", "8", "10", "10"],
            ["Parks and green space", "6", "4", "6"],
            ["Lakes and ponds", "7", "5", "4"],
            ["Other", "4", "5", "5"],
          ],
        },
        target: "170–200 words",
        plan: [
          { role: "Intro", idea: "Paraphrase the table", develop: ["how land … was used …, expressed as a percentage of …"] },
          { role: "Overview", idea: "Select two big features, no figures", develop: ["farmland → housing and roads; housing becomes largest", "water area shrinks steadily"] },
          { role: "Body 1", idea: "The main shift, with selected figures", develop: ["farmland 48 → 36 → 25", "housing 18 → 34 (nearly doubled); roads 9 → 16"] },
          { role: "Body 2", idea: "Smaller trends; group the stable categories", develop: ["lakes 7 → 4; green space 6 → 4 → 6", "industry and other: one sentence, range 4–10%"] },
        ],
        model:
          "The table shows how land in the city of Sông Mai was used in 2005, 2015 and 2025, expressed as a percentage of the city's total area.\n\nThe most striking development over the twenty-year period was the large-scale conversion of farmland into housing and roads. By 2025, housing had replaced farmland as the largest category of land use, while the area covered by water steadily shrank.\n\nFarmland accounted for almost half of the city (48%) in 2005, but its share fell continuously, to 36% in 2015 and just 25% in 2025. Over the same period, the proportion devoted to housing nearly doubled, rising from 18% to 34%, and roads and car parks expanded from 9% to 16%.\n\nWater followed a different but equally clear trend: lakes and ponds covered 7% of the city in 2005 but only 4% two decades later. Parks and green space, by contrast, showed a more mixed picture, falling from 6% to 4% in the first decade before recovering to their original level by 2025. The remaining categories, industry and other uses, changed relatively little, each accounting for between 4% and 10% throughout.",
        trap: "There are 21 figures in this table. A Band 9 report does not mention them all: it selects the trends that matter, groups the stable categories in one sentence, and uses figures only to support its points.",
      },
      {
        label: "Writing 2 · IELTS Task 2 (opinion)",
        task: 2,
        prompt:
          "In many countries, large cities are spreading rapidly into the countryside. Some people believe that governments should limit the growth of large cities and invest in smaller towns instead. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "280–330 words",
        plan: [
          { role: "Introduction", idea: "Paraphrase; a qualified position", develop: ["support smaller towns, but limiting cities would be ineffective"] },
          { role: "Body 1", idea: "Concede: the case for redirecting investment", develop: ["congestion, housing costs, lost farmland", "towns losing young people"] },
          { role: "Body 2", idea: "Rebut: why people move to cities", develop: ["opportunity, not infrastructure alone", "restrictions push people into informal housing", "Far more effective, in my view, would be …"] },
          { role: "Body 3 and conclusion", idea: "Invest in towns, but not to hold cities back", develop: ["choice, not necessity", "shape growth rather than limit it"] },
        ],
        model:
          "As many of the world's major cities continue to spread into the surrounding countryside, it has become common to argue that governments should restrict their growth and direct investment towards smaller towns instead. While I accept that smaller towns deserve far more support than they currently receive, I believe that trying to limit the growth of large cities would be both ineffective and, in some respects, counterproductive.\n\nThe case for redirecting investment is not without merit. Large cities concentrate jobs and services, and the result is often congestion, rising housing costs and the loss of farmland at their edges. Smaller towns, meanwhile, lose their young people and struggle to fund schools and hospitals. Investing in these towns could, in principle, ease the pressure on cities while reviving regional economies.\n\nWhat this argument underestimates, however, is why people move to cities in the first place. They are drawn not by infrastructure alone but by opportunity: by the variety of employers, universities and social networks that only a large population can sustain. Restricting housing in big cities rarely stops people arriving; it merely pushes them into informal and overcrowded accommodation. Far more effective, in my view, would be to make large cities grow better rather than slower: denser, better served by public transport and planned around green space instead of roads.\n\nThis is not to say that smaller towns should be neglected. On the contrary, it is precisely because cities will keep growing that regional centres need investment, so that people move by choice rather than out of necessity. Good transport links, reliable internet and well-funded hospitals would allow many towns to attract residents on their own merits.\n\nIn conclusion, governments should invest generously in smaller towns, but not as a way of holding back the cities. The real challenge is not to limit urban growth, but to shape it.",
      },
      {
        label: "Writing 3 · Policy recommendation",
        task: 2,
        prompt:
          "You work in the planning office of Sông Mai. Write one recommendation for the city's policy brief on reducing urban heat. State the recommendation, give the reason for it, and say how it should be put into practice. Use at least two of the information-structure patterns from this unit.",
        target: "110–140 words",
        plan: [
          { role: "Heading and claim", idea: "Name the measure and why it comes first", develop: ["Of all the measures considered, …"] },
          { role: "Detail", idea: "Where, when and how", develop: ["main routes, five years, hottest districts first", "Particularly important is …"] },
          { role: "Condition", idea: "What success depends on", develop: ["Only if … will …", "What the city provides is …; what residents provide is …"] },
        ],
        model:
          "Recommendation 3: Shade on every main route\n\nOf all the measures considered in this brief, the least expensive and most immediately effective is the planting of street trees. The city should plant shade trees along every main route within five years, starting with the four districts that record the highest summer temperatures. Particularly important is the choice of species: trees must be native, tolerant of flooding and planted with enough space for their roots, or many will not survive their first dry season.\n\nResidents must also be involved from the outset. Only if neighbours agree to water young trees during their first summer will survival rates be high enough to justify the investment. What the city provides is the trees; what residents provide is the care.",
        trap: "Fronting and inversion are strong tools. Use two or three in a short text, not one in every sentence, or the style becomes heavy and unnatural.",
      },
    ],
  },

  study: {
    grammar: [
      ["fronted phrase + be + subject", "Closely related is the management of water", "link back to the last point, then put the new topic last"],
      ["Only by + inversion", "Only by guaranteeing such frequency from the first day of operation will the city persuade residents", "stress the one condition that must be met"],
      ["cleft for focus and contrast", "It is this model, rather than either sprawl or isolated tower blocks, that the brief recommends", "focus on one option and reject the others"],
      ["Gone are the days when …", "Gone are the days when a city could grow simply by adding roads and housing at its edges", "a formal way to contrast past and present"],
    ],
    vocab: [
      ["sprawl", "uncontrolled spread of a city"],
      ["resilient", "able to recover quickly from damage"],
      ["permeable", "letting liquid pass through"],
      ["reallocate", "give to a different use"],
      ["dedicated", "used for one purpose only"],
      ["long-standing", "existing for a long time"],
    ],
    phrases: [
      "on current trends",
      "poorly served by public transport",
      "within a ten-minute walk",
      "a resource rather than a nuisance",
      "serve two purposes",
      "cheaper up front",
      "from day one",
      "on their own merits",
    ],
    sentences: [
      "Sprawl, in short, is not merely an aesthetic problem.",
      "Small, visible successes build the trust on which larger changes depend.",
      "The real challenge is not to limit urban growth, but to shape it.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use ONE word in each gap.",
      items: [
        "Only by planting more trees [[will|can]] the city stay cool in summer.",
        "Unplanned urban [[sprawl]] eats up farmland and lengthens journeys to work.",
        "[[Closely]] related to heat is the problem of flooding.",
        "[[What]] the district lacks is a reliable bus service.",
        "The new lanes are [[dedicated]] to buses and bicycles only.",
        "Gone [[are]] the days when every family needed a car.",
      ],
    },
  ],

  vnTip:
    "Tiếng Việt hay đặt phần dài ở đầu câu (\"Việc thành phố phải giảm ùn tắc ... là rõ ràng\"). Trong văn trang trọng tiếng Anh, hãy đưa phần dài, mang thông tin mới xuống cuối câu: dùng \"It is clear that ...\" hoặc đảo ngữ sau cụm đứng đầu (\"Of particular concern is ...\"). Với Task 1, đừng liệt kê mọi con số: chọn 3–4 xu hướng chính và gộp các nhóm ít thay đổi vào một câu.",
};
