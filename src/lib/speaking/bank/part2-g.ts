import type { Part2Card } from "../types";

export const PART2_G: Part2Card[] = [
  {
    id: "p2-city-recommend",
    part: 2,
    topic: "places",
    title: "A city you would recommend",
    cue: "Describe a city you have visited that you would recommend to others.",
    points: ["where the city is", "when you went there", "what you did there"],
    explain: "and explain why you would recommend it.",
    thinking: [
      "Choose a city you know well enough to give three or four specific details.",
      "Organise 'what you did' by time (morning, afternoon, night) or by type (food, sights, people).",
      "Recommend it to a particular kind of person: 'If you love food…', 'For anyone who…'.",
    ],
    samples: [
      {
        approach: "Day by day → who it suits",
        notes: ["Hoi An, central Vietnam", "last summer, 3 days with family", "old town at dawn, tailor, lanterns at night", "cycling to An Bang beach", "history + beach + food; go off-season"],
        text: `The city I'd recommend to almost anyone is Hoi An, a small, historic town on the coast of central Vietnam, about forty-five minutes from Da Nang.

I went there last summer with my family for three days. On our first morning, we got up at five to walk around the old town before the tourists arrived. The streets were almost empty, and the yellow walls of the old merchant houses looked beautiful in the soft morning light. Later that day, my mum and I visited a tailor's shop and had clothes made to measure, which is something the town is famous for. They took our measurements in the afternoon, and the clothes were ready by the next evening.

The highlight, though, was the evenings. When it gets dark, thousands of silk lanterns are lit along the river, and you can buy a small paper lantern with a candle in it and float it on the water while making a wish. It sounds touristy, but it genuinely feels magical.

On our last day, we rented bicycles and rode through the rice fields to An Bang beach, which only took about twenty minutes. We spent the afternoon swimming and eating grilled squid at a beach café.

I'd recommend it because it offers an unusual mix of things in a very small area: history, the beach, and some of the best food in the country, like cao lau noodles, which you can only really find there. It's also very walkable. My only piece of advice would be to avoid the peak season, because the old town can get extremely crowded.`,
        why: {
          fc: "Clearly organised by day, with a highlight and a well-reasoned recommendation including a practical tip. Linking ('Later that day', 'The highlight, though', 'On our last day') is smooth and varied.",
          lr: "Precise and vivid: 'merchant houses', 'clothes made to measure', 'took our measurements', 'touristy', 'genuinely feels magical', 'walkable', 'peak season'.",
          gra: "Causative 'had clothes made to measure', passives ('are lit'), relative clauses, time clauses ('before the tourists arrived'), a participle clause ('while making a wish') and conditional advice. Accurate throughout.",
          pr: "To imitate: a calm, descriptive tone for the morning scene, stress on 'genUINEly feels MAGical', and clear pronunciation of place names.",
        },
        study: {
          grammar: [
            ["Causative 'have something made'", "had clothes made to measure", "Says a service was done for you."],
            ["Present passive for a regular event", "thousands of silk lanterns are lit along the river", "Describes what happens every evening."],
            ["'My only piece of advice would be to …'", "My only piece of advice would be to avoid the peak season", "A polite way to give a tip."],
          ],
          vocab: [
            ["historic", "important in history"],
            ["merchant", "a person who buys and sells goods"],
            ["touristy", "full of things made for tourists"],
            ["walkable", "easy to explore on foot"],
            ["peak season", "the busiest time of year for tourism"],
          ],
          phrases: ["in the soft morning light", "clothes made to measure", "took our measurements", "genuinely feels magical", "an unusual mix of things"],
          idioms: [["making a wish", "silently hoping for something"]],
          sentences: ["It sounds touristy, but it genuinely feels magical."],
        },
      },
      {
        approach: "A surprising city abroad",
        notes: ["Singapore, 2024, student exchange week", "expected boring, rich city", "hawker centres, gardens, neighbourhoods", "clean, safe, multicultural", "good first trip abroad"],
        text: `I'd like to recommend Singapore, which I visited for a week in 2024 as part of a student exchange programme.

To be honest, before I went, I expected it to be a bit boring: a rich, clean city full of shopping malls and office towers. But it turned out to be far more interesting than I'd imagined.

Our university hosts took us to places tourists don't always see. One evening we went to a hawker centre, which is a big open-air food court with dozens of small stalls. You could have Chinese, Malay and Indian food at the same table for just a few dollars, and the quality was amazing. Another day we explored different neighbourhoods. In Little India, the streets were full of flower garlands and spice shops, while in Chinatown, there were traditional medicine shops next to trendy cafés. It felt like visiting three countries in one afternoon.

Of course, we also saw the famous Gardens by the Bay. The giant metal "trees" covered in plants light up at night with a music show, and I was surprised how emotional it made me feel.

I'd recommend Singapore especially for people travelling abroad for the first time. It's extremely safe, public transport is cheap and easy to use, and almost everyone speaks English, so it's a great place to practise. It's also a fascinating example of how people from very different cultures can live side by side. The one downside is that it's expensive, but if you eat at hawker centres and use the metro, you can keep costs down.`,
        why: {
          fc: "A clear structure: expectations, surprising discoveries, a famous sight, and a targeted recommendation with a downside and solution. Excellent use of contrast ('But it turned out', 'while', 'The one downside').",
          lr: "Wide and precise vocabulary: 'student exchange programme', 'hawker centre', 'open-air food court', 'flower garlands', 'live side by side', 'keep costs down'.",
          gra: "Comparatives ('far more interesting than I'd imagined'), past perfect, relative clauses, participle phrase ('covered in plants'), 'how emotional it made me feel', and first conditional. All accurate.",
          pr: "To imitate: rising surprise in 'far more interesting than I'd imagined', clear chunking in lists, and natural linking in 'side_by_side'.",
        },
        study: {
          grammar: [
            ["'turned out to be' + comparative", "it turned out to be far more interesting than I'd imagined", "Shows reality was different from expectations."],
            ["Participle phrase after a noun", "The giant metal \"trees\" covered in plants light up at night", "Describes something in a compact way."],
            ["'how' + adjective + clause", "I was surprised how emotional it made me feel", "Emphasises a feeling."],
          ],
          vocab: [
            ["exchange programme", "a programme where students visit another country to study"],
            ["food court", "an area with many food stalls and shared tables"],
            ["garlands", "circles or chains of flowers"],
            ["downside", "a disadvantage"],
            ["fascinating", "very interesting"],
          ],
          phrases: ["far more interesting than I'd imagined", "a big open-air food court", "live side by side", "keep costs down", "travelling abroad for the first time"],
          idioms: [["three countries in one afternoon", "a lively way to say there was great variety"]],
          sentences: ["It felt like visiting three countries in one afternoon."],
        },
      },
    ],
    language: ["clothes made to measure", "genuinely feels magical", "an unusual mix of", "far more interesting than I'd imagined", "live side by side", "keep costs down"],
    part3: [
      {
        q: "What makes a city attractive to tourists?",
        tip: "Give several factors and the most important one.",
        ideas: ["culture and history", "food", "safety and transport"],
        sample: "A strong identity is probably the key. Tourists want to experience something they can't find at home, whether that's historic architecture, unique food or local festivals. Practical things matter too: if a city is safe, clean and easy to get around, visitors will recommend it. Word of mouth has become even more important with social media, because one beautiful video of a city's street food can attract thousands of visitors who might never have heard of the place before.",
        sample2: "I think atmosphere matters more than famous sights. People remember how a place made them feel: friendly locals, lively street life, interesting neighbourhoods to wander around. A city can have great monuments but still feel cold and unwelcoming.",
        why: "Both answers identify factors and prioritise them, with the second offering a more original perspective. Phrases like 'a strong identity', 'easy to get around', 'wander around' and 'cold and unwelcoming' show precise vocabulary and clear reasoning.",
      },
      {
        q: "Can tourism cause problems for cities?",
        tip: "Give problems and an example.",
        ideas: ["overcrowding", "rising prices", "loss of local character"],
        sample: "Definitely. Popular places can become overcrowded, which spoils the experience for both visitors and residents. Rents also tend to rise as houses are turned into hotels, so local families get pushed out. In Hoi An, for example, many old houses in the centre are now shops rather than homes. Seasonal tourism can be a problem as well, because many local jobs exist only for a few busy months, leaving workers with little income for the rest of the year.",
        sample2: "Yes, especially when tourism grows too quickly. Local culture can become a performance for visitors rather than something people actually live. There's also pressure on water, rubbish collection and transport, which the city has to pay for.",
        why: "The answers identify several problems with causes and examples. Passive forms ('are turned into hotels', 'get pushed out') and abstract phrases like 'a performance for visitors rather than something people actually live' show Band 9 range.",
      },
      {
        q: "How can cities manage large numbers of tourists?",
        tip: "Suggest solutions and explain why they work.",
        ideas: ["tourist taxes", "limit numbers", "promote other areas"],
        sample: "One option is a small tourist tax, which can pay for cleaning and conservation. Cities can also limit the number of visitors at the most popular sites by selling timed tickets. Promoting less famous areas helps spread tourists out, so the pressure isn't all on one street. Some cities in Europe, such as Venice, have already introduced day-trip fees, and although it's too early to say how well these work, I think the idea that visitors contribute to the costs is fair.",
        sample2: "Good planning is essential. Some cities have restricted large tour buses in the historic centre and created pedestrian zones. Others encourage visitors to come in the low season with cheaper prices. The aim should be to keep the benefits of tourism without destroying what made the place special.",
        why: "Both answers give multiple practical solutions and explain their purpose. Vocabulary such as 'conservation', 'timed tickets', 'spread tourists out', 'pedestrian zones' and the clear statement of the aim show sophisticated, coherent language.",
      },
      {
        q: "Do you think it's better to travel independently or on a tour?",
        tip: "Compare both and give a view.",
        ideas: ["independent: freedom, cheaper", "tour: easy, safe, guide", "depends on place"],
        sample: "Personally, I prefer travelling independently, because I can change plans whenever I like and spend more time in places I enjoy. But tours make sense in places where the language is difficult or transport is complicated, and a good guide can explain things you'd never discover alone. For a first visit to a very different country, I'd probably take a short tour to get my bearings, and then explore on my own once I felt more confident.",
        sample2: "A mixture works best for me. I like to arrange transport and accommodation myself, but join short local tours for specific things, like a cooking class or a trek with a guide. That way you get freedom and expert knowledge.",
        why: "The answers compare both options with conditions and a clear preference. Phrases like 'make sense in places where', 'things you'd never discover alone' and 'That way you get freedom and expert knowledge' show natural, precise reasoning.",
      },
    ],
    part3Study: {
      grammar: [
        ["Passive with 'get': 'get pushed out'", "so local families get pushed out", "Describes something negative happening to people."],
        ["'whether that's … or …'", "whether that's historic architecture, unique food or local festivals", "Lists examples of one idea."],
        ["'without' + gerund", "keep the benefits of tourism without destroying what made the place special", "Shows a balance between two aims."],
      ],
      vocab: [
        ["overcrowded", "with too many people"],
        ["residents", "people who live in a place"],
        ["conservation", "protecting old buildings or nature"],
        ["pedestrian zones", "areas for walking only"],
        ["unwelcoming", "not friendly to visitors"],
      ],
      phrases: ["a strong identity", "easy to get around", "spread tourists out", "timed tickets", "expert knowledge"],
      idioms: [["wander around", "walk slowly without a fixed plan"]],
      sentences: ["The aim should be to keep the benefits of tourism without destroying what made the place special."],
    },
  },
  {
    id: "p2-favourite-cafe",
    part: 2,
    topic: "places",
    title: "A café or restaurant you like",
    cue: "Describe a café or restaurant you like to go to.",
    points: ["where it is", "what it looks like", "what you usually eat or drink there"],
    explain: "and explain why you like going there.",
    thinking: [
      "Use your senses: what you see, hear, smell and taste. It makes the description vivid.",
      "Mention the owner or staff; a person makes the place real.",
      "Your reasons can be practical (price, location) and emotional (memories, atmosphere).",
    ],
    samples: [
      {
        approach: "Senses → routine → why",
        notes: ["tiny café in an alley, Old Quarter", "third floor, old apartment, plants, wooden stools", "egg coffee, view of rooftops", "owner remembers my order", "quiet, cheap, my thinking place"],
        text: `I'd like to talk about a tiny café hidden in an alley in Hanoi's Old Quarter. You could walk past the entrance a hundred times without noticing it, because it's just a narrow doorway between two shops.

To get there, you climb a steep, dark staircase to the third floor of an old apartment building. Then suddenly you step into a small, bright room full of plants, with old wooden furniture and black-and-white photos of Hanoi on the walls. There's a little balcony with three tables, and from there you can see a sea of rooftops and the tops of trees.

I almost always order the same thing, which is egg coffee. If you haven't tried it, it's strong coffee with a thick, sweet layer of whipped egg yolk on top, a bit like a dessert. It sounds strange, but it's delicious, especially on a cold winter afternoon.

I go there about once a week, usually on my own with a book or my laptop. The owner is a quiet man in his sixties who plays old Vietnamese songs from the seventies, and these days he starts making my coffee as soon as I walk in. That small gesture makes me feel like a regular, which I really like.

The main reason I love it is the atmosphere. Hanoi is a loud, busy city, and this café feels like a hidden escape from all that. Time seems to slow down there. It's also cheap and never crowded, so I can stay for two hours without feeling guilty. Whenever I need to think something through, like a difficult decision, that's where I go.`,
        why: {
          fc: "Moves logically from location to appearance, order, routine and reasons. Strong use of sensory description and a personal ending; very fluent and cohesive.",
          lr: "Vivid, precise vocabulary: 'hidden in an alley', 'steep, dark staircase', 'a sea of rooftops', 'whipped egg yolk', 'a regular', 'a hidden escape', 'think something through'.",
          gra: "Range and accuracy: 'without noticing it', conditionals ('If you haven't tried it'), relative clauses, 'as soon as', 'feel like a regular', gerund after preposition ('without feeling guilty').",
          pr: "To imitate: a slower pace and lower volume when describing the calm atmosphere, and stress on 'SUDdenly you step into'.",
        },
        study: {
          grammar: [
            ["'could … without' + gerund", "You could walk past the entrance a hundred times without noticing it", "Emphasises how hidden something is."],
            ["'as soon as' for immediate sequence", "he starts making my coffee as soon as I walk in", "One action happens straight after another."],
            ["'Whenever I need to …, that's where I go'", "Whenever I need to think something through, like a difficult decision, that's where I go", "A strong way to end a description."],
          ],
          vocab: [
            ["alley", "a narrow street"],
            ["steep", "rising sharply"],
            ["whipped", "beaten until light and thick"],
            ["gesture", "a small action that shows a feeling"],
            ["regular", "a customer who comes often"],
          ],
          phrases: ["hidden in an alley", "a sea of rooftops", "feel like a regular", "a hidden escape from all that", "without feeling guilty"],
          idioms: [
            ["think something through", "consider something carefully"],
            ["Time seems to slow down there", "the place feels calm and relaxed"],
          ],
          sentences: ["Hanoi is a loud, busy city, and this café feels like a hidden escape from all that."],
        },
      },
      {
        approach: "A family restaurant with history",
        notes: ["small bun cha restaurant near my old school", "plastic stools, smoke, open grill", "bun cha + spring rolls", "went with dad every Saturday since age 7", "taste of childhood; owner's family"],
        text: `The place I want to talk about isn't fancy at all. It's a small bun cha restaurant near my old primary school in Hanoi, run by the same family for over thirty years.

It's basically an open shop front with low tables and blue plastic stools that spill out onto the pavement. At the entrance, there's a charcoal grill where the owner's son fans the pork patties all day, so there's always smoke drifting into the street, and the smell of grilled meat reaches you before you even see the place.

Bun cha, if you don't know it, is grilled pork served in a sweet and sour broth with rice noodles and lots of fresh herbs. I always order it with crispy fried spring rolls on the side, and a glass of iced tea.

I've been going there since I was about seven. Every Saturday, my dad would pick me up from my morning class and take me there for lunch. It was our time together, just the two of us, and we'd talk about my week. Even now that I'm at university, we still try to go once a month.

The food is excellent, but what I really love is how little the place has changed. The owner's mother, who's in her eighties now, still sits by the door counting money, and she always asks about my studies. In a city where everything seems to be modernising so fast, it's comforting to have a place that stays the same. For me, it's not just a restaurant; it's the taste of my childhood.`,
        why: {
          fc: "Excellent progression from description to food, history and meaning, ending with a memorable line. Ideas are extended naturally with personal detail.",
          lr: "Rich and specific: 'open shop front', 'spill out onto the pavement', 'charcoal grill', 'pork patties', 'broth', 'on the side', 'modernising', 'the taste of my childhood'.",
          gra: "Past participle phrases ('run by the same family', 'served in a sweet and sour broth'), 'would' for past habits, present perfect continuous ('I've been going there'), and a cleft ('what I really love is…'). Fully controlled.",
          pr: "To imitate: rich descriptive stress ('SMOKE DRIFting into the street'), affectionate tone about the father, and a pause before the final phrase.",
        },
        study: {
          grammar: [
            ["Past participle phrase: 'run by'", "run by the same family for over thirty years", "A short passive description."],
            ["Present perfect continuous with 'since'", "I've been going there since I was about seven", "Shows a habit that continues to now."],
            ["Cleft 'what I really love is …'", "what I really love is how little the place has changed", "Emphasises the main reason."],
          ],
          vocab: [
            ["charcoal", "black fuel made from burned wood"],
            ["patties", "small flat pieces of minced meat"],
            ["broth", "a thin soup"],
            ["crispy", "hard and pleasant to bite"],
            ["modernising", "becoming modern"],
          ],
          phrases: ["spill out onto the pavement", "smoke drifting into the street", "on the side", "just the two of us", "the taste of my childhood"],
          idioms: [["isn't fancy at all", "fancy = expensive and elegant"]],
          sentences: ["In a city where everything seems to be modernising so fast, it's comforting to have a place that stays the same."],
        },
      },
    ],
    language: ["hidden in an alley", "a sea of rooftops", "feel like a regular", "run by the same family", "spill out onto the pavement", "the taste of my childhood"],
    part3: [
      {
        q: "Why do people like eating out?",
        tip: "Several reasons, then the main one.",
        ideas: ["convenience", "social occasion", "try new food"],
        sample: "Convenience is a big reason, especially for busy working people who don't have time to cook. But eating out is also social: it's a way to celebrate, catch up with friends or impress someone. And it lets people try dishes they could never make at home. In Vietnam, eating out is also cheap and quick compared with many countries, so for students like me, a bowl of noodles at a street stall is often easier than cooking for one person.",
        sample2: "For many people in Vietnam, eating out isn't even a special occasion, because street food is cheap and everywhere. I think people enjoy the atmosphere, the noise and the chance to watch city life while they eat. It's a kind of entertainment as well as a meal.",
        why: "Both answers give several developed reasons, with the second adding cultural insight. Phrases like 'catch up with friends', 'a way to celebrate' and 'a kind of entertainment as well as a meal' show natural, precise vocabulary.",
      },
      {
        q: "How have eating habits changed in your country?",
        tip: "Compare past and present with reasons.",
        ideas: ["more fast food", "delivery apps", "health awareness"],
        sample: "Quite dramatically. A generation ago, most families cooked every meal at home. Now, with both parents working long hours, food delivery apps are extremely popular, and fast food chains are common in cities. At the same time, there's growing awareness of healthy eating among young people. I think this mix is quite typical of a country that's developing fast: people want convenience, but more and more of them are also starting to worry about what that convenience is doing to their health.",
        sample2: "One big change is that people eat more meat and sugar than before, because they can afford it. My grandparents' meals were mostly rice and vegetables. That's led to more health problems like obesity and diabetes, which were rare in the past.",
        why: "The answers compare the past and present with causes and consequences. Accurate tense contrasts and vocabulary such as 'growing awareness', 'obesity' and 'diabetes' show a wide, precise range.",
      },
      {
        q: "Should restaurants show the calories of their dishes?",
        tip: "Give a view with benefits and a drawback.",
        ideas: ["helps healthy choices", "cost for small restaurants", "can cause anxiety"],
        sample: "For big chains, I think yes. Many people have no idea how many calories are in a drink or a burger, and seeing the number can help them make healthier choices. It would be harder for small family restaurants, though, because the recipes change and testing costs money. I'd also say information alone isn't enough. Displaying calories works best together with education, so that people understand what the numbers mean for a normal day's diet.",
        sample2: "It's a good idea in principle, but it shouldn't become an obsession. Some people, especially teenagers, might become anxious about every calorie. Simple labels, like marking healthier options with a symbol, might be more helpful than exact numbers.",
        why: "Both answers give a clear position with conditions and an alternative suggestion. Phrases like 'in principle', 'become an obsession' and 'more helpful than exact numbers' show nuanced thinking and precise language.",
      },
      {
        q: "Do you think traditional restaurants will disappear in the future?",
        tip: "Predict and justify.",
        ideas: ["chains growing", "tourists want local food", "young people value tradition"],
        sample: "I don't think they'll disappear, but some will struggle. Rising rents in city centres make life hard for small, family-run places. However, there's also a strong demand for authentic local food, from tourists and from young people who are proud of their culture. In fact, many traditional places now use social media and delivery apps to reach new customers, so I think the ones that adapt while keeping their original recipes have a good chance of lasting.",
        sample2: "Some will, unfortunately, especially if the next generation doesn't want to take over the business. Many young people prefer office jobs to working fourteen hours a day at a grill. The ones that survive will probably be those that use social media cleverly to attract new customers.",
        why: "The answers make reasoned predictions with causes and conditions. Vocabulary such as 'family-run', 'authentic', 'take over the business' and the conditional structure show Band 9 flexibility and coherence.",
      },
    ],
    part3Study: {
      grammar: [
        ["'as well as' to add a second role", "It's a kind of entertainment as well as a meal.", "Adds information elegantly."],
        ["'That's led to' + result", "That's led to more health problems like obesity and diabetes", "Explains a consequence."],
        ["'The ones that … will probably be those that …'", "The ones that survive will probably be those that use social media cleverly", "Makes a precise prediction about a group."],
      ],
      vocab: [
        ["convenience", "being easy and saving time"],
        ["awareness", "knowledge or understanding"],
        ["obesity", "being very overweight"],
        ["authentic", "real; traditional"],
        ["obsession", "something you think about too much"],
      ],
      phrases: ["catch up with friends", "growing awareness of healthy eating", "make healthier choices", "in principle", "family-run places"],
      idioms: [["take over the business", "take over = become responsible for something"]],
      sentences: ["It's a kind of entertainment as well as a meal."],
    },
  },
  {
    id: "p2-late",
    part: 2,
    topic: "experiences",
    title: "A time you were late",
    cue: "Describe a time when you were late for something important.",
    points: ["what the event was", "why you were late", "what happened when you arrived"],
    explain: "and explain how you felt about it.",
    thinking: [
      "Build tension: what was at stake, then the chain of problems that made you late.",
      "Use past continuous for the background ('I was sitting in traffic…') and past perfect for earlier events.",
      "End with feelings and a lesson; a funny ending works well too.",
    ],
    samples: [
      {
        approach: "Chain of problems → arrival → lesson",
        notes: ["IELTS speaking test, last year", "alarm didn't go off; rain; flat tyre", "arrived 15 min late, out of breath", "kind staff, rescheduled to afternoon", "now: always leave early, backup plan"],
        text: `I'd like to talk about the morning I was late for my IELTS speaking test last year, which was probably the most stressful morning of my life.

The test was at eight thirty, and I'd planned everything carefully. Unfortunately, my phone had died during the night, so my alarm never went off. I woke up at seven forty, threw on my clothes and rushed out without breakfast.

Then, of course, it started pouring with rain. I was riding my motorbike through flooded streets when I felt the back wheel go soft. I'd got a flat tyre. I had to push the bike to a repair stall, and while the man was fixing it, I sat there watching the minutes tick by and feeling completely sick.

I finally arrived at the test centre at eight forty-five, soaking wet and out of breath. I was sure they'd tell me I'd missed my chance. Luckily, the staff were very understanding. They explained that they couldn't let me in for my original slot, but they could move me to an afternoon session because someone had cancelled. I spent the morning in a café drying off and calming down.

In the end, the test went better than I'd expected, maybe because the stress had already worn off. But I felt incredibly embarrassed and also quite lucky, because the outcome could have been very different. Since then, I've become slightly obsessive about time. For anything important, I set two alarms, check the weather and leave at least half an hour earlier than I need to. It was a hard lesson, but a useful one.`,
        why: {
          fc: "Builds tension with a clear chain of events, a relieving turn and a lesson. Sequencing is natural ('Then, of course', 'while', 'finally', 'In the end', 'Since then'), and the delivery stays fluent throughout.",
          lr: "Idiomatic and precise: 'my phone had died', 'threw on my clothes', 'pouring with rain', 'a flat tyre', 'watching the minutes tick by', 'out of breath', 'worn off', 'a hard lesson'.",
          gra: "Excellent tense control: past perfect ('had died', 'I'd planned'), past continuous for background, perception verb + bare infinitive ('felt the back wheel go soft'), modal perfect ('could have been'), present perfect for change.",
          pr: "To imitate: faster speech as the panic builds, a relieved tone at 'Luckily', and stress on 'COMpletely sick' and 'TWO alarms'.",
        },
        study: {
          grammar: [
            ["Verb of perception + object + bare infinitive", "I felt the back wheel go soft", "Describes a complete action you noticed."],
            ["Modal perfect 'could have been'", "the outcome could have been very different", "Talks about a possible past result that didn't happen."],
            ["'earlier than I need to'", "leave at least half an hour earlier than I need to", "Compares with what is necessary."],
          ],
          vocab: [
            ["rushed", "moved very quickly"],
            ["soaking wet", "extremely wet"],
            ["slot", "a fixed time for something"],
            ["embarrassed", "feeling ashamed or silly"],
            ["obsessive", "thinking about something too much"],
          ],
          phrases: ["threw on my clothes", "pouring with rain", "a flat tyre", "out of breath", "a hard lesson, but a useful one"],
          idioms: [
            ["watching the minutes tick by", "noticing time pass slowly while you wait anxiously"],
            ["the stress had already worn off", "wear off = gradually disappear"],
          ],
          sentences: ["It was a hard lesson, but a useful one."],
        },
      },
      {
        approach: "Late for a friend's wedding (light-hearted)",
        notes: ["best friend's wedding, countryside", "wrong address on map app", "1 hour away, other village, same name", "arrived during speeches, everyone turned", "she laughed; story told every year"],
        text: `The time I was late for something important was my best friend's wedding, about two years ago, and although it was embarrassing, it's now become a bit of a joke between us.

The wedding was in her hometown, a village in Thai Binh province, about two and a half hours from Hanoi. I set off in plenty of time with two other friends, and we were relying on a map app to find the venue. Everything seemed fine until we arrived at a village where there was clearly no wedding going on. It turned out that there were two villages with almost exactly the same name, and the app had taken us to the wrong one, nearly an hour away from the right place.

We drove as fast as we safely could, trying to call the bride's family, but nobody answered, presumably because they were busy with the ceremony. By the time we finally found the right house, the formal part was over and the speeches had already started. As we walked in, the music stopped for a moment and about two hundred people turned round to look at us. I wanted the ground to swallow me up.

I felt terrible, because I'd promised to help her get ready that morning. But when she saw us, she burst out laughing and called out, "I knew you'd get lost!" Her uncle gave us seats right at the front, which made it even more embarrassing.

Looking back, I can laugh about it. She tells the story at every reunion, and it's become part of our friendship. But I learned to always double-check addresses with a real person, not just trust technology.`,
        why: {
          fc: "A humorous, well-structured story with background, the problem, the embarrassing arrival and a light-hearted conclusion. Natural use of discourse markers and good pacing.",
          lr: "Natural, idiomatic language: 'in plenty of time', 'relying on', 'presumably', 'I wanted the ground to swallow me up', 'burst out laughing', 'double-check'.",
          gra: "A range of complex structures: past perfect ('had taken us', 'had already started'), 'as fast as we safely could', participle clause ('trying to call'), 'By the time…', reported speech in direct form.",
          pr: "To imitate: comic timing (a pause before 'turned round to look at us'), lively intonation in the quote, and a relaxed tone in the conclusion.",
        },
        study: {
          grammar: [
            ["'By the time' + past simple + past perfect", "By the time we finally found the right house, the formal part was over and the speeches had already started", "Shows what had happened before you arrived."],
            ["'as … as we safely could'", "We drove as fast as we safely could", "Shows the maximum possible within limits."],
            ["Participle clause of accompanying action", "trying to call the bride's family", "Shows two actions at the same time."],
          ],
          vocab: [
            ["venue", "the place where an event happens"],
            ["presumably", "probably; used when you guess"],
            ["ceremony", "a formal event"],
            ["reunion", "a meeting of old friends"],
            ["double-check", "check again to be sure"],
          ],
          phrases: ["in plenty of time", "relying on a map app", "the formal part was over", "burst out laughing", "part of our friendship"],
          idioms: [
            ["I wanted the ground to swallow me up", "I felt extremely embarrassed"],
            ["a bit of a joke between us", "something we laugh about together"],
          ],
          sentences: ["I wanted the ground to swallow me up."],
        },
      },
    ],
    language: ["threw on my clothes", "out of breath", "watching the minutes tick by", "in plenty of time", "I wanted the ground to swallow me up", "burst out laughing"],
    part3: [
      {
        q: "Is punctuality important in your culture?",
        tip: "Describe attitudes and give examples by situation.",
        ideas: ["work and exams: yes", "social events: relaxed", "changing"],
        sample: "It depends on the situation. For work, exams and official appointments, people are expected to be on time. But for social events like parties or weddings, being fifteen or twenty minutes late is quite normal, and nobody would be offended. Personally, I try to be on time whatever the occasion, because I think keeping someone waiting suggests that your time is more valuable than theirs.",
        sample2: "It's becoming more important, especially in international companies, where meetings start exactly on time. Traditionally, Vietnamese people have had a fairly flexible attitude to time, partly because traffic is so unpredictable that it's hard to be precise.",
        why: "Both answers distinguish between situations and explain attitudes with reasons. Passive forms ('are expected to be on time'), the present perfect and phrases like 'a fairly flexible attitude to time' show precision and range.",
      },
      {
        q: "Why are some people always late?",
        tip: "Give two or three causes.",
        ideas: ["poor planning", "underestimate time", "personality"],
        sample: "Often it's because they're too optimistic about how long things take. They think a journey takes twenty minutes because it did once at midnight. Others try to fit too many things in and don't leave any buffer for problems. Personally, I used to be like that, and what helped me was planning to arrive ten minutes early. It sounds simple, but it removed most of the stress from my mornings.",
        sample2: "I think for some people it's a habit that started young and was never corrected. They know others will wait for them, so there's no real consequence. There may also be a psychological side: some people simply find it hard to stop one activity and start another.",
        why: "The answers identify several causes and explain them with examples, showing analytical depth. Words like 'buffer', 'consequence' and 'psychological side' and the clear causal reasoning reflect Band 9 language.",
      },
      {
        q: "How should employers deal with staff who are often late?",
        tip: "Suggest a fair approach.",
        ideas: ["talk first, find the reason", "flexible hours", "clear rules"],
        sample: "I think the first step should be a private conversation to find out the reason. There might be a genuine problem, like caring for a family member. If it's just carelessness, then clear rules and consequences are fair, because lateness affects the whole team. Some companies have also found that flexible hours reduce the problem a lot, because if people can start between eight and ten, being late simply stops being an issue for many of them.",
        sample2: "Where possible, employers could offer flexible start times. If someone does better work starting at nine thirty, it may not matter. But for jobs where timing is essential, like teaching or healthcare, strict rules are necessary.",
        why: "Both answers propose fair, conditional approaches and justify them. Phrases such as 'a genuine problem', 'clear rules and consequences', 'flexible start times' and 'Where possible' show sophisticated, accurate language.",
      },
      {
        q: "Has technology made people more or less punctual?",
        tip: "Discuss both sides and conclude.",
        ideas: ["maps, reminders", "texting 'running late'", "distractions"],
        sample: "In some ways more punctual: we have reminders, live traffic updates and maps that tell us exactly when to leave. But technology has also made lateness more acceptable, because people just send a quick message saying they're running ten minutes late. So on balance I'd say technology has made people better at managing their time, but it has also slightly changed the rules, so being a few minutes late feels less rude than it used to.",
        sample2: "I'd say less, overall. Phones are a huge distraction; people lose track of time scrolling and then rush. And because it's so easy to update plans by message, many people treat meeting times as flexible rather than fixed.",
        why: "The answers consider both sides and reach a conclusion, with clear examples. Phrases like 'live traffic updates', 'more acceptable', 'running ten minutes late' and 'flexible rather than fixed' show nuanced, precise vocabulary.",
      },
    ],
    part3Study: {
      grammar: [
        ["Passive 'are expected to'", "people are expected to be on time", "Describes social rules."],
        ["'too optimistic about how long …'", "they're too optimistic about how long things take", "Explains a common mistake."],
        ["'treat X as Y'", "many people treat meeting times as flexible rather than fixed", "Says how people see something."],
      ],
      vocab: [
        ["offended", "upset by something someone did"],
        ["unpredictable", "impossible to know in advance"],
        ["buffer", "extra time in case of problems"],
        ["consequence", "a result, often bad"],
        ["carelessness", "not paying enough attention"],
      ],
      phrases: ["a fairly flexible attitude to time", "fit too many things in", "a genuine problem", "flexible start times", "live traffic updates"],
      idioms: [
        ["running ten minutes late", "be running late = be later than planned"],
        ["lose track of time", "forget how much time has passed"],
      ],
      sentences: ["They think a journey takes twenty minutes because it did once at midnight."],
    },
  },
];
