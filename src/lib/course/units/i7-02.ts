/** Academic IELTS Band 7–8, Unit 2, "Planning better cities". Original material. The river city, its docks, both plans, the people quoted and all data are invented. */
import type { CourseUnit } from "../types";

export const I7_02: CourseUnit = {
  level: "I7",
  no: 2,
  code: "I7-02",
  title: "Planning better cities",
  theme: "Urban planning",
  topic: "places",
  ielts: "Reading headings · Listening Part 2 plan · Task 1 two maps · Speaking Part 2",
  goals: [
    "match headings to paragraphs by finding each paragraph's main idea, not a repeated word",
    "use -ing and -ed participle phrases to describe places and changes concisely, without dangling participles",
    "follow a Listening Part 2 talk and label a plan from directions and position words",
    "chunk long sentences into thought groups so that complex answers stay clear",
    "give a well-organised Part 2 long turn describing a building, with precise detail",
    "write a Task 1 report comparing two maps, and a Task 2 essay on converting old industrial buildings",
  ],

  warmup: {
    intro: "Work in small groups. Discuss the questions, then agree on one change your group would make to the area around your school or workplace.",
    questions: [
      "Which part of your city do you enjoy walking in? What makes it pleasant?",
      "Would you rather live on the twentieth floor of a tower or in a five-storey building on a busy street? Why?",
      "Who should decide what is built on empty land in a city: the government, developers or local residents?",
    ],
  },

  reading: {
    title: "Height, streets and the art of the plan",
    lead: "When a river city had to decide what to build on its abandoned docks, two very different plans competed. The debate that followed says a great deal about how cities should grow.",
    paras: [
      "For much of the twentieth century, cities were planned from above. A master plan, drawn up by a small team of experts, divided the land into zones: housing here, offices there, factories somewhere downwind. Strict zoning had obvious advantages, separating homes from polluting industry, but it also produced districts that were empty for half of every day and long journeys between them. As cities spread outwards, the resulting sprawl consumed farmland and locked residents into dependence on private vehicles. Today, most planners accept that the single-use district was a mistake. What they disagree about is what should replace it.",
      "That disagreement came into sharp focus in a river city of some 900,000 people when its council invited proposals for the old docks, a 120-hectare site left derelict since the port moved downstream in the 1990s. Two designs reached the final round. The first, known as Harbour Towers, proposed fourteen residential towers of up to thirty storeys, arranged around a shopping centre and served by a new six-lane road. The second, Dockside Streets, offered a grid of narrow streets lined with blocks of five to eight storeys, several converted warehouses and a tram line linking the site to the city centre. Both promised roughly 9,000 homes.",
      "Many residents assumed that the towers must provide more housing, simply because they were taller. In fact, the two plans offered almost identical density. Tall buildings need wide spaces between them to let in light and air, and each tower in the first plan stood on a podium of car parking that took up much of the ground around it. Lower blocks, built close to the pavement and around shared courtyards, can cover a far larger share of a site. Measured in homes per hectare, Dockside Streets actually came out slightly ahead, while giving a smaller footprint to roads.",
      "The second difference lay in infrastructure, and in particular in what it would cost over time. Harbour Towers depended on the new road and on underground car parks for 7,000 vehicles. Its construction budget was lower than that of its rival, but the city's engineers estimated that maintaining the road and its junctions would cost the council more than twice as much over forty years as running and maintaining the tram. \"The cheapest scheme to build is often the most expensive scheme to own,\" observed one of the engineers, Mr Hoàng Văn Phúc. \"Roads do not pay rent.\"",
      "A third argument concerned something that rarely appears in a planning brochure: the ground floor. In the towers scheme, most buildings met the street with blank walls, car-park entrances and a single lobby. Dockside Streets required every block facing a main street to be mixed-use, with shops, cafés, workshops or other amenities at street level and homes above. According to the planner who led the design, Ms Đặng Thu Trang, this is what decides whether a district feels alive. \"People do not experience a city from a helicopter,\" she says. \"They experience it at walking pace and at eye level, and what they see in the first five metres of a building matters far more than what happens on the twentieth floor.\"",
      "The council did not simply choose between the two designs. It held a six-month consultation, inviting residents of the neighbouring wards to a series of workshops. Older residents, many from families that had worked on the docks for generations, asked above all that the riverside fish market be kept on its historic site. Teenagers, who were invited to separate sessions after the first workshops attracted almost no one under thirty, argued for public sports courts in place of a planned multi-storey car park. Both requests were adopted, and the final plan was revised in more than forty places as a result.",
      "Not everyone was persuaded. Private developers argued that the smaller plots favoured by Dockside Streets would be slower and less profitable to build on. A more serious objection came from housing campaigners, who warned that an attractive, walkable district would drive up rents in the surrounding streets and gradually displace the very families the consultation had listened to. Evidence from other cities suggests that the fear is well founded: gentrification tends to follow investment in public space and transport. The council's response was to require that a fifth of all new homes be offered as affordable housing, with rents fixed at no more than 30% of the median household income in the city.",
      "The plan that emerged was a hybrid: the street grid, the tram and the mid-rise blocks of Dockside Streets, with two taller towers at the eastern end, where their shadows fall mainly over the river. The first phase is now complete. It is too early to judge the scheme as a whole, and its designers insist that this is precisely the point. Rather than fixing every building in advance, the plan sets rules for streets and ground floors and leaves the rest to be filled in over twenty years, allowing each phase to learn from the one before. Incremental change of this kind lacks the drama of a new skyline, but it has one great advantage: it can be corrected. Already, two blocks intended as offices have been repurposed as homes, and a section of Quay Street has been pedestrianised after residents complained about delivery vans.",
    ],
    words: 0,
    tasks: [
      {
        kind: "headings",
        title: "IELTS Reading: Matching headings",
        instruction:
          "Choose the correct heading for paragraphs B–H from the list. There are more headings than paragraphs. Read the whole paragraph and ask what it is mainly about: a heading that matches one detail or repeats one word (towers, developers, transport) is usually a trap. Skip a difficult paragraph and come back to it when fewer headings are left.",
        headings: [
          "Why taller buildings did not mean more homes",
          "Two visions for one site",
          "The long-term price of roads and car parks",
          "What residents asked for, and what changed as a result",
          "Life at the level of the pavement",
          "Objections, and a safeguard for existing residents",
          "A compromise, and a lesson about change",
          "How cities were planned in the past",
          "Why developers prefer tall towers",
          "A tram that failed to attract passengers",
          "The high cost of consulting the public",
        ],
        items: [
          { para: "Paragraph B", answer: 1 },
          { para: "Paragraph C", answer: 0 },
          { para: "Paragraph D", answer: 2 },
          { para: "Paragraph E", answer: 4 },
          { para: "Paragraph F", answer: 3 },
          { para: "Paragraph G", answer: 5 },
          { para: "Paragraph H", answer: 6 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
        items: [
          "The docks had stood empty since the [[port]] moved downstream.",
          "In the towers plan, each building stood on a [[podium]] of car parking.",
          "The final plan placed two taller towers at the [[eastern end]] of the site.",
        ],
      },
      {
        kind: "choice",
        title: "IELTS Reading: Multiple choice",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          {
            q: "What did the city's engineers conclude?",
            options: [
              "Harbour Towers would be cheaper to build but more expensive to keep running.",
              "The tram would cost more to build than the six-lane road.",
              "Both schemes would cost the council about the same over forty years.",
            ],
            answer: 0,
          },
          {
            q: "Why were teenagers invited to separate sessions?",
            options: [
              "They had already asked for public sports courts.",
              "Very few young people had come to the first workshops.",
              "The council wanted to cancel the multi-storey car park.",
            ],
            answer: 1,
          },
          {
            q: "What does the writer see as the main strength of the final plan?",
            options: [
              "It provides more homes than either of the original designs.",
              "Its two towers give the city a memorable new skyline.",
              "It can be adjusted as the district develops.",
            ],
            answer: 2,
          },
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["master plan", "noun", "a detailed plan for the whole future development of an area", "The new master plan fixes the location of every school and park until 2045."],
      ["zoning", "noun", "the system of dividing a city into areas for different uses", "Zoning rules prevent factories from being built next to homes."],
      ["mixed-use", "adj", "combining homes, shops, offices or services in one building or area", "Mixed-use streets stay busy in the evening as well as during the day."],
      ["density", "noun", "how many people or homes there are in a given area", "High density does not have to mean tall buildings."],
      ["infrastructure", "noun", "the basic systems a place needs, such as roads, water, power and transport", "The new town was built before its infrastructure was ready, so residents had no buses for a year."],
      ["footprint", "noun", "the area of ground that a building or structure covers", "The new school has a small footprint, leaving space for a playground."],
      ["amenity", "noun", "a facility that makes a place pleasant or convenient, such as a park or a shop", "The estate has few amenities apart from a car park."],
      ["gentrification", "noun", "the process by which a poorer area changes as wealthier people move in, often raising prices", "Gentrification has turned the old market street into a row of expensive cafés."],
      ["displace", "verb", "force people to leave the place where they live", "Thousands of families were displaced when the motorway was built."],
      ["affordable housing", "noun phrase", "homes sold or rented at prices that people on average or low incomes can pay", "The council wants 30% of new homes to be affordable housing."],
      ["pedestrianise", "verb", "close a street to traffic so that only people on foot can use it", "Since the square was pedestrianised, small shops have reopened around it."],
      ["repurpose", "verb", "change something so that it can be used for a different purpose", "An old cinema has been repurposed as a community theatre."],
      ["derelict", "adj", "empty, not used and in bad condition", "The derelict factory was finally turned into a museum."],
      ["sprawl", "noun", "the uncontrolled spread of a city into the land around it", "Urban sprawl has swallowed many of the villages outside the capital."],
      ["incremental", "adj", "happening in small steps over a period of time", "The council prefers incremental improvements to one huge project."],
      ["consultation", "noun", "the process of asking people for their opinions before a decision is made", "After a public consultation, the bus route was changed."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "The old textile mill has been [[repurposed]] as a design school.",
          "Without strict planning controls, urban [[sprawl]] will continue to swallow farmland.",
          "Residents fear that rising rents will [[displace]] long-standing families.",
          "A tower can have a smaller [[footprint]] than a low block but provide fewer homes than expected.",
          "The main shopping street was [[pedestrianised]] in 2022, and noise levels fell sharply.",
          "The site had been [[derelict]] for decades before anyone proposed a use for it.",
          "Rather than one dramatic project, the city chose [[incremental]] change over twenty years.",
          "Rigid [[zoning]] separated homes from workplaces and created long commutes.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the word that completes each sentence most naturally.",
        items: [
          { q: "The council held a six-month public ___ before approving the plan.", options: ["consult", "consultant", "consultation"], answer: 2 },
          { q: "A fifth of the new homes must be ___ housing.", options: ["affordable", "cheapened", "afforded"], answer: 0 },
          { q: "Investment in transport often leads to the ___ of nearby streets.", options: ["gentry", "gentrification", "gentrified"], answer: 1 },
          { q: "The city cannot grow until it improves its basic ___.", options: ["infrastructures", "infrastructure", "infrastructural"], answer: 1 },
          { q: "Lower blocks can achieve the same housing ___ as towers.", options: ["density", "thickness", "crowd"], answer: 0 },
        ],
      },
    ],
  },

  grammar: {
    title: "Participle phrases (-ing and -ed)",
    notice:
      "Find these phrases in the passage. Which describe something the noun DOES (active) and which describe something DONE TO it (passive)? drawn up by a small team of experts / separating homes from polluting industry / a site left derelict / a tram line linking the site to the city centre / Measured in homes per hectare / inviting residents of the neighbouring wards. Now find the noun that each phrase describes.",
    rules: [
      ["-ed phrase at the start of a sentence (passive meaning)", "Measured in homes per hectare, Dockside Streets actually came out slightly ahead", "The phrase describes the subject of the main clause, so that subject must come straight after the comma. Useful in Task 1 maps: Built in 1911, the warehouse now houses a library."],
      ["noun + -ed phrase (reduced passive relative)", "a 120-hectare site left derelict since the port moved downstream", "= a site which had been left derelict. Shorter and more academic than a full relative clause; ideal for packing detail into a map description."],
      ["noun + -ing phrase (reduced active relative)", "a tram line linking the site to the city centre", "= a tram line which links the site. Use it for what something does or where it runs: a road running north to the river."],
      ["main clause + , -ing (result or added action)", "It held a six-month consultation, inviting residents of the neighbouring wards to a series of workshops.", "The -ing phrase adds what followed or what resulted. In Task 1: the car park was removed, making way for a square."],
      ["Having + past participle (earlier action)", "Having rejected both designs, the council produced a hybrid plan.", "The first action was completed before the second, and both have the same subject. Having been + past participle for the passive: Having been repaired, the bridge reopened."],
    ],
    trap: [
      { wrong: "Built in 1911, visitors can now use the warehouse as a library.", right: "Built in 1911, the warehouse is now used as a library.", why: "A dangling participle: the visitors were not built in 1911. The noun straight after the comma must be the thing the phrase describes." },
      { wrong: "The new park locating in the north of the site is very popular.", right: "The new park, located in the north of the site, is very popular.", why: "You locate something (put it somewhere); a park is located somewhere, so the meaning is passive and you need the -ed form. The same is true of situated and surrounded." },
      { wrong: "After demolished, the factory was replaced by flats.", right: "After being demolished, the factory was replaced by flats. / Having been demolished, the factory was replaced by flats.", why: "After a preposition you need -ing, and for a passive meaning, being + past participle. Vietnamese 'sau khi bị phá bỏ' has no verb form to copy here." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. -ing or -ed?",
        instruction: "Choose the correct form.",
        items: [
          { q: "The road ___ the docks to the city centre was widened in 2015.", options: ["connected", "connecting", "is connecting"], answer: 1 },
          { q: "___ in the 1960s, the bridge is now too narrow for modern traffic.", options: ["Designed", "Designing", "Having designed"], answer: 0 },
          { q: "The warehouses were converted into flats, ___ the area's population.", options: ["increased", "increase", "increasing"], answer: 2 },
          { q: "Homes ___ before 1980 often have no lift.", options: ["building", "built", "were built"], answer: 1 },
          { q: "___ the consultation, the council revised the plan in forty places.", options: ["Completed", "Having completed", "Being completed"], answer: 1 },
          { q: "The square, ___ by trees on three sides, is the coolest place in the district.", options: ["surrounded", "surrounding", "to surround"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Make it shorter",
        instruction: "Complete the second sentence with a participle phrase so that it means the same as the first. Use the verb in brackets.",
        items: [
          "The tram, which runs along Market Lane, is free for children. → The tram [[running]] along Market Lane is free for children. (run)",
          "The library, which was opened in 2023, occupies an old warehouse. → [[Opened]] in 2023, the library occupies an old warehouse. (open)",
          "The car park was removed, and this created space for a square. → The car park was removed, [[creating]] space for a square. (create)",
          "Most of the flats that were built after 2020 have balconies. → Most of the flats [[built]] after 2020 have balconies. (build)",
          "The council studied the two plans and then chose a hybrid. → [[Having studied]] the two plans, the council chose a hybrid. (study)",
          "The towers, which are situated at the eastern end, cast shadows over the river. → The towers, [[situated]] at the eastern end, cast shadows over the river. (situate)",
        ],
      },
      {
        kind: "open",
        title: "C. Correct the candidate's mistakes",
        instruction: "These sentences come from Band 6.5–7 map reports and Part 2 answers. Each has one mistake with a participle phrase. Write the correct sentence.",
        items: [
          { q: "Located next to the river, people can buy fresh fish at the market.", answer: "Located next to the river, the market sells fresh fish. (or: People can buy fresh fish at the market, which is located next to the river.)" },
          { q: "A new road was built, connected the school to the main road.", answer: "A new road was built, connecting the school to the main road." },
          { q: "The houses situating along the coast were demolished.", answer: "The houses situated along the coast were demolished." },
          { q: "Having been visited the library, I understood why it won an award.", answer: "Having visited the library, I understood why it won an award." },
          { q: "After replaced by a park, the car park area became much greener.", answer: "After being replaced by a park, the car park area became much greener. (or: Once the car park was replaced by a park, the area became much greener.)" },
        ],
      },
    ],
  },

  listening: {
    title: "IELTS Listening Part 2: A walk through Dockside Streets",
    context: "You will hear a planning officer talking to a group of visitors at the start of a walking tour of a redeveloped dock district. First, look at the plan described in the instructions and read the questions.",
    speakers: {
      Kirra: "female, Australian, friendly planning officer in her thirties leading a walking tour",
    },
    script: [
      ["Kirra", "Hi everyone, and welcome to the Dockside Streets walk. I'm Kirra, and I work with the city's planning team, so if you've got questions about why things are where they are, I'm the person to blame. The walk takes about forty minutes, and we'll finish down by the river."],
      ["Kirra", "Right, if you'd all like to look at the plan in your leaflet. We're standing at the tram stop, at the southern end of Market Lane. Market Lane's the main street, and it runs straight north from here right up to the river. So the river's ahead of us, to the north."],
      ["Kirra", "Just beside the tram stop, on your right-hand side, is the health centre, the building with the green roof. Now, some of you might have an older leaflet that shows the health centre further up the lane. That was the original plan, but in the consultation a lot of older residents said they wanted it as close to the tram as possible, so it moved down here. And directly across the lane, on your left, the fenced-off area is where a housing co-operative will start building next year."],
      ["Kirra", "OK, let's walk on. Halfway up Market Lane, on the left, you'll see a long brick building with arched windows. That's the old rope warehouse, built in 1911, and it's now the district library, with studios for artists on the two upper floors. The studios are let at half the market rent for the first five years, which is how we've managed to keep local artists here rather than losing them to the suburbs."],
      ["Kirra", "Opposite the library, on the right, is one of the new mixed-use blocks, with shops at street level and flats above."],
      ["Kirra", "While we're here, have a look at the street itself. You'll notice there are no kerbs on this part of Market Lane. The surface is shared by people on foot, bikes and delivery vans, and because drivers can't tell exactly where the pavement ends, they slow right down. Since it opened, the number of accidents here has fallen to almost zero."],
      ["Kirra", "If you look past that block, right over at the eastern edge of the site, you'll see the sports courts. That area was originally going to be a multi-storey car park, but the teenagers who came to our workshops made such a convincing case that the plan was changed. The courts are floodlit until ten every night, and they're free."],
      ["Kirra", "Keep going and you'll reach the river, where Market Lane meets Quay Street. Right at the junction, on the water's edge, is the fish market. It's been on this exact spot, in one form or another, for well over a century, and keeping it here was the single most common request we received. It opens at four in the morning, so if you want the best fish, you need to be early. The new roof, by the way, collects rainwater, which is used to wash down the floors."],
      ["Kirra", "From the market, if you turn left and walk to the far western end of Quay Street, you come to the riverside park and the children's playground. I'd recommend it if you've got little ones with you. And at the other end of Quay Street, the eastern end, also by the water, is the new primary school. People often expect the school to be next to the playground, but we put it at the eastern end so that its entrance would be away from the market traffic."],
      ["Kirra", "One last thing. The footbridge across the river, which you can see being built, was meant to open in January. It's now expected to open in March, because of the floods we had in October. Once it's open, the walk to the old quarter on the other bank will take about eight minutes. Right, any questions before we set off?"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening Part 2: Multiple choice",
        instruction: "Choose the correct letter, A, B or C. The words in the options will not be the same as the words you hear: listen for the meaning.",
        items: [
          {
            q: "Kirra says visitors can ask her about",
            options: [
              "the history of the old docks.",
              "why buildings are in their present positions.",
              "how to rent a flat in the district.",
            ],
            answer: 1,
          },
          {
            q: "Where will the walk end?",
            options: ["at the tram stop", "beside the river", "in the old quarter"],
            answer: 1,
          },
          {
            q: "Why was the health centre built in its present position?",
            options: [
              "Older residents wanted it close to public transport.",
              "The original site was needed for the housing co-operative.",
              "The green roof needed more space than the first site allowed.",
            ],
            answer: 0,
          },
          {
            q: "What will happen on the fenced-off land across the lane from the health centre?",
            options: [
              "A group of residents will build homes there.",
              "A car park will be built there next year.",
              "The fish market will move there.",
            ],
            answer: 0,
          },
          {
            q: "How has the district kept local artists?",
            options: [
              "They were given the warehouse free of charge.",
              "Their studios are rented at a reduced price for a fixed period.",
              "They were offered flats above the new shops.",
            ],
            answer: 1,
          },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Listening Part 2: Plan labelling",
        instruction:
          "Label the plan. Choose the correct letter, A–H. The plan: the river runs along the northern edge of the site. Market Lane runs from the tram stop in the south straight north to the river. Quay Street runs west to east along the river. A = west side of Market Lane, beside the tram stop. B = east side of Market Lane, beside the tram stop. C = west side of Market Lane, halfway up. D = east side of Market Lane, halfway up. E = western end of Quay Street, by the river. F = on the river, where Market Lane meets Quay Street. G = eastern end of Quay Street, by the river. H = eastern edge of the site, behind D. Before you listen, decide which way the speaker is facing: if she faces north, on your right means east and on your left means west.",
        items: [
          { q: "shops and flats", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 3 },
          { q: "sports courts", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 7 },
          { q: "fish market", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 5 },
          { q: "children's playground", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 4 },
          { q: "primary school", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 6 },
        ],
      },
    ],
    pause: 4,
  },

  pron: {
    title: "Chunking long sentences",
    explain: [
      "A long sentence is spoken in chunks, or thought groups: short groups of words that belong together in meaning. Pause very briefly between chunks, and put one main stress in each chunk. Never pause inside a chunk, for example between an adjective and its noun or between a verb and its object.",
      "Participle phrases and non-defining relative clauses usually form their own chunk: Built in nineteen ELEVEN / the WAREhouse / is now the district LIBrary. This tells the listener how the sentence is built, so they can follow a complex idea easily.",
      "In Part 2 and Part 3, good chunking lets you use long, complex sentences (which raise your Grammatical Range score) without sounding hesitant. Candidates who pause at random places sound less fluent even when their grammar is correct.",
    ],
    drill: [
      "Built in nineteen ELEVEN / the old WAREhouse / is now the district LIBrary.",
      "The TRAM line / RUNning along Market LANE / CONnects the site / to the city CENtre.",
      "Measured in HOMES per HECtare / the LOWer plan / came out slightly aHEAD.",
      "The square / SURrounded by TREES on three SIDES / is the COOLest place in the DIStrict.",
      "Having LISTened to RESidents / the COUNcil / reVISED the PLAN.",
      "What I LIKE about it / is that it was DEsigned / for the people who USE it.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Where should the pauses go?",
        instruction: "Read each version aloud. Choose the one that is divided into the most natural chunks.",
        items: [
          { q: "The library, opened in 2023, is always busy.", options: ["The library opened / in 2023 is / always busy.", "The library / opened in 2023 / is always busy.", "The / library opened in / 2023 is always busy."], answer: 1 },
          { q: "Having rejected both plans the council chose a hybrid.", options: ["Having rejected both plans / the council chose a hybrid.", "Having rejected / both plans the council / chose a hybrid.", "Having / rejected both plans the council chose / a hybrid."], answer: 0 },
          { q: "The road running along the river was closed to traffic in 2022.", options: ["The road running / along the river was / closed to traffic in 2022.", "The road / running along the river was closed / to traffic in 2022.", "The road running along the river / was closed to traffic / in 2022."], answer: 2 },
          { q: "What surprised me most was how quiet the courtyard was.", options: ["What surprised me / most was how / quiet the courtyard was.", "What surprised me most / was how quiet the courtyard was.", "What / surprised me most was how quiet / the courtyard was."], answer: 1 },
          { q: "Older residents, many from dock families, wanted the market kept.", options: ["Older residents / many from dock families / wanted the market kept.", "Older / residents many from dock / families wanted the market kept.", "Older residents many / from dock families wanted / the market kept."], answer: 0 },
          { q: "In the evening the square fills up with families walking their children.", options: ["In the evening the square fills / up with families walking / their children.", "In the evening / the square fills / up with families / walking their / children.", "In the evening / the square fills up with families / walking their children."], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you live in a house or an apartment? What do you like about it?",
      "What do you like most about the neighbourhood where you live?",
      "Is there anything you would change about your local area?",
      "Do you prefer old buildings or modern ones? Why?",
    ],
    card: {
      cue: "Describe a building in your town or city that you think is well designed.",
      points: ["where it is", "what it looks like", "what it is used for"],
      explain:
        "and explain why you think it is well designed. In your minute, plan the order you will move through the building, as if you were walking a visitor round it: outside, entrance, inside, then the people who use it. Write one precise noun or adjective for each stage (screens, courtyard, shaded). Save your opinion for the last part of the talk, where the cue asks you to explain, so that the talk ends on your strongest point.",
    },
    notes: [
      "community library, Long Biên; 3 floors; old rice warehouse site",
      "courtyard + old tree kept; every room faces inwards",
      "wooden screens: air in, sun out; cool even in June",
      "mornings retired readers, afternoons teenagers, evenings talks",
      "designed for use, not photos; cheap to run; meeting point",
    ],
    model: {
      band: "around Band 8",
      text:
        "I'd like to describe a building that most visitors to Hà Nội would probably walk straight past, which is the community library near my parents' house in Long Biên. It's a fairly modest, three-storey building, put up about eight years ago on the site of an old rice warehouse, and from the street it doesn't look like much: just pale brick and a lot of wooden screens.\n\nWhat makes it special, though, is the way it's organised around a courtyard. Instead of a big lobby, you walk straight from the pavement into an open, shaded space with a huge old tree in the middle, which the architects deliberately kept, and every room opens onto it. So the children's section, the reading rooms and a small café all face inwards, towards the tree. The screens on the outside let the air through but keep out the afternoon sun, so even in June it's surprisingly cool without much air conditioning.\n\nI go there quite often when I'm back home, mainly to study, and I've noticed that it's used by completely different people at different times of day. Early in the morning it's mostly retired people reading the newspapers, after school it fills up with teenagers doing homework, and in the evening there are often free talks or classes.\n\nAs for why I think it's well designed, I'd say it's because the architects clearly thought about how people would actually use it rather than how it would look in a photograph. It's not grand, and it's never going to appear on a postcard. But it's comfortable, it's cheap to run, and it's become a genuine meeting point for the neighbourhood, which is more than you can say for a lot of the glass towers going up around the city.",
    },
    part3: [
      "Should old buildings be preserved, or replaced with modern ones that meet today's needs?",
      "Why do some new neighbourhoods feel lifeless, even when they look attractive?",
      "How much say should local residents have in decisions about building projects?",
      "How do you think cities in your country will change over the next thirty years?",
    ],
    phrases: [
      "I'd like to describe a building that most visitors would probably walk straight past",
      "from the street it doesn't look like much",
      "What makes it special, though, is …",
      "which the architects deliberately kept",
      "it's used by completely different people at different times of day",
      "As for why I think it's well designed, I'd say …",
      "rather than how it would look in a photograph",
      "which is more than you can say for …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 1 · Two maps",
        task: 1,
        prompt:
          "The maps below show the Dockside district of a river city in 2005 and in 2025 (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.\n\nMap 1 (2005): A river runs along the northern edge of the site, and Harbour Road runs west to east along the southern edge, with a bus stop in the middle. A single access road runs north from the bus stop to a small fish market on the river. In the west there are three empty warehouses beside the river. In the centre, on both sides of the access road, there is a large paved container yard. In the east there are railway sidings and a coal store. There is no housing and no public access to the riverside.\n\nMap 2 (2025): The river, Harbour Road and the fish market are unchanged. The access road has become Market Lane, a tree-lined street with a tram line, and the bus stop has been replaced by a tram stop. In the west, one warehouse has been converted into a library, and the other two have been replaced by apartment blocks of five to eight storeys with shops at ground level. The container yard has been replaced by a public square surrounded by mixed-use blocks. In the east, the railway sidings have been replaced by sports courts and a primary school, and two residential towers stand on the site of the coal store. A riverside walk runs along the whole northern edge.",
        table: {
          caption: "Dockside district: main features in 2005 and 2025 (practice data)",
          head: ["Area", "2005", "2025"],
          rows: [
            ["Northern edge (river)", "small fish market; no public access to the riverside", "fish market unchanged; riverside walk along the whole edge"],
            ["Centre (north–south route)", "single access road from Harbour Road to the fish market", "Market Lane: tree-lined street with a tram line"],
            ["West", "three empty warehouses beside the river", "one warehouse converted into a library; two replaced by 5–8-storey apartment blocks with shops at ground level"],
            ["Centre (either side of the route)", "large paved container yard", "public square surrounded by mixed-use blocks"],
            ["East", "railway sidings and a coal store", "sports courts and a primary school; two residential towers on the site of the coal store"],
            ["Southern edge", "Harbour Road (west–east) with a bus stop", "Harbour Road unchanged; bus stop replaced by a tram stop"],
          ],
        },
        target: "170–200 words",
        plan: [
          { role: "Intro", idea: "Paraphrase: what, where, the two years", develop: ["show → illustrate how the Dockside district was transformed between 2005 and 2025"] },
          { role: "Overview", idea: "Industrial and empty → residential and public; what stayed", develop: ["no housing in 2005 → homes, services, public space", "river, Harbour Road, fish market unchanged"] },
          { role: "Body 1", idea: "The route and the west", develop: ["access road → Market Lane with trams; bus stop → tram stop", "one warehouse → library; two → apartment blocks with shops"] },
          { role: "Body 2", idea: "The centre, the east and the riverside", develop: ["container yard → square + mixed-use blocks", "sidings → sports courts + school; coal store → two towers", "riverside walk"] },
        ],
        model:
          "The maps illustrate how the Dockside district was transformed between 2005 and 2025.\n\nOverall, a derelict industrial area with no housing became a residential district with public services and open spaces. The river, Harbour Road along the southern edge and the small fish market were the only features left unchanged.\n\nIn 2005, a single access road led north from a bus stop on Harbour Road to the fish market. By 2025, this road had become Market Lane, a tree-lined street carrying a tram line, and the bus stop had been replaced by a tram stop. In the west, one of the three empty warehouses beside the river was converted into a library, while the other two were demolished to make way for apartment blocks of five to eight storeys, with shops at ground level.\n\nThe container yard occupying the centre of the site was replaced by a public square surrounded by mixed-use blocks. Further east, sports courts and a primary school were built on the former railway sidings, and two residential towers now stand where the coal store used to be. A riverside walk was also created along the entire northern edge, opening the waterfront to the public.",
        trap:
          "Organise a map report by area (west, centre, east) or by type of change, never by listing the 2005 map and then the 2025 map, which hides the comparisons. Use the passive for changes (was converted, were demolished, had been replaced) and participle phrases to add detail (a street carrying a tram line, a square surrounded by blocks). Report only what the maps show: do not explain why the city made the changes or say whether they were good.",
      },
      {
        label: "Writing Task 2 · Two-part question",
        task: 2,
        prompt:
          "In many cities, old industrial buildings such as factories and warehouses are being converted into homes, offices and cultural spaces instead of being demolished. Why is this happening? Is it a positive or a negative development? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "280–320 words",
        plan: [
          { role: "Intro", idea: "Paraphrase; answer both questions in one line", develop: ["economic, environmental and cultural reasons; largely positive, with one condition"] },
          { role: "Body 1", idea: "Why it is happening", develop: ["industry moves out → central sites empty", "conversion often cheaper and lower-carbon than rebuilding", "people value character and history"] },
          { role: "Body 2 + conclusion", idea: "Positive, if affordability is protected", develop: ["keeps identity, re-uses infrastructure, mixed-use districts", "risk: gentrification displaces locals → affordable space conditions", "restate"] },
        ],
        model:
          "Across the world, factories and warehouses that once stood derelict are increasingly being turned into flats, offices, galleries and libraries rather than knocked down. This trend has economic, environmental and cultural causes, and I believe it is largely a positive one, provided that the benefits are shared by existing communities.\n\nThe most obvious reason is that industry has moved. As manufacturing has relocated to cheaper land on the edge of cities or abroad, large buildings in central locations have been left empty, and city authorities naturally want to bring them back into use. In many cases, converting them is also cheaper and faster than demolishing them and starting again, since the structure, foundations and connections to roads and water are already in place. Environmental concerns add a further incentive: a great deal of energy is locked into existing brick and concrete, and rebuilding releases far more carbon than repurposing. Finally, many people simply prefer buildings with character. A warehouse with high ceilings and iron columns offers something that a new office block rarely can.\n\nOn balance, these conversions are a welcome development. They preserve a visible link with a city's working history, they make use of infrastructure that would otherwise be wasted, and they often create lively mixed-use districts where people live, work and spend their free time in the same few streets. However, there is a genuine risk attached. Once an old industrial area becomes fashionable, rents tend to rise quickly, and the residents and small businesses who were there first can be displaced. For this reason, I would argue that councils should approve conversions only on condition that a proportion of the space is kept affordable.\n\nIn conclusion, the reuse of industrial buildings is driven by changing economies, environmental awareness and a growing appreciation of the past. It is a positive trend overall, but only if it improves a district for the people who already live there.",
      },
    ],
  },

  study: {
    grammar: [
      ["-ed phrase at the start (passive)", "Measured in homes per hectare, Dockside Streets actually came out slightly ahead", "the subject after the comma is what the phrase describes"],
      ["noun + -ing (active, what it does)", "a tram line linking the site to the city centre", "a shorter relative clause: which links"],
      ["noun + -ed (passive, what was done)", "a public square surrounded by mixed-use blocks", "a shorter relative clause: which is surrounded"],
      [", -ing for a result or added action", "A riverside walk was also created along the entire northern edge, opening the waterfront to the public.", "adds the effect of the change in one clause"],
    ],
    vocab: [
      ["master plan", "a plan for the whole future of an area"],
      ["mixed-use", "combining homes, shops and services"],
      ["density", "how many homes or people per area"],
      ["footprint", "the ground a building covers"],
      ["displace", "force people to leave their homes"],
      ["repurpose", "change something for a new use"],
      ["derelict", "empty and in bad condition"],
      ["incremental", "happening in small steps"],
    ],
    phrases: [
      "come into sharp focus",
      "a site left derelict",
      "almost identical density",
      "the cheapest scheme to build is often the most expensive to own",
      "at walking pace and at eye level",
      "drive up rents",
      "make way for",
      "on condition that a proportion of the space is kept affordable",
    ],
    sentences: [
      "People do not experience a city from a helicopter",
      "Incremental change of this kind lacks the drama of a new skyline, but it has one great advantage: it can be corrected.",
      "The river, Harbour Road along the southern edge and the small fish market were the only features left unchanged.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "[[Built]] in 1911, the warehouse is now the district library.",
        "A tram line [[linking]] the site to the city centre opened in 2024.",
        "The yard was cleared, [[making]] way for a public square.",
        "[[Having]] listened to residents, the council revised the plan.",
        "The site had been [[derelict]] since the port moved downstream.",
        "Every block on a main street must be [[mixed-use]], with shops at ground level.",
        "Campaigners feared that rising rents would [[displace]] local families.",
        "Two office blocks have already been [[repurposed]] as homes.",
        "The council chose [[incremental]] change rather than one huge project.",
        "Uncontrolled urban [[sprawl]] consumes farmland.",
      ],
    },
  ],

  vnTip:
    "Thí sinh Band 7 thường mắc lỗi \"dangling participle\": viết \"Built in 1911, people now use the warehouse\" vì trong tiếng Việt chủ ngữ có thể bỏ lửng. Trong tiếng Anh, danh từ đứng ngay sau dấu phẩy phải là thứ được \"built\". Với bài Task 1 bản đồ, đừng tả bản đồ năm cũ rồi mới tả bản đồ năm mới: hãy so sánh theo từng khu vực (phía tây, trung tâm, phía đông) và dùng bị động (was converted, were replaced). Với Matching Headings, đọc cả đoạn để tìm ý chính, đừng chọn tiêu đề chỉ vì có một từ giống trong đoạn.",
};
