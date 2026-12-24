import type { Part2Card } from "../types";

/** Part 2 cards added 24 Dec 2026 for mocks 51+ (original, Academic IELTS style). */
export const PART2_N: Part2Card[] = [
  {
    id: "p2-long-wait",
    part: 2,
    topic: "experiences",
    title: "A time you waited a long time",
    cue: "Describe a time when you had to wait a long time for something.",
    points: ["what you were waiting for", "where you were", "how long you waited"],
    explain: "and explain how you felt while you were waiting.",
    thinking: [
      "Pick a wait with a clear ending: exam results, a delayed flight, a visa, a parcel.",
      "Describe the place and what you did to pass the time.",
      "Feelings can change: bored, worried, then relieved or happy.",
    ],
    samples: [
      {
        approach: "The situation → the long wait → how my feelings changed",
        notes: ["my university entrance results", "at home, checking the website", "about three weeks", "couldn't sleep, kept refreshing", "relief, and a lesson about worry"],
        text: `I'd like to talk about the three weeks I spent waiting for my university entrance exam results, which felt like the longest three weeks of my life.

I'd taken the national exam in early July, and the results were supposed to be published online on a particular date. In the meantime, I was at home in my small town with nothing to do. All my friends were in the same situation, so we kept messaging each other, comparing answers and trying to guess our scores, which in hindsight only made things worse.

The waiting itself was strange. Some days I felt quite calm and helped my parents in their shop. On other days I was convinced I'd failed the maths paper, and I couldn't sleep at all. My mother tried to distract me by taking me to visit relatives, but every conversation seemed to end with someone asking, "So, when do the results come out?"

On the night before the results were released, the website crashed because millions of students were trying to log in at the same time. I must have refreshed the page a hundred times. Finally, at about two in the morning, it loaded, and I saw that I'd got a much better score than I'd expected, high enough for the university I wanted.

I remember the feeling of relief more than anything else. Looking back, I realise I wasted a lot of energy worrying about something I couldn't change. These days, when I'm waiting for an important result, I try to keep busy and remind myself that worrying won't change the outcome.`,
        why: {
          fc: "A clear sequence from background to the long wait to the ending and a reflection. Time markers ('In the meantime', 'On the night before', 'Finally', 'Looking back') keep it easy to follow.",
          lr: "Precise, natural vocabulary: 'in hindsight', 'convinced', 'distract me', 'crashed', 'refreshed the page', 'relief', 'keep busy', 'the outcome'.",
          gra: "Accurate past perfect ('I'd taken', 'than I'd expected'), modal perfect ('must have refreshed'), passive ('were supposed to be published', 'were released') and a mix of simple and complex sentences.",
          pr: "To imitate: rising tension in the middle, a clear pause before the result, and stress on 'relief' and 'more than anything else'.",
        },
        study: {
          grammar: [
            ["Past perfect for an earlier past", "I'd taken the national exam in early July", "Shows that one past action came before another."],
            ["Modal perfect for a guess about the past", "I must have refreshed the page a hundred times", "A strong guess, often used for exaggeration."],
            ["Passive with 'supposed to'", "the results were supposed to be published online", "What was planned or expected to happen."],
          ],
          vocab: [
            ["entrance exam", "a test you take to get into a school or university"],
            ["convinced", "completely sure"],
            ["distract", "take someone's attention away from something"],
            ["crashed", "stopped working suddenly (of a computer or website)"],
            ["relief", "the happy feeling when a worry ends"],
          ],
          phrases: ["In the meantime", "only made things worse", "more than anything else", "keep busy"],
          idioms: [["in hindsight", "when you think about the past with what you know now"]],
          sentences: ["worrying won't change the outcome"],
        },
      },
      {
        approach: "A delayed journey, told as a short story",
        notes: ["flight home for Tet", "Tan Son Nhat airport", "nine hours, fog in Hanoi", "boredom, then making friends", "frustrated, then grateful"],
        text: `The time I'm going to describe happened two years ago, when I was flying home from Ho Chi Minh City to Hanoi for the Lunar New Year holiday.

My flight was due to leave at seven in the morning, so I got to the airport at five, feeling excited because I hadn't seen my family for six months. Then an announcement said the flight was delayed because of thick fog in Hanoi. At first it was only an hour, then three hours, and in the end we waited for nearly nine hours.

The airport was packed, because it was the busiest travel week of the year. Every seat was taken, so I spent most of the day sitting on the floor next to my suitcase. My phone battery died around lunchtime, and the queue for the charging station was enormous.

To be honest, for the first few hours I felt really frustrated. I kept thinking about the family dinner I was going to miss. But something unexpected happened. An elderly couple sitting near me offered me some sticky rice cake, and we started chatting. It turned out they were from a village close to my grandparents' home, and they told me funny stories about the area in the past. Later, a group of students joined us and we played cards.

When we finally took off in the late afternoon, I was tired, but I wasn't angry any more. I actually felt quite grateful, because a boring delay had turned into a day of conversations I wouldn't have had otherwise. It taught me that the way we react to a situation can matter more than the situation itself.`,
        why: {
          fc: "Told as a story with a clear turning point ('But something unexpected happened'), then a reflection. Smooth linking ('At first', 'then', 'in the end', 'Later', 'When we finally') with no hesitation.",
          lr: "Natural, precise vocabulary: 'was due to leave', 'packed', 'enormous', 'frustrated', 'It turned out', 'took off', 'grateful', 'otherwise'.",
          gra: "Wide range used accurately: past continuous for background, past perfect ('hadn't seen'), 'was going to miss', third-conditional meaning ('wouldn't have had otherwise'), comparative clause at the end.",
          pr: "To imitate: lively intonation for the story, a pause before the turning point, and stress on 'nine hours' and 'grateful'.",
        },
        study: {
          grammar: [
            ["'was due to' + verb", "My flight was due to leave at seven in the morning", "Says what was planned for a certain time."],
            ["'It turned out (that)'", "It turned out they were from a village close to my grandparents' home", "Introduces a surprising discovery."],
            ["Unreal past with 'otherwise'", "a day of conversations I wouldn't have had otherwise", "Says what would not have happened without the situation."],
          ],
          vocab: [
            ["announcement", "a public message, e.g. at an airport"],
            ["packed", "extremely crowded"],
            ["enormous", "very big"],
            ["frustrated", "annoyed because you cannot change a situation"],
            ["grateful", "thankful"],
          ],
          phrases: ["in the end", "Every seat was taken", "something unexpected happened", "took off"],
          idioms: [["turned into", "changed and became something different"]],
          sentences: ["the way we react to a situation can matter more than the situation itself"],
        },
      },
    ],
    language: ["in hindsight", "only made things worse", "keep busy", "was due to", "it turned out", "turned into"],
    part3: [
      {
        q: "What kinds of things do people usually have to wait for?",
        tip: "Give a range of examples, small and big.",
        ideas: ["queues and traffic", "official documents", "results and replies"],
        sample: "In daily life, people wait in queues, in traffic and for public transport. On a bigger scale, they wait for things like visas, medical appointments or the results of job applications. Those longer waits are usually harder, because something important depends on the outcome. Personally, I find the longest waits are for exam results, because there's nothing you can do at that point except hope, and it's hard to focus on anything else until they arrive.",
        sample2: "Online shopping has added a new kind of waiting: watching a parcel move slowly across a map. And people increasingly wait for replies to messages, which can be surprisingly stressful when the reply matters to them.",
        why: "Both answers organise examples from small to big and explain why some waits are harder. 'On a bigger scale', 'depends on the outcome', 'a new kind of waiting' and 'surprisingly stressful' show precise, flexible language.",
      },
      {
        q: "Why do some people find waiting so difficult?",
        tip: "Give reasons connected to feelings and modern life.",
        ideas: ["lack of control", "used to speed", "uncertainty"],
        sample: "I think the main reason is the feeling of having no control. When you're stuck in a queue, there's nothing you can do to make it go faster, and that sense of helplessness is frustrating. Uncertainty makes it worse: waiting is easier when you know exactly how long it will take. Personality matters too. Some people are naturally calmer, while others feel that every minute should be used productively, so for them waiting feels like time stolen from something more important.",
        sample2: "I think modern technology has changed our expectations. We're used to getting information and services almost instantly, so any delay now feels longer than it really is. People who grew up before smartphones often seem more relaxed about waiting.",
        why: "The answers give two developed reasons and a comparison between generations. 'Sense of helplessness', 'Uncertainty makes it worse', 'changed our expectations' and 'feels longer than it really is' are sophisticated and accurate.",
      },
      {
        q: "How can businesses make waiting less unpleasant for customers?",
        tip: "Suggest practical ideas with examples.",
        ideas: ["show waiting times", "comfortable areas", "take a number, text when ready"],
        sample: "The simplest thing is to tell people how long they'll wait. A screen showing the expected time makes people much calmer. Many banks and hospitals now give you a number and send a text when it's your turn, so you can sit down or even go for a coffee instead of standing in line. Some businesses go further and make the wait part of the experience, for example by offering free tea or something to read, and customers tend to remember being looked after much more than how long they actually waited.",
        sample2: "Small comforts help a lot, like seats, water, Wi-Fi or something to read. Some restaurants give free snacks to people waiting for a table. It doesn't shorten the wait, but customers feel that the business respects their time.",
        why: "Both answers give practical suggestions with real examples and explain the effect. 'The simplest thing is', 'standing in line', 'Small comforts', 'shorten the wait' and 'respects their time' show precise, natural vocabulary.",
      },
      {
        q: "Do you think the ability to wait patiently is important for success?",
        tip: "Give an opinion, with examples from study or work.",
        ideas: ["long-term goals", "delayed rewards", "but speed matters too"],
        sample: "Yes, in many areas. Learning a language, building a career or saving money all involve working for a long time before you see the results. People who need instant rewards often give up halfway, while patient people keep going and eventually succeed. I'd add that patience doesn't mean being passive, though. Successful people wait patiently for results, but they also keep working hard during the wait rather than simply hoping things will happen.",
        sample2: "Up to a point. Patience helps with long-term goals, but in business, being too patient can mean missing an opportunity. So I'd say success needs both: the patience to keep working and the judgement to know when to act quickly.",
        why: "The answers give a clear view, and the second adds a careful qualification. 'Instant rewards', 'give up halfway', 'keep going', 'Up to a point' and 'the judgement to know when to act' show a high level of reasoning and range.",
      },
    ],
    part3Study: {
      grammar: [
        ["'there's nothing you can do to' + verb", "there's nothing you can do to make it go faster", "Says an action is impossible."],
        ["Comparative clause", "any delay now feels longer than it really is", "Compares how something seems with how it is."],
        ["'while' for contrast", "People who need instant rewards often give up halfway, while patient people keep going", "Contrasts two groups."],
      ],
      vocab: [
        ["uncertainty", "not knowing what will happen"],
        ["helplessness", "the feeling of not being able to do anything"],
        ["expectations", "what you believe will happen or should happen"],
        ["opportunity", "a chance to do something good"],
      ],
      phrases: ["On a bigger scale", "changed our expectations", "standing in line", "respects their time"],
      idioms: [["Up to a point", "partly, but not completely"]],
      sentences: ["It doesn't shorten the wait, but customers feel that the business respects their time."],
    },
  },
  {
    id: "p2-invention",
    part: 2,
    topic: "objects",
    title: "An invention that changed people's lives",
    cue: "Describe an invention that has changed the way people live.",
    points: ["what the invention is", "when it was invented or became common", "how people use it"],
    explain: "and explain why you think it is so important.",
    thinking: [
      "Choose something you can describe from real life: the washing machine, the motorbike, the mobile phone, the fridge.",
      "Compare life before and after it.",
      "Your reasons can be about time, health, work or family life.",
    ],
    samples: [
      {
        approach: "Before and after: my grandmother's life and the washing machine",
        notes: ["the washing machine", "common in Vietnam from the 2000s", "grandmother washed by hand for hours", "saves time, especially for women", "free time for study and work"],
        text: `People usually choose the internet or the smartphone for this kind of question, but I'd like to talk about something much less exciting: the washing machine.

Washing machines were invented a long time ago, but in Vietnam they only became common in ordinary homes about twenty years ago. Before that, almost everyone washed their clothes by hand. My grandmother has often told me how she used to spend two or three hours every day squatting next to a basin, scrubbing the clothes of a family of seven. In the rainy season, it was even harder, because nothing would dry properly.

Nowadays, the process couldn't be simpler. You put the clothes in, add some powder, press a button and walk away. An hour later, the job's done. In my family we use it almost every day, and newer models can even dry the clothes as well.

The reason I think it's so important is that it has quietly given people, especially women, a huge amount of time back. In the past, housework fell mostly on women, and hand washing alone took up a large part of their day. Once that time was freed up, many of them could take paid jobs, study or simply rest. My grandmother says that when my mother was young, she was able to finish school partly because she didn't have to help with the washing every afternoon.

So although it isn't a glamorous invention, I'd argue it has changed daily life more than many famous gadgets. It's a good example of how a simple machine can affect education, work and even equality.`,
        why: {
          fc: "A clear structure: an unexpected choice, life before, life now, then a developed reason and a conclusion. Linking ('Before that', 'Nowadays', 'The reason I think', 'So although') is natural.",
          lr: "Precise, topic-specific language: 'squatting next to a basin', 'scrubbing', 'freed up', 'take paid jobs', 'glamorous', 'gadgets', 'equality'.",
          gra: "Accurate, varied grammar: 'used to spend', 'couldn't be simpler', passive 'were invented', 'Once that time was freed up', concessive 'although', 'was able to'.",
          pr: "To imitate: contrastive stress on 'much less exciting', clear chunking of the list of steps, and emphasis on 'quietly' and 'huge amount of time'.",
        },
        study: {
          grammar: [
            ["'couldn't be' + comparative", "the process couldn't be simpler", "Means 'it is as simple as possible'."],
            ["'Once' + past passive", "Once that time was freed up, many of them could take paid jobs", "Shows that one thing happened after another made it possible."],
            ["'I'd argue (that)'", "I'd argue it has changed daily life more than many famous gadgets", "A polite but strong way to give an opinion."],
          ],
          vocab: [
            ["squatting", "sitting low with your knees bent"],
            ["basin", "a large bowl for washing"],
            ["scrubbing", "cleaning something hard by rubbing it"],
            ["glamorous", "exciting and attractive"],
            ["equality", "the same rights and chances for everyone"],
          ],
          phrases: ["by hand", "walk away", "a huge amount of time back", "took up a large part of their day"],
          idioms: [["fell mostly on", "was mainly the responsibility of"]],
          sentences: ["It's a good example of how a simple machine can affect education, work and even equality."],
        },
      },
      {
        approach: "A modern invention: the ride-hailing app",
        notes: ["ride-hailing apps on phones", "common in Vietnam since about 2014", "book a motorbike or car, food delivery", "safer prices, jobs for drivers", "some problems too: drivers' income"],
        text: `The invention I'd like to describe is the ride-hailing app, the kind of app you use to book a motorbike taxi, a car or even a food delivery from your phone.

These apps appeared in Vietnam around 2014, and within a few years they'd completely changed how people in the big cities get around. Before that, if you needed a motorbike taxi, you had to find a driver waiting on a street corner and argue about the price, which was quite stressful, especially for tourists or women travelling alone at night.

Using the app is very simple. You type in where you want to go, it shows you the price before you book, and you can see the driver's name, photo and number plate. During the journey, the route is tracked, so your family can check where you are. You can pay in cash or through the app.

There are a few reasons why I think it's so important. First, it has made travelling around the city safer and fairer, because there's no bargaining and every trip is recorded. Second, it has created hundreds of thousands of flexible jobs. Many students and people who've lost other work drive part-time to earn extra money. And third, it has changed the way people eat, since ordering food from almost any restaurant takes only a few taps.

Having said that, it's not all positive. Drivers often complain that the companies take too large a share of each fare, and the job can be exhausting. But overall, I think it's one of the inventions that has affected ordinary people's daily lives most in my country in the last ten years.`,
        why: {
          fc: "Well organised: what it is, before, how it works, three numbered reasons, then a balancing point ('Having said that') and a conclusion. Very easy to follow.",
          lr: "Accurate, current vocabulary: 'ride-hailing', 'get around', 'number plate', 'tracked', 'bargaining', 'flexible jobs', 'a share of each fare', 'exhausting'.",
          gra: "Range and control: past perfect ('they'd completely changed'), passive ('is tracked', 'is recorded'), relative clauses, 'too large a share', present perfect for change.",
          pr: "To imitate: clear stress on the ordinal markers 'First', 'Second', 'And third', and a slight change of tone for the balancing point.",
        },
        study: {
          grammar: [
            ["Past perfect with 'within'", "within a few years they'd completely changed how people in the big cities get around", "A change completed by a past time."],
            ["'too + adjective + a + noun'", "the companies take too large a share of each fare", "An advanced pattern for 'too much'."],
            ["'Having said that'", "Having said that, it's not all positive.", "Introduces a point that balances what you said before."],
          ],
          vocab: [
            ["ride-hailing", "booking a car or motorbike ride with an app"],
            ["number plate", "the sign on a vehicle that shows its registration number"],
            ["bargaining", "arguing about a price to make it lower"],
            ["flexible", "able to change easily, e.g. working hours"],
            ["exhausting", "making you extremely tired"],
          ],
          phrases: ["get around", "argue about the price", "earn extra money", "takes only a few taps"],
          idioms: [["it's not all positive", "there are some bad sides too"]],
          sentences: ["every trip is recorded"],
        },
      },
    ],
    language: ["by hand", "couldn't be simpler", "freed up", "get around", "having said that", "I'd argue"],
    part3: [
      {
        q: "What inventions have made the biggest difference to everyday life?",
        tip: "Name a few and say what they changed.",
        ideas: ["electricity", "the internet", "vaccines"],
        sample: "Electricity is probably the most important, because almost everything else depends on it, from lights and fridges to phones and hospitals. In the last thirty years, the internet has also transformed how we work, study and keep in touch with people. If I had to choose a smaller invention, I'd say the washing machine, because it saved huge amounts of time, mostly for women, and allowed many of them to work or study instead of doing housework all day.",
        sample2: "I'd mention medical inventions like vaccines and antibiotics. They're less visible than gadgets, but they've saved millions of lives and are a big reason why people live much longer than they did a century ago.",
        why: "Both answers name inventions and explain their impact clearly. 'Almost everything else depends on it', 'transformed', 'keep in touch', 'less visible than gadgets' and 'a big reason why' show precise vocabulary and coherent reasoning.",
      },
      {
        q: "Do you think all inventions improve people's lives?",
        tip: "Give a balanced view with examples.",
        ideas: ["some cause harm", "depends how we use them", "plastic, social media"],
        sample: "Not always. Some inventions solve one problem but create another. Plastic, for example, made products cheaper and lighter, but now it's polluting the oceans. Social media helps people stay in contact, yet it can also be addictive and spread false information. So I think the problem is often not the invention itself but how it's used, which is why it's important for governments to think about the possible risks before a new technology spreads everywhere.",
        sample2: "I think most inventions are neutral; it's how we use them that matters. A car can take someone to hospital or cause a serious accident. So the real question is whether societies make sensible rules for new technology.",
        why: "The answers give a balanced view with clear examples. 'Solve one problem but create another', 'polluting the oceans', 'addictive', 'neutral' and the cleft 'it's how we use them that matters' show a high level of range.",
      },
      {
        q: "Who should pay for research into new inventions: governments or private companies?",
        tip: "Compare the two and give your view.",
        ideas: ["companies: profitable products", "government: long-term, basic research", "both together"],
        sample: "Ideally both. Private companies are good at turning ideas into products people want to buy, because there's a profit to be made. But they rarely invest in research that might take twenty years to pay off, so governments need to fund that kind of basic science. In fact, many technologies we now take for granted, like the internet and GPS, began as government-funded projects before private companies developed them into products, which shows how well the two can work together.",
        sample2: "Governments should pay for research that benefits everyone but doesn't make money, like cures for rare diseases or cleaner energy. Otherwise, important problems could be ignored just because they aren't profitable enough, and the whole of society would lose out.",
        why: "Both answers compare the two sides and reach a reasoned view. 'Turning ideas into products', 'a profit to be made', 'take twenty years to pay off', 'fund' and 'aren't profitable enough' are precise and natural.",
      },
      {
        q: "What kind of inventions do you think we will see in the future?",
        tip: "Make one or two predictions and explain them.",
        ideas: ["clean energy", "medical technology", "smarter homes"],
        sample: "I expect big changes in energy, such as cheaper batteries that can store solar power for days. That would make a huge difference to countries with a lot of sunshine. I also think medicine will become more personal, with treatment designed for each patient's genes. Of course, it's hard to predict accurately. Twenty years ago, very few people imagined how much smartphones would change daily life, so the most important inventions of the future may be things we can't picture yet.",
        sample2: "Probably more inventions that help elderly people live independently, because populations are ageing in many countries. Things like smart sensors that call for help after a fall, or robots that remind people to take their medicine.",
        why: "The answers make reasoned predictions with specific examples. 'Store solar power', 'make a huge difference', 'designed for each patient's genes', 'live independently' and 'populations are ageing' show precise, sophisticated vocabulary.",
      },
    ],
    part3Study: {
      grammar: [
        ["Cleft sentence 'it's ... that'", "it's how we use them that matters", "Puts emphasis on one part of the sentence."],
        ["'yet' for contrast", "Social media helps people stay in contact, yet it can also be addictive", "A formal way to say 'but'."],
        ["'Otherwise' + conditional result", "Otherwise, important problems could be ignored", "Says what would happen if not."],
      ],
      vocab: [
        ["transformed", "changed completely"],
        ["antibiotics", "medicines that kill bacteria"],
        ["addictive", "making you want to do it more and more"],
        ["profitable", "making money"],
      ],
      phrases: ["keep in touch", "a profit to be made", "make a huge difference", "live independently"],
      idioms: [["pay off", "bring a good result after effort or time"]],
      sentences: ["Some inventions solve one problem but create another."],
    },
  },
  {
    id: "p2-language-speaker",
    part: 2,
    topic: "people",
    title: "Someone who speaks a foreign language well",
    cue: "Describe a person you know who speaks a foreign language well.",
    points: ["who this person is", "what language they speak", "how they learned it"],
    explain: "and explain why you think they speak it so well.",
    thinking: [
      "Choose someone you know personally: a teacher, a relative, a friend.",
      "The 'how they learned' part gives you a story.",
      "Your reasons can be practice, curiosity, living abroad or a good method.",
    ],
    samples: [
      {
        approach: "A cousin who learned Korean by herself",
        notes: ["my cousin Thu, 24", "Korean, self-taught", "K-dramas, then grammar books, language exchange", "now works as an interpreter", "curiosity, daily habit, not afraid of mistakes"],
        text: `The person I'd like to talk about is my cousin Thu, who's twenty-four and speaks Korean extremely well, even though she's never actually lived in Korea.

She first got interested in the language when she was about fifteen, through Korean dramas. At first she only picked up a few phrases from the subtitles, but she soon decided she wanted to understand the actors without reading. So she bought a grammar book, watched free lessons online and practised writing the alphabet every evening after school.

The turning point came when she found a language exchange group in Hanoi. She met Korean students who wanted to practise Vietnamese, and they'd spend an hour speaking one language and then an hour speaking the other. Within a couple of years, she could hold long conversations, and later she passed the highest level of the official Korean test. Now she works as an interpreter for a Korean company, translating in meetings between managers and engineers.

I think there are three reasons why she speaks it so well. The first is genuine curiosity. She's not learning to pass an exam; she's fascinated by the culture, the food and the way people think. The second is that she made it a daily habit rather than studying in big bursts. Even now, she listens to Korean podcasts on her way to work. And the third is that she's never been afraid of making mistakes. When she didn't know a word, she'd just describe it, and people were happy to help.

She's been a real inspiration for me with my English. Whenever I feel I'm not improving, I remember that she started with nothing but a TV series and a lot of determination.`,
        why: {
          fc: "Flows naturally from who she is to how she learned (with a turning point) to three clear reasons and a personal ending. Excellent signposting.",
          lr: "Accurate and natural: 'picked up a few phrases', 'subtitles', 'language exchange', 'hold long conversations', 'interpreter', 'genuine curiosity', 'in big bursts', 'determination'.",
          gra: "Wide, accurate range: present perfect ('she's never actually lived'), past habit with 'would', 'Within a couple of years', 'rather than' + -ing, relative clauses and 'nothing but'.",
          pr: "To imitate: clear stress on 'never actually lived', smooth rhythm through the three reasons, and warm intonation at the end.",
        },
        study: {
          grammar: [
            ["'even though' for contrast", "speaks Korean extremely well, even though she's never actually lived in Korea", "Shows a surprising contrast."],
            ["'would' for repeated past actions", "they'd spend an hour speaking one language and then an hour speaking the other", "Describes a regular past routine."],
            ["'rather than' + -ing", "she made it a daily habit rather than studying in big bursts", "Compares two ways and chooses one."],
          ],
          vocab: [
            ["subtitles", "words on the screen that translate what people say"],
            ["interpreter", "a person who translates speech from one language to another"],
            ["curiosity", "a strong wish to know or learn"],
            ["inspiration", "someone who makes you want to do better"],
            ["determination", "the quality of not giving up"],
          ],
          phrases: ["picked up a few phrases", "The turning point came when", "hold long conversations", "in big bursts"],
          idioms: [["nothing but", "only"]],
          sentences: ["She's not learning to pass an exam; she's fascinated by the culture"],
        },
      },
      {
        approach: "My old English teacher and how he learned",
        notes: ["Mr Hoang, my high-school English teacher", "English, near-native", "learned in the 1990s with a radio and old books", "BBC radio, copied sentences, spoke to tourists", "effort, listening, loves teaching"],
        text: `I'd like to describe my high-school English teacher, Mr Hoang, whose English is so natural that visitors often assume he grew up abroad. In fact, he has only been to an English-speaking country once, for a two-week course.

He learned English in the 1990s, when there was no internet in his village and very few textbooks. What he did have was an old radio. Every night, he'd listen to English news programmes and try to write down whole sentences, then compare them with a printed copy his uncle brought from the city once a month. He told us that at the beginning he could only catch one or two words in each sentence, but he kept going for years.

When he moved to Hanoi for university, he used to go down to the lake at weekends and ask foreign tourists if he could practise with them. Some of them were surprised, but most were happy to chat, and a few became long-term pen friends.

I think he speaks so well for a few reasons. Firstly, he trained his ear before anything else, so his pronunciation and intonation sound very natural. Secondly, he's incredibly hard-working and still reads in English every day, mostly novels and articles about history. And finally, he genuinely loves the language. When he explains an idiom, his eyes light up, and he usually tells a story about where it comes from.

What I admire most is that he didn't have any of the advantages my generation has. He shows that good resources help, but steady effort and real interest matter far more.`,
        why: {
          fc: "Organised as a story (how he learned) followed by numbered reasons and a final reflection. Smooth transitions ('In fact', 'When he moved', 'Firstly', 'What I admire most').",
          lr: "Precise, natural language: 'assume he grew up abroad', 'catch one or two words', 'pen friends', 'trained his ear', 'his eyes light up', 'steady effort'.",
          gra: "Accurate range: 'whose English is so natural that', emphatic 'What he did have was', past habits with 'would' and 'used to', comparatives ('far more').",
          pr: "To imitate: emphatic stress on 'did have', clear chunking of the long sentences, and a lively tone when describing his eyes lighting up.",
        },
        study: {
          grammar: [
            ["'so ... that' result clause", "whose English is so natural that visitors often assume he grew up abroad", "Shows a result of a quality."],
            ["Emphatic 'did' in a cleft", "What he did have was an old radio.", "Stresses what he had, in contrast to what he lacked."],
            ["'used to' for past habits", "he used to go down to the lake at weekends", "A regular past action that no longer happens."],
          ],
          vocab: [
            ["assume", "think something is true without proof"],
            ["intonation", "the rise and fall of the voice when speaking"],
            ["resources", "books, tools and materials that help you"],
            ["generation", "people born at about the same time"],
            ["genuinely", "truly, really"],
          ],
          phrases: ["catch one or two words", "kept going for years", "trained his ear", "matter far more"],
          idioms: [["his eyes light up", "he looks very happy and excited"]],
          sentences: ["good resources help, but steady effort and real interest matter far more"],
        },
      },
    ],
    language: ["picked up", "the turning point came when", "hold a conversation", "trained his ear", "rather than", "matter far more"],
    part3: [
      {
        q: "Why do people learn foreign languages?",
        tip: "Give a range of reasons: work, study, travel, culture.",
        ideas: ["better jobs", "study abroad", "travel and culture"],
        sample: "For most people in my country, it's mainly practical. A good level of English can lead to a better-paid job or a scholarship to study abroad. But a growing number of people learn languages for pleasure, because they love the films, music or food of another culture. Learning a language also changes how you think. Every time I learn a new expression in English, I discover a slightly different way of seeing the world, and that's become just as rewarding as the practical benefits.",
        sample2: "Some people learn because of family connections, like a parent from another country or relatives who've emigrated. And for many, travelling is a big motivation: being able to talk to local people makes a trip far more rewarding.",
        why: "Both answers give a wide range of reasons with clear examples. 'Can lead to', 'a growing number of', 'emigrated', 'a big motivation' and 'far more rewarding' show precise vocabulary and good organisation.",
      },
      {
        q: "Is it better to learn a language in a classroom or by living abroad?",
        tip: "Compare both and give your view.",
        ideas: ["classroom: structure, grammar", "abroad: real practice", "best: combine"],
        sample: "Living abroad gives you constant, real practice, so your listening and speaking usually improve very quickly. A classroom, on the other hand, gives you structure and helps you understand grammar properly. I think the best approach is to build a solid base in class first, then use the language in real life. Of course, living abroad is expensive and not possible for everyone, but nowadays people can create some of that real practice at home, through online conversation partners and by watching films without subtitles.",
        sample2: "It depends on the person. Some people live abroad for years and still speak poorly, because they spend all their time with people from their own country. So it's not the place that matters most, but how much you actually use the language.",
        why: "The answers compare the two options and reach a reasoned conclusion. 'Constant, real practice', 'on the other hand', 'build a solid base' and 'it's not the place that matters most, but' show sophisticated structure and range.",
      },
      {
        q: "Do you think children should start learning a foreign language at primary school?",
        tip: "Give your opinion and support it.",
        ideas: ["children copy sounds easily", "less shy", "need good teachers"],
        sample: "Yes, I think so. Young children are very good at copying sounds, so they often develop better pronunciation than adults. They're also less afraid of making mistakes, which makes speaking practice easier. However, it only works if the teachers are well trained and the lessons are fun. It also matters what happens when children move to secondary school. If the lessons there start from the beginning again, much of the early advantage is lost, so the different stages need to be properly connected.",
        sample2: "Starting early is useful, but it isn't magic. If children only have one short lesson a week, they won't learn much. I'd rather see fewer subjects done well than a foreign language squeezed into a timetable without enough time or good teachers.",
        why: "Both answers give a clear opinion with conditions and reasons. 'Develop better pronunciation', 'well trained', 'it isn't magic', 'I'd rather see' and 'squeezed into a timetable' show precise vocabulary and flexible grammar.",
      },
      {
        q: "Will people still need to learn languages when translation apps are so good?",
        tip: "Give a balanced, thoughtful view.",
        ideas: ["apps useful for travel", "real relationships need language", "culture and jobs"],
        sample: "For simple situations, like ordering food or asking for directions, translation apps are already good enough. But I don't think they'll replace learning, because building a real friendship or doing business involves humour, tone and trust, and those are hard to translate through a phone. Personally, I've found that speaking English myself, rather than relying on an app, gives me confidence and independence when I travel, because I'm not stuck if my battery runs out.",
        sample2: "I think so, because there's more to a language than words. Learning one teaches you how other people think and see the world. And in jobs like teaching, diplomacy or journalism, people will still expect you to speak directly, not through a machine.",
        why: "The answers give a balanced, well-argued view with examples. 'Good enough', 'humour, tone and trust', 'there's more to a language than words', 'diplomacy' and 'speak directly' show sophisticated reasoning and vocabulary.",
      },
    ],
    part3Study: {
      grammar: [
        ["'it's not ... that matters most, but ...'", "it's not the place that matters most, but how much you actually use the language", "A cleft structure to correct a common belief."],
        ["'would rather' + object + verb", "I'd rather see fewer subjects done well", "Expresses a preference."],
        ["'only ... if' condition", "it only works if the teachers are well trained", "Says the condition is necessary."],
      ],
      vocab: [
        ["scholarship", "money given to pay for someone's studies"],
        ["emigrated", "moved to live in another country"],
        ["rewarding", "giving satisfaction"],
        ["diplomacy", "the work of managing relations between countries"],
      ],
      phrases: ["a growing number of", "on the other hand", "build a solid base", "good enough"],
      idioms: [["it isn't magic", "it doesn't solve everything by itself"]],
      sentences: ["I think so, because there's more to a language than words."],
    },
  },
];
