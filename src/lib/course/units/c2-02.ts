/** C2 Unit 2, "Cities of tomorrow". Original material, written to the CEFR. The city of Sông Mai and all figures are invented. */
import type { CourseUnit } from "../types";

export const C2_02: CourseUnit = {
  level: "C2",
  no: 2,
  code: "C2-02",
  title: "Cities of tomorrow",
  theme: "Urban futures",
  topic: "places",
  ielts: "C2 Proficiency Writing: essay and report; C2 Proficiency Speaking: long turn and collaborative task",
  goals: [
    "read a policy brief on urban growth and match headings, check facts and complete sentences",
    "use fronting, inversion, cleft sentences and end-weight to control what the reader notices",
    "follow a panel discussion on urban density and note precise figures and positions",
    "use the rhythm of formal English: stressed content words, weak forms and well-placed pauses",
    "discuss new developments in cities with a partner, then speak for two minutes on a question card (C2 Proficiency Speaking)",
    "write a C2 Proficiency essay that evaluates two texts on city growth, a report on a car-free town centre and a policy recommendation",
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
        title: "Reading skills: Matching headings",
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
        kind: "match",
        title: "C2 Proficiency Reading Part 7: Multiple matching",
        instruction: "For questions 1–9, choose from the paragraphs (A–I). The paragraphs may be chosen more than once.",
        list: "Paragraphs",
        options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G", "Paragraph H", "Paragraph I"],
        items: [
          {
            q: "In which paragraph does the writer stress how long the effects of decisions about a city can last?",
            answer: 0,
          },
          {
            q: "describe the city spreading outwards onto farmland?",
            answer: 1,
          },
          {
            q: "argue that fears about density come from poor design rather than density itself?",
            answer: 2,
          },
          {
            q: "explain why the centre of a city can be warmer than the area around it?",
            answer: 3,
          },
          {
            q: "link increased flooding to the loss of fields?",
            answer: 4,
          },
          {
            q: "say that a common form of transport should not be banned?",
            answer: 5,
          },
          {
            q: "warn that improvements may push long-standing tenants out?",
            answer: 6,
          },
          {
            q: "suggest that involving residents makes plans more likely to succeed?",
            answer: 7,
          },
          {
            q: "argue that the decisions ahead are about priorities rather than technology?",
            answer: 8,
          },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Sentence completion",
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
      "You will hear a panel discussion on a radio programme. An urban planner, Dr Wendy Wright, and a transport economist, Professor Martin Hale, discuss whether growing cities should build upwards or outwards.",
    speakers: {
      Moderator: "male, Vietnamese accent, radio presenter, brisk and friendly",
      "Dr Wright": "female, Vietnamese accent, urban planner, warm and persuasive",
      "Professor Hale": "male, Australian, transport economist, dry and careful",
    },
    script: [
      ["Moderator", "Good evening and welcome to City Forum. Tonight's question is one that every growing city in Vietnam has to face: should we build up, or build out? With me are Dr Wendy Wright, an urban planner, and Professor Martin Hale, who works on the economics of transport. Dr Wright, let's start with you."],
      ["Dr Wright", "Thank you. My answer, perhaps unsurprisingly, is that we should build up, but not too far up. When people hear the word density, they picture forty-storey towers. That's not what I'm arguing for. The most liveable neighbourhoods I know are mid-rise, roughly six to eight storeys, with shops at street level and a school within walking distance. What makes them work isn't height; it's the fact that daily life can happen on foot."],
      ["Moderator", "Professor Hale, you're more sceptical."],
      ["Professor Hale", "I am, a little. I don't disagree with the vision; it's an attractive one. My concern is cost. Land in city centres is expensive, and building at density needs excellent infrastructure from day one: drains, transport, schools. If those arrive late, and in my experience they usually do, you end up with all the crowding of a dense district and none of the benefits. Building outwards is cheaper up front, which is precisely why governments keep doing it."],
      ["Moderator", "Up front. Is that the key phrase?"],
      ["Professor Hale", "It is, and I'll concede the point Dr Wright is about to make. Over thirty or forty years, sprawl costs more. Every extra kilometre of road, pipe and cable has to be maintained forever. One estimate I worked on for a provincial city suggested that servicing a scattered district cost roughly one and a half times as much per household as servicing a compact one."],
      ["Dr Wright", "Thank you for making my argument for me!"],
      ["Professor Hale", "You're welcome. But the problem is that the savings arrive decades later, and the bills arrive now. Unless you can solve that financing problem, the vision stays on paper."],
      ["Moderator", "So how do you solve it?"],
      ["Dr Wright", "One approach is what's sometimes called land value capture. When the city builds, say, a new bus line, the land near the stops becomes more valuable. The city can recover part of that increase, through a charge on new developments, and use it to pay for the infrastructure. It's not a magic solution, but it does connect the people who benefit with the people who pay."],
      ["Professor Hale", "I'd support that, with one condition: it must be transparent. Publish what's collected and what it's spent on, street by street. If residents think the money is disappearing, they'll oppose every project, however good it is."],
      ["Moderator", "Let's talk about heat, because it's an issue our listeners raise constantly, especially in June and July. Does density make cities hotter?"],
      ["Dr Wright", "It can, if it's badly designed. Packed concrete with no trees is an oven. But density also means you can afford to protect large green spaces elsewhere, rather than paving over everything. In one district we studied, simply planting trees along the main road made the pavement about seven degrees cooler in the afternoon. Shade is the cheapest air conditioning there is, and unlike air conditioning, it doesn't make the street outside any hotter."],
      ["Moderator", "Professor Hale, a final word."],
      ["Professor Hale", "I'd say this: the real choice isn't up versus out. It's planned versus unplanned. A well-planned edge can work; a badly planned centre can fail. What matters is that the infrastructure arrives before the residents do, not ten years after them."],
      ["Dr Wright", "I'd agree with that, though I'd put it slightly differently: people first in the design, infrastructure first in the timetable."],
      ["Moderator", "A neat place to stop. Thank you both."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "C2 Proficiency Listening Part 3: Multiple choice",
        instruction: "For each question, choose the answer (A, B, C or D) which fits best according to what you hear.",
        items: [
          {
            q: "What kind of neighbourhood does Dr Wright recommend?",
            options: ["towers of around forty storeys with large parks", "mid-rise buildings where daily life can happen on foot", "low-rise estates at the edge of the city", "districts without any private cars"],
            answer: 1,
          },
          {
            q: "Professor Hale's main concern about dense development is that",
            options: ["the infrastructure it needs often arrives late.", "residents dislike living in tall buildings.", "it makes cities hotter in summer.", "it reduces the value of nearby land."],
            answer: 0,
          },
          {
            q: "Which point does Professor Hale concede?",
            options: ["Building outwards is cheaper in the long term.", "Land value capture rarely works in practice.", "Over several decades, sprawl costs more.", "Tall buildings use less energy."],
            answer: 2,
          },
          {
            q: "At the end of the discussion, both speakers agree that",
            options: ["the timing of infrastructure is crucial.", "cities should stop building at their edges.", "height is the main factor in how liveable a district is.", "parks matter more than public transport."],
            answer: 0,
          },
        ],
      },
      {
        kind: "gaps",
        title: "C2 Proficiency Listening Part 2: Sentence completion",
        instruction: "For each question, complete the sentence with a word or short phrase. Write the words as you hear them.",
        items: [
          "The most liveable districts have buildings of roughly six to [[eight|8]] storeys.",
          "Servicing a scattered district costs about [[one and a half|1.5]] times as much per household.",
          "One way of paying for infrastructure is land value [[capture]].",
          "Professor Hale says this idea works only if it is [[transparent]].",
          "Trees along one main road made the pavement about [[seven degrees|7 degrees]] cooler in the afternoon.",
          "According to Hale, the real choice is between planned and [[unplanned]] growth.",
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
    exam: "C2 Proficiency",
    part1: [
      "Do you live in a city, a town or the countryside?",
      "What do you like most about the area where you live?",
      "How do you usually get around your city?",
      "Is there enough green space where you live?",
    ],
    pictures: [
      "A wide road has been closed to cars on a Sunday morning, and families are cycling and walking along it.",
      "A woman is watering plants on the roof garden of a tall apartment block, with the city spread out below.",
      "Commuters are crowding onto a new elevated metro train during the morning rush hour.",
      "An old street market is busy with shoppers, squeezed between modern glass office towers.",
      "Construction workers are building a large housing estate on what used to be rice fields at the edge of a city.",
    ],
    collab: {
      first: "How might these changes affect the quality of life of people living nearby?",
      task: "Now look at all the pictures. Imagine that a city council is preparing a public consultation called “The city we want in 2050”, and these pictures show some of the issues it will raise.",
      question: "Talk together about the advantages and disadvantages for residents of the developments shown in the pictures.",
      decide: "decide which issue the council should ask residents about first.",
    },
    longTurn: {
      task: "Here is a card with a question for you to talk about. You can use the ideas on the card if you like.",
      question: "Should the growth of large cities be controlled?",
      ideas: ["housing", "jobs", "the countryside"],
      partner: "Would you rather live in a large city or a small town? Why?",
    },
    model: {
      band: "C2 Proficiency: a strong answer (Grade A)",
      text:
        "My instinct is to say yes, but I think “controlled” needs some unpacking, because there's a world of difference between stopping a city from growing and shaping the way it grows.\n\nTake housing. When a city expands without any planning, what you tend to get is sprawl: estates built on farmland, miles from where people work, with no proper transport links. Residents then spend hours a day in traffic, and the city ends up both larger and less efficient. So there's a strong case for controlling where new housing goes, ideally close to existing transport and services.\n\nOn the other hand, trying to stop growth altogether would be a mistake, mainly because of jobs. People move to big cities because that's where the work is, and if you restrict building, you don't stop them coming. You simply push up rents, so that the people who most need the opportunities are the ones priced out of them.\n\nThen there's the countryside. Every hectare of rice field that disappears under concrete is, in practical terms, gone for good. That alone seems to me a compelling reason to build upwards rather than outwards, and to invest in smaller towns so that people have a genuine alternative to the capital.\n\nSo, to sum up, I wouldn't try to put a ceiling on a city's size. What I would do is plan its growth far more deliberately, concentrating development where it causes least damage and making sure that the countryside isn't treated as land that's simply waiting to be built on.",
    },
    part4: [
      "What are the biggest challenges facing large cities in Vietnam today?",
      "Should governments encourage people to settle in smaller towns rather than big cities?",
      "How might cities need to change to cope with hotter summers in the future?",
    ],
    phrases: [
      "“…” needs some unpacking",
      "there's a world of difference between … and …",
      "what you tend to get is …",
      "the people who … are the ones priced out of …",
      "That alone seems to me a compelling reason to …",
      "build upwards rather than outwards",
      "Where would you draw the line, though?",
      "That may be true in theory, but in practice …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · C2 Proficiency Part 1 (essay)",
        task: 2,
        prompt: "Read the two texts below on the growth of large cities.",
        texts: [
          {
            title: "Let the cities grow",
            text: "Attempts to limit the size of great cities have a poor record. Cities grow because they work: they bring together employers, workers, universities and markets in a way that smaller places cannot match. Restricting new building does not keep people away; it merely drives up rents and pushes the poor to the edges. The better course is to accept growth and plan for it, building upwards, investing in public transport and allowing dense, mixed neighbourhoods where people can live close to their work.",
          },
          {
            title: "The case for the smaller town",
            text: "When a single city absorbs most of a country's investment, everywhere else pays the price. Young people leave the provinces, villages age, and the capital struggles with congestion, pollution and land prices that rise faster than wages. Governments are not powerless here. By moving public offices, universities and hospitals to regional towns, and by improving the transport that links them, they can give people a genuine choice about where to build their lives, and relieve the pressure on the capital at the same time.",
          },
        ],
        instruction:
          "Write an essay summarising and evaluating the key points from both texts. Use your own words throughout as far as possible, and include your own ideas in your answer.",
        target: "Write your answer in 240–280 words.",
        plan: [
          { role: "Intro", idea: "Both accept cities have problems; they disagree on the cure", develop: [] },
          { role: "Text 1", idea: "Summarise and evaluate", develop: ["growth reflects success; limits raise rents; plan for density", "strong on economics, quiet on the provinces"] },
          { role: "Text 2", idea: "Summarise and evaluate", develop: ["concentration hurts the regions; move institutions", "persuasive aim, but relocation is slow and costly"] },
          { role: "Own view", idea: "Not either/or", develop: ["densify the capital and build up a few regional centres"] },
        ],
        model:
          "Both texts accept that rapid urban growth brings serious problems, yet they propose fundamentally different responses: managing the expansion of large cities, or diverting growth towards smaller towns.\n\nThe first writer maintains that efforts to cap the size of major cities are largely futile, since cities expand precisely because they concentrate economic opportunity. Restrictions on construction, it is argued, do not reduce demand but raise housing costs, forcing poorer residents to the periphery. The proposed alternative is to embrace growth through high-density development and better public transport. This is a cogent economic argument, though it largely ignores what happens to the rest of the country while the capital prospers.\n\nIt is exactly this omission that the second text addresses. Here, the concentration of investment in one city is presented as the cause of decline elsewhere, draining the regions of young people while leaving the capital congested and expensive. The writer argues that governments can redress this imbalance by relocating public institutions and improving regional transport. The aim is admirable, but the text arguably underestimates how slow and costly such relocation can be, and how often businesses fail to follow.\n\nIn my view, the two positions are less incompatible than they first appear. A capital that builds densely and invests in transport can absorb growth without sprawling, while a handful of well-connected regional centres could offer a realistic alternative for those who would otherwise feel compelled to leave home. What seems unwise is to rely on either approach alone.",
        trap: "Fronting changes the focus of a sentence (\"It is exactly this omission that the second text addresses\"). Use it to link the two texts, not in every sentence.",
      },
      {
        label: "Writing 2 · C2 Proficiency Part 2 (report)",
        task: 2,
        prompt:
          "The local council is considering closing the main street in your town centre to cars at weekends. You have been asked to write a report for the council, based on the views of local residents and businesses. Your report should outline the likely benefits and drawbacks of the plan and recommend whether, and how, it should go ahead.\n\nWrite your report.",
        target: "Write your answer in 280–320 words in an appropriate style.",
        plan: [
          { role: "Introduction", idea: "Purpose and sources", develop: ["survey, meetings with traders"] },
          { role: "Benefits", idea: "Residents' view", develop: ["safety, air, families, street life"] },
          { role: "Drawbacks", idea: "Businesses and access", develop: ["deliveries, older and disabled residents, parking"] },
          { role: "Recommendation", idea: "A trial with conditions", develop: ["six months, delivery hours, shuttle, review"] },
        ],
        model:
          "Car-free weekends on Trần Phú Street: residents' and businesses' views\n\nIntroduction\nThe purpose of this report is to assess the proposal to close Trần Phú Street to motor vehicles on Saturdays and Sundays. It draws on an online survey completed by 412 residents and on meetings with representatives of around thirty local businesses.\n\nAnticipated benefits\nAmong residents, support for the proposal was strong, with roughly two thirds in favour. The benefit mentioned most frequently was safety, particularly for children, followed by cleaner air and reduced noise. Many respondents also felt that a car-free street would make the town centre more attractive as a place to spend time, and several pointed to cities in the region where similar schemes have revived street life.\n\nAnticipated drawbacks\nBusinesses were more divided. Cafés and restaurants generally welcomed the idea, anticipating more customers lingering in the street. Shops selling bulky goods, however, were concerned that deliveries would be disrupted and that customers who rely on cars would go elsewhere. A further concern, raised by residents' associations, was access for older and disabled people, for whom the nearest car park would be some distance away.\n\nRecommendation\nOn balance, the benefits appear to outweigh the drawbacks, provided that the concerns raised are addressed from the outset. It is therefore recommended that the council introduces the scheme as a six-month trial rather than a permanent change. During the trial, deliveries should be permitted before 9 a.m., and a free electric shuttle should run between the car park and the street. Disabled parking spaces should be provided at both ends of the closed section.\n\nConclusion\nA carefully monitored trial would allow the council to test the scheme's effects on footfall, trade and air quality before taking a final decision, and would reassure those businesses that are currently sceptical.",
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
      "It is exactly this omission that the second text addresses.",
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
