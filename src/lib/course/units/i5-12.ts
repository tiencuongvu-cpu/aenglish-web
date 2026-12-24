/** Academic IELTS Band 5–7, Unit 12, "Ready for Band 7". Original material. The city of Kestrel Bay, its fund, the lecture, the library and all data are invented. */
import type { CourseUnit } from "../types";

export const I5_12: CourseUnit = {
  level: "I5",
  no: 12,
  code: "I5-12",
  title: "Ready for Band 7",
  theme: "Government and public money",
  topic: "society",
  ielts: "Full practice: Reading passage, Listening Part 4, Task 1 line, Task 2 opinion, Speaking Parts 1–3",
  goals: [
    "complete a full Reading passage with three question types in 20 minutes, using the strategies from the whole course",
    "follow a full Listening Part 4 lecture and complete ten notes without a break",
    "write sentences with no fragments, run-ons or comma mistakes, and check your own writing for them",
    "speak with a clear rhythm and pause in the right places during a long answer",
    "do a full Speaking test, Parts 1 to 3, with developed answers",
    "write a Task 1 line graph report and a Task 2 opinion essay in 60 minutes",
  ],

  warmup: {
    intro: "This is the last unit of the course, and it works like a mini exam. First, work in pairs and discuss these questions.",
    questions: [
      "Which part of the test has improved most for you during this course? Which part still needs work?",
      "If your city had extra money to spend next year, what should it spend it on? Why?",
      "Is it better to repair old things, such as roads and buildings, or to build new ones?",
    ],
  },

  reading: {
    title: "The case for spending before problems start",
    lead: "Full practice: give yourself 20 minutes for this passage and all 13 questions. Preventing a problem is usually cheaper than fixing it, so why do governments spend so little on prevention?",
    paras: [
      "When a bridge collapses or a hospital runs out of beds, the cost is obvious to everyone. When a problem is prevented, nothing happens at all, and nobody notices. This simple fact explains one of the most persistent weaknesses in the way public money is spent. Almost every expert agrees that preventing a problem is usually cheaper than dealing with it later, yet in most countries only a small share of public budgets goes on prevention. In my view, this imbalance is one of the most expensive mistakes that public authorities make.",
      "The evidence is hard to ignore. Engineers estimate that every dollar spent on repairing a road surface when the first cracks appear saves between six and ten dollars in rebuilding costs a few years later, because water that enters a small crack gradually destroys the layers beneath it. In health care, a vaccination programme or a screening test that finds an illness early costs a fraction of the treatment that would otherwise be needed. Similar patterns have been found in education, where high-quality care for very young children appears to reduce the need for extra support later at school.",
      "If the case is so strong, why is prevention so often neglected? Part of the answer lies in timing. Public budgets are usually set one year at a time, while the long-term savings from prevention may take a decade to appear. An official who cuts the road maintenance budget can use the money immediately for something more visible, such as a new sports stadium, and the cost of that decision may not be felt until years later, by which time the official has often moved on. A second reason is that the savings often go to a different department. Money spent by a city's housing department on repairing damp homes, for instance, reduces the number of children treated for breathing problems, but the benefit appears in the health budget, not the housing one.",
      "One city has tried to change this. In 2016, the council of Kestrel Bay, a port city of around 400,000 people, decided to set aside 3% of its annual budget in a separate prevention fund. Unlike the rest of the budget, this money could only be spent on projects that were expected to reduce future costs. Each project had to be approved by a panel made up of an engineer, a doctor, an economist and two residents chosen at random. Crucially, the fund could also be used by one department to pay for work whose savings would appear in another, so that prevention became a priority for the whole city rather than for one office.",
      "The early results have been encouraging. Over its first eight years, the fund paid for the early repair of 140 kilometres of roads, the insulation of 6,000 older homes and a programme of free eye tests for children starting school. An independent review published in 2024 estimated that these projects had saved the city at least twice as much as they cost. Emergency hospital visits for breathing problems among children living in the insulated homes fell by almost a third, and the number of potholes reported by residents was the lowest for twenty years.",
      "Not everyone is convinced. Some critics argue that the savings are difficult to prove, because it is impossible to know for certain what would have happened without the fund. Others point out that the money had to come from somewhere: in the fund's first two years, the city reduced the opening hours of its libraries and delayed the building of a new swimming pool, which disappointed many residents. The council itself admits that the 2024 review relied partly on estimates, although it argues that the evidence from other cities points in the same direction.",
      "These objections deserve to be taken seriously, but they do not, in my opinion, undermine the basic argument. Every budget involves difficult choices, and a choice to ignore prevention is still a choice, even if its costs are hidden. Kestrel Bay's approach is not perfect, yet it shows that the obstacles to prevention are practical rather than technical, and that a city which is willing to plan beyond the next twelve months can spend its money far more wisely. Other cities would do well to follow its example.",
    ],
    words: 0,
    tasks: [
      {
        kind: "tfng",
        title: "IELTS Reading: Yes / No / Not Given",
        instruction:
          "Do the following statements agree with the views of the writer? Write YES, NO or NOT GIVEN. These questions are about the writer's opinions, so look for phrases such as In my view and in my opinion, and for words that show attitude (persistent weakness, deserve, would do well to). NO means the writer thinks the opposite; NOT GIVEN means the writer gives no opinion on it. Course strategy: spend about 7 minutes on this set, and never leave a box empty.",
        items: [
          { q: "Governments spend too little of their budgets on preventing problems.", answer: "YES" },
          { q: "Kestrel Bay's prevention fund should have been larger than 3% of the budget.", answer: "NOT GIVEN" },
          { q: "The critics' doubts about the fund are not worth considering.", answer: "NO" },
          { q: "The main barriers to prevention are practical rather than technical.", answer: "YES" },
          { q: "Choosing not to spend money on prevention does not involve a real decision.", answer: "NO" },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Summary completion",
        instruction:
          "Complete the summary of paragraph E. Choose NO MORE THAN TWO WORDS from the passage for each answer. Course strategy: decide what kind of word each gap needs, find the paragraph, and copy the words exactly. Check your spelling and the word limit: a correct idea in three words is marked wrong.",
        items: [
          "In its first eight years, the fund paid for road repairs and for the [[insulation]] of thousands of older homes.",
          "It also paid for free [[eye tests]] for children who were starting school.",
          "A review estimated that the projects had saved the city at least [[twice]] as much as they cost.",
          "Among children living in the insulated homes, emergency hospital visits for [[breathing problems]] fell by almost a third.",
        ],
      },
      {
        kind: "choice",
        title: "IELTS Reading: Matching information",
        instruction:
          "Which paragraph, A–G, contains the following information? You may use any letter more than once. Course strategy: do this set last, because you have to search the whole passage and you will already know it well from the other questions. The information is described in general words (an example of, a reason why), so match the idea, not single words.",
        items: [
          { q: "an example of money spent by one department that benefits another", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 2 },
          { q: "a description of who decided which projects could receive money", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 3 },
          { q: "a reason why the results of a programme are uncertain", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 5 },
          { q: "a comparison between the cost of early repairs and the cost of rebuilding later", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 1 },
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["budget", "noun", "the amount of money that a government, organisation or person plans to spend", "The school's budget for new books was cut this year."],
      ["allocate", "verb", "officially give an amount of money or time to a particular purpose", "The city allocated more money to parks than to car parks."],
      ["priority", "noun", "something that is more important than other things and must be dealt with first", "Safe drinking water should be a priority for every government."],
      ["maintenance", "noun", "the work of keeping a building, machine or road in good condition", "The lift is closed today for maintenance."],
      ["infrastructure", "noun", "the basic systems a country or city needs, such as roads, bridges, water pipes and power lines", "Good infrastructure helps businesses to grow."],
      ["neglect", "verb", "fail to look after something properly", "The old cinema was neglected for years and finally closed."],
      ["set aside", "phrasal verb", "keep money or time for a particular purpose", "I set aside an hour every evening for IELTS practice."],
      ["fund", "noun", "an amount of money kept for a particular purpose", "The university has a special fund for students from poor families."],
      ["council", "noun", "a group of people elected to manage a city or area", "The council has promised to repair the road before Tết."],
      ["taxpayer", "noun", "a person who pays tax, and so pays for public services", "Taxpayers want to know that their money is spent wisely."],
      ["cost-effective", "adj", "giving good results for the amount of money spent", "Buses are a more cost-effective way to move people than private cars."],
      ["imbalance", "noun", "a situation in which two things are not equal or fair", "There is an imbalance between spending on cities and on rural areas."],
      ["undermine", "verb", "make something weaker or less effective, often gradually", "One mistake in the data can undermine the whole report."],
      ["long-term", "adj", "lasting or having an effect over a long period", "Learning a language is a long-term project."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "Road [[maintenance]] is often the first thing to be cut when money is short.",
          "The city decided to [[set]] aside 3% of its budget for prevention.",
          "Many old bridges have been [[neglected]] for decades.",
          "Repairing roads early is far more [[cost-effective]] than rebuilding them.",
          "Roads, bridges and water pipes are all part of a city's [[infrastructure]].",
          "The government has [[allocated]] extra money to rural schools this year.",
          "For many families, a safe place to live is the top [[priority]].",
          "One weak argument can [[undermine]] an otherwise good essay.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the correct word to complete each sentence.",
        items: [
          { q: "The council has a ___ of $2 million for new parks.", options: ["budget", "price", "fee"], answer: 0 },
          { q: "Taxpayers expect their money to be spent ___.", options: ["wise", "wisely", "wisdom"], answer: 1 },
          { q: "There is an ___ between spending on health and spending on culture.", options: ["unbalance", "disbalance", "imbalance"], answer: 2 },
          { q: "Prevention saves money in the long ___.", options: ["run", "way", "time"], answer: 0 },
          { q: "The city made road safety its top ___.", options: ["prior", "priority", "prioritise"], answer: 1 },
        ],
      },
    ],
  },

  grammar: {
    title: "Sentence accuracy: fragments, run-ons and commas",
    notice:
      "Look at the punctuation in these sentences from the passage and the models. Where are the full stops, commas and semicolons, and why? When a problem is prevented, nothing happens at all, and nobody notices. / In my view, this imbalance is one of the most expensive mistakes that public authorities make. / A small crack in a road can be repaired in an afternoon; if it is ignored, water gets underneath. / Every budget involves difficult choices, and a choice to ignore prevention is still a choice.",
    rules: [
      ["Every sentence needs a subject and a main verb", "When a problem is prevented, nothing happens at all, and nobody notices.", "A clause that starts with because, when, although or which cannot stand alone. \"Because the savings take years.\" is a fragment: join it to a main clause. A list that starts with such as is also a fragment on its own."],
      ["Two main clauses: full stop, semicolon, or comma + and / but / so", "Every budget involves difficult choices, and a choice to ignore prevention is still a choice.", "A comma alone cannot join two sentences (a comma splice), and no punctuation at all is a run-on. Both lower your Grammatical Range and Accuracy score."],
      ["However / Therefore / As a result between two clauses", "However, these difficulties are reasons to plan carefully rather than reasons to neglect prevention.", "These words are not conjunctions. Use a full stop or a semicolon before them and a comma after them: … limited; however, …"],
      ["Comma after an introductory word, phrase or clause", "In my view, this imbalance is one of the most expensive mistakes that public authorities make.", "Put a comma after In my view, For example, By 2025, and after a clause that comes first: When demand rises, … This makes long sentences easy to read."],
      ["No comma between a subject and its verb, or before a defining relative clause", "The money that the council saved was spent on schools.", "Do not put a comma inside the subject (The money that the council saved, was …) or before that in a defining clause."],
    ],
    vn: "Tiếng Việt cho phép nối nhiều mệnh đề chỉ bằng dấu phẩy, nên người học hay viết \"Public money is limited, governments must choose carefully.\" Trong tiếng Anh đây là lỗi comma splice: dùng dấu chấm, dấu chấm phẩy, hoặc thêm and / but / so. Lỗi thứ hai là câu cụt khi tách \"Vì …\" thành câu riêng: \"Because roads are not repaired.\" chưa phải là một câu hoàn chỉnh.",
    trap: [
      { wrong: "Because the government spends too little on maintenance. Many roads are in poor condition.", right: "Because the government spends too little on maintenance, many roads are in poor condition.", why: "A because-clause alone is a fragment. Join it to the main clause with a comma." },
      { wrong: "Public money is limited, governments must choose carefully.", right: "Public money is limited, so governments must choose carefully. (or: … limited. Governments must …)", why: "A comma cannot join two main clauses. Add so, and or but, or use a full stop or semicolon." },
      { wrong: "Prevention saves money, however it is often ignored.", right: "Prevention saves money; however, it is often ignored.", why: "However is not a conjunction. Use a semicolon or full stop before it and a comma after it." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Which sentence is correct?",
        instruction: "Choose the sentence that is correctly written and punctuated.",
        items: [
          { q: "Choose the correct sentence.", options: ["Prevention saves money, however it is often ignored.", "Prevention saves money; however, it is often ignored.", "Prevention saves money however, it is often ignored."], answer: 1 },
          { q: "Choose the correct sentence.", options: ["Because roads are not repaired early. They cost more later.", "Roads that are not repaired early cost more later.", "Roads are not repaired early, they cost more later."], answer: 1 },
          { q: "Choose the correct sentence.", options: ["In my opinion, the city should spend more on libraries.", "In my opinion the city, should spend more on libraries.", "In my opinion. The city should spend more on libraries."], answer: 0 },
          { q: "Choose the correct sentence.", options: ["The money that the council saved, was spent on schools.", "The money, that the council saved was spent on schools.", "The money that the council saved was spent on schools."], answer: 2 },
          { q: "Choose the correct sentence.", options: ["Public money is limited, so governments must choose carefully.", "Public money is limited governments must choose carefully.", "Public money is limited, governments must choose carefully."], answer: 0 },
          { q: "Choose the correct sentence.", options: ["For example many cities now use sensors on bridges.", "For example: many cities, now use sensors on bridges.", "For example, many cities now use sensors on bridges."], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Join the clauses",
        instruction: "Join the two parts with ONE word: although, and, because, so, which, while.",
        items: [
          "The bridge was inspected only every five years, [[so]] some problems were missed.",
          "Health spending rose steadily, [[while|whereas]] education spending grew slowly.",
          "The fund paid for free eye tests, [[which]] helped children who were starting school.",
          "[[Although]] the savings are hard to prove, the evidence points in the same direction.",
          "Many roads are in poor condition [[because]] maintenance budgets were cut.",
          "The library is free, [[and]] it is open until nine every evening.",
        ],
      },
      {
        kind: "open",
        title: "C. Correct the candidate's mistakes",
        instruction: "These sentences come from students' essays and reports. Each has one problem: a fragment, a run-on, a comma splice or a wrong comma. Write the correct sentence.",
        items: [
          { q: "Because the government does not spend enough on maintenance. Many roads are dangerous.", answer: "Because the government does not spend enough on maintenance, many roads are dangerous." },
          { q: "Public transport is very important, it reduces traffic and pollution.", answer: "Public transport is very important because it reduces traffic and pollution. (or: … important. It reduces …)" },
          { q: "Health spending increased sharply, however education spending stayed stable.", answer: "Health spending increased sharply; however, education spending stayed stable. (or: … sharply. However, …)" },
          { q: "For example the city spent $650 per person on health in 2025.", answer: "For example, the city spent $650 per person on health in 2025." },
          { q: "Such as libraries, parks and sports centres.", answer: "Public facilities such as libraries, parks and sports centres are important for everyone. (Any full sentence with a subject and a main verb.)" },
          { q: "The projects that the fund paid for, saved the city money.", answer: "The projects that the fund paid for saved the city money." },
        ],
      },
    ],
  },

  listening: {
    title: "IELTS Listening Part 4: the hidden cost of repairs",
    context: "Full practice. You will hear a lecture on the maintenance of public infrastructure. You will hear it once only, with no break. First you have some time to look at the notes.",
    speakers: {
      "Dr Shaw": "male, American, university lecturer in public economics, lively and clear",
    },
    script: [
      ["Dr Shaw", "Good morning. In today's lecture I want to look at a topic that rarely makes the headlines but that costs taxpayers enormous sums of money: the maintenance of public infrastructure. By that I mean roads, bridges, water pipes and so on."],
      ["Dr Shaw", "I'll start by describing the problem, then look at three reasons why it happens, and finally consider some of the solutions that governments have tried. Most of my examples come from Europe and North America, but the same pattern has been found in countries at every income level."],
      ["Dr Shaw", "Let me begin with a puzzle. When a new bridge opens, there's usually a ceremony. Officials cut a ribbon, journalists take photographs, and everyone feels proud. But when a bridge is quietly repainted or its joints are replaced, nobody notices at all. And that difference in visibility, I'd argue, is at the heart of the problem. Building new things is rewarded; looking after old things is not."],
      ["Dr Shaw", "The consequences can be serious. Engineers talk about a maintenance backlog, which is the total value of repairs that should have been done but haven't been. In one country I studied, the backlog for local roads grew from four billion dollars to eleven billion over a decade. Sorry, I said four, but it was actually five billion. Either way, it more than doubled."],
      ["Dr Shaw", "And delay makes repairs more expensive, not less. A crack in a road surface that costs very little to seal this year lets water in, and after a few winters the whole road may have to be rebuilt from the bottom up, at many times the original price."],
      ["Dr Shaw", "So why does this happen? I'll give you three reasons. The first is the way money is allocated. Maintenance is usually paid for from the annual operating budget, and that's the first thing to be cut when money is short. New projects, on the other hand, are often funded separately, from a capital budget, so they're protected."],
      ["Dr Shaw", "The second reason is information. Many authorities simply don't know the condition of what they own. Until recently, inspections of small bridges were often done by eye every five years, and problems inside the concrete could easily be missed."],
      ["Dr Shaw", "The third reason is what economists call present bias. That's the tendency to value benefits today more highly than benefits in the future, even when the future benefits are much larger. A new road brings benefits now, whereas the savings from maintenance appear years later."],
      ["Dr Shaw", "Now, what can be done? A growing number of governments have adopted a principle known as fix it first. Under this rule, money for new roads can only be released once existing roads have reached an agreed standard. It sounds simple, but it changes priorities quite dramatically."],
      ["Dr Shaw", "Technology is also helping. Some cities now attach small sensors to their bridges. They measure vibration and send data continuously, so engineers can spot problems long before they're visible. The sensors are cheap: they cost less than a single traditional inspection, and they can stay in place for ten years, so they're far more cost-effective."],
      ["Dr Shaw", "Of course, sensors only tell you that there is a problem. Someone still has to decide to pay for the repair, which brings us back to the question of incentives, and to the budget rules I described a moment ago."],
      ["Dr Shaw", "Finally, there's accounting. If governments recorded the declining value of their roads and bridges in their accounts, in the same way that companies do, the cost of neglect would become visible, and it would be much harder to ignore."],
      ["Dr Shaw", "To sum up, the problem isn't really a lack of money but a lack of incentives. When we make maintenance visible, it tends to get funded. Next time, we'll look at how one region put these ideas into practice."],
    ],
    tasks: [
      {
        kind: "gaps",
        title: "IELTS Listening Part 4: Note completion",
        instruction:
          "Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer. Course strategy: you have about 45 seconds before you listen, so read every note and predict the type of answer. The answers come in order, and the speaker may correct a figure, so write the final one. At the end, check spelling and singular or plural.",
        items: [
          "A new bridge is celebrated with a [[ceremony]]; repairs go unnoticed",
          "Maintenance [[backlog]] = the total value of repairs not yet done",
          "Local roads: grew from [[five|5]] billion dollars to eleven billion in a decade",
          "Reason 1: maintenance is paid from the annual [[operating]] budget, which is cut first",
          "New projects are protected in a separate [[capital]] budget",
          "Reason 2: small bridges were often inspected by [[eye]] every five years",
          "Reason 3: present [[bias]] = valuing benefits today more highly",
          "Solution: \"fix it [[first]]\" = no money for new roads until existing roads meet a standard",
          "Sensors on bridges measure [[vibration]] and send data continuously",
          "Accounting: record the declining [[value]] of roads and bridges",
        ],
      },
    ],
  },

  pron: {
    title: "Rhythm and pausing in a long answer",
    explain: [
      "Speak in thought groups: short chunks of three to seven words that belong together, with a small pause between them. Pause after linking words (Firstly, | To be honest, |) and at commas and full stops, but never inside a noun phrase (a quiet | place) or between a verb and its object.",
      "In each thought group, stress the content words (nouns, main verbs, adjectives) and say the small words (a, the, of, to, can) weakly and quickly. This gives English its rhythm, and it is what makes a long answer easy for the examiner to follow.",
      "If you need time to think, use a short natural filler (Well, … / Let me think …) instead of a long silence or \"ummmm\". A planned pause sounds fluent; a lost pause does not.",
    ],
    drill: [
      "The facility I'd like to talk about | is the public library | in my district.",
      "I go there | about twice a week, | usually in the evening.",
      "Firstly, | it gives everyone | a quiet place to study.",
      "Secondly, | it's completely free, | so it doesn't matter | how much money you have.",
      "To be honest, | if I had to choose, | I'd choose the library | every time.",
      "When we make maintenance visible, | it tends to get funded.",
      "Well, | let me think. | I'd say the main reason | is the cost.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Pause and rhythm",
        instruction: "Say each version aloud. Then choose the best answer.",
        items: [
          { q: "Choose the version with the most natural pauses.", options: ["I go there | twice a week | because it's quiet.", "I go | there twice | a week because | it's quiet.", "I go there twice a | week because it's | quiet."], answer: 0 },
          { q: "Choose the version with the most natural pauses.", options: ["In the | mornings there are lots | of retired people.", "In the mornings there | are lots of retired | people.", "In the mornings | there are lots of retired people."], answer: 2 },
          { q: "Which words are usually stressed in \"It's the only place where I can study\"?", options: ["it's, the, where", "only, place, study", "the, I, can"], answer: 1 },
          { q: "Where should you NOT pause?", options: ["after a linking word such as Firstly", "between an adjective and its noun, as in a quiet place", "at a full stop"], answer: 1 },
          { q: "Why is a short pause after Firstly or Secondly useful in Part 2?", options: ["It shows the examiner the structure of your answer.", "It gives you time to translate from Vietnamese.", "It makes the answer longer."], answer: 0 },
          { q: "What is the most natural way to fill a short thinking pause?", options: ["\"Ummmm\" for five seconds", "silence for ten seconds", "\"Well, let me think …\""], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Let's talk about where you live. What do you like most about your neighbourhood?",
      "Is there a park or a green space near your home? How often do you go there?",
      "How do you usually travel around your city?",
      "If you could change one thing in your area, what would it be?",
    ],
    card: {
      cue: "Describe a public facility in your area that you think is very useful, such as a library, a park or a sports centre.",
      points: ["what it is and where it is", "how often you use it", "who else uses it"],
      explain:
        "and explain why you think it is useful. Full test strategy from the whole course: in Part 1 (4–5 minutes), answer, give a reason and add a detail. In Part 2, use your minute to write key words, not sentences, and plan one real story or example; speak until the examiner stops you. In Part 3 (4–5 minutes), give a view, explain the cause or effect, add an example, and use although or whereas to show the other side. Speak in thought groups and keep going: fluency matters more than perfect grammar.",
    },
    notes: [
      "district library, 10 min by bike, 3 storeys, renovated",
      "twice a week, evenings (open till 9), no phone",
      "mornings: retired people; afternoons: children; evenings: students",
      "Saturdays: free English clubs, computer classes, fully booked",
      "useful: quiet place (small flats) + free for everyone",
    ],
    model: {
      band: "around Band 7",
      text:
        "The facility I'd like to talk about is the public library in my district, which is about ten minutes from my home by bike. It's a three-storey building next to a small park, and it was renovated a couple of years ago, so it's much more modern than most people expect.\n\nI started going there regularly when I was preparing for my university entrance exams, and now I go about twice a week, usually in the evening, because it's open until nine. To be honest, it's the only place where I can study for three hours without checking my phone every five minutes.\n\nWhat I find interesting is how many different people use it. In the mornings, there are lots of retired people reading the newspapers, and in the afternoons the children's section on the ground floor is full of primary school pupils doing their homework. In the evenings, it's mostly students like me. And on Saturdays, the library runs free English clubs and computer classes for older people, which are always fully booked.\n\nI think it's useful for two main reasons. Firstly, it gives everyone a quiet and comfortable place to study, which matters a lot in a city where many families live in small flats with no space for a desk. Secondly, it's completely free, so it doesn't matter how much money you have. So if I had to choose between a new shopping centre and a better library, I'd choose the library every time.",
    },
    part3: [
      "Should public facilities such as libraries and sports centres be free for everyone?",
      "What do you think local governments should spend more money on? Why?",
      "Who should decide how public money is spent: experts or ordinary residents?",
      "Why do some public buildings become run-down over time, and what can be done about it?",
    ],
    phrases: [
      "That's a good question. I'd say …",
      "The main reason is that …",
      "For example, in my city, …",
      "Although …, I think …",
      "On the other hand, …",
      "It depends on …",
      "What I find interesting is …",
      "So if I had to choose, I'd …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 1 · Line graph",
        task: 1,
        prompt:
          "Full practice: spend 20 minutes on this task. The line graph below shows the amount of money that one city spent per person on four public services between 2000 and 2025 (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Public spending per person by service (dollars)",
          head: ["Service", "2000", "2005", "2010", "2015", "2020", "2025"],
          rows: [
            ["Health", "300", "340", "410", "480", "590", "650"],
            ["Education", "420", "450", "470", "480", "500", "510"],
            ["Transport", "200", "260", "240", "210", "190", "230"],
            ["Culture and leisure", "80", "90", "100", "70", "60", "60"],
          ],
        },
        target: "170–190 words",
        plan: [
          { role: "Intro", idea: "Paraphrase the prompt", develop: ["shows → how much a city spent per person each year on …"] },
          { role: "Overview", idea: "The big picture in two sentences, no figures", develop: ["health rose dramatically and overtook education", "education slow growth; transport fluctuated; culture lowest throughout"] },
          { role: "Body 1", idea: "Health and education: the crossing point", develop: ["2000: education $420, health $300", "level at $480 in 2015, then health ahead", "2025: health $650 (more than double), education $510 (+$90)"] },
          { role: "Body 2", idea: "Transport and culture: up and down", develop: ["transport $200 → peak $260 (2005) → $190 (2020) → $230", "culture $80 → $100 (2010) → $70 → $60, unchanged to 2025"] },
        ],
        model:
          "The line graph shows how much a city spent per person each year on four public services between 2000 and 2025.\n\nOverall, spending on health rose dramatically and replaced education as the largest area of spending, while education grew only slowly. Transport spending fluctuated, and culture and leisure received the least money throughout the period.\n\nIn 2000, education was the biggest item, at $420 per person, compared with $300 for health. However, health spending then climbed steadily, drawing level with education at $480 in 2015 before overtaking it. By 2025, it had reached $650 per person, more than twice its original level, whereas education had increased by only $90, to $510.\n\nTransport spending rose from $200 to a peak of $260 in 2005, but it then fell for fifteen years to $190 in 2020, before recovering to $230 in the final year. Culture and leisure followed a different pattern. After a slight rise to $100 in 2010, spending dropped to $70 in 2015 and then to $60, where it remained until 2025.",
        trap: "Under time pressure, many candidates list every figure year by year in long sentences joined only by commas, and forget the overview. A Band 7 line graph report has a clear overview of the main trends, selects the key points (the start, the end, peaks and crossing points), groups lines that behave in a similar way, and uses correct punctuation: one idea per clause, and a full stop or a conjunction between clauses. Leave three minutes to check for fragments, comma splices and missing -s.",
      },
      {
        label: "Writing Task 2 · Opinion",
        task: 2,
        prompt:
          "Full practice: spend 40 minutes on this task. Some people think that governments should spend more of their budgets on preventing problems, such as illness and damage to roads, than on dealing with them after they happen. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "260–290 words",
        plan: [
          { role: "Intro", idea: "Paraphrase + clear position", develop: ["limited budgets: solve existing problems or prevent new ones", "strongly agree, but prevention cannot replace treatment and repair"] },
          { role: "Body 1", idea: "Main reason: cheaper in the long run", develop: ["road crack: an afternoon's repair vs rebuilding", "vaccinations and check-ups vs hospital treatment"] },
          { role: "Body 2", idea: "Second reason: benefits beyond money", develop: ["warm, dry homes → fewer days off school", "maintained roads → fewer accidents"] },
          { role: "Body 3 + conclusion", idea: "Concession and answer, then restate", develop: ["people already ill cannot wait; savings hard to measure", "→ reasons to plan carefully, not to neglect prevention", "conclusion: increase spending on prevention; better balance"] },
        ],
        model:
          "Governments have limited budgets, and they must constantly decide whether to spend money on solving problems that already exist or on preventing new ones. I strongly agree that prevention deserves a larger share of public money, although it can never completely replace spending on treatment and repair.\n\nThe main argument for prevention is that it is usually far cheaper in the long run. A small crack in a road can be repaired in an afternoon; if it is ignored, water gets underneath, and the whole surface may need to be rebuilt a few years later. The same is true in health care. Vaccinations and regular check-ups cost a fraction of the hospital treatment that serious illnesses require, and they also spare people a great deal of suffering.\n\nPrevention also brings benefits that go beyond money. Children who grow up in warm, dry homes miss fewer days of school, and well-maintained roads lead to fewer accidents. In other words, spending early protects people's quality of life as well as the public budget.\n\nAdmittedly, there are limits to this approach. People who are already ill cannot be told to wait while money is spent on future problems. Moreover, the savings from prevention are sometimes difficult to measure, so careful evaluation is needed to make sure that money is not wasted. However, these difficulties are reasons to plan carefully rather than reasons to neglect prevention.\n\nIn conclusion, I believe that governments should increase their spending on prevention, because it saves money and improves people's lives. Dealing with today's problems will always be necessary; it should not, however, leave nothing for tomorrow.",
        trap: "In the real test you write Task 2 second, when you are tired, and Task 2 is worth twice as much as Task 1. Spend 5 minutes planning: a clear position, two developed reasons with examples, and a concession that you answer. Keep the same opinion from the introduction to the conclusion. Leave 3–4 minutes at the end to check every sentence for a subject and a main verb, comma splices before however, and agreement (the number of … is).",
      },
    ],
  },

  study: {
    grammar: [
      ["subordinate clause + comma + main clause", "When a problem is prevented, nothing happens at all, and nobody notices.", "a when / because clause is not a sentence on its own"],
      ["two main clauses: comma + and", "Every budget involves difficult choices, and a choice to ignore prevention is still a choice", "a comma alone cannot join two sentences"],
      ["semicolon between two linked main clauses", "A small crack in a road can be repaired in an afternoon; if it is ignored, water gets underneath", "a strong link without a conjunction"],
      ["comma after an introductory phrase", "In my view, this imbalance is one of the most expensive mistakes that public authorities make.", "In my view, / For example, / By 2025,"],
    ],
    vocab: [
      ["budget", "money planned for spending"],
      ["maintenance", "keeping something in good condition"],
      ["infrastructure", "roads, bridges, pipes and power lines"],
      ["neglect", "fail to look after"],
      ["set aside", "keep money for a purpose"],
      ["cost-effective", "good results for the money"],
      ["undermine", "make weaker"],
      ["priority", "the most important thing"],
    ],
    phrases: [
      "in the long run",
      "a fraction of",
      "makes the headlines",
      "at the heart of the problem",
      "deserve to be taken seriously",
      "points in the same direction",
      "drawing level with",
      "fully booked",
    ],
    sentences: [
      "When we make maintenance visible, it tends to get funded.",
      "In other words, spending early protects people's quality of life as well as the public budget.",
      "To sum up, the problem isn't really a lack of money but a lack of incentives.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "The city decided to [[set]] aside 3% of its budget for prevention.",
        "Prevention is usually cheaper in the long [[run]].",
        "Prevention saves money; [[however]], it is often ignored.",
        "Public money is limited, [[so]] governments must choose carefully.",
        "The critics' objections do not [[undermine]] the basic argument.",
        "Sensors are more [[cost-effective]] than traditional inspections.",
      ],
    },
    {
      kind: "open",
      title: "Final check: edit like an examiner",
      instruction: "This paragraph comes from a candidate's Task 2 essay. It has four sentence mistakes (a fragment, two comma splices and a missing comma). Rewrite each sentence correctly.",
      items: [
        { q: "Many cities spend too little on maintenance, this causes serious problems later.", answer: "Many cities spend too little on maintenance, and this causes serious problems later. (or: … maintenance. This causes …)" },
        { q: "For example a small crack in a road can become a large hole.", answer: "For example, a small crack in a road can become a large hole." },
        { q: "Because water gets into the crack and damages the layers below.", answer: "This happens because water gets into the crack and damages the layers below." },
        { q: "Repairs are cheap at first, however they become expensive if they are delayed.", answer: "Repairs are cheap at first; however, they become expensive if they are delayed." },
      ],
    },
  ],

  vnTip:
    "Trước ngày thi, hãy luyện đúng thời gian: Reading 20 phút một bài, Writing 20 phút Task 1 và 40 phút Task 2. Với Reading, làm câu hỏi theo thứ tự xuất hiện trong bài, để Matching information làm sau cùng và không bỏ trống câu nào. Với Writing, luôn để lại 3 phút cuối để soát lỗi câu cụt, lỗi dùng dấu phẩy nối hai câu và lỗi \"however\". Ở Speaking, nói theo cụm ý và ngắt nghỉ tự nhiên: trôi chảy quan trọng hơn hoàn hảo.",
};
