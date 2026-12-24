/** Academic IELTS Band 5–7, Unit 11, "Keeping traditions alive". Original material. The village of Thạch Lâm, its troupe, its people, the lecture and all data are invented. */
import type { CourseUnit } from "../types";

export const I5_11: CourseUnit = {
  level: "I5",
  no: 11,
  code: "I5-11",
  title: "Keeping traditions alive",
  theme: "Culture and heritage",
  topic: "culture",
  ielts: "Reading multiple choice and summary · Listening Part 4 · Task 1 maps · Speaking Part 2",
  goals: [
    "answer multiple-choice questions by checking every option against the passage, and complete a summary with words from the text",
    "build longer noun phrases with words before and after the noun (a 300-year-old house, the stories performed at the festival)",
    "follow a Listening Part 4 lecture about a traditional craft and complete notes on a process",
    "link a final consonant to a following vowel so that your speech sounds smooth",
    "describe a tradition for two minutes in Part 2 with a clear order and a personal story",
    "write a Task 1 report comparing two maps and a Task 2 advantages-and-disadvantages essay",
  ],

  warmup: {
    intro: "Work in pairs. Discuss these questions, then tell the class about one tradition your partner described.",
    questions: [
      "Which traditional arts or crafts is your hometown or province known for?",
      "Have you ever watched water puppetry, heard ca trù or seen a traditional craft being made? What do you remember?",
      "Do you think tourists help or harm traditional festivals? Why?",
    ],
  },

  reading: {
    title: "The puppets come home",
    lead: "Twenty years ago, the water puppet troupe of one small village almost disappeared. Its recovery raises a difficult question: how much can a tradition change and still be the same tradition?",
    paras: [
      "Every spring, when the rice has been planted and the fields are still full of water, the people of Thạch Lâm, a village about forty kilometres from Hà Nội, gather around the pond in front of the communal house. A small pavilion with a red roof stands in the water, and from behind its bamboo screen, wooden dragons, farmers and fishermen appear and glide across the surface. Most of the plays tell simple stories about rice farming, fishing and village life. Water puppetry has been part of village life in this region for centuries, but twenty years ago the tradition in Thạch Lâm almost came to an end.",
      "The reasons were mainly economic. In the early 2000s, factories opened nearby, and young people who could earn a regular wage had little interest in spending cold winter evenings standing waist-deep in water to rehearse. By 2006, the village troupe had only seven members, the youngest of whom was fifty-eight. The puppets themselves were in poor condition. Each figure is carved from the light wood of the fig tree and covered in several layers of lacquer, a process that can take a skilled carver a month, and the last carver in the village had stopped working because his eyesight was failing.",
      "The revival began almost by chance. In 2008, a schoolteacher named Đỗ Thị Mai asked the troupe's leader, Mr Vũ Văn Toàn, to give a demonstration to her pupils. The children were fascinated, and several of them asked whether they could learn. Mr Toàn agreed on one condition: they had to learn the whole craft, from carving and painting the puppets to operating them in the water, rather than just the parts that were fun. \"A puppeteer who cannot repair a puppet,\" he told them, \"is like a farmer who cannot sharpen a knife.\" Within a year, eleven pupils were attending lessons twice a week at the edge of the pond, and their parents, who had at first been doubtful, began to come and watch.",
      "Today the troupe has thirty-two members, more than half of them under twenty-five, and it performs not only at the spring festival but also every weekend for visitors. Tourism now provides around 70% of its income, which pays for new puppets, costumes and a small wage for the performers. The money has also allowed the village to restore the pond and the pavilion, both of which had been badly damaged by a flood in 2010. Three of the young members have even begun to carve puppets themselves, under the guidance of a craftsman from a neighbouring village.",
      "Not everyone is comfortable with these changes. Shows for tourists last forty minutes instead of the traditional two hours, and some of the older stories, which are slow and full of local jokes, have been dropped. The troupe has also created new pieces, including one about a girl who rescues a turtle from a plastic net. Some older residents feel that the shorter shows are no longer authentic and that the tradition is being turned into a product. \"The festival used to be for the village and the spirits of the water,\" says one. \"Now it is for people with cameras.\"",
      "Mr Toàn understands these concerns but does not share them. He points out that the puppet plays have always changed: the stories performed in his grandfather's time were already different from those of earlier centuries. In his view, a tradition survives not by staying exactly the same but by remaining meaningful to the people who practise it. The spring performance, he insists, is still a village event. It is given in full, as a two-hour performance in the old style, and visitors are welcome to watch it but not to change it.",
      "What happened in Thạch Lâm suggests that heritage is kept alive by people rather than by rules or museums. Recording the old plays on video, which the troupe has also done, is valuable, but a recording cannot teach a twelve-year-old how to make a wooden fish leap out of the water. That knowledge passes from hand to hand, and it survives only as long as someone is willing to receive it. That may be the most useful lesson for other villages whose traditions are now in decline.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "IELTS Reading: Multiple choice",
        instruction:
          "Choose the correct letter, A, B or C. Find the part of the passage that the question is about, then check every option against it. A wrong option often uses words from the passage but changes the meaning, mixes up two details or says something the passage does not say.",
        items: [
          { q: "According to paragraph B, why did young people lose interest in the troupe?", options: ["They preferred modern forms of entertainment.", "The troupe's leader refused to teach them.", "They could earn a regular wage in factories."], answer: 2 },
          { q: "Why had the last carver in the village stopped working?", options: ["He had found a job in a factory.", "He could no longer see well enough.", "There was no fig wood left in the area."], answer: 1 },
          { q: "What condition did Mr Toàn set for the children?", options: ["They had to learn every part of the craft.", "They had to perform for tourists every weekend.", "They had to practise every evening in winter."], answer: 0 },
          { q: "What does Mr Toàn believe about change?", options: ["The old stories should never be shortened for any audience.", "A tradition survives if it stays meaningful to those who practise it.", "Visitors should be invited to help create new plays."], answer: 1 },
          { q: "What is the writer's main point in the last paragraph?", options: ["Video recordings are the best way to protect heritage.", "Museums should take responsibility for traditional arts.", "Traditional skills survive only if people pass them on directly."], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Summary completion",
        instruction:
          "Complete the summary. Choose NO MORE THAN TWO WORDS from the passage for each answer. Read the whole summary first and decide what kind of word fits each gap (a noun, a person, a material). The summary uses different words from the passage, so look for the same meaning, then copy the words exactly.",
        items: [
          "The puppets of Thạch Lâm are made from the wood of the [[fig tree]].",
          "Each puppet is protected by several layers of [[lacquer]].",
          "The revival started when a [[schoolteacher]] asked for a demonstration for her class.",
          "Around 70% of the troupe's money now comes from [[tourism]].",
          "This income has paid to repair the pond and the [[pavilion]], which a flood had damaged.",
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction: "Do the following statements agree with the information given in the passage? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "Performances for tourists are shorter than the traditional performance.", answer: "TRUE" },
          { q: "The new play about the turtle was written by one of the young members.", answer: "NOT GIVEN" },
          { q: "The spring festival performance has been shortened in recent years.", answer: "FALSE" },
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["heritage", "noun", "the traditions, buildings and skills of a country or community that are passed on from the past", "The old quarter of Hội An is an important part of Vietnam's heritage."],
      ["troupe", "noun", "a group of actors, dancers or puppeteers who perform together", "A dance troupe from Huế performed at our school's anniversary."],
      ["craft", "noun", "a skill of making things by hand, or the things made", "Silk weaving is a craft that takes years to learn."],
      ["carve", "verb", "make a shape by cutting wood or stone", "My grandfather carved a small wooden buffalo for me."],
      ["skilled", "adj", "having the training and experience to do something well", "Skilled workers are needed to repair old buildings."],
      ["revival", "noun", "the process of something becoming popular or active again", "There has been a revival of interest in traditional music among students."],
      ["fascinated", "adj", "extremely interested", "The children were fascinated by the old maps in the museum."],
      ["restore", "verb", "repair an old building or object so that it looks as it did originally", "The pagoda was restored after the storm."],
      ["authentic", "adj", "real and true to its origins, not a copy or a changed version", "This restaurant serves authentic food from the Central Highlands."],
      ["meaningful", "adj", "important and having real value to someone", "Helping at the festival was a meaningful experience for me."],
      ["preserve", "verb", "keep something in its original state and stop it from being lost", "The city has preserved many of its French-style buildings."],
      ["pass down", "phrasal verb", "give knowledge or objects to younger people in a family or group", "The recipe has been passed down from my great-grandmother."],
      ["artisan", "noun", "a person who makes things skilfully by hand", "Local artisans sell lacquer boxes and silk scarves at the market."],
      ["decline", "noun / verb", "a gradual fall in the number, quality or importance of something", "The decline of the fishing industry changed the town completely."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "The old theatre was [[restored]] with money from local businesses.",
          "This song has been [[passed]] down from parents to children for generations.",
          "The visitors were [[fascinated]] by the way the puppets moved on the water.",
          "Making conical hats is a [[craft]] that is still practised in some villages near Huế.",
          "Some people say that festivals changed for tourists are no longer [[authentic]].",
          "Only a few [[skilled]] carvers still know how to make the puppets.",
          "After years of [[decline]], the village's pottery is popular again.",
          "Recording the old songs is one way to [[preserve]] them for the future.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the correct word to complete each sentence.",
        items: [
          { q: "There has been a ___ of interest in traditional crafts.", options: ["revive", "revival", "revived"], answer: 1 },
          { q: "The troupe ___ a demonstration for the pupils.", options: ["gave", "made", "did"], answer: 0 },
          { q: "Hà Nội's old quarter is part of the country's cultural ___.", options: ["heritage", "inheritance", "heir"], answer: 0 },
          { q: "The festival is very ___ to the older people in the village.", options: ["meaning", "meaningless", "meaningful"], answer: 2 },
          { q: "The puppets were in poor ___ after the flood.", options: ["situation", "condition", "position"], answer: 1 },
        ],
      },
    ],
  },

  grammar: {
    title: "Noun phrases with pre- and post-modifiers",
    notice:
      "Find these noun phrases in the passage. Underline the main noun in each one. Which words come before it, and which come after it? a small pavilion with a red roof / the light wood of the fig tree / the stories performed in his grandfather's time / a two-hour performance in the old style",
    rules: [
      ["determiner + adjective(s) + noun", "A small pavilion with a red roof stands in the water.", "Adjectives come before the noun in English. With two or more, opinion comes before fact: a beautiful old wooden puppet (opinion, age, material)."],
      ["noun + noun (the first noun works like an adjective)", "By 2006, the village troupe had only seven members.", "The first noun says what kind and stays singular: a puppet theatre, a bus stop, a car park, a visitor centre. Very common in Task 1 maps."],
      ["number + noun as an adjective (with a hyphen, no -s)", "It is given in full, as a two-hour performance in the old style.", "a two-hour performance, a 300-year-old house, a two-storey building. The noun stays singular because it works like an adjective."],
      ["noun + prepositional phrase (after the noun)", "Each figure is carved from the light wood of the fig tree.", "Add detail after the noun with of, with, in, for and from: a pavilion with a red roof, the pond in front of the communal house."],
      ["noun + participle or relative clause (after the noun)", "The stories performed in his grandfather's time were already different from those of earlier centuries.", "A participle is a short relative clause: the stories (that were) performed …, young people (who are) living nearby. These phrases pack a lot of information into one sentence, which lifts Task 1 and Task 2 to Band 7."],
    ],
    vn: "Tiếng Việt đặt từ bổ nghĩa SAU danh từ (\"lễ hội truyền thống của làng\"), còn tiếng Anh đặt tính từ và danh từ bổ nghĩa TRƯỚC: \"a traditional village festival\". Chỉ cụm giới từ và mệnh đề mới đứng sau: \"a pond in front of the house\", \"the people living in the village\". Nhớ: \"a 300-year-old pagoda\" (year không có -s).",
    trap: [
      { wrong: "The village has a 300-years-old pagoda.", right: "The village has a 300-year-old pagoda.", why: "When a number + noun works like an adjective before a noun, use a hyphen and no plural -s." },
      { wrong: "The people live in the village are proud of the troupe.", right: "The people living in the village (or: who live in the village) are proud of the troupe.", why: "A sentence cannot have two main verbs. Use a participle (living) or a relative clause (who live) after the noun." },
      { wrong: "It is a festival traditional of my village.", right: "It is a traditional festival in my village. (or: It is a traditional village festival.)", why: "In English, adjectives and noun modifiers go before the noun, not after it as in Vietnamese." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct noun phrase",
        instruction: "Choose the best answer.",
        items: [
          { q: "Water puppetry is a ___ tradition.", options: ["1,000-years-old", "1,000-year-old", "1,000 year olds"], answer: 1 },
          { q: "A new ___ opened next to the pond in 2015.", options: ["centre visitor", "visitors' centre's", "visitor centre"], answer: 2 },
          { q: "The puppets ___ in the village are made of fig wood.", options: ["carving", "carved", "are carved"], answer: 1 },
          { q: "The communal house is ___.", options: ["an old beautiful wooden building", "a wooden beautiful old building", "a beautiful old wooden building"], answer: 2 },
          { q: "Ms Mai was the first teacher ___ the troupe for help.", options: ["to ask", "asking", "asked"], answer: 0 },
          { q: "The children ___ in the troupe practise every weekend.", options: ["performing", "performed", "perform"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Build the noun phrase",
        instruction: "Complete each noun phrase so that it means the same as the words in brackets.",
        items: [
          "a [[ten-week]] course (a course that lasts ten weeks)",
          "a [[puppet]] theatre (a theatre for puppets)",
          "the carver [[living|who lives]] next to the pond (the carver lives next to the pond)",
          "a [[two-storey]] museum (a museum with two floors)",
          "the stories [[performed|that are performed|which are performed]] at the festival (people perform these stories at the festival)",
          "a market [[selling|that sells|which sells]] local crafts (the market sells local crafts)",
          "the first village [[to open]] a puppet school (no other village had opened one before)",
        ],
      },
      {
        kind: "open",
        title: "C. Correct the candidate's mistakes",
        instruction: "These sentences come from students' Task 1 reports and Speaking answers. Each has one mistake in a noun phrase. Write the correct sentence.",
        items: [
          { q: "My hometown has a 500-years-old pagoda.", answer: "My hometown has a 500-year-old pagoda." },
          { q: "The people live in my hometown are very friendly.", answer: "The people living in my hometown (or: who live in my hometown) are very friendly." },
          { q: "A new park children was built in the north of the town.", answer: "A new children's park was built in the north of the town." },
          { q: "The festival is held in a temple which built in the 15th century.", answer: "The festival is held in a temple which was built (or: a temple built) in the 15th century." },
          { q: "Hội An is a town old with many houses beautiful.", answer: "Hội An is an old town with many beautiful houses." },
        ],
      },
    ],
  },

  listening: {
    title: "IELTS Listening Part 4: a craft brought back to life",
    context: "You will hear part of a university lecture on intangible heritage. The lecturer uses the handmade paper of northern Vietnam as an example. First you have some time to look at the notes and the questions.",
    speakers: {
      "Professor Hale": "male, British, university lecturer in cultural heritage, warm and unhurried",
    },
    script: [
      ["Professor Hale", "Good afternoon. Today's lecture continues our series on intangible heritage, which, as you'll remember, means traditions and skills rather than buildings or objects. I'm going to use one example to show how a traditional craft can decline and then be brought back to life: the handmade paper of northern Vietnam, known as dó paper."],
      ["Professor Hale", "I've chosen this example partly because the history is well recorded, and partly because I spent two summers in one of the papermaking villages, so some of what I'll tell you comes from my own conversations with the families there. I'll start with the process, then explain why the craft almost disappeared, and finally look at how it has recovered."],
      ["Professor Hale", "First, a little about how it's made. The paper takes its name from the dó tree, a shrub that grows in the hills. Artisans use the inner bark, not the wood, which is a common misunderstanding. The bark is soaked in water for several days and then boiled with lime to soften the fibres. After that, it's pounded by hand, traditionally with a wooden hammer, until it becomes a soft, white pulp."],
      ["Professor Hale", "The pulp is then mixed with water and a natural glue made from a plant root in a large tank. And this is the stage that needs the most skill. The papermaker dips a bamboo screen into the tank, lifts it out and shakes it gently, so that a thin, even layer of fibres forms on the surface. An experienced artisan can make several hundred sheets in a long day, but a beginner may need months of practice to make a single good one. Finally, the wet sheets are pressed to remove the water, and then dried on warm walls."],
      ["Professor Hale", "So why did the craft decline? For centuries, dó paper was used for official documents, for books and for the famous folk paintings of the region. But in the twentieth century, cheap machine-made paper replaced it for almost every purpose. By the 1990s, in one village where hundreds of families had once made paper, only a handful of workshops were left, and most of the papermakers were over sixty. Skills that had been passed down for generations were close to disappearing."],
      ["Professor Hale", "Young people in the village had good reasons to leave. Papermaking is hard, physical work, the hours are long, and the income was far lower than they could earn in a factory or in the city. One papermaker told me that, for twenty years, none of her own children had wanted to learn."],
      ["Professor Hale", "The revival has come from three directions. The first is art. Painters and printmakers, both in Vietnam and abroad, began to value the paper because it's strong and soft, and it takes colour beautifully. The second is conservation. Because dó paper lasts for centuries without turning yellow, some libraries and museums now use it to repair old books and documents. And the third is design. Young entrepreneurs have started using it for notebooks, lampshades and greeting cards, which sell well to visitors."],
      ["Professor Hale", "What does this example teach us? I'd suggest two lessons. First, a craft is more likely to survive if it finds a new purpose rather than just being preserved as it was. Second, the knowledge lives in the hands of the makers. Writing down the process is useful, and some researchers have done this very carefully. But a written description can't replace years of practice beside an expert. That's why the most hopeful sign, in my view, is that several workshops now take in young trainees, and that support for those workshops has become a priority, rather than building new museums."],
      ["Professor Hale", "Next week, we'll compare this with a performing tradition and ask whether the same lessons apply. Thank you."],
    ],
    tasks: [
      {
        kind: "gaps",
        title: "IELTS Listening Part 4: Note completion",
        instruction:
          "Complete the notes. Write ONE WORD ONLY for each answer. Notes on a process follow the order of the stages, so use the stage words (first, then, after that, finally) to keep your place. If you miss an answer, leave it and move on to the next stage.",
        items: [
          "Material: the inner [[bark]] of the dó tree (not the wood)",
          "Soaked, then boiled with [[lime]] to soften the fibres",
          "Pounded with a wooden [[hammer]] into a white pulp",
          "Pulp mixed with water and a natural [[glue]] from a plant root",
          "A [[bamboo]] screen is dipped into the tank and shaken",
          "Sheets pressed, then dried on warm [[walls]]",
          "Decline: replaced by cheap [[machine-made]] paper in the 20th century",
          "Conservation: lasts for centuries without turning [[yellow]]",
        ],
      },
      {
        kind: "choice",
        title: "IELTS Listening Part 4: Multiple choice",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          { q: "According to the lecturer, a craft is more likely to survive if", options: ["it is recorded in careful detail.", "it is used for something new.", "it is kept exactly as it was."], answer: 1 },
          { q: "According to the lecturer, what gives most hope for the future of the craft?", options: ["detailed written records of the process", "new museums of traditional paper", "workshops training young people"], answer: 2 },
        ],
      },
    ],
  },

  pron: {
    title: "Linking a consonant to a vowel",
    explain: [
      "When a word ends in a consonant sound and the next word starts with a vowel sound, join them so that the consonant seems to start the next word: kept_it_alive sounds like \"kep-ti-ta-live\", an_old_art sounds like \"a-nol-dart\".",
      "Vietnamese speakers often stop or add a small break between words, especially after a final consonant, so speech sounds choppy. Linking keeps your final consonants (good for accuracy) and makes your speech smooth (good for fluency).",
      "In a two-minute Part 2 talk, linking is one of the clearest signs of natural connected speech, and it is part of what examiners listen for in the Pronunciation criterion.",
    ],
    drill: [
      "kept_it_alive",
      "an_old_art",
      "made_of wood",
      "the pond_in front_of the house",
      "They carved_it by hand.",
      "It's_a tradition that_I love.",
      "We look_after_it_every year.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Where is the link?",
        instruction: "Say each phrase aloud. Then choose the best answer.",
        items: [
          { q: "\"They carved it by hand.\" Which two words link from a consonant to a vowel?", options: ["carved_it", "it_by", "by_hand"], answer: 0 },
          { q: "\"the pond in front of the house\" Which two words link?", options: ["the_pond", "pond_in", "of_the"], answer: 1 },
          { q: "\"It's made of wood.\" Which two words link?", options: ["of_wood", "It's_made", "made_of"], answer: 2 },
          { q: "Which phrase has NO consonant-to-vowel link?", options: ["an old house", "kept alive", "two hundred"], answer: 2 },
          { q: "Why does linking help in Part 2?", options: ["It makes every word louder.", "It makes your speech smooth and easier to follow.", "It means you do not need to stress any words."], answer: 1 },
          { q: "A candidate stops after every word: \"It's … an … old … art.\" What is the main problem?", options: ["The speech sounds choppy because the words are not linked.", "The grammar is wrong.", "The candidate is speaking too fast."], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Are there any traditional festivals in your hometown?",
      "Did you learn any traditional skills as a child, such as a musical instrument or a kind of cooking?",
      "Do young people in your country enjoy traditional music?",
      "Have you ever visited a museum about history or culture? What did you see?",
    ],
    card: {
      cue: "Describe a tradition in your family or community that you enjoy.",
      points: ["what the tradition is", "when and where it happens", "what people do"],
      explain:
        "and explain why you enjoy it. Part 2 is this unit's focus. In your minute, write one or two key words for each point and add one story or detail that only you could tell, because that is what keeps a talk going for two minutes. Follow the order of the card, use time words (every year, the night before, then, in the evening) and finish with the explain point, which usually gives your best language. If you finish early, add a comparison: how the tradition has changed, or how it compares with other families.",
    },
    notes: [
      "making bánh chưng before Tết, grandparents' house, Nam Định",
      "27th of 12th month; soak rice and beans, buy pork + dong leaves",
      "wrap in the yard, wooden frame; grandfather: 60 years, by hand",
      "evening: boil 10 hours, stay up by the fire, sweet potatoes, stories",
      "only time whole family together; no phones; taste better",
    ],
    model: {
      band: "around Band 7",
      text:
        "I'd like to describe a tradition that my family has kept for as long as I can remember: making bánh chưng together a few days before Tết, the Lunar New Year.\n\nEvery year, on about the twenty-seventh day of the twelfth lunar month, all my relatives gather at my grandparents' house in a village in Nam Định. The night before, my grandmother soaks the sticky rice and the green beans, and my uncles go to the market to buy pork and dong leaves. Then, early the next morning, we all sit on mats in the yard and start wrapping. The cakes have to be perfectly square, so we use a wooden frame, although my grandfather, who has been making them for over sixty years, can do it with his hands alone.\n\nThe part I enjoy most is the evening. The cakes are boiled in a huge pot over a wood fire for about ten hours, so someone has to stay up and add wood. My cousins and I always volunteer, because it's a chance to sit around the fire, eat sweet potatoes cooked in the ashes and listen to my grandfather's stories about Tết when he was young.\n\nI think the reason it means so much to me is that it's the only time of year when the whole family is together in one place. Most of us live in different cities now and we're always busy, but for those two days nobody looks at their phone. And honestly, the cakes we make ourselves taste much better than the ones you can buy in the shops.",
    },
    part3: [
      "Why do some traditions disappear while others survive?",
      "Should governments spend public money to protect traditional arts and crafts?",
      "How has tourism changed traditional festivals in your country?",
      "Are young people today less interested in traditions than their parents were?",
    ],
    phrases: [
      "I'd like to describe a tradition that …",
      "for as long as I can remember",
      "Every year, on …",
      "The night before, …",
      "The part I enjoy most is …",
      "it's a chance to …",
      "I think the reason it means so much to me is that …",
      "And honestly, …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 1 · Maps",
        task: 1,
        prompt:
          "The two maps below show the centre of Thạch Lâm, a small village, in 2005 and 2025 (practice data). The maps are described in words. In both years, the village centre is arranged around a pond. In 2005: the communal house is to the north of the pond; a damaged puppet pavilion stands in the pond; there are houses to the west and rice fields to the east; a narrow dirt road runs along the south side, with a small market beside it. In 2025: the communal house is unchanged; the pavilion has been restored; a footpath with trees runs around the pond; the rice fields have been replaced by a car park (north-east) and a puppet workshop (south-east); several houses to the west are now cafés and craft shops; the road is wider and paved, with a bus stop; a two-storey visitor centre stands where the market was. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Thạch Lâm village centre, 2005 and 2025",
          head: ["Position", "2005", "2025"],
          rows: [
            ["North of the pond", "communal house", "communal house (unchanged)"],
            ["In the pond", "damaged puppet pavilion", "restored puppet pavilion"],
            ["Around the pond", "no path", "footpath lined with trees"],
            ["East of the pond", "rice fields", "car park (north-east) and puppet workshop (south-east)"],
            ["West of the pond", "houses", "houses, several now cafés and craft shops"],
            ["South of the pond", "narrow dirt road and small market", "wider paved road with a bus stop; two-storey visitor centre where the market was"],
          ],
        },
        target: "170–190 words",
        plan: [
          { role: "Intro", idea: "Paraphrase: what the maps show, where and when", develop: ["maps show → how the centre of … changed between … and …"] },
          { role: "Overview", idea: "Two or three main changes, no small details", develop: ["developed for visitors; farmland lost", "historic heart kept; pavilion restored"] },
          { role: "Body 1", idea: "The village in 2005, around the pond", develop: ["north: communal house; in the pond: damaged pavilion", "west: houses; east: rice fields; south: dirt road and market"] },
          { role: "Body 2", idea: "The changes by 2025, direction by direction", develop: ["pavilion restored, tree-lined footpath", "east: car park + puppet workshop; west: cafés and craft shops", "south: road widened and paved, bus stop, visitor centre replaced the market"] },
        ],
        model:
          "The maps show how the centre of Thạch Lâm, a small village, changed between 2005 and 2025.\n\nOverall, the village centre was developed to welcome visitors, and some farmland was lost in the process. However, its historic heart, the communal house and the pond, was kept, and the puppet pavilion was restored.\n\nIn 2005, the communal house stood to the north of the pond, and a damaged puppet pavilion lay in the water. There were houses to the west of the pond and rice fields to the east, while a narrow dirt road ran along the south side, with a small market beside it.\n\nBy 2025, the communal house remained unchanged, but the pavilion had been restored and a tree-lined footpath had been built around the pond. The rice fields to the east were replaced by a car park in the north-east and a puppet workshop in the south-east. To the west, several of the old houses were converted into cafés and craft shops. Finally, the road was widened and paved, a bus stop was added, and the market was demolished to make way for a two-storey visitor centre.",
        trap: "Many Band 5–6 map reports describe the first map completely and then the second map completely, so the reader has to find the changes alone. At Band 7, describe the old map briefly, then report the changes, using the passive (was replaced by, was converted into, was demolished) and clear position language (to the north of, in the south-east, beside). The overview names the two or three biggest changes without small details.",
      },
      {
        label: "Writing Task 2 · Advantages and disadvantages",
        task: 2,
        prompt:
          "In many places, traditional festivals and performances are now changed to attract tourists. Do the advantages of this outweigh the disadvantages? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "260–290 words",
        plan: [
          { role: "Intro", idea: "Paraphrase + position: advantages outweigh, if the original form is kept", develop: ["shortened, new elements"] },
          { role: "Body 1 (disadvantage) + Body 2 (advantages)", idea: "Risk of losing meaning; then money, pride and natural change", develop: ["slow, meaningful parts removed first", "income for costumes, venues, performers", "young people proud when visitors applaud"] },
          { role: "Balance + conclusion", idea: "Short versions for visitors, full version for festival days", develop: ["restate: largely positive as long as the original is protected"] },
        ],
        model:
          "In many parts of the world, traditional festivals and performances are being adapted for tourists, for example by making them shorter or adding new elements. In my view, provided that the original form is not lost, the advantages of this trend outweigh the disadvantages.\n\nThe main disadvantage is that a tradition may lose its original meaning. A ceremony that once had a spiritual or community purpose can become a show that is performed simply because visitors pay for it. When performances are shortened, the slower parts, which are often the most meaningful to local people, are usually the first to be removed. Over time, younger generations might know only the tourist version and forget what the tradition was really about.\n\nHowever, the benefits are more significant. First and foremost, tourism provides the money that many traditions need in order to survive. Costumes, instruments and venues are expensive to maintain, and performers cannot practise for years without some income. Secondly, interest from visitors can make young people proud of their own culture. When teenagers see foreign audiences applauding a traditional dance, they are far more likely to want to learn it themselves. Finally, traditions have always changed over time, so a certain amount of adaptation is natural rather than harmful.\n\nThe key, I believe, is balance. Communities can offer shorter versions for visitors while keeping the full traditional performance for their own festival days, as some villages already do.\n\nIn conclusion, although adapting traditions for tourists carries a real risk, I believe that the financial support and renewed pride that tourism brings make it a largely positive development, as long as the original form is protected.",
      },
    ],
  },

  study: {
    grammar: [
      ["adjectives + noun + prepositional phrase", "A small pavilion with a red roof stands in the water", "detail before and after the noun"],
      ["noun + past participle (after the noun)", "the stories performed in his grandfather's time were already different from those of earlier centuries", "a short form of a relative clause"],
      ["noun + relative clause (after the noun)", "Skills that had been passed down for generations were close to disappearing", "say exactly which thing you mean"],
      ["number + noun + noun (no -s)", "the market was demolished to make way for a two-storey visitor centre", "a compact phrase for Task 1 maps"],
    ],
    vocab: [
      ["heritage", "traditions and skills passed on from the past"],
      ["troupe", "a group of performers"],
      ["craft", "a skill of making things by hand"],
      ["revival", "becoming popular or active again"],
      ["authentic", "real and true to its origins"],
      ["restore", "repair so it looks as it did"],
      ["preserve", "keep something as it was"],
      ["artisan", "a person who makes things by hand"],
    ],
    phrases: [
      "in poor condition",
      "on one condition",
      "passed down for generations",
      "brought back to life",
      "kept alive",
      "a new purpose",
      "make way for",
      "for as long as I can remember",
    ],
    sentences: [
      "In his view, a tradition survives not by staying exactly the same but by remaining meaningful to the people who practise it.",
      "That knowledge passes from hand to hand, and it survives only as long as someone is willing to receive it.",
      "First, a craft is more likely to survive if it finds a new purpose rather than just being preserved as it was.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "The village has a [[200-year-old|two-hundred-year-old]] communal house.",
        "The people [[living]] near the pond were the first to join the troupe.",
        "The puppets [[carved]] by Mr Toàn are the oldest in the village.",
        "Ms Mai was the first teacher [[to]] ask the troupe for a demonstration.",
        "The pavilion was [[restored]] after the flood.",
        "Some residents feel that the shorter shows are not [[authentic]].",
        "These skills have been passed [[down]] for generations.",
        "There has been a [[revival]] of interest in handmade paper.",
        "Local [[artisans]] sell their work to visitors.",
        "The market was demolished to make [[way]] for a visitor centre.",
      ],
    },
  ],

  vnTip:
    "Với câu Multiple choice, đừng chọn ngay đáp án có từ giống bài đọc: hãy kiểm tra cả ba lựa chọn, vì đáp án sai thường dùng đúng từ trong bài nhưng đổi nghĩa. Với Summary completion, đọc cả đoạn tóm tắt trước để đoán loại từ cần điền. Khi viết Task 1 bản đồ, đừng tả hết bản đồ thứ nhất rồi mới tả bản đồ thứ hai; hãy tả ngắn bản đồ cũ rồi nêu các thay đổi bằng câu bị động.",
};
