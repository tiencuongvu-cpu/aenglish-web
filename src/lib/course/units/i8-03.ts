/** Academic IELTS Band 8+, Unit 3, "Smart cities". Original material. All cities, districts, projects, people and data are invented. */
import type { CourseUnit } from "../types";

export const I8_03: CourseUnit = {
  level: "I8",
  no: 3,
  code: "I8-03",
  title: "Smart cities",
  theme: "Cities and technology",
  topic: "places",
  ielts: "Reading headings in dense text · Listening Part 2 plan · Task 1 maps · Speaking Part 3",
  goals: [
    "choose paragraph headings in a dense text by finding the paragraph's main idea, not its most memorable detail",
    "follow a Part 2 talk and label a plan, keeping track of corrections and changes",
    "use participle clauses and reduced relative clauses to write dense, precise sentences",
    "describe two complex maps in a Task 1 report with a clear overview and logical grouping",
    "keep the rhythm of long noun phrases, with the right stress in compounds",
    "discuss technology and city life in Part 3 with balanced, developed answers",
  ],

  warmup: {
    intro: "Discuss these questions in pairs. Try to give a reason and a concrete example for every answer.",
    questions: [
      "What technology do you use most to get around your city? What would happen if it stopped working tomorrow?",
      "Would you be happy for the city to count how many people walk past your home every day? Why or why not?",
      "If your district could have one 'smart' improvement, what problem should it solve first?",
    ],
  },

  reading: {
    title: "The city that measures itself",
    lead: "Sensors, data and software promised to make cities efficient. The results have depended less on the technology than on who decides what it is for.",
    paras: [
      "Few labels in urban policy have been applied as generously as 'smart'. Over the past two decades, cities on every continent have announced smart districts, smart corridors and smart strategies, usually illustrated with images of glass towers, driverless shuttles and dashboards glowing in a control room. The promise is seductive: a city equipped with sensors could detect a burst pipe before the street floods, time its traffic lights to the flow of vehicles rather than the clock, and empty its rubbish bins only when they are full. Measured against the brochures, however, the record is decidedly mixed, and the reasons say more about how cities are governed than about the technology installed in them.",
      "Many early schemes were conceived not by city governments but by technology companies seeking new markets for their equipment. The most ambitious took the form of entirely new districts, designed from the ground up as showcases. Kestrel Bay, built on reclaimed land beside an expanding port city, was planned for 120,000 residents, with every building connected to a central data platform and every street lined with sensors. Ten years after the first towers were completed, it housed fewer than 19,000 people. The district worked, in the narrow sense that its systems functioned. What it lacked was a reason to live there: the jobs, schools and street life that cannot be installed alongside the cabling.",
      "The projects that have delivered measurable benefits tend to be far less glamorous. Adaptive traffic signals, which adjust their timing to the queues detected at each junction, have cut average journey times along congested corridors by around a tenth in several trials. One medium-sized city, losing almost a third of its treated water through leaking pipes, installed acoustic sensors capable of detecting the sound of a leak beneath the pavement. Within five years, losses had fallen from 31 to 22 per cent, saving more water than a new reservoir would have supplied. Neither project attracted much publicity. Both solved problems that the cities had already identified, using technology retrofitted to infrastructure that already existed.",
      "Data, however, is only as representative as the people and places it captures. When one city launched an app allowing residents to report potholes by photographing them, officials were delighted by the volume of reports. Only later did an analysis show that the reports came disproportionately from affluent neighbourhoods, whose residents owned newer phones and felt more confident about contacting the council. Because repairs were scheduled according to the reports received, roads in poorer districts, carrying heavier traffic and in worse condition, were being repaired more slowly than before. The app had not been designed to discriminate. It simply reproduced, in digital form, an existing inequality in who is heard.",
      "Trust is the other resource that sensors cannot generate. A northern European city once proposed fitting its main shopping streets with lamp posts able to count pedestrians, intended to help shops plan their staffing and the council plan its street cleaning. The posts recorded no images that could identify individuals, and the scheme complied with every relevant data-protection law. Yet the announcement, made without consultation and accompanied by a photograph of a lamp post containing a small lens, provoked a petition signed by thousands of residents who assumed they were being placed under surveillance. Within months the scheme had been shelved. The objection, it turned out, was less to what the posts did than to the fact that nobody had asked.",
      "A less visible difficulty is cost over time. Sensors and software become obsolete far faster than roads or pipes: a device expected to last five to seven years may be fixed to a lamp post designed to last forty. Many cities bought proprietary systems that could not exchange data with equipment from other suppliers, and found themselves dependent on a single company for upgrades, repairs and, in some cases, access to their own data. One municipal audit found that, over a decade, the city had spent nearly twice as much maintaining its smart parking system as installing it. Insisting that systems be interoperable, and that the city rather than the supplier controls the data, is now a standard demand in procurement, but it was rarely made in the first wave.",
      "Some cities have responded by treating data as a public resource rather than a private asset. When one regional capital began publishing the live positions of its buses as open data, freely available to anyone, independent developers produced several journey-planning apps within a year, at no cost to the city. Others have published anonymised figures on energy use, air quality and footfall, allowing universities and community groups to carry out analyses that the council had neither the staff nor the budget to undertake. Openness of this kind does not remove concerns about privacy, but it changes who can benefit from the information collected.",
      "The most instructive examples are often the most modest in scale. In one district of Mumbai, residents tired of flooding in narrow alleys during the rainy season first mapped, street by street, where water collected and how deep it rose. Only then did a neighbourhood group, working with engineering students, place low-cost water-level sensors at the worst points, connected to a messaging service that warned households when levels began to rise. The sensors themselves were unremarkable. What made the project effective was that the people living with the problem had decided what was worth measuring.",
      "None of this means that the idea of the smart city should be discarded. It suggests, rather, that the adjective has been attached to the wrong noun. Technology does not make a city intelligent; it extends the capacity of the people who run it, and of those who live in it, to notice problems and act on them. A city that knows what it is trying to achieve will usually find a sensible use for data. A city that installs the sensors first and looks for questions afterwards is likely to end up, like Kestrel Bay, with a great deal of information and remarkably few residents.",
    ],
    words: 0,
    tasks: [
      {
        kind: "headings",
        title: "IELTS Reading: Matching headings",
        instruction:
          "Choose the correct heading for paragraphs B–H from the list. There are more headings than paragraphs. In a dense text, read the first two sentences and the last sentence of each paragraph and ask what the whole paragraph is doing; a heading that matches one striking example (a camera, a lamp post, a price) is usually a trap.",
        headings: [
          "Sharing information beyond city hall",
          "A scheme shelved for lack of consultation",
          "Why sensors will soon replace planners",
          "Low-profile projects with proven benefits",
          "Residents deciding what should be measured",
          "How privacy laws have slowed innovation",
          "A solution in search of a problem",
          "Technology that repeats an old unfairness",
          "The long-term price of depending on suppliers",
          "The rising cost of land in new districts",
        ],
        items: [
          { para: "Paragraph B", answer: 6 },
          { para: "Paragraph C", answer: 3 },
          { para: "Paragraph D", answer: 7 },
          { para: "Paragraph E", answer: 1 },
          { para: "Paragraph F", answer: 8 },
          { para: "Paragraph G", answer: 0 },
          { para: "Paragraph H", answer: 4 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
        items: [
          "Kestrel Bay was built on [[reclaimed land]] beside a port city.",
          "The leak-detection project used [[acoustic sensors]] to hear leaks beneath the pavement.",
          "In the Mumbai project, the sensors were linked to a [[messaging service]] that warned households.",
        ],
      },
      {
        kind: "choice",
        title: "IELTS Reading: Multiple choice",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          {
            q: "What does the writer say about the pothole app in paragraph D?",
            options: [
              "It was deliberately designed to favour wealthier areas.",
              "It made an existing inequality worse without anyone intending it.",
              "It was withdrawn once officials saw the analysis.",
            ],
            answer: 1,
          },
          {
            q: "According to paragraph F, the municipal audit found that the smart parking system",
            options: [
              "could not share data with the city's other systems",
              "had to be replaced after five to seven years",
              "had cost nearly twice as much to maintain as to install",
            ],
            answer: 2,
          },
          {
            q: "What is the writer's main conclusion in paragraph I?",
            options: [
              "Technology is most useful when it serves goals that a city has already defined.",
              "The idea of the smart city should be abandoned.",
              "Cities should collect as much data as possible before deciding how to use it.",
            ],
            answer: 0,
          },
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["showcase", "noun", "a place or event designed to show the best qualities of something", "The new metro station was built as a showcase for the city's engineering firms."],
      ["reclaimed", "adj", "(of land) made usable, for example by filling in an area of sea or marsh", "The airport extension stands on reclaimed land."],
      ["retrofit", "verb", "add new technology or features to something that already exists", "Older buildings can be retrofitted with insulation and solar panels."],
      ["adaptive", "adj", "able to change in response to new conditions", "Adaptive street lighting dims when nobody is around."],
      ["affluent", "adj", "having a lot of money; wealthy", "Car ownership is far higher in the more affluent suburbs."],
      ["disproportionately", "adv", "to a degree that is too large or small compared with something else", "Air pollution disproportionately affects children living near main roads."],
      ["surveillance", "noun", "the careful watching of people, often by the authorities", "The council insisted that the cameras were for traffic, not for surveillance."],
      ["shelve", "verb", "decide not to continue with a plan, at least for now", "Plans for a second bridge were shelved when the budget was cut."],
      ["obsolete", "adj", "no longer used because something newer has replaced it", "Paper tickets became obsolete once the card system was introduced."],
      ["proprietary", "adj", "owned by one company and not available for others to use or change", "The city could not repair the proprietary software without the supplier."],
      ["interoperable", "adj", "able to work with other systems or products", "All new buses must carry interoperable ticket readers."],
      ["open data", "noun", "information that anyone can freely use and share", "Publishing air-quality readings as open data led to three new apps."],
      ["footfall", "noun", "the number of people who walk through a place", "Footfall in the market rose sharply after the street was closed to cars."],
      ["anonymised", "adj", "with names and personal details removed so people cannot be identified", "Researchers only receive anonymised journey records."],
      ["mixed-use", "adj", "(of an area or building) combining homes, offices, shops and leisure", "The old port is being turned into a mixed-use district."],
      ["pedestrianise", "verb", "close a street to traffic so that only people on foot can use it", "The streets around the lake are pedestrianised at weekends."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word from the list. Change the form if you need to.",
        items: [
          "Records are [[anonymised]] before researchers can see them.",
          "Within ten years, the parking sensors were [[obsolete]] and no spare parts were available.",
          "The council [[shelved]] the plan after residents objected.",
          "The city's ticket system is not [[interoperable]] with the one used by the neighbouring province.",
          "Cheap sensors can be [[retrofitted]] to existing water pipes.",
          "Complaints came [[disproportionately]] from the wealthier districts.",
          "Shops reported a rise in [[footfall]] after the street was pedestrianised.",
          "Because the software was [[proprietary]], only the supplier could update it.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the word that is precise and correct in each sentence.",
        items: [
          { q: "The new district was meant to be a ___ for green technology.", options: ["showcase", "showroom", "show-off"], answer: 0 },
          { q: "Residents feared the cameras would be used for ___.", options: ["surveil", "surveillance", "surveyed"], answer: 1 },
          { q: "Most of the city's new housing is on land ___ from the sea.", options: ["recovered", "repaired", "reclaimed"], answer: 2 },
          { q: "The old market area was ___ in 2022, and cars are no longer allowed.", options: ["pedestrianised", "pedestrian", "pedestrianisation"], answer: 0 },
          { q: "___ traffic signals respond to queues rather than following a fixed timetable.", options: ["Adapted", "Adaptive", "Adaptable"], answer: 1 },
        ],
      },
    ],
  },

  grammar: {
    title: "Participle clauses and reduced relative clauses",
    notice:
      "Find these in the passage: Kestrel Bay, built on reclaimed land beside an expanding port city / roads in poorer districts, carrying heavier traffic / lamp posts able to count pedestrians / saving more water than a new reservoir would have supplied / a device expected to last five to seven years. Rewrite each one with a full relative clause (which was built …, which carried …). Why does the writer prefer the short form in a dense text?",
    rules: [
      ["reduced relative, passive meaning: noun + past participle", "Kestrel Bay, built on reclaimed land beside an expanding port city, was planned for 120,000 residents", "= which was built; packs background information into the subject without a new sentence"],
      ["reduced relative, active meaning: noun + -ing", "roads in poorer districts, carrying heavier traffic and in worse condition, were being repaired more slowly than before", "= which carried; describes the noun with an action or state"],
      ["noun + adjective phrase (able to, capable of, responsible for …)", "lamp posts able to count pedestrians", "= which were able to; drop which + be before an adjective phrase"],
      ["result clause at the end: , + -ing", "saving more water than a new reservoir would have supplied", "= and this saved; adds a consequence of the whole previous clause"],
      ["noun + past participle + to-infinitive", "a device expected to last five to seven years", "= which is expected to last; common with expected, designed, intended, required"],
    ],
    trap: [
      { wrong: "The data collecting by the sensors is sent to a control room.", right: "The data collected by the sensors is sent to a control room.", why: "The data does not collect anything; it is collected. Use the past participle for a passive meaning and -ing only for an active one." },
      { wrong: "Using the new app, potholes can be reported in seconds.", right: "Using the new app, residents can report potholes in seconds.", why: "A participle clause at the start takes the subject of the main clause. Potholes do not use apps, so the sentence 'dangles'." },
      { wrong: "Kestrel Bay, which built on reclaimed land, has few residents.", right: "Kestrel Bay, built on reclaimed land, has few residents.", why: "Either keep the full clause with the passive (which was built) or reduce it completely. Vietnamese has no passive be, so candidates often drop it and leave which." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the form that is grammatical and precise.",
        items: [
          { q: "The sensors ___ along the river send data every ten minutes.", options: ["installing", "installed", "are installed"], answer: 1 },
          { q: "Residents ___ near the river received the warning first.", options: ["living", "lived", "who living"], answer: 0 },
          { q: "___ on reclaimed land, the district is vulnerable to flooding.", options: ["Building", "Having built", "Built"], answer: 2 },
          { q: "The city upgraded its traffic lights, ___ average journey times by a tenth.", options: ["cutting", "cut", "to cut"], answer: 0 },
          { q: "Kestrel Bay was the first district ___ entirely to a single data platform.", options: ["connecting", "to be connected", "connected it"], answer: 1 },
          { q: "A system ___ by a single supplier can be expensive to maintain.", options: ["controlling", "controlled", "which controlled"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Reduce the clause",
        instruction: "Rewrite the words in brackets as a participle or reduced relative clause. Write only the missing words (one to three words).",
        items: [
          "The app, [[launched]] in 2019, allowed residents to report potholes. (which was launched)",
          "Roads [[carrying]] the heaviest traffic were repaired last. (which carry)",
          "Lamp posts [[able to count]] pedestrians were installed in the main street. (which were able to count)",
          "The sensors detected a leak early, [[saving]] the city thousands of litres of water. (and this saved)",
          "Data [[collected]] by the council is published every week. (that is collected)",
          "[[Having mapped]] the flood points, residents installed the sensors. (After they had mapped)",
        ],
      },
      {
        kind: "open",
        title: "C. Edit the candidate's sentences",
        instruction: "Each sentence comes from a Band 7.5 answer and has one error. Write the corrected sentence.",
        items: [
          { q: "The information collecting by cameras is stored for thirty days.", answer: "The information collected by cameras is stored for thirty days." },
          { q: "Walking along the new riverside path, the city looks completely different.", answer: "Walking along the new riverside path, you see a completely different city. (or: Seen from the new riverside path, the city looks completely different.)" },
          { q: "The bridge, which opened in 2020, it reduced journey times considerably.", answer: "The bridge, which opened in 2020, reduced journey times considerably. (or: The bridge, opened in 2020, reduced journey times considerably.)" },
          { q: "There are many cities use sensors to manage traffic.", answer: "Many cities use sensors to manage traffic. (or: There are many cities using sensors to manage traffic.)" },
          { q: "The district designing for 120,000 people now has only 19,000.", answer: "The district designed for 120,000 people now has only 19,000." },
        ],
      },
    ],
  },

  listening: {
    title: "IELTS Listening Part 2: The Urban Innovation Centre",
    context:
      "You will hear a guide talking to visitors at the Urban Innovation Centre. Questions 1–5: complete the notes. Questions 6–10: look at the plan of the ground floor. The main entrance is in the middle of the south wall (the bottom of the plan) and opens into a large central hall. A is in the south-west corner, to the left of the entrance; B is in the north-west corner; C is in the middle of the west wall, between A and B; D is at the north end of the hall, opposite the entrance; E is in the north-east corner; F is in the middle of the east wall; G is in the south-east corner, to the right of the entrance; H is in the centre of the hall. Before you listen, imagine standing at the entrance, and listen for left, right, opposite, halfway and corner.",
    speakers: {
      Clare: "female, British, visitor-centre guide, friendly and clear",
    },
    script: [
      ["Clare", "Good morning, everyone, and welcome to the Urban Innovation Centre. My name's Clare, and I'll be showing you round the ground floor this morning, which takes about twenty minutes, before you're free to explore on your own. Just a little background first. The building you're standing in was originally a tram depot, built in the 1920s, and for about thirty years after the trams stopped running it was used as a warehouse. It was converted into the centre six years ago, as part of the redevelopment of the whole riverside area, which is now a mixed-use district with flats, offices and a university campus all within a few minutes' walk. The street outside, as you probably noticed, was pedestrianised at the same time."],
      ["Clare", "Right, let's get our bearings. You've come in through the main entrance, in the middle of the south side. The first thing everyone notices, of course, is the scale model of the city, right in the centre of the hall. It isn't just a model: it's lit up with live data from sensors across the city. When we opened, there were about fifteen hundred of them; today there are around four thousand, showing traffic, air quality, river levels and so on, and the display refreshes every ten minutes. If you stand on the small platform at the south end, you'll get the best view of the old town."],
      ["Clare", "Now, if you'd like to leave coats or bags, the cloakroom is just to your left as you came in, in the corner. It's free, but please don't leave anything valuable there. You may see an old sign on the right-hand side that says 'Cloakroom' as well; please ignore that, it's left over from before we reorganised. That room on your right, in the south-east corner, is now our shop, which sells books, maps and some rather nice posters of the model."],
      ["Clare", "Moving round the hall clockwise, the room halfway along the west wall is the Traffic Lab. That's where you can try running the traffic signals for a busy junction yourself, and I warn you, it's harder than it looks. Up to six people can play at once, and at the end the computer gives you a score based on how long drivers would have had to wait. The current record, I'm told, belongs to a ten-year-old. Beyond it, in the north-west corner, is the children's workshop. It's very popular, so if you have children with you, they'll need a place booked at the information desk; there are sessions every hour."],
      ["Clare", "Directly opposite the entrance, at the far end of the hall, is the cinema. The film tells the story of the district's redevelopment. It used to run for twenty-five minutes, but we've cut it to eighteen, and it now starts on the hour and on the half hour."],
      ["Clare", "You can't reserve seats, but the cinema holds about sixty people, so you rarely have to wait for the next showing."],
      ["Clare", "In the north-east corner, you'll find the flood control room. This isn't a replica; it's a working room, linked to the river gauges, and during the rainy season the city's engineers really do use it. For that reason, I'm afraid photography isn't permitted in there, though you're welcome to take pictures anywhere else in the building. And finally, halfway down the east wall is the café. Some of you may have read in our old leaflet that it's on the first floor, but it moved downstairs last year, and it now looks out over the river."],
      ["Clare", "One last thing: the upper floor, with the exhibition on the history of the riverside, is closed this week while a new display is being installed. It reopens on Monday. If you have any questions, the information desk is just by the entrance. Enjoy your visit."],
    ],
    tasks: [
      {
        kind: "gaps",
        title: "IELTS Listening Part 2: Note completion",
        instruction: "Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "The building was originally a [[tram]] depot.",
          "The riverside district now includes flats, offices and a [[university]] campus.",
          "The street outside the centre has been [[pedestrianised]].",
          "The model shows live data from about [[four thousand|4,000|4000]] sensors.",
          "The display on the model is updated every [[ten|10]] minutes.",
        ],
      },
      {
        kind: "choice",
        title: "IELTS Listening Part 2: Plan labelling",
        instruction: "Which letter, A–H, shows each place on the plan? Use the description of the plan above.",
        items: [
          { q: "the shop", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 6 },
          { q: "the Traffic Lab", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 2 },
          { q: "the children's workshop", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 1 },
          { q: "the cinema", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 3 },
          { q: "the flood control room", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 4 },
        ],
      },
    ],
    pause: 2,
  },

  pron: {
    title: "Rhythm in long noun phrases",
    explain: [
      "English rhythm is built on stressed syllables. In a long noun phrase, content words take a beat and small words (a, the, of, for, in) are squeezed between them: a NETwork of LOW-cost SENsors in the ALleys. If every syllable gets equal weight, a dense phrase becomes very hard to follow.",
      "In compound nouns, the first part usually carries the main stress: TRAFfic lights, FLOOD control, WAter level. In adjective + noun, the noun is stronger: smart CITy, live DAta. In a long chunk, the last important word normally carries the main stress of the whole phrase.",
      "Pause after a long subject, before its verb: the sensors installed along the river | send data every ten minutes. Vietnamese is syllable-timed, so many speakers give each syllable the same length; in English, let the unstressed syllables become short and light.",
    ],
    drill: [
      "a NETwork of LOW-cost WAter-level SENsors",
      "the FLOOD control room | in the north-east CORner",
      "ADaptive TRAFfic signals | at the BUSiest JUNCtions",
      "the SCALE model of the CITy | in the CENtre of the HALL",
      "Roads carrying the HEAviest TRAFfic | were rePAIRED LAST.",
      "Data collected by the COUNcil | is published every WEEK.",
      "a district designed for a hundred and twenty THOUsand RESidents",
    ],
    practice: [
      {
        kind: "choice",
        title: "Where is the main stress?",
        instruction: "Say each phrase aloud. Choose the version with the main stress in the right place.",
        items: [
          { q: "traffic lights", options: ["traffic LIGHTS", "TRAFfic lights", "trafFIC lights"], answer: 1 },
          { q: "smart city", options: ["smart ciTY", "SMART city", "smart CITy"], answer: 2 },
          { q: "flood control room", options: ["flood CONtrol room", "flood control ROOM", "FLOOD control room"], answer: 2 },
          { q: "live data", options: ["LIVE data", "live DAta", "live daTA"], answer: 1 },
          { q: "the water-level sensors", options: ["the WAter-level sensors", "the water-LEVel sensors", "the water-level senSORS"], answer: 0 },
          { q: "a busy junction", options: ["a BUsy junction", "a busy JUNCtion", "a busy juncTION"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you live in a city or a smaller town?",
      "What do you use your phone for when you travel around your city?",
      "Is there anything you'd change about the area where you live?",
      "Do you usually pay with cash, a card or your phone? Why?",
    ],
    card: {
      cue: "Describe a piece of technology in your town or city that makes daily life easier.",
      points: ["what it is", "how it works", "how long you have used it"],
      explain:
        "and explain how it could be improved. Plan the minute so that your last point opens a discussion (a weakness, a group it leaves out), because the examiner will build Part 3 on your topic. In Part 3, move from your own experience to society: give a position, a reason, a concrete example, and a limit or condition (it works well as long as …).",
    },
    notes: [
      "bus-tracking app run by the operator; live map, arrival times",
      "started 4 years ago, commuting; sceptical: printed timetables unreliable",
      "position sent every few seconds; adjusts for traffic jams",
      "before: up to 20 minutes at the stop; now: leave when bus is 2–3 stops away",
      "weakness: hard for older people; screens at the busiest stops",
    ],
    model: {
      band: "Band 9",
      text:
        "I'd like to talk about the app that tracks the city's buses, which I probably use more than any other app on my phone apart from messaging. It's run by the bus operator, and it shows you, on a map, exactly where every bus is and roughly when it'll reach your stop.\n\nI started using it about four years ago, when I began commuting to university, and to be honest I was sceptical at first, because the timetables printed at bus stops had always been more of a suggestion than a promise. But the app doesn't rely on the timetable at all. Each bus sends its position every few seconds, so the estimate is based on where the bus actually is, and it adjusts itself if there's a traffic jam.\n\nThe difference it's made is surprisingly large. I used to leave the house early and then stand at the stop for anything up to twenty minutes, which in the rainy season was pretty miserable. Now I check the app, leave when the bus is two or three stops away, and I rarely wait more than a couple of minutes. It sounds trivial, but over a year that adds up to dozens of hours.\n\nIf I had to criticise it, I'd say it works far better for people who already know the system. My grandmother, for instance, still finds the map confusing, and the app doesn't tell you much if a bus is cancelled altogether. So I think the obvious next step would be to put simple screens at the busiest stops showing the same information, so that people without a smartphone, or without the confidence to use one, aren't left behind.\n\nOverall, though, it's a good example of technology doing something modest but genuinely useful. It hasn't transformed the city, but it's taken a lot of the uncertainty out of getting around it.",
    },
    part3: [
      "Should cities collect data about how residents move around? Where would you draw the line?",
      "Who should own the data that a city collects: the city, private companies or residents?",
      "Why do you think some technology projects in cities fail to deliver what they promise?",
      "Will cities in the future need fewer planners because so much can be measured automatically?",
    ],
    phrases: [
      "It depends to a large extent on …",
      "The obvious answer would be …, but …",
      "Where I'd draw the line is …",
      "That's not to say that …",
      "In the short term …; in the longer term, though, …",
      "One way of looking at it is …",
      "I'd be wary of …, because …",
      "What tends to happen is that …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 1 · Two maps",
        task: 1,
        prompt:
          "The two maps below show a riverside district in 2010 and in 2025 (practice data). In 2010, the river ran along the southern edge of the district with no bridge across it; a cargo port with warehouses stood on the riverbank in the south-west and a bus depot on the riverbank in the south-east; a two-lane main road ran from north to south through the centre; there was low-rise housing in the north-west and farmland in the north-east. The table lists every feature of both maps. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Features of the riverside district on the two maps",
          head: ["Area of the map", "2010", "2025"],
          rows: [
            ["River (southern edge)", "no bridge", "a road bridge at the southern end of the main road"],
            ["South-west, on the riverbank", "cargo port with warehouses", "riverside park with a ferry pier"],
            ["South-east, on the riverbank", "bus depot", "technology campus"],
            ["Centre", "two-lane main road running north to south", "main road widened, with a light-rail line along it and a station where it meets a new east–west road"],
            ["North-west", "low-rise housing", "low-rise housing unchanged; car park added on its eastern edge"],
            ["North-east", "farmland", "high-rise apartment blocks and a primary school"],
            ["Riverbank (whole length)", "no path", "cycle path"],
          ],
        },
        target: "180–200 words (at least 150 in the test)",
        plan: [
          { role: "Introduction", idea: "Paraphrase: what the maps show and when", develop: ["a riverside district, 2010 → 2025"] },
          { role: "Overview", idea: "The direction of change and the one thing that stayed", develop: ["industrial / agricultural → dense urban, better transport", "only the low-rise housing in the north-west essentially unchanged"] },
          { role: "Body 1", idea: "The riverside", develop: ["port and warehouses → park + ferry pier", "bus depot → technology campus", "cycle path along the whole riverbank"] },
          { role: "Body 2", idea: "Transport, then the north", develop: ["main road widened + light rail; station at a new east–west road; new bridge", "farmland → apartment blocks + school; car park by the housing"] },
        ],
        model:
          "The two maps show how a riverside district changed between 2010 and 2025.\n\nOverall, the district was transformed from a largely industrial and agricultural area into a more densely populated urban one with far better transport links. The only part to remain essentially unchanged was the low-rise housing in the north-west.\n\nThe most striking changes took place along the river. The cargo port and its warehouses in the south-west gave way to a riverside park with a ferry pier, while the bus depot in the south-east was replaced by a technology campus. A cycle path was also laid along the entire length of the riverbank.\n\nThe transport network was considerably expanded. The two-lane main road running from north to south through the centre was widened and a light-rail line was added along it, with a station at its junction with a new east–west road. In addition, a road bridge now crosses the river at the southern end of the main road, where previously there had been none.\n\nFinally, the farmland in the north-east was built over with high-rise apartment blocks and a primary school, while a car park was added on the eastern edge of the existing housing.",
        trap: "A Band 7 map report walks round the map area by area and lists every change. A Band 9 report groups the changes by theme (the riverside, transport, housing), states the overall direction of change in the overview, and uses the passive and reduced clauses to describe changes precisely (was replaced by, gave way to, was built over with, the main road running from north to south). Never describe a feature as 'new' unless the first map shows it did not exist.",
      },
      {
        label: "Writing Task 2 · Advantages and disadvantages (outweigh)",
        task: 2,
        prompt:
          "Many cities now use sensors and cameras to collect detailed data on traffic, energy use and the movement of people. Do the advantages of this development outweigh the disadvantages? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "290–330 words (at least 250 in the test)",
        plan: [
          { role: "Introduction", idea: "A clear answer with a condition", develop: ["advantages outweigh, provided purposes are stated and residents keep control"] },
          { role: "Body 1 + Body 2", idea: "The advantages, then the real disadvantages", develop: ["leaks, congestion, rising rivers detected early; mostly no personal data", "identification and tracking; data mirroring inequality; costly dependence on one supplier"] },
          { role: "Body 3 + conclusion", idea: "Weigh them: the problems lie in governance", develop: ["limit personal data, publish what is collected, keep ownership public", "on balance, advantages greater for cities that use data openly"] },
        ],
        model:
          "Cities have always gathered information about their residents, but sensors and cameras now allow them to do so continuously and in remarkable detail. In my view, the advantages of this development outweigh the disadvantages, provided that data is collected for clearly stated purposes and that residents retain meaningful control over how it is used.\n\nThe benefits are most obvious where cities manage shared systems that are difficult to observe directly. Water leaking beneath the pavement, congestion building up at a junction or a river rising after heavy rain can all be detected earlier, and dealt with more cheaply, when the relevant data is available in real time. Such uses rarely involve information about individuals at all, and they free up public money that would otherwise be lost to waste and delay.\n\nThe drawbacks are nonetheless real. Cameras capable of identifying faces, combined with records of people's movements, could give authorities or companies an insight into private lives that most residents would find unacceptable. There is also a risk that data simply mirrors existing inequalities: if decisions are based on what residents report through apps, neighbourhoods with fewer smartphones may receive less attention. Finally, cities that buy systems from a single supplier may end up paying heavily to maintain technology that quickly becomes obsolete.\n\nThese problems, however, stem largely from how the technology is governed rather than from the technology itself. Limiting the collection of personal data, publishing what is gathered and why, and keeping ownership of the data in public hands would address most of them without sacrificing the gains in efficiency.\n\nOn balance, therefore, I believe that the advantages are greater, but only for cities that treat data as a public resource to be used openly, rather than as a tool for watching the people they serve.",
        trap: "Do the advantages outweigh the disadvantages? asks for a judgement, so say which side is heavier in the introduction and explain why in the body, not only in the conclusion.",
      },
    ],
  },

  study: {
    grammar: [
      ["reduced relative, passive", "built on reclaimed land beside an expanding port city", "= which was built; background information in the subject"],
      ["noun + adjective phrase", "lamp posts able to count pedestrians", "= which were able to"],
      ["result clause with -ing", "saving more water than a new reservoir would have supplied", "a consequence of the whole previous clause"],
      ["noun + past participle + to-infinitive", "a device expected to last five to seven years", "= which is expected to last"],
    ],
    vocab: [
      ["showcases", "places designed to show the best of something"],
      ["retrofitted", "added to something that already exists"],
      ["affluent", "wealthy"],
      ["disproportionately", "far more (or less) than expected compared with others"],
      ["surveillance", "watching people closely"],
      ["obsolete", "no longer used because something newer exists"],
      ["proprietary", "owned and controlled by one company"],
      ["interoperable", "able to work with other systems"],
    ],
    phrases: [
      "measured against the brochures",
      "the record is decidedly mixed",
      "designed from the ground up",
      "delivered measurable benefits",
      "only as representative as the people and places it captures",
      "provoked a petition",
      "a standard demand in procurement",
      "treating data as a public resource rather than a private asset",
    ],
    sentences: [
      "It simply reproduced, in digital form, an existing inequality in who is heard.",
      "The objection, it turned out, was less to what the posts did than to the fact that nobody had asked.",
      "What made the project effective was that the people living with the problem had decided what was worth measuring.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one to three words in each gap.",
      items: [
        "The district, [[built]] on reclaimed land, has never attracted enough residents.",
        "Residents [[living]] near the river receive a text message when the water rises.",
        "The sensors found the leak early, [[saving]] the city a great deal of money.",
        "Data [[collected]] by the council is published as open data.",
        "The street outside the centre was [[pedestrianised]] when the area was redeveloped.",
        "Because the system was [[proprietary]], the city depended on one supplier for repairs.",
        "The scheme was [[shelved]] after thousands of residents signed a petition.",
        "Only [[anonymised]] figures are shared with researchers.",
        "Within a decade, the original sensors were [[obsolete]].",
      ],
    },
  ],

  vnTip:
    "Lỗi phổ biến nhất của thí sinh Việt Nam với mệnh đề rút gọn là nhầm chủ động và bị động: \"the data collecting by sensors\" phải là \"the data collected by sensors\", vì dữ liệu được thu thập chứ không tự thu thập. Hãy tự hỏi: danh từ này làm hành động hay chịu hành động? Khi mở đầu câu bằng V-ing hoặc V3 (Using…, Built…), chủ ngữ ngay sau dấu phẩy phải là người hoặc vật thực hiện hay chịu hành động đó. Với bài bản đồ Task 1, đừng đi lần lượt từng góc bản đồ: hãy gom thay đổi theo chủ đề (bờ sông, giao thông, nhà ở) và nêu xu hướng chung ở phần overview.",
};
