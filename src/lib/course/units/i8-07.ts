/** Academic IELTS Band 8+, Unit 7, "Heritage in a global age". Original material. The researchers, the museum, the towns, the people and all data are invented. */
import type { CourseUnit } from "../types";

export const I8_07: CourseUnit = {
  level: "I8",
  no: 7,
  code: "I8-07",
  title: "Heritage in a global age",
  theme: "Culture and tourism",
  topic: "culture",
  ielts: "Reading matching features · Listening Part 2 · Task 1 process · Speaking Part 1",
  goals: [
    "match views and findings to the right person in a passage that quotes several experts",
    "use complex relative clauses (in which, most of whom, whose, to which) accurately and naturally",
    "follow a Part 2 museum talk and label a plan from spoken directions",
    "link words smoothly and use assimilation so that fluent speech sounds connected, not chopped",
    "give Part 1 answers that are natural, precise and developed without sounding rehearsed",
    "write a Band 9 report on a process with a loop, and a Band 9 opinion essay on tourism and heritage",
  ],

  warmup: {
    intro: "Discuss these questions in pairs. Think of real places you have visited or would like to visit.",
    questions: [
      "Which place in Vietnam best represents the country's heritage, in your opinion? Why?",
      "Have you ever visited a historic place that felt more like a stage set than a real town?",
      "Is a tradition that changes to attract tourists still a real tradition?",
    ],
  },

  reading: {
    title: "Whose past is it?",
    lead: "International recognition can rescue a heritage site from neglect, or turn it into a stage set. The difference often lies in who is allowed to decide what heritage means.",
    paras: [
      "When a historic town is added to an international heritage list, the celebrations are usually loud and the consequences slow to appear. Visitor numbers rise, often dramatically, and with them the income on which many restoration projects depend. Yet a growing body of research suggests that recognition is a mixed blessing. The very qualities for which a place was listed, its everyday life, its crafts, the particular texture of its streets, can be eroded by the attention that listing brings. The question that heritage specialists increasingly ask is not whether a site should be protected, but what exactly is being protected, and for whom.",
      "The anthropologist Professor Ines Kowalczyk, whose fieldwork has taken her to eleven listed towns on three continents, distinguishes between two ideas of heritage. The first treats it as an object: a building, a monument or a landscape that must be kept as closely as possible in the state in which it was found. The second treats it as a practice, what is often called intangible heritage: a set of skills, customs and relationships that survive only by being used, and that inevitably change in the process. Most official systems, Kowalczyk argues, were designed for the first idea and struggle with the second. A temple can be fenced off; a festival cannot, at least not without becoming a performance.",
      "Her clearest example is a pottery village in northern Vietnam, in which the same families have fired clay for some six centuries. When the village became a popular destination in the early 2000s, demand for small decorative souvenirs grew rapidly, while orders for the large storage jars on which its reputation had been built declined. Younger potters, most of whom had learned the craft from their grandparents, faced a choice between producing what visitors bought and practising the techniques that had made the village worth visiting in the first place. Many chose the former, and some of the older skills, for which there is no written record, are now known to only a handful of people.",
      "The conservation architect Dr Trần Quốc Bảo raises a different concern about authenticity: the restoration of buildings to a single, idealised moment in their history. In one old quarter he has studied, vernacular houses that had been altered over three centuries, each generation adding a storey or a balcony, were stripped back to the appearance they were thought to have had in the eighteenth century, a date chosen largely because it matched the images used in tourist brochures. The result, Bảo argues, is a past that never quite existed. \"Every one of those changes was a record of how people actually lived,\" he says. \"By removing them, we erased the very history we claimed to be saving.\"",
      "Economic pressures make such choices difficult to resist. The tourism economist Amara Osei has calculated that in historic centres with fewer than 20,000 residents, visitor spending can account for more than half of all local income within a decade of listing. Much of that money, however, flows to businesses whose owners live elsewhere: hotel chains, tour operators and the companies that rent out former family homes as short-stay accommodation. As rents rise, long-standing residents move out, a form of gentrification driven by visitors rather than new residents, and shops such as the hardware store and the tailor are replaced by cafés and souvenir stalls. A town can thus become more prosperous and less lived-in at the same time, a condition that Osei calls prosperity without residents.",
      "Globalisation complicates matters further. Kowalczyk notes that the visitors who arrive in listed towns increasingly expect what they have already seen on screens: a particular view, a particular dish, a particular costume. Local people, aware of these expectations, may adjust what they present, emphasising features that photograph well and quietly dropping those that do not. Critics describe this as the commodification of culture, a process that risks homogenising places that were once distinctive. Kowalczyk, however, is careful not to treat it as simple loss. Traditions have always absorbed outside influences, many of which are now regarded as entirely local, and a community that adapts its customs for new audiences is not necessarily betraying them.",
      "Museums, which were for a long time the principal custodians of the past, have had to reconsider their role. Helen Fairbrook, who directs a regional museum of crafts, argues that the most useful thing a museum can do is not to collect finished objects but to record the knowledge by which they were made. Her museum now films master craftspeople at work, pays them to teach apprentices in its workshops and sells only what those apprentices produce, a model under which the museum's shop has become the largest buyer of traditional work in the region. \"An object in a glass case tells you that a skill once existed,\" she says. \"A workshop tells you that it still does.\"",
      "Some of the most promising responses give residents more control over how heritage is defined and managed. In one listed town, a council on which local craftspeople hold half the seats now decides which buildings may be converted into tourist accommodation, and a small charge on every overnight stay funds training for young apprentices. Elsewhere, limits on the number of daily visitors, which tour operators opposed at first, have allowed residents to reclaim streets that had become almost impassable in the summer months. None of these measures is costless, and none can simply be transferred from one place to another, but each reflects the principle that those who live with heritage should have the strongest voice in deciding its future.",
      "The debate is unlikely to be settled, because it rests on a question to which there is no single answer: what is the past for? If heritage is a collection of objects, the task is to preserve them as faithfully as possible. If it is a way of life, then preservation in the strict sense may be the surest way to end it. Most places, inevitably, are both, and the art of managing them lies in knowing which parts to protect from change and which to allow, or even encourage, to evolve.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "IELTS Reading: Matching features",
        instruction:
          "Match each statement with the correct person: A Ines Kowalczyk, B Trần Quốc Bảo, C Amara Osei, D Helen Fairbrook. NB You may use any letter more than once. First underline every place each name appears; the views are paraphrased, and one person's ideas may appear in two separate paragraphs.",
        items: [
          { q: "1. describes a situation in which a place grows richer while losing its population", options: ["A Ines Kowalczyk", "B Trần Quốc Bảo", "C Amara Osei", "D Helen Fairbrook"], answer: 2 },
          { q: "2. suggests that changes made to buildings over time have historical value of their own", options: ["A Ines Kowalczyk", "B Trần Quốc Bảo", "C Amara Osei", "D Helen Fairbrook"], answer: 1 },
          { q: "3. argues that recording how things are made matters more than keeping the things themselves", options: ["A Ines Kowalczyk", "B Trần Quốc Bảo", "C Amara Osei", "D Helen Fairbrook"], answer: 3 },
          { q: "4. warns that some customs lose their character if they are protected in the same way as monuments", options: ["A Ines Kowalczyk", "B Trần Quốc Bảo", "C Amara Osei", "D Helen Fairbrook"], answer: 0 },
          { q: "5. accepts that adapting traditions for visitors is not always a betrayal of them", options: ["A Ines Kowalczyk", "B Trần Quốc Bảo", "C Amara Osei", "D Helen Fairbrook"], answer: 0 },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction: "Do the following statements agree with the information given in the passage? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this. A statement that adds a detail the passage does not mention (who, when, why) is NOT GIVEN, even if the rest of it matches.",
        items: [
          { q: "6. A town's visitor numbers tend to increase after it is placed on an international heritage list.", answer: "TRUE" },
          { q: "7. The pottery village first became known for its small decorative pieces.", answer: "FALSE" },
          { q: "8. The council on which craftspeople hold half the seats was created by the national government.", answer: "NOT GIVEN" },
          { q: "9. Tour operators supported limits on daily visitor numbers from the beginning.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
        items: [
          "10. Some of the pottery village's older skills have no [[written record]].",
          "11. In the old quarter, each generation had added a storey or a [[balcony]] to the houses.",
          "12. As rents rise, shops such as the hardware store and the [[tailor]] are replaced by cafés.",
          "13. Fairbrook's museum pays master craftspeople to teach [[apprentices]] in its workshops.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["authenticity", "noun", "the quality of being real or true to its origins, not copied or invented", "Collectors pay more when the authenticity of a painting can be proved."],
      ["commodification", "noun", "turning something (a tradition, a relationship) into a product to be bought and sold", "Some villagers worry about the commodification of their spring festival."],
      ["erode", "verb", "gradually weaken or destroy something", "Years of cheap imports have eroded the market for hand-woven silk."],
      ["vernacular", "adj", "(of buildings) built in the local, traditional style by ordinary people, not by architects", "The vernacular houses of the delta are raised on stilts to survive the floods."],
      ["intangible heritage", "noun", "traditions, skills and customs that are passed down but cannot be touched", "Folk songs and puppetry are part of the country's intangible heritage."],
      ["custodian", "noun", "a person or organisation responsible for protecting something valuable", "The temple committee sees itself as the custodian of the village's history."],
      ["gentrification", "noun", "a change in which wealthier people move into an area and the original residents are pushed out", "Gentrification has doubled rents in the old quarter in five years."],
      ["homogenise", "verb", "make things that were different become the same or similar", "Global chains risk homogenising the high streets of the world."],
      ["mixed blessing", "noun", "something that has both advantages and disadvantages", "The new airport is a mixed blessing for the island: more visitors, but more noise."],
      ["idealised", "adj", "shown as better or more perfect than it really was", "The film presents an idealised picture of village life."],
      ["impassable", "adj", "impossible to travel along or through", "After the storm, the mountain road was impassable for two days."],
      ["apprenticeship", "noun", "a period of learning a skilled job by working for an expert", "She completed a four-year apprenticeship with a master lacquer artist."],
      ["revitalise", "verb", "give new life and energy to something that was declining", "The arts festival has revitalised the old market district."],
      ["provenance", "noun", "the place where something comes from and the history of who has owned it", "The museum could not establish the provenance of the bronze drum."],
      ["hybrid", "adj", "made by combining two different things", "The band plays a hybrid style that mixes ca trù with electronic music."],
      ["artisan", "noun", "a person who makes things skilfully by hand", "Local artisans sell their baskets directly to visitors at the weekend market."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "The museum returned the statue once its [[provenance]] was shown to be doubtful.",
          "Mass tourism has been a [[mixed blessing]] for the old town.",
          "The young designers [[revitalised]] a craft that had almost disappeared.",
          "Many visitors question the [[authenticity]] of dances performed only for tour groups.",
          "Narrow lanes became almost [[impassable]] when the cruise ships arrived.",
          "The village elders act as [[custodians]] of its songs and rituals.",
          "Rising rents and boutique hotels are clear signs of [[gentrification]].",
          "Cheap mass-produced copies have slowly [[eroded]] the income of local weavers.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the word that is correct and natural in each sentence.",
        items: [
          { q: "Water puppetry is a well-known example of ___ heritage.", options: ["intangible", "untouchable", "invisible"], answer: 0 },
          { q: "Critics warn that global brands ___ local culture.", options: ["homogeneous", "homogenise", "homogeneity"], answer: 1 },
          { q: "The exhibition offers a rather ___ view of the past.", options: ["ideal", "idealistic", "idealised"], answer: 2 },
          { q: "He served a long ___ before opening his own workshop.", options: ["apprentice", "apprenticeship", "apprenticed"], answer: 1 },
          { q: "The ___ of culture turns rituals into products.", options: ["commodification", "commodity", "commodious"], answer: 0 },
        ],
      },
    ],
  },

  grammar: {
    title: "Complex relative clauses",
    notice:
      "Find these in the passage: the income on which many restoration projects depend / the state in which it was found / Younger potters, most of whom had learned the craft from their grandparents / businesses whose owners live elsewhere / a model under which the museum's shop has become the largest buyer / a question to which there is no single answer. Where has the preposition moved to? Which clauses could you remove without losing the main meaning of the sentence?",
    rules: [
      ["preposition + which / whom (formal): the preposition moves to the front", "the large storage jars on which its reputation had been built", "Formal and precise. In speech you can say the jars its reputation was built on. Never put the preposition in both places (on which … built on)."],
      ["quantifier + of + whom / which: most of whom, some of which, none of whom, both of which", "Younger potters, most of whom had learned the craft from their grandparents", "Joins two sentences without a comma splice. Very useful in Task 1 (four countries, two of which …) and Task 2."],
      ["whose + noun (for people AND for things)", "businesses whose owners live elsewhere", "whose replaces his / her / its / their. Do not add the possessive again (whose its owners)."],
      ["noun + to / for / by + which + clause", "a question to which there is no single answer", "The preposition comes from the verb or noun in the clause: there is an answer TO a question; a skill FOR which there is no record."],
      ["sentential which: refers to the whole previous clause", "which means that the skills on which their reputation rests are no longer being passed on", "After a comma, which can comment on the whole idea before it. Do not use that or what here."],
    ],
    signals: {
      head: ["Informal or spoken", "Formal and written"],
      rows: [
        ["the state it was found in", "the state in which it was found"],
        ["There are many potters. Most of them learned from their grandparents.", "many potters, most of whom learned from their grandparents"],
        ["a museum. Its collection is famous.", "a museum whose collection is famous"],
        ["a question nobody has an answer to", "a question to which nobody has an answer"],
      ],
    },
    trap: [
      { wrong: "The village in where my grandparents live is famous for silk.", right: "The village in which my grandparents live is famous for silk. / The village where my grandparents live …", why: "in which = where. Use one or the other, never in where." },
      { wrong: "There are about forty craftsmen in the village, most of them have no apprentices.", right: "There are about forty craftsmen in the village, most of whom have no apprentices.", why: "After a comma, most of them starts a new sentence and creates a comma splice. Use most of whom (people) or most of which (things)." },
      { wrong: "The museum which its collection is famous attracts many visitors.", right: "The museum whose collection is famous attracts many visitors.", why: "Vietnamese \"mà\" often leads to which + its. In English, whose replaces its: whose collection." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct relative form",
        instruction: "Choose the correct option.",
        items: [
          { q: "The festival, ___ the whole village takes part, lasts three days.", options: ["which", "in which", "in that"], answer: 1 },
          { q: "The artisans, ___ are over seventy, still work every day.", options: ["most of whom", "most of them", "most of who"], answer: 0 },
          { q: "This is the craft ___ the town is best known.", options: ["which", "for that", "for which"], answer: 2 },
          { q: "The old quarter, ___ houses date from the 1800s, is now a protected area.", options: ["which its", "whose", "that"], answer: 1 },
          { q: "Rents doubled in five years, ___ forced many families to leave.", options: ["what", "that", "which"], answer: 2 },
          { q: "She interviewed twenty weavers, ___ had trained an apprentice.", options: ["none of whom", "none of them", "none of which"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Join the sentences",
        instruction: "Complete the second sentence with two to four words so that it joins the two ideas.",
        items: [
          "The museum has 4,000 objects. About half of them are on display. → The museum has 4,000 objects, [[about half of which]] are on display.",
          "This is the workshop. My grandfather trained in it. → This is the workshop [[in which my grandfather]] trained.",
          "The town relies on tourism. Its population is falling. → The town, [[whose population is]] falling, relies on tourism.",
          "We met three potters. All of them had learned from their parents. → We met three potters, [[all of whom had]] learned from their parents.",
          "Heritage raises a question. There is no easy answer to it. → Heritage raises a question [[to which there is]] no easy answer.",
          "Visitor numbers fell by half. This worried the hotel owners. → Visitor numbers fell by half, [[which worried the]] hotel owners.",
        ],
      },
      {
        kind: "open",
        title: "C. Correct the candidate's sentences",
        instruction: "These sentences come from Band 7.5–8 essays. Each has one mistake with a relative clause. Write the correct sentence.",
        items: [
          { q: "The temple, that was built in the eleventh century, attracts thousands of visitors.", answer: "The temple, which was built in the eleventh century, attracts thousands of visitors." },
          { q: "Many young people, most of them live in cities, have never seen the craft.", answer: "Many young people, most of whom live in cities, have never seen the craft." },
          { q: "The period in which the houses were built in is not known.", answer: "The period in which the houses were built is not known." },
          { q: "The tourists spend little money locally, what harms small businesses.", answer: "The tourists spend little money locally, which harms small businesses." },
        ],
      },
    ],
  },

  listening: {
    title: "IELTS Listening Part 2: a museum of living crafts",
    context: "You will hear a guide welcoming a group of visitors to a craft museum that has recently reopened. First you have some time to read the description of the ground-floor plan and the questions.",
    speakers: {
      Guide: "male, British, museum guide, warm, clear and well paced",
    },
    script: [
      ["Guide", "Good morning, everyone, and welcome to the Riverbank Museum of Craft. My name's Daniel, and I'll give you a short introduction before you explore on your own. Some of you may have visited us before the renovation, in which case you'll notice quite a few changes. The building itself was originally a rice warehouse and dates from 1928, not 1962, as some guidebooks say. 1962 is simply the year it opened as a museum."],
      ["Guide", "The biggest change is in what we actually do. For most of our history we were a museum of objects: beautiful things in glass cases, most of whose makers we knew nothing about. Over the last five years we've tried to become a museum of skills as well. So, alongside the collections, we now have three working studios in which artisans demonstrate their crafts and train young people. Everything they make is sold in our shop, and the money goes straight back into the apprenticeship programme, which currently supports eighteen trainees."],
      ["Guide", "Let me show you how the ground floor is laid out. You're standing in the entrance hall, on the south side of the building, and straight ahead of you is the corridor that leads north to the courtyard. The first room on your left is the lacquer gallery, where you'll find our oldest pieces, some of them over two hundred years old. Opposite it, the first room on your right, is the shop. Now, the café used to be in the room next to the shop, but it's moved. It's now in the north-east corner of the building, so right at the far end on your right, beyond the courtyard."],
      ["Guide", "The courtyard is where most of the working studios are. The weaving studio is on the west side of the courtyard, that's on your left as you walk in, and the pottery studio is directly opposite it, on the east side. The third studio, for woodblock printing, isn't in the courtyard at all. It's in the room just beyond the lacquer gallery, so the second room on the left of the corridor. And the room opposite that, where the café used to be, is now our temporary exhibition space, which is closed this month while we install a new show. In the north-west corner there's an education room, but that's reserved for school groups."],
      ["Guide", "A word about the collections. Some of you may have read about museums that have been asked to return objects whose provenance is uncertain, in other words, where it isn't clear how they were acquired. We've spent two years researching every item in the lacquer collection, and we've now traced the origin of all but a handful. Those few are marked with a small red dot, and we'd genuinely welcome any information visitors can give us."],
      ["Guide", "We've also tried not to present tradition as something frozen. Upstairs, in the textile room, you'll find some hybrid pieces: traditional patterns woven with recycled synthetic thread by apprentices who grew up in the city. Some visitors feel they don't belong in a heritage museum. We'd argue they're exactly what living heritage looks like: a craft that's being revitalised rather than simply preserved."],
      ["Guide", "Finally, some practical information. Demonstrations in the studios take place at eleven and at three. There was going to be an extra one at one o'clock at weekends, but that's been postponed until the spring. Photography is allowed everywhere except the lacquer gallery, because flash damages the surfaces. And if you'd like to try a craft yourself, there are short taster sessions on Saturday mornings. They're free, but you do need to book at the information desk, as places are limited to twelve. Right, enjoy your visit."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening Part 2: Plan labelling",
        instruction:
          "The ground-floor plan in words: the entrance hall is in the middle of the south side. A corridor runs north from the entrance hall to a courtyard in the centre of the building. On the left (west) of the corridor are room A (nearest the entrance) and room B (further north). On the right (east) are room C (nearest the entrance) and room D (further north). Space E is on the west side of the courtyard and space F on its east side. Room G is in the north-west corner and room H in the north-east corner. Which letter, A–H, marks each place? Follow the speaker's route and listen for changes (used to be, has moved).",
        items: [
          { q: "1. shop", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 2 },
          { q: "2. café", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 7 },
          { q: "3. weaving studio", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 4 },
          { q: "4. pottery studio", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 5 },
          { q: "5. woodblock printing studio", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 1 },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Listening Part 2: Multiple choice",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          { q: "6. What happened in 1962?", options: ["The warehouse was built.", "The building opened as a museum.", "The museum was renovated."], answer: 1 },
          { q: "7. What does money from the shop pay for?", options: ["research into the collection", "the renovation of the building", "the training of apprentices"], answer: 2 },
          { q: "8. Why are some objects marked with a red dot?", options: ["Their origin has not been fully established.", "They are too fragile to be photographed.", "They were made by the museum's apprentices."], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening Part 2: Note completion",
        instruction: "Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Taster sessions on Saturday mornings: book at the [[information]] desk",
          "Maximum number of people per session: [[twelve|12]]",
        ],
      },
    ],
  },

  pron: {
    title: "Linking and assimilation",
    explain: [
      "Linking: when a word ends in a consonant and the next begins with a vowel, join them: an_old_object sounds like a-nol-dobject. Between two vowels, add a light /j/ or /w/: the_(j)idea, go_(w)out. In British English, a written r is pronounced before a vowel: far_(r)end, four_(r)apprentices.",
      "Assimilation: in fast speech, /t/, /d/ and /n/ change to match the next sound. Ten people → tem people; good boy → goob boy; ten cups → teng cups; did you → di-djou; this shop → thish shop.",
      "Vietnamese speakers often stop fully after each word or drop final consonants. Keep every final consonant, but move it on to the next word instead of stopping: that is what makes speech sound connected and fluent.",
    ],
    drill: [
      "an_old_object | in_a glass case",
      "most_of_them | learned_it_at_home",
      "the far_(r)end_of the corridor",
      "ten people | in_one room (tem people)",
      "a good book | about the craft (goob book)",
      "Did you_ever visit_it? (di-djou)",
      "Is this_shop_open_on Sundays?",
      "the_(j)idea of heritage | is_always changing",
    ],
    practice: [
      {
        kind: "choice",
        title: "What happens between the words?",
        instruction: "Say each phrase quickly and naturally. Choose what happens at the underlined join (shown with _).",
        items: [
          { q: "pick_it up", options: ["the /k/ joins the next vowel", "a /w/ sound is added", "the /k/ is dropped"], answer: 0 },
          { q: "ten_people", options: ["the /n/ becomes /m/", "a /j/ sound is added", "the /n/ links to a vowel"], answer: 0 },
          { q: "go_out", options: ["a /j/ sound is added", "a /w/ sound is added", "the words are separated by a stop"], answer: 1 },
          { q: "four_apprentices (British English)", options: ["the r is silent", "a /w/ sound is added", "the r is pronounced"], answer: 2 },
          { q: "did_you", options: ["/d/ + /j/ become a /dʒ/ sound", "the /d/ becomes /b/", "a /w/ sound is added"], answer: 0 },
          { q: "the_idea", options: ["a /w/ sound is added", "a /j/ sound is added", "the r is pronounced"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you like visiting museums? Why or why not?",
      "Is there a traditional craft or festival that your hometown is known for?",
      "Do you usually buy souvenirs when you travel?",
      "Have you ever visited a historic place that was too crowded to enjoy?",
    ],
    card: {
      cue: "Describe a traditional product or craft from your country that you think should be preserved.",
      points: ["what it is", "how it is made", "where you have seen it"],
      explain:
        "and explain why you think it is worth preserving. In your minute, note three or four precise words for how it is made (materials, steps) and one memory of seeing it. A Band 9 long turn explains the process clearly without sounding like a guidebook, then gives a personal, reasoned view. Part 1 answers in this unit should be shorter (two to four sentences) but just as precise.",
    },
    notes: [
      "Đông Hồ woodblock prints, Bắc Ninh",
      "dó paper + seashell powder; natural colours",
      "one block per colour; black outline last",
      "school trip: printed one myself, smudged",
      "few families left; keep it a living craft",
    ],
    model: {
      band: "Band 9",
      text:
        "I'd like to talk about Đông Hồ woodblock prints, which come from a village of the same name in Bắc Ninh, not far from Hà Nội. They're folk pictures, traditionally bought and hung up at Tết, showing scenes from village life, animals and children, all in a very simple, bold style.\n\nWhat makes them special is the way they're made. The paper is handmade from the bark of a local tree and then coated with a paste made from crushed seashells, which gives it a faint shimmer when the light catches it. The colours all come from natural sources; the black, for instance, is made from burnt bamboo leaves. Each colour has its own carved wooden block, so the printer presses the paper onto one block after another, and the black outline goes on last, which is what pulls the whole picture together.\n\nI first saw it done properly on a school trip when I was about twelve. We were each allowed to print one picture ourselves, and mine came out badly smudged, because I'd pressed far too hard. The craftsman, who must have been in his seventies, just laughed and showed me how lightly you're supposed to do it. That stuck with me, partly because it made me realise how much skill goes into something that looks so simple.\n\nAs for why it should be preserved, I'd say it's one of the few art forms that records how ordinary people in the countryside actually lived and what they hoped for. The problem is that only a handful of families still make the prints, and most of what's sold to tourists now is mass-produced. So I don't think preservation should mean putting the prints in a museum. It should mean giving young people a reason to learn the craft, and a market for what they make, so that it stays a living tradition rather than becoming a museum piece.",
    },
    part3: [
      "Is globalisation making cultures around the world more alike?",
      "Who should pay to protect historic buildings: governments, tourists or the people who own them?",
      "Can tourism help to keep traditions alive, or does it change them too much?",
      "Should museums return objects to the places they originally came from?",
    ],
    phrases: [
      "What makes them special is the way they're made.",
      "which is what pulls the whole picture together",
      "I first saw it done properly on …",
      "That stuck with me, partly because …",
      "it made me realise how much skill goes into …",
      "As for why it should be preserved, I'd say …",
      "I don't think preservation should mean …",
      "so that it stays a living tradition rather than becoming a museum piece",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 1 · Process",
        task: 1,
        prompt:
          "The diagram below shows how a lacquered bowl is made by hand in a traditional workshop (practice data). The diagram, described here in words and in the table, has seven stages in a line, with one loop: after Stage 7 (inspection), any bowl with flaws is sent back to Stage 5. Summarise the information by selecting and reporting the main features. Write at least 150 words.",
        table: {
          caption: "Making a lacquered bowl by hand (practice data)",
          head: ["Stage", "What happens", "Time"],
          rows: [
            ["1. Shaping", "a bowl is turned on a lathe from seasoned wood", "1 day"],
            ["2. Sealing", "cracks and joints filled with a paste of raw lacquer and sawdust; the bowl is wrapped in thin cloth soaked in lacquer", "1 day"],
            ["3. Base coats", "4 layers of lacquer mixed with clay powder; each layer dried in a humid drying room, then sanded with water", "2 days per layer (8 days)"],
            ["4. Decoration", "fragments of eggshell and mother-of-pearl pressed into the wet surface; design outlined in gold leaf", "2 days"],
            ["5. Top coats", "6 layers of clear lacquer; each layer dried and sanded", "3 days per layer (18 days)"],
            ["6. Polishing", "rubbed by hand with charcoal powder, then with the palm, until glossy", "2 days"],
            ["7. Inspection", "checked for flaws; bowls with flaws return to Stage 5", "less than 1 day"],
            ["Total", "", "about 32 days"],
          ],
        },
        target: "180–200 words (at least 150 in the test)",
        plan: [
          { role: "Introduction", idea: "Paraphrase the prompt", develop: ["shows → illustrates the stages involved in", "a lacquered bowl → making a lacquered bowl by hand"] },
          { role: "Overview", idea: "Number of stages, start and end, where the time goes, the loop", develop: ["seven stages: shaping wood → inspection", "about 32 days, 26 of them spent on coats of lacquer", "flawed bowls go back for more coats"] },
          { role: "Body 1", idea: "Stages 1–3: preparing the bowl", develop: ["lathe, 1 day; sealing with lacquer paste and cloth", "four base coats, 2 days each in a humid room, sanded with water"] },
          { role: "Body 2", idea: "Stages 4–7: decoration and finishing", develop: ["eggshell, mother-of-pearl, gold leaf", "six clear coats, 3 days each; polishing; inspection and the loop"] },
        ],
        model:
          "The diagram illustrates the stages involved in making a lacquered bowl by hand in a traditional workshop.\n\nOverall, the process consists of seven stages, beginning with the shaping of a wooden bowl and ending with a final inspection. It takes about 32 days, 26 of which are spent applying, drying and sanding successive layers of lacquer, and any bowl that fails the inspection is sent back for further coats.\n\nFirst, a bowl is turned on a lathe from seasoned wood, which takes a day. Cracks and joints are then filled with a paste of raw lacquer and sawdust, after which the whole bowl is wrapped in thin cloth soaked in lacquer. Next, four base coats of lacquer mixed with clay powder are applied, each of which is left for two days in a humid drying room before being sanded with water.\n\nThe bowl is then decorated by pressing fragments of eggshell and mother-of-pearl into the wet surface and outlining the design in gold leaf. Six layers of clear lacquer follow, each dried for three days and sanded. Finally, the bowl is polished by hand and inspected, and any bowl with flaws is returned to the top-coat stage.",
        trap:
          "A process diagram has no trends, so the overview must give the number of stages, the start and end points and the most important feature (here, where most of the time goes and the loop). Use the passive for actions (is turned, are applied), vary sequencing (then, after which, once, finally) and never invent purposes or reasons that the diagram does not show.",
      },
      {
        label: "Writing Task 2 · Opinion",
        task: 2,
        prompt:
          "Some people argue that international tourism does more harm than good to the cultural heritage of the places that tourists visit. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "290–330 words (at least 250 in the test)",
        plan: [
          { role: "Introduction + position", idea: "Partly disagree: the harm comes from how tourism is managed, not from tourism itself", develop: ["tourism is a mixed blessing"] },
          { role: "Body", idea: "Real harm, then the benefits and the condition", develop: ["crafts reshaped for souvenirs; residents priced out", "money and pride revive dying crafts; the key is local control"] },
          { role: "Conclusion", idea: "Restate the qualified position", develop: ["neither the enemy nor the saviour of heritage"] },
        ],
        model:
          "It is often claimed that international tourism damages the very heritage that attracts visitors in the first place. There is considerable truth in this, but I disagree that the harm outweighs the good, because most of the damage stems from the way tourism is managed rather than from tourism itself.\n\nThe case against tourism is easy to illustrate. In many craft villages, demand from visitors has shifted production towards cheap souvenirs, which means that the skills on which their reputation rests are no longer being passed on. In popular historic centres, rising rents force out the residents whose daily lives gave those places their character, so that streets which once had tailors and grocers now offer little but cafés. Heritage of this kind, once lost, is extremely difficult to restore.\n\nNevertheless, tourism is often the only thing that keeps fragile traditions alive at all. Without visitors, many young people would have no economic reason to learn a craft that takes years to master, and many historic buildings, the upkeep of which is enormously expensive, would simply be left to decay. Tourism can also restore a community's pride in customs that its own younger generation had begun to dismiss as old-fashioned. The crucial difference between places that benefit and places that suffer is control. Where residents decide how many visitors to admit, which buildings may become hotels and how the income is spent, tourism tends to strengthen heritage; where those decisions are left to outside operators, it tends to empty it.\n\nIn conclusion, although tourism undeniably puts heritage under pressure, I do not believe that it does more harm than good. Treated as a resource to be managed by the communities who live with it, rather than as a market to be exploited, it can be one of the most effective ways of keeping the past alive.",
      },
    ],
  },

  study: {
    grammar: [
      ["preposition + which", "the large storage jars on which its reputation had been built", "formal; the preposition moves to the front"],
      ["quantifier + of + whom", "Younger potters, most of whom had learned the craft from their grandparents", "joins two ideas without a comma splice"],
      ["whose + noun (for things too)", "businesses whose owners live elsewhere", "replaces their / its"],
      ["noun + to which", "a question to which there is no single answer", "the preposition comes from the phrase an answer to"],
    ],
    vocab: [
      ["mixed blessing", "something with both advantages and disadvantages"],
      ["intangible heritage", "traditions and skills that cannot be touched"],
      ["authenticity", "being real and true to its origins"],
      ["vernacular", "built in the local, traditional style"],
      ["gentrification", "wealthier people moving in and original residents pushed out"],
      ["commodification", "turning culture into a product"],
      ["custodians", "people responsible for protecting something"],
      ["impassable", "impossible to travel through"],
    ],
    phrases: [
      "a growing body of research",
      "qualities for which a place was listed",
      "known to only a handful of people",
      "within a decade of listing",
      "the strongest voice in deciding its future",
      "stuck with me",
      "a living tradition rather than becoming a museum piece",
      "stems from the way tourism is managed",
    ],
    sentences: [
      "A temple can be fenced off; a festival cannot, at least not without becoming a performance.",
      "The result, Bảo argues, is a past that never quite existed.",
      "Where residents decide how many visitors to admit, which buildings may become hotels and how the income is spent, tourism tends to strengthen heritage; where those decisions are left to outside operators, it tends to empty it.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "The village, most of [[whose]] residents are potters, attracts thousands of visitors.",
        "This is the period in [[which]] most of the houses were built.",
        "The museum has 300 lacquer pieces, a handful of [[which]] have an uncertain origin.",
        "The craftsman, [[whose]] workshop is over a century old, still trains apprentices.",
        "Mass tourism has proved a mixed [[blessing]] for the old quarter.",
        "Water puppetry is part of the country's [[intangible]] heritage.",
        "The museum could not trace the [[provenance]] of several objects.",
        "Rising rents are a sign of [[gentrification]].",
        "Cheap copies have [[eroded]] the income of traditional weavers.",
      ],
    },
  ],

  vnTip:
    "Hai lỗi giữ thí sinh Việt Nam ở band 8 với mệnh đề quan hệ: dịch chữ \"mà\" thành which + its (đúng: whose) và nối hai câu bằng dấu phẩy với most of them (đúng: most of whom / most of which). Khi viết in which, on which, đừng lặp lại giới từ ở cuối câu. Về phát âm, người Việt thường ngắt sau mỗi từ hoặc bỏ phụ âm cuối; hãy giữ phụ âm cuối nhưng nối nó sang nguyên âm của từ sau (an_old_object, most_of_them). Ở Speaking Part 1, câu trả lời Band 9 ngắn gọn, tự nhiên, có một chi tiết cụ thể, không phải một bài nói học thuộc.",
};
