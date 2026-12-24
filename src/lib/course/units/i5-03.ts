/** Academic IELTS Band 5–7, Unit 3, "What we eat". Original material. The study, the company, the sports centre, the people and all data are invented. */
import type { CourseUnit } from "../types";

export const I5_03: CourseUnit = {
  level: "I5",
  no: 3,
  code: "I5-03",
  title: "What we eat",
  theme: "Food and health",
  topic: "food",
  ielts: "Reading sentence completion · Listening Part 1 notes · Task 2 problem-solution · Speaking Part 1",
  goals: [
    "complete sentences with words from a passage and keep to the word limit",
    "use countable and uncountable nouns with the right quantifiers (many, much, few, little, a number of, an amount of)",
    "complete Listening Part 1 notes and ignore information that has changed",
    "pronounce final consonants and the three plural endings /s/, /z/ and /ɪz/ clearly",
    "answer Part 1 questions about food and daily habits with reasons and examples",
    "write a Task 2 problem-solution essay and a Task 1 report on two pie charts",
  ],

  warmup: {
    intro: "Work in pairs. Think about everything you ate and drank yesterday.",
    questions: [
      "How many of your meals did you cook or eat at home? How many were bought or delivered?",
      "Do you ever skip breakfast? Why?",
      "What is one change that would make your diet healthier?",
    ],
  },

  reading: {
    title: "Eating well in a hurry",
    lead: "Young city workers in Vietnam are busier than ever, and their diets are changing fast. A study of office workers in Hà Nội shows what is going wrong and suggests some simple solutions.",
    paras: [
      "Thirty years ago, most families in Vietnam ate three meals a day at home, and the main danger to health came from eating too little rather than too much. Today the picture is very different, particularly in the cities. Rice, vegetables and fish are still at the centre of many meals, but a growing amount of what people eat is prepared by someone else, ordered on a phone and delivered in a plastic box, often with a few processed snacks on the side. Nutrition experts are now worried less about hunger and more about the quality of the modern urban diet.",
      "A recent study by a team of nutritionists in Hà Nội gives a clear picture of the problem. The researchers asked 900 office workers aged between 22 and 35 to keep a food diary for two weeks. Very few of them ate a proper breakfast: almost 40% said they usually had nothing but a coffee before lunch. On the other hand, many of them had a sweet drink every afternoon. The most popular choice was milk tea, and a single large cup can contain as much sugar as nine teaspoons, which is more than many doctors recommend for a whole day.",
      "Salt was a second concern. Vietnamese cooking has always used a fair amount of fish sauce and soy sauce, but the workers who ordered most of their meals online consumed far more salt than those who brought food from home: an average of 11 grams a day, compared with 8 grams. Many delivered dishes also came with small bags of extra sauce, which most people used without thinking. Meals from restaurants and food stalls also contained less fibre, because they included fewer vegetables and more white rice or noodles. \"There isn't much room for greens in a delivery box,\" one of the researchers noted. \"They're the first thing to go.\"",
      "Physical activity was the third part of the picture. Most participants spent more than nine hours a day sitting down: at their desks, on their motorbikes and in front of a screen in the evening. Only a small number did any regular exercise, and the most common reason they gave was lack of time. This sedentary lifestyle meant that many of them took in a little more energy every day than they used, and the average participant had gained around four kilograms since starting their first job.",
      "None of these habits is dramatic on its own. A cup of milk tea is not dangerous, and nobody becomes ill because they skip breakfast once. The problem, the researchers argue, is that small daily choices add up over the years. A daily cup of milk tea means more than three thousand cups in a decade, and people who skip breakfast often make up for it with larger, later meals. Doctors at two of the city's hospitals told the team that they now see a number of patients in their thirties with high blood pressure, a condition that they used to see mainly in people over fifty.",
      "The study also tested a few simple solutions. In one company, the canteen began to serve smaller portions of rice with an extra dish of vegetables, put free jugs of water on every table and stopped selling sweet drinks after 2 pm. Staff were also given a fifteen-minute break in the afternoon for a walk or some stretching. After six months, the employees' average daily sugar intake had fallen by a third, and most of them said they felt more energetic in the afternoons. Surprisingly, very few people complained about the changes; several said that they had wanted to eat better for some time but had not known where to start.",
      "The researchers believe that the lesson goes beyond a single office. Telling people to eat less sugar and salt has little effect if the healthy choice is also the difficult one. Making it the easy choice, through canteens, clear labels on food and drinks, and safe places to walk, is far more effective. \"Most people already know what a healthy diet looks like,\" says Dr Lê Thanh Hương, who led the team. \"What they need is a bit of help to make it part of a busy day.\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "gaps",
        title: "IELTS Reading: Sentence completion",
        instruction:
          "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer. The answers come in the same order as the passage. Copy the words exactly, check that the sentence is grammatical, and do not go over the word limit.",
        items: [
          "The participants recorded what they ate in a [[food diary]] for two weeks.",
          "Almost 40% of the workers usually had only a [[coffee]] before lunch.",
          "Workers who ordered most meals online ate an average of [[11 grams|11]] of salt a day.",
          "Meals from restaurants had less fibre because they contained fewer [[vegetables]].",
          "The reason most participants gave for not exercising was lack of [[time]].",
          "In the company canteen, sweet drinks were not sold after [[2 pm]].",
        ],
      },
      {
        kind: "choice",
        title: "IELTS Reading: Multiple choice",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          { q: "What does the comment about the delivery box suggest?", options: ["Vegetables are often left out of meals that are delivered.", "Delivery boxes are too small for a full meal.", "Green vegetables are too expensive for most restaurants."], answer: 0 },
          { q: "What was one result of the changes in the company?", options: ["Employees lost four kilograms on average.", "Employees ate a third less sugar each day.", "More employees started bringing food from home."], answer: 1 },
          { q: "What is Dr Hương's main point?", options: ["People need more information about healthy food.", "Healthy food should be cheaper than fast food.", "People need help to fit healthy habits into busy lives."], answer: 2 },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction: "Do the following statements agree with the information given in the passage? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "Thirty years ago, the main health problem for Vietnamese families was eating too much.", answer: "FALSE" },
          { q: "Milk tea was the sweet drink that participants chose most often.", answer: "TRUE" },
          { q: "More women than men took part in the study.", answer: "NOT GIVEN" },
          { q: "Some employees said they had wanted to improve their diet before the changes began.", answer: "TRUE" },
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["nutrition", "noun", "the food you eat and how it affects your health", "Good nutrition is especially important for young children."],
      ["diet", "noun", "the kind of food that a person usually eats", "Her diet is mainly rice, fish and vegetables."],
      ["processed", "adj", "(of food) changed in a factory, often with added salt, sugar or fat", "Instant noodles and sausages are processed foods."],
      ["consume", "verb", "eat or drink something (formal)", "Teenagers consume more sugar than any other age group."],
      ["fibre", "noun", "the part of plants that your body cannot digest, which helps food move through it", "Brown rice contains more fibre than white rice."],
      ["sedentary", "adj", "involving a lot of sitting and not much physical activity", "Office workers often have a sedentary lifestyle."],
      ["skip", "verb", "not have or not do something that you usually have or do", "I often skip lunch when I'm busy."],
      ["add up", "phrasal verb", "increase little by little until the total is large", "Small snacks add up to a lot of extra energy."],
      ["portion", "noun", "the amount of food served to one person", "The restaurant serves very large portions."],
      ["intake", "noun", "the amount of something that you eat or drink", "Try to reduce your daily salt intake."],
      ["energetic", "adj", "having a lot of energy; active", "I feel much more energetic since I started cycling to work."],
      ["balanced", "adj", "(of a meal or diet) containing the right amounts of different kinds of food", "A balanced lunch includes vegetables, protein and some rice."],
      ["cut down on", "phrasal verb", "eat, drink or use less of something", "My doctor told me to cut down on fried food."],
      ["ingredient", "noun", "one of the foods that you use to make a dish", "Fresh herbs are the most important ingredient in this soup."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "If you [[skip]] breakfast, you are more likely to snack in the morning.",
          "Many people [[consume]] more salt than they realise.",
          "Small amounts of sugar in drinks soon [[add up]].",
          "A [[sedentary]] job can be bad for your health if you do not exercise.",
          "Fruit and vegetables are an important source of [[fibre]].",
          "I'm trying to [[cut down on]] sweet drinks.",
          "The canteen now serves smaller [[portions]] of rice.",
          "Check the label to see which [[ingredients]] are in the sauce.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the correct word to complete each sentence.",
        items: [
          { q: "Doctors advise us to follow a ___ diet.", options: ["balanced", "balancing", "balance"], answer: 0 },
          { q: "She is a ___ who works at a children's hospital.", options: ["nutrition", "nutritious", "nutritionist"], answer: 2 },
          { q: "Most people should reduce their daily sugar ___.", options: ["intake", "input", "income"], answer: 0 },
          { q: "Fresh fruit is more ___ than sweets.", options: ["nutrition", "nutritious", "nourish"], answer: 1 },
          { q: "Many young people ___ a sedentary lifestyle.", options: ["make", "lead", "do"], answer: 1 },
        ],
      },
    ],
  },

  grammar: {
    title: "Countable and uncountable nouns; quantifiers",
    notice:
      "Find these phrases in the passage. Which nouns are countable (they have a plural)? Which are uncountable? Very few of them / much room for greens / fewer vegetables / less fibre / a growing amount of / a small number / a fair amount of fish sauce",
    rules: [
      ["countable: a / an, plural -s; many, a few, few, fewer, a number of", "they included fewer vegetables and more white rice or noodles", "Things you can count: a vegetable, two meals, many people. In Task 1, use the number of / fewer with countable nouns."],
      ["uncountable: no a / an, no plural; much, a little, little, less, an amount of", "There isn't much room for greens in a delivery box", "Substances and ideas: salt, sugar, rice, information, advice, energy. In Task 1, use the amount of / less with uncountable nouns."],
      ["both: some, any, a lot of, plenty of, enough, no", "Vietnamese cooking has always used a fair amount of fish sauce and soy sauce", "a lot of and plenty of are fine in Speaking. In formal writing, use a large number of (countable) or a large amount of (uncountable)."],
      ["a few / a little (some) vs few / little (not enough)", "Telling people to eat less sugar and salt has little effect", "Without a, few and little are negative: almost none. With a, they are positive: a few vegetables = some."],
      ["formal quantity phrases for writing", "Only a small number did any regular exercise", "a small / large number of + plural noun; a growing / large amount of + uncountable noun. Useful in Task 1 and Task 2."],
    ],
    signals: {
      head: ["Countable (vegetables, meals, people)", "Uncountable (salt, sugar, food, advice)"],
      rows: [
        ["many, a few, few", "much, a little, little"],
        ["fewer, the fewest", "less, the least"],
        ["a number of, the number of", "an amount of, the amount of"],
        ["a lot of, plenty of, some, enough", "a lot of, plenty of, some, enough"],
      ],
    },
    trap: [
      { wrong: "My doctor gave me many useful advices.", right: "My doctor gave me a lot of useful advice.", why: "advice, information and equipment are uncountable in English: no plural, no many. Say a piece of advice for one." },
      { wrong: "Much people in my city eat fast food every day.", right: "Many people in my city eat fast food every day.", why: "people is a countable plural, so use many, not much." },
      { wrong: "People today eat less vegetables than in the past.", right: "People today eat fewer vegetables than in the past.", why: "In formal writing, use fewer with countable nouns and less with uncountable nouns." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct quantifier",
        instruction: "Choose the best answer.",
        items: [
          { q: "How ___ sugar is there in a cup of milk tea?", options: ["many", "much", "few"], answer: 1 },
          { q: "Only ___ participants ate a proper breakfast.", options: ["a few", "a little", "much"], answer: 0 },
          { q: "There is very ___ fibre in white bread.", options: ["few", "many", "little"], answer: 2 },
          { q: "Delivered meals usually contain ___ vegetables than home-cooked meals.", options: ["less", "fewer", "little"], answer: 1 },
          { q: "The ___ of salt in restaurant food is often very high.", options: ["number", "amount", "many"], answer: 1 },
          { q: "I can give you ___ about healthy snacks.", options: ["some information", "an information", "some informations"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Complete the report",
        instruction: "Complete the sentences with one word from the box: many, much, few, little, number, amount.",
        items: [
          "A large [[number]] of office workers skip breakfast.",
          "The [[amount]] of time people spend sitting down has increased.",
          "How [[many]] meals do you eat at home each week?",
          "There isn't [[much]] fruit in a typical office lunch.",
          "Very [[few]] people in the study took regular exercise.",
          "Warning labels have [[little]] effect if healthy food is hard to find.",
        ],
      },
      {
        kind: "open",
        title: "C. Correct the candidate's mistakes",
        instruction: "These sentences come from students' essays and Speaking answers. Each has one mistake with a noun or a quantifier. Write the correct sentence.",
        items: [
          { q: "Young people today eat too many junk food.", answer: "Young people today eat too much junk food." },
          { q: "The government should give more informations about healthy eating.", answer: "The government should give more information about healthy eating." },
          { q: "There are less fast food restaurants in the countryside.", answer: "There are fewer fast food restaurants in the countryside." },
          { q: "I try to eat a lot of vegetable every day.", answer: "I try to eat a lot of vegetables every day." },
          { q: "The amount of people who exercise regularly is falling.", answer: "The number of people who exercise regularly is falling." },
        ],
      },
    ],
  },

  listening: {
    title: "IELTS Listening Part 1: a healthy lifestyle programme",
    context: "You will hear a young woman phoning a sports centre to ask about a programme of cooking classes and exercise. First you have some time to look at the notes.",
    speakers: {
      Mark: "male, British, friendly sports centre assistant",
      Megan: "female, American accent, young office worker in her twenties",
    },
    pause: 15,
    script: [
      ["Mark", "Green Park Sports Centre, Mark speaking. How can I help you?"],
      ["Megan", "Hi. I saw a poster about your Healthy Lifestyle Programme, and I'd like to find out a bit more about it."],
      ["Mark", "Sure. What would you like to know?"],
      ["Megan", "Well, first of all, how long does it last?"],
      ["Mark", "It used to be an eight-week programme, but we found that a lot of people couldn't come every week for that long, so now it's six weeks."],
      ["Megan", "Do I have to come to every session?"],
      ["Mark", "We hope you will, because each week builds on the one before. But if you do miss one, Joanna sends out the recipe and the exercises afterwards, so you can catch up at home."],
      ["Megan", "Six weeks. That sounds manageable. And which day is it on?"],
      ["Mark", "We planned two groups, one on Mondays and one on Wednesdays, but the Monday group's already full, I'm afraid. So it would be Wednesday evenings, from half past six to half past eight."],
      ["Megan", "Wednesday's fine for me. What happens in each session?"],
      ["Mark", "Each session has two parts. The first hour is a cooking class. You prepare a simple, balanced meal together, and then you eat it, of course."],
      ["Megan", "That sounds good. Is it mainly about cutting down on sugar? That's my big problem."],
      ["Mark", "Last term the focus was sugar, yes. This term it's meals with less salt. A lot of our members eat out every day, and restaurant food often contains a lot of salt without people realising. But you'll learn plenty about sugar too."],
      ["Megan", "Who runs the cooking part?"],
      ["Mark", "A nutritionist called Joanna Peake. That's P-E-A-K-E. She's worked in hospitals for years, and she's great at explaining which ingredients to choose and how big a portion should be."],
      ["Megan", "And the second hour?"],
      ["Mark", "That's exercise. It's nothing too hard, so don't worry if you haven't worked out for a while. It isn't in the main gym, because that gets very crowded in the evenings. It's in the studio on the second floor."],
      ["Megan", "OK. Do I need to bring anything?"],
      ["Mark", "Just comfortable shoes and a towel. There's free water, so you don't need to bring a bottle."],
      ["Megan", "Are there changing rooms?"],
      ["Mark", "Yes, on the ground floor, next to the swimming pool. The lockers are free, but bring your own padlock if you can."],
      ["Megan", "Great. How many people are there in each group?"],
      ["Mark", "We keep the groups small, so there's a maximum of twelve people. That way, Joanna can give everyone some individual advice."],
      ["Megan", "And how much does it cost?"],
      ["Mark", "The full price is on our website, but if you're already a member of the sports centre, you get ten per cent off."],
      ["Megan", "I'm not a member yet, but I've been thinking about joining the gym anyway."],
      ["Mark", "Then it might be worth joining first."],
      ["Mark", "Membership is paid monthly, and it includes the pool and all the regular classes. So if you're planning to use the gym anyway, the discount on the programme is a nice extra."],
      ["Megan", "I'll have a look at the prices tonight."],
      ["Megan", "Good idea. And how do I register? Can I do it online?"],
      ["Mark", "Not for this programme, I'm afraid, because everyone has to fill in a short health questionnaire first. So you need to come to the reception desk and register in person, any time before Friday."],
      ["Megan", "Before Friday. OK. Is there anything I should do before the first session?"],
      ["Mark", "Yes, actually. Joanna asks everyone to keep a list of everything they eat and drink for three days, including snacks. A lot of people are surprised by how much they consume without noticing."],
      ["Megan", "I think I might be one of them! Thanks so much, Mark."],
      ["Mark", "My pleasure. Hope to see you on Wednesday."],
      ["Megan", "You will. And I'll start my list tomorrow morning."],
    ],
    tasks: [
      {
        kind: "gaps",
        title: "IELTS Listening Part 1: Note completion",
        instruction:
          "Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer. Read the notes first and decide what kind of word is missing. The answers come in order. Be careful with information that has changed: words like used to, last term and already full often come just before a wrong answer.",
        items: [
          "Length of programme: [[six|6]] weeks",
          "Day: [[Wednesday|Wednesdays]] evenings, 6.30–8.30 pm",
          "First hour: a [[cooking]] class",
          "Focus this term: meals with less [[salt]]",
          "Run by: nutritionist Joanna [[Peake]]",
          "Second hour: exercise in the [[studio]] on the second floor",
          "Bring: comfortable shoes and a [[towel]]",
          "Maximum number in a group: [[twelve|12]]",
          "Discount for sports centre members: [[ten|10]] per cent",
          "Register in person at the [[reception]] desk before Friday",
        ],
      },
    ],
  },

  pron: {
    title: "Final consonants and plural endings",
    explain: [
      "Vietnamese words often end in a vowel or a soft stop, so learners tend to drop the last sound of English words: foo(d), mil(k), sal(t), snack(s). Examiners hear this as an error in grammar as well as in pronunciation, because the -s or -ed is lost.",
      "The plural -s has three sounds. After /p/, /t/, /k/, /f/ it is /s/: snacks, drinks. After vowels and most voiced sounds it is /z/: meals, vegetables, portions. After /s/, /z/, /ʃ/, /tʃ/, /dʒ/ it is an extra syllable /ɪz/: dishes, sauces, sandwiches.",
      "Link the final consonant to a following vowel to make it easier: a lot_of salt_in it, six_eggs.",
    ],
    vn: "Người Việt hay nuốt âm cuối, nên \"rice\" nghe như \"rai\", \"snacks\" nghe như \"snack\". Khi luyện, hãy nói chậm và cường điệu âm cuối, rồi tăng dần tốc độ. Với -es sau s, x, sh, ch, nhớ thêm một âm tiết: dishes /ˈdɪʃɪz/, không phải /dɪʃ/.",
    drill: [
      "food · milk · salt · rice · fish · bread",
      "snacks · drinks · grapes /s/",
      "meals · eggs · vegetables /z/",
      "dishes · sauces · sandwiches · oranges /ɪz/",
      "I skipped breakfast and had two snacks.",
      "Restaurant meals often have a lot_of salt_in them.",
      "She makes sandwiches with eggs and fresh vegetables.",
      "Most dishes come with sauces that contain sugar.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Which ending do you hear?",
        instruction: "Say each word aloud. Choose the sound of the plural ending.",
        items: [
          { q: "snacks", options: ["/s/", "/z/", "/ɪz/"], answer: 0 },
          { q: "vegetables", options: ["/s/", "/z/", "/ɪz/"], answer: 1 },
          { q: "dishes", options: ["/s/", "/z/", "/ɪz/"], answer: 2 },
          { q: "portions", options: ["/s/", "/z/", "/ɪz/"], answer: 1 },
          { q: "drinks", options: ["/s/", "/z/", "/ɪz/"], answer: 0 },
          { q: "sauces", options: ["/s/", "/z/", "/ɪz/"], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "What kind of food do you like most?",
      "Do you usually eat at home or eat out? Why?",
      "Is there any food you didn't like as a child but enjoy now?",
      "Do you think you have a healthy diet?",
    ],
    card: {
      cue: "Describe a healthy habit that you have.",
      points: ["what the habit is", "when and why you started it", "how easy or difficult it was to keep"],
      explain:
        "and explain how it has affected your life. In your minute, note one detail for each point (a time, a number, a place). This unit's main focus is Part 1: there, keep each answer to two to four sentences: answer the question, give a reason, then add an example or a contrast with the past.",
    },
    notes: [
      "cooking my own lunch, 4 days a week",
      "started last year: tired every afternoon, gained 5 kg",
      "Sunday evening: cook rice, vegetables, fish for the week",
      "hard at first: colleagues order delivery, a lot of temptation",
      "more energy, save money, learned a few dishes from Mum",
    ],
    model: {
      band: "around Band 7",
      text:
        "I'd like to talk about a habit I started about a year ago, which is cooking my own lunch to take to work, usually four days a week.\n\nThe reason I started was quite simple. In my first year at the company, I ordered food on my phone almost every day, like most of my colleagues. It was convenient, but I noticed that I was always tired in the afternoon, and I'd put on about five kilos. When I looked at what I was eating, there were very few vegetables and a lot of fried food and sweet drinks.\n\nSo now, on Sunday evenings, I spend about an hour cooking a big pot of brown rice, some vegetables and usually fish or tofu, and I divide it into boxes for the week. It's nothing special, but it's balanced, and I know exactly what's in it.\n\nTo be honest, it wasn't easy at the beginning. At lunchtime everyone around me was opening delicious-looking delivery boxes, so there was a lot of temptation. A couple of times I gave up and ordered something. But after a month or so, it became a routine, and now I actually prefer my own food.\n\nIt's changed my life in a few small ways. I have much more energy in the afternoons, I've lost most of the weight, and I save quite a lot of money. And as a bonus, I've learned a few traditional dishes from my mum, because I kept phoning her for recipes.",
    },
    part3: [
      "Why do you think more young people eat fast food than in the past?",
      "Whose responsibility is it to make sure people eat healthily: individuals, families or the government?",
      "Should schools teach children how to cook? Why or why not?",
      "How might people's diets change in the next twenty years?",
    ],
    phrases: [
      "I'm a big fan of …, especially …",
      "Mostly at home, because …",
      "Not really. I used to …, but these days …",
      "It depends on how busy I am.",
      "To be honest, I eat a bit too much …",
      "I'd say my diet is fairly healthy, apart from …",
      "There were very few … and a lot of …",
      "It's changed my life in a few small ways.",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 2 · Problem and solution",
        task: 2,
        prompt:
          "Many young adults in cities now rely on fast food and sweet drinks, and fewer of them take regular exercise. What problems does this cause? What can be done to solve these problems? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "260–290 words",
        plan: [
          { role: "Intro", idea: "Paraphrase the situation; say the essay will cover problems for individuals and society, and solutions", develop: ["busy city lives → fast food, sweet drinks, little exercise"] },
          { role: "Body 1", idea: "Problems", develop: ["individuals: weight gain, tiredness, illness at a younger age", "society: higher healthcare costs, lost working days"] },
          { role: "Body 2", idea: "Solutions", develop: ["employers: healthy canteens, water, short exercise breaks", "government: clear labels on sugar and salt, safe places to walk and cycle"] },
          { role: "Conclusion", idea: "Sum up and give a final view", develop: ["make the healthy choice the easy choice", "no new ideas in the conclusion"] },
        ],
        model:
          "In many cities, busy young adults increasingly depend on fast food and sugary drinks, while a smaller number of them exercise regularly. This trend causes serious problems for both individuals and society, but there are several practical ways to deal with it.\n\nThe most obvious problem is the effect on people's health. Meals that contain a large amount of salt, sugar and fat, combined with long hours of sitting, lead to weight gain and tiredness. Over time, these habits can cause illnesses such as high blood pressure and diabetes, which used to be rare among people in their twenties and thirties. Society also pays a price. When more people become ill at a younger age, hospitals face higher costs, and companies lose working days because their staff are unwell.\n\nTo solve these problems, employers and governments both have a role to play. Companies could provide healthy meals in their canteens, offer free drinking water instead of selling sweet drinks, and give staff a short break in the afternoon to walk or stretch. Such changes cost very little, and they may even save money if employees take fewer days off. Governments, meanwhile, could require clear labels that show the amount of sugar and salt in food and drinks, and they could build safe paths so that people can walk or cycle to work.\n\nIn conclusion, an unhealthy diet and a lack of exercise can damage both people's health and the wider economy. However, if employers and governments work together to make the healthy choice the easy choice, young adults are much more likely to change their habits.",
        trap: "A problem-solution question has two parts, and the examiner checks both. Many candidates write two long paragraphs about problems and one sentence about solutions. Give each part its own paragraph, and make every solution answer a problem you have described. Keep personal opinions for the conclusion.",
      },
      {
        label: "Writing Task 1 · Pie charts",
        task: 1,
        prompt:
          "The two pie charts below show how office workers in a Vietnamese city divided their spending on food and drink in 2015 and 2025 (practice data; the figures are given in the table). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Share of office workers' food and drink spending (%)",
          head: ["Category", "2015", "2025"],
          rows: [
            ["Food cooked at home", "52", "31"],
            ["Restaurants and street food", "33", "29"],
            ["Delivery apps", "3", "22"],
            ["Sweet drinks and snacks", "12", "18"],
          ],
        },
        target: "170–190 words",
        plan: [
          { role: "Intro + overview", idea: "Paraphrase; home cooking fell from over half; delivery apps grew dramatically", develop: ["no figures in the overview"] },
          { role: "Body 1", idea: "The categories that fell", develop: ["home cooking 52 → 31", "restaurants 33 → 29"] },
          { role: "Body 2", idea: "The categories that rose", develop: ["delivery apps 3 → 22, more than seven times", "drinks and snacks 12 → 18"] },
        ],
        model:
          "The pie charts illustrate how office workers in a Vietnamese city divided the money they spent on food and drink between four categories in 2015 and 2025.\n\nOverall, the share spent on food cooked at home fell considerably, while spending through delivery apps grew dramatically. Food prepared at home was the largest category in both years, but by 2025 it no longer accounted for the majority of spending.\n\nIn 2015, more than half of all spending (52%) went on food cooked at home. Ten years later, this figure had dropped to 31%. Restaurants and street food also lost some of their share, although the fall was much smaller, from 33% to 29%.\n\nBy contrast, delivery apps, which represented only 3% of spending in 2015, accounted for 22% in 2025, a more than sevenfold increase. As a result, they became the third largest category, ahead of sweet drinks and snacks. The proportion spent on sweet drinks and snacks also rose, from 12% to 18%, so that these items made up nearly a fifth of the total by the end of the period.",
      },
    ],
  },

  study: {
    grammar: [
      ["few (= almost none) + countable", "Very few of them ate a proper breakfast", "a negative idea: not many"],
      ["much in negative sentences + uncountable", "There isn't much room for greens in a delivery box", "much is most natural in negatives and questions"],
      ["fewer + countable / less + uncountable", "Meals from restaurants and food stalls also contained less fibre, because they included fewer vegetables", "correct in formal writing"],
      ["a large amount of + uncountable", "Meals that contain a large amount of salt, sugar and fat, combined with long hours of sitting, lead to weight gain and tiredness", "formal quantity phrase for Task 2"],
    ],
    vocab: [
      ["processed", "changed in a factory, often with added salt or sugar"],
      ["consume", "eat or drink (formal)"],
      ["sedentary", "involving a lot of sitting"],
      ["skip", "not have a meal you usually have"],
      ["add up", "grow little by little into a large total"],
      ["intake", "the amount you eat or drink"],
      ["balanced", "with the right mix of different foods"],
      ["cut down on", "eat or drink less of something"],
    ],
    phrases: [
      "keep a food diary",
      "a proper breakfast",
      "lack of time",
      "a sedentary lifestyle",
      "smaller portions of rice",
      "daily sugar intake",
      "a balanced meal",
      "make the healthy choice the easy choice",
    ],
    sentences: [
      "None of these habits is dramatic on its own.",
      "Telling people to eat less sugar and salt has little effect if the healthy choice is also the difficult one.",
      "Such changes cost very little, and they may even save money if employees take fewer days off.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "How [[much]] salt do you eat every day?",
        "Very [[few]] of my colleagues cook their own lunch.",
        "Home-cooked meals usually contain [[fewer]] fried dishes than restaurant meals.",
        "The [[amount]] of sugar in some drinks is surprising.",
        "Could you give me some [[advice]] about healthy snacks?",
        "I try not to [[skip]] breakfast, even when I'm late.",
        "Office workers often have a [[sedentary]] lifestyle.",
        "My doctor told me to cut [[down]] on sweet drinks.",
        "Small snacks soon add [[up]] to a lot of extra energy.",
        "The canteen now serves smaller [[portions]] of rice.",
      ],
    },
  ],

  vnTip:
    "Với Sentence completion, chép đúng từ trong bài và đếm số từ: \"NO MORE THAN TWO WORDS\" mà viết ba từ là mất điểm, dù ý đúng. Sau khi điền, đọc lại cả câu để chắc chắn câu đúng ngữ pháp (số ít hay số nhiều, có -s hay không). Đừng quên âm cuối và -s khi nói: examiner chấm cả phát âm lẫn ngữ pháp.",
};
