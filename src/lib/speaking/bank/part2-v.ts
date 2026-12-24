import type { Part2Card } from "../types";

/** More Part 2 cards added 24 Dec 2026 for mocks 71+ (original, Academic IELTS style). */
export const PART2_V: Part2Card[] = [
  {
    id: "p2-polite-person",
    part: 2,
    topic: "people",
    title: "A very polite person",
    cue: "Describe a person you know who is very polite.",
    points: ["who this person is", "how you know them", "what they do that shows they are polite"],
    explain: "and explain how you feel about this person.",
    thinking: [
      "Choose someone real you see often: a neighbour, a colleague, a shop owner, a relative.",
      "Give two or three concrete examples of polite behaviour, not just 'they are kind'.",
      "Say how their politeness affects you or other people.",
    ],
    samples: [
      {
        approach: "Who and how I know them → three examples → the effect on others → my feelings",
        notes: ["Mr Tuan, the security guard in my building", "seen him every day for four years", "remembers names, holds the lift, thanks the cleaners", "calm with angry residents", "respect, try to copy him"],
        text: `The person I'd like to describe is Mr Tuan, who works as a security guard in the apartment building where I live. I've seen him almost every day for about four years now, and he's easily the most polite person I know.

What strikes me most is that he treats everyone in exactly the same way. He greets every resident by name, which is quite impressive when you consider that there are more than two hundred flats. If you're carrying shopping, he'll hold the lift door for you without being asked, and he always says goodbye with a smile, even late at night when he must be exhausted.

He's just as polite to the people who are often ignored. I've noticed that he always thanks the cleaners and the delivery drivers, and he remembers to ask the cleaners about their children. It's a small thing, but you can see that it means a lot to them.

The example that impressed me most happened last year. A resident came down shouting at him because his car had been blocked in. Mr Tuan didn't raise his voice at all. He listened, apologised for the inconvenience, even though it wasn't his fault, and sorted the problem out in a few minutes. By the end, the man was actually thanking him.

I have enormous respect for him. His job isn't well paid, and he works long shifts, yet he makes the whole building feel friendlier. Watching him has made me realise that politeness isn't about formal words. It's about making people feel noticed, and I try to copy that in my own life.`,
        why: {
          fc: "A clear structure: who he is, how the speaker knows him, three concrete examples building to the strongest one, and a reflective ending. Linking is natural ('What strikes me most', 'just as', 'The example that impressed me most', 'By the end', 'yet').",
          lr: "Precise and natural: 'easily the most polite', 'without being asked', 'exhausted', 'often ignored', 'means a lot to them', 'blocked in', 'raise his voice', 'apologised for the inconvenience', 'sorted the problem out', 'long shifts'.",
          gra: "Accurate range: cleft structure ('What strikes me most is that'), 'when you consider that', modal of deduction ('must be exhausted'), passive ('had been blocked in'), concession ('even though it wasn't his fault') and a gerund subject ('Watching him has made me realise').",
          pr: "To imitate: warm stress on 'easily the most polite' and 'exactly the same way', a slower pace for the shouting story, and a reflective, softer tone at the end.",
        },
        study: {
          grammar: [
            ["Cleft sentence with 'What'", "What strikes me most is that he treats everyone in exactly the same way", "Puts the main point in focus."],
            ["Modal of deduction 'must be'", "even late at night when he must be exhausted", "Says what you are almost sure is true."],
            ["Gerund as a subject", "Watching him has made me realise that politeness isn't about formal words", "Uses an -ing form as the subject."],
          ],
          vocab: [
            ["resident", "a person who lives in a place"],
            ["exhausted", "extremely tired"],
            ["inconvenience", "a small problem or trouble"],
            ["shifts", "set periods of work"],
            ["impressive", "making you admire something"],
          ],
          phrases: ["without being asked", "means a lot to them", "raise his voice", "sorted the problem out"],
          idioms: [["blocked in", "unable to drive out because another vehicle is in the way"]],
          sentences: ["It's about making people feel noticed, and I try to copy that in my own life."],
        },
      },
      {
        approach: "A relative → a contrast with me → one family story → what I learned",
        notes: ["my aunt Lan, a primary school teacher", "the opposite of me, I'm impatient", "writes thank-you notes, never interrupts", "the wedding guest who complained", "admire her, want to be more like her"],
        text: `I'm going to talk about my aunt Lan, my mother's younger sister, who's a primary school teacher in Hanoi. I've known her all my life, obviously, but I've only really appreciated how polite she is in the last few years.

In many ways, she's the opposite of me. I'm quite impatient and I tend to interrupt people when I'm excited, whereas she never interrupts anyone. She listens until you've completely finished, and then she asks a question that shows she was really paying attention. I've never once heard her speak rudely, even to people who deserve it.

She also does things that most people have stopped doing. For example, whenever someone gives her a present or helps her, she sends a handwritten thank-you note, which almost nobody does any more. When I was a student, she even wrote to thank me for helping her set up her new phone, and I still have that card.

The story that sums her up best happened at my cousin's wedding. One elderly guest complained loudly about where he'd been seated, in front of everyone. It was quite embarrassing, and I could see my cousin getting upset. My aunt walked over, spoke to him quietly, found him a better seat near the family, and somehow made him feel like the guest of honour. Ten minutes later, he was laughing with everyone.

I admire her a lot, and to be honest, she makes me want to be a better person. Her politeness doesn't feel old-fashioned or stiff. It comes from genuinely caring about other people's feelings, and that's something I'm still learning to do.`,
        why: {
          fc: "Coherent and well developed, with a contrast between speaker and aunt, two kinds of evidence and a story that 'sums her up'. Time references and linking are smooth ('In many ways', 'whereas', 'For example', 'Ten minutes later', 'to be honest').",
          lr: "Natural and precise: 'appreciated', 'impatient', 'paying attention', 'deserve it', 'handwritten thank-you note', 'sums her up', 'elderly', 'guest of honour', 'old-fashioned', 'stiff', 'genuinely caring'.",
          gra: "Wide, accurate range: present perfect for experience ('I've never once heard'), 'whereas' contrast, 'whenever', past perfect passive ('where he'd been seated'), 'make' + object + verb and a relative clause with 'which' referring to a whole idea.",
          pr: "To imitate: a self-mocking tone for 'I'm quite impatient', a pause before the wedding story, and clear stress on 'never once', 'guest of honour' and 'genuinely'.",
        },
        study: {
          grammar: [
            ["'whereas' for contrast", "I tend to interrupt people when I'm excited, whereas she never interrupts anyone", "Contrasts two people or facts."],
            ["Past perfect passive", "complained loudly about where he'd been seated", "Describes something done to someone before another past event."],
            ["'make' + object + verb", "she makes me want to be a better person", "Says what effect someone has on you."],
          ],
          vocab: [
            ["impatient", "not able to wait calmly"],
            ["elderly", "old (a polite word)"],
            ["stiff", "too formal and not relaxed"],
            ["handwritten", "written by hand, not typed"],
          ],
          phrases: ["paying attention", "the guest of honour", "sums her up best", "I've never once heard"],
          idioms: [["sums her up", "shows exactly what she is like"]],
          sentences: ["It comes from genuinely caring about other people's feelings, and that's something I'm still learning to do."],
        },
      },
    ],
    language: ["easily the most polite", "without being asked", "raise his voice", "sums her up", "the guest of honour", "paying attention"],
    part3: [
      {
        q: "Why is politeness important in society?",
        tip: "Give two or three reasons.",
        ideas: ["avoiding conflict", "respect for strangers", "smoother cooperation"],
        sample: "Mainly because it helps strangers live and work together without constant conflict. A simple 'please' or 'sorry' can stop a small misunderstanding from turning into an argument. Politeness also shows respect, which makes people more willing to help each other. In a crowded city, where we deal with dozens of strangers every day, those small courtesies make daily life noticeably less stressful for everyone.",
        sample2: "I think it builds trust. When people are polite in shops, offices or on the road, they're sending a signal that they'll behave fairly, so others relax and cooperate. Without that, every interaction would feel like a potential fight.",
        why: "Both answers give developed reasons with examples. 'Turning into an argument', 'more willing to help', 'small courtesies', 'noticeably less stressful', 'sending a signal' and 'a potential fight' show precise, flexible language.",
      },
      {
        q: "Are young people less polite than older people?",
        tip: "Give a balanced view.",
        ideas: ["different styles of politeness", "phones in conversation", "more relaxed manners"],
        sample: "I don't think they're less polite, but they express politeness differently. Older people value formal greetings and showing respect to age, while young people tend to be more casual but very careful about not offending anyone. The one habit that does seem impolite is looking at a phone during a conversation, and that's actually common in every age group now, not just among teenagers.",
        sample2: "In some situations, perhaps. Young people in cities sometimes forget traditional manners, like greeting elderly neighbours or offering their seat on the bus. But I'd say they're often more polite online, where they're careful about how their words might affect others.",
        why: "The answers avoid a simple yes or no and compare two generations with examples. 'Express politeness differently', 'showing respect to age', 'not offending anyone', 'offering their seat' and 'how their words might affect others' show careful reasoning.",
      },
      {
        q: "Should schools teach children good manners?",
        tip: "Give your opinion and how.",
        ideas: ["parents' main role", "teachers as models", "group work and respect"],
        sample: "Parents have the main responsibility, but schools definitely have a role, because children spend so much of their day there. Teachers can model good manners by speaking respectfully to students, and simple routines like greeting the class or taking turns to speak teach a lot. What matters most is consistency: if the rules at school match what children hear at home, the habits are much more likely to stick.",
        sample2: "Yes, but not as a separate subject. Manners are best learned through daily life at school, like how students treat classmates in group work or speak to the canteen staff, with teachers gently correcting them when needed.",
        why: "Both answers give an opinion and practical ways to achieve it. 'Have the main responsibility', 'model good manners', 'taking turns to speak', 'consistency', 'much more likely to stick' and 'gently correcting' are precise.",
      },
      {
        q: "Is politeness the same in every culture?",
        tip: "Compare cultures with examples.",
        ideas: ["direct and indirect styles", "forms of address", "gestures"],
        sample: "Not at all. In Vietnam, for instance, politeness is closely linked to age, and we use different words to address people depending on how old they are compared with us. In some Western countries, being direct is seen as honest and polite, whereas here, saying no too directly can seem rude. That's why people working with other cultures need to learn these rules, otherwise good intentions can easily be misunderstood.",
        sample2: "The basic idea is universal, showing respect for others, but the details vary enormously. Something as simple as eye contact can be polite in one country and rude in another, so travellers really need to observe before they act.",
        why: "The answers compare cultures with specific examples. 'Closely linked to age', 'address people', 'being direct is seen as', 'good intentions can easily be misunderstood', 'universal' and 'vary enormously' show sophisticated vocabulary.",
      },
    ],
    part3Study: {
      grammar: [
        ["'stop' + object + 'from' + -ing", "can stop a small misunderstanding from turning into an argument", "Says how something prevents a result."],
        ["Emphatic 'does'", "The one habit that does seem impolite is looking at a phone", "Adds emphasis to contrast with the previous idea."],
        ["Passive with 'be seen as'", "being direct is seen as honest and polite", "Describes how people generally view something."],
      ],
      vocab: [
        ["courtesies", "small polite actions"],
        ["consistency", "doing things the same way every time"],
        ["universal", "true for everyone everywhere"],
        ["intentions", "what you plan or want to do"],
      ],
      phrases: ["turning into an argument", "model good manners", "offering their seat", "vary enormously"],
      idioms: [["stick", "stay as a habit for a long time"]],
      sentences: ["Without that, every interaction would feel like a potential fight."],
    },
  },
  {
    id: "p2-useful-website",
    part: 2,
    topic: "media",
    title: "A useful website",
    cue: "Describe a website that you find useful.",
    points: ["what the website is", "how you found out about it", "what you use it for"],
    explain: "and explain why you find it useful.",
    thinking: [
      "Choose a site you really use: a dictionary, a learning platform, a recipe site, a map, a news site.",
      "Give concrete examples of how you use it, not just 'it has a lot of information'.",
      "Say what makes it better than alternatives, and mention one weakness if you can.",
    ],
    samples: [
      {
        approach: "What it is → how I found it → how I use it → why it's better than others",
        notes: ["an online English dictionary", "a teacher recommended it in year 10", "example sentences, pronunciation, word lists", "clear, reliable, no adverts on the free version", "used it almost every day for years"],
        text: `The website I'd like to talk about is an online English dictionary that I've been using almost every day since I was about fifteen.

I found out about it from my English teacher in year ten. She noticed that I kept translating words with a simple translation app and getting the meaning slightly wrong, so she showed the class this dictionary and told us to use it instead. At first I found it a bit slow, because the explanations were all in English, but within a few weeks I couldn't imagine studying without it.

I use it for several different things. The obvious one is checking the meaning of new words, but what I really love are the example sentences. They show you how a word is actually used, which words it usually goes with, and whether it's formal or informal. I also use the pronunciation feature a lot, because you can hear both British and American speakers, and I often record myself and compare. More recently, I've started using its word lists to prepare for IELTS, saving words by topic so I can review them on the bus.

The reason I find it so useful is that it's completely reliable. With some free translation tools, you never know whether the answer is correct, but this dictionary is written by language experts, so I trust it. It's also very clean and easy to use, without lots of adverts popping up. If I had to choose one weakness, it would be that some of the more advanced features are only for paying users.

All in all, I'd say this website has done more for my English than any textbook I've ever owned.`,
        why: {
          fc: "Covers every point in a logical order, from discovery to use to evaluation, and ends with a strong summary. Linking is natural and varied ('At first', 'within a few weeks', 'The obvious one', 'More recently', 'If I had to choose one weakness', 'All in all').",
          lr: "Precise and topic-specific: 'translation app', 'example sentences', 'goes with', 'formal or informal', 'pronunciation feature', 'word lists', 'reliable', 'language experts', 'adverts popping up', 'advanced features'.",
          gra: "Accurate range: present perfect continuous ('I've been using'), 'kept' + -ing, 'couldn't imagine' + -ing, a cleft structure ('what I really love are'), embedded questions ('whether it's formal or informal'), and a second conditional ('If I had to choose').",
          pr: "To imitate: enthusiastic stress on 'really love' and 'completely reliable', clear chunking of the list of uses, and a confident falling tone on the final sentence.",
        },
        study: {
          grammar: [
            ["Present perfect continuous", "an online English dictionary that I've been using almost every day", "An action that started in the past and continues now."],
            ["'kept' + -ing", "I kept translating words with a simple translation app", "Shows an action repeated again and again."],
            ["Second conditional for a choice", "If I had to choose one weakness, it would be that", "Introduces an imagined choice politely."],
          ],
          vocab: [
            ["reliable", "can be trusted to be correct"],
            ["pronunciation", "the way a word is said"],
            ["features", "parts or functions of something"],
            ["adverts", "advertisements"],
          ],
          phrases: ["found out about it", "couldn't imagine studying without it", "adverts popping up", "all in all"],
          idioms: [["done more for my English than", "helped my English more than"]],
          sentences: ["They show you how a word is actually used, which words it usually goes with, and whether it's formal or informal."],
        },
      },
      {
        approach: "A practical website → a problem it solved → how it works → limits and feelings",
        notes: ["a public transport route planner for my city", "found it when I moved for university", "bus routes, live times, walking directions", "saved me getting lost, saves time every day", "sometimes out of date, but improving"],
        text: `I'm going to describe a website that probably doesn't sound very exciting, but it's one I use more than almost any other: the official route planner for the buses in my city.

I discovered it when I first moved to Hanoi for university. I didn't know the city at all, I didn't have a motorbike, and the bus network looked incredibly confusing. In my first week, I got on the wrong bus twice and ended up on the other side of the city. A classmate saw how stressed I was and showed me this website on her phone.

The idea is very simple. You type in where you are and where you want to go, and it tells you which buses to take, where to change, and how long you'll have to walk at each end. The most useful part is that it shows live arrival times, so you can see exactly when the next bus will come instead of waiting at the stop without knowing. It also shows you a small map of the walking route, which saved me many times in those early weeks.

I find it useful for two main reasons. Firstly, it saves me a lot of time and money, because I can plan journeys in advance and I almost never take a taxi now. Secondly, it gave me independence. Before I found it, I felt nervous about going anywhere new, but after a month I was exploring parts of the city on my own.

It isn't perfect. Occasionally the live times are wrong, especially when there are traffic jams, and the design looks a bit old-fashioned. But it's been improving steadily, and I honestly don't know how I'd manage without it.`,
        why: {
          fc: "A clear narrative that starts with the problem, explains how the site works and gives two organised reasons, then a balanced ending. Signposting is clear ('The idea is very simple', 'The most useful part', 'Firstly', 'Secondly', 'It isn't perfect').",
          lr: "Accurate, practical vocabulary: 'route planner', 'bus network', 'ended up', 'live arrival times', 'in advance', 'independence', 'traffic jams', 'old-fashioned', 'improving steadily', 'manage without it'.",
          gra: "Wide, accurate range: embedded questions ('which buses to take, where to change'), 'instead of' + -ing, relative clause with 'which' for a whole idea, present perfect continuous ('it's been improving') and a hypothetical 'how I'd manage'.",
          pr: "To imitate: a light, self-mocking tone in the opening, a faster pace for the confusing first week, and clear contrast stress on 'Firstly' and 'Secondly'.",
        },
        study: {
          grammar: [
            ["Embedded questions", "it tells you which buses to take, where to change, and how long you'll have to walk", "Puts questions inside a statement."],
            ["'instead of' + -ing", "instead of waiting at the stop without knowing", "Compares two actions and chooses one."],
            ["Present perfect continuous", "it's been improving steadily", "A gradual change that continues now."],
          ],
          vocab: [
            ["network", "a connected system of routes or lines"],
            ["independence", "being able to do things alone"],
            ["steadily", "gradually and regularly"],
            ["confusing", "difficult to understand"],
          ],
          phrases: ["ended up on the other side of the city", "plan journeys in advance", "in those early weeks", "on my own"],
          idioms: [["manage without it", "deal with life if you didn't have it"]],
          sentences: ["Before I found it, I felt nervous about going anywhere new, but after a month I was exploring parts of the city on my own."],
        },
      },
    ],
    language: ["found out about it", "couldn't imagine", "completely reliable", "plan in advance", "all in all", "manage without it"],
    part3: [
      {
        q: "How do people decide whether information on a website is reliable?",
        tip: "Give practical ways.",
        ideas: ["who wrote it", "comparing sources", "date and evidence"],
        sample: "The first thing most careful people check is who is behind the website: a well-known organisation, a university or an anonymous page. It's also sensible to compare the information with two or three other sources. Unfortunately, many people simply trust whatever appears first in a search, especially if it confirms what they already believe, which is how false information spreads so quickly.",
        sample2: "I look for evidence. A reliable article usually gives its sources, quotes named experts and shows when it was written. If a page uses lots of emotional language and no references, I treat it with suspicion.",
        why: "Both answers give developed, practical criteria. 'Who is behind the website', 'anonymous page', 'confirms what they already believe', 'quotes named experts' and 'treat it with suspicion' show precise, sophisticated vocabulary.",
      },
      {
        q: "Have websites changed the way people shop?",
        tip: "Describe changes and effects.",
        ideas: ["online shopping", "price comparison", "reviews"],
        sample: "Enormously. People can now compare prices from dozens of shops in a few minutes, so they're far more likely to find a good deal. Customer reviews have also become very powerful, because people trust other buyers more than advertisements. The downside is that physical shops in many town centres are struggling, and some people end up buying things they don't need simply because it's so easy.",
        sample2: "Yes, especially for younger people. Many now research everything online before buying, even if they go to a shop in the end, just to check the price and the reviews first. Older people are catching up too, especially since the pandemic.",
        why: "The answers describe clear changes with effects. 'Find a good deal', 'customer reviews have also become very powerful', 'physical shops are struggling' and 'research everything online before buying' are precise and natural.",
      },
      {
        q: "Should governments control what is published on the internet?",
        tip: "Give both sides and your view.",
        ideas: ["protecting children", "freedom of speech", "harmful content"],
        sample: "To some extent, yes, especially to protect children and to stop clearly harmful content like scams or instructions for violence. But the controls need clear limits, because if governments can remove anything they dislike, they could use that power to silence criticism. I think the best approach is a set of narrow, transparent rules, with independent courts deciding difficult cases rather than politicians.",
        sample2: "I'd prefer that technology companies take more responsibility themselves. They have the tools to remove harmful material quickly, and governments could simply require them to act fast and report what they've removed. That keeps the rules clear without giving officials too much power.",
        why: "Both answers weigh protection against freedom with a clear position. 'Clearly harmful content', 'silence criticism', 'narrow, transparent rules', 'independent courts' and 'take more responsibility' show high-level control.",
      },
      {
        q: "Do you think books will be replaced by websites and online material?",
        tip: "Make a prediction with reasons.",
        ideas: ["convenience of online", "deep reading", "printed books as objects"],
        sample: "Not completely. For quick facts and up-to-date information, websites have already replaced reference books like encyclopedias. But for long, careful reading, many people still prefer printed books, because they're easier on the eyes and there are no notifications to distract you. I also think books will survive as objects people love to own and give as gifts, in the same way that vinyl records came back.",
        sample2: "Probably for study materials, because online resources can be updated instantly and include videos and exercises. Novels are different, though; reading a story is a slow, personal experience that a screen doesn't improve, and many readers still love the feel of turning real pages before they sleep.",
        why: "The answers predict with clear distinctions. 'Up-to-date information', 'reference books', 'easier on the eyes', 'notifications to distract you', 'vinyl records came back' and 'updated instantly' show precise, flexible language.",
      },
    ],
    part3Study: {
      grammar: [
        ["Relative 'whatever'", "many people simply trust whatever appears first in a search", "Means 'anything that'."],
        ["'far more likely to' + verb", "they're far more likely to find a good deal", "Strongly compares possibility."],
        ["'in the same way that'", "in the same way that vinyl records came back", "Makes a comparison with another situation."],
      ],
      vocab: [
        ["anonymous", "without a known name or author"],
        ["transparent", "open and easy to understand"],
        ["scams", "dishonest plans to take people's money"],
        ["encyclopedias", "books with information on many subjects"],
      ],
      phrases: ["who is behind the website", "find a good deal", "silence criticism", "easier on the eyes"],
      idioms: [["treat it with suspicion", "not trust it easily"]],
      sentences: ["If a page uses lots of emotional language and no references, I treat it with suspicion."],
    },
  },
  {
    id: "p2-plans-changed",
    part: 2,
    topic: "experiences",
    title: "A time your plans changed",
    cue: "Describe a time when your plans changed suddenly.",
    points: ["what you had planned", "what happened to change your plans", "what you did instead"],
    explain: "and explain how you felt about the change.",
    thinking: [
      "Choose a clear plan with a sudden change: weather, illness, a cancelled flight, a surprise visitor.",
      "Tell what you did instead in some detail, because that is the heart of the story.",
      "Feelings can change during the story: disappointed at first, then relieved or happy.",
    ],
    samples: [
      {
        approach: "The plan → the change → what we did instead → feelings, before and after",
        notes: ["a weekend trip to Sa Pa with friends", "storm warning, roads closed the night before", "stayed in Hanoi, a 'tourist in my own city' day", "Old Quarter food tour, museum, lake at night", "disappointed, then one of my best weekends"],
        text: `I'd like to talk about a weekend last autumn when a trip I'd been looking forward to for weeks was cancelled at the last minute.

Four friends and I had planned to go to Sa Pa, in the mountains in the north. We'd booked a homestay, bought bus tickets and even made a detailed plan for two days of trekking. The night before we were due to leave, while I was packing, one of my friends sent a message to our group with a news report: a big storm was coming, and the authorities had closed the mountain roads because of the risk of landslides.

At first, we were all extremely disappointed, and someone suggested just staying at home and watching films. But then my friend Minh had a better idea. He said that since we'd all kept the weekend free, we should become tourists in our own city for two days and do all the things in Hanoi we'd never bothered to do.

So that's exactly what we did. On Saturday, we went on a street food tour of the Old Quarter, which I'd always thought was only for foreigners. Our guide took us down tiny alleys to places I'd walked past hundreds of times without noticing. In the afternoon, we visited a museum, and in the evening we walked around the lake while it was raining lightly, which was surprisingly beautiful. On Sunday, we hired bicycles and rode out to West Lake.

How did I feel? Disappointed at the start, of course, but by Sunday evening I was really glad it had happened. It reminded me that a change of plan isn't always bad news, and that you don't have to travel far to have an adventure. We did go to Sa Pa a month later, but honestly, I remember that Hanoi weekend more clearly.`,
        why: {
          fc: "A well-paced story with a clear turning point, organised by time ('The night before', 'At first', 'On Saturday', 'In the afternoon', 'On Sunday') and a reflective ending that answers the 'explain' point fully.",
          lr: "Precise and natural: 'looking forward to', 'at the last minute', 'homestay', 'trekking', 'due to leave', 'landslides', 'never bothered to', 'alleys', 'walked past hundreds of times', 'a change of plan'.",
          gra: "Accurate, wide range: past perfect continuous and simple ('I'd been looking forward to', 'We'd booked'), 'be due to', reported speech ('He said that since we'd all kept'), passive ('was cancelled'), relative clauses and emphatic 'did' ('We did go to Sa Pa').",
          pr: "To imitate: a falling, disappointed tone for the cancellation, a lift in energy for Minh's idea, and a rhetorical pause after 'How did I feel?'.",
        },
        study: {
          grammar: [
            ["Past perfect continuous", "a trip I'd been looking forward to for weeks", "An action or feeling that continued up to a past moment."],
            ["'be due to' + verb", "The night before we were due to leave", "Says what was planned for a time."],
            ["Emphatic 'did'", "We did go to Sa Pa a month later", "Stresses that something really happened."],
          ],
          vocab: [
            ["homestay", "staying in a local family's house"],
            ["trekking", "long walks in the mountains"],
            ["landslides", "masses of earth falling down a hill"],
            ["alleys", "narrow streets between buildings"],
          ],
          phrases: ["at the last minute", "never bothered to do", "walked past hundreds of times", "a change of plan"],
          idioms: [["tourists in our own city", "visiting your home city as if you were a visitor"]],
          sentences: ["It reminded me that a change of plan isn't always bad news, and that you don't have to travel far to have an adventure."],
        },
      },
      {
        approach: "An important plan → an unexpected problem → solving it fast → what I learned",
        notes: ["giving a presentation at a student conference", "laptop crashed an hour before", "borrowed a friend's laptop, rebuilt slides from email", "spoke with fewer slides, more stories", "panic, then pride; always keep a backup"],
        text: `The time I'm going to describe happened during my second year at university, when I was supposed to give a presentation at a student research conference.

I'd spent nearly a month preparing. My plan was to show about twenty slides with charts from a small survey I'd done on how students use their phones while studying. I'd practised the talk at home several times and timed it carefully to fit into ten minutes.

About an hour before my session, I opened my laptop to check the slides one last time, and it simply wouldn't turn on. I tried everything, but the screen stayed black. I remember standing in the corridor with my heart racing, completely convinced that I'd have to withdraw.

Luckily, a friend from my course was there. She lent me her laptop, and we searched my email for anything useful. I found an older version of the presentation that I'd sent to my supervisor two weeks earlier. It was missing the final charts, so in about forty minutes, we rebuilt the most important ones while I tried not to panic.

When I finally went on stage, I had only twelve slides instead of twenty, so I decided to talk more and show less. I told the story of how I'd designed the survey and gave a few real examples of what students had said. To my surprise, the audience seemed more engaged than they had been during some of the more polished talks, and one of the judges said afterwards that it felt very natural.

At the time, I felt pure panic, but afterwards I was proud of how I'd handled it. I also learned a very practical lesson: I now keep a copy of anything important online, so a broken laptop can't ruin my plans again.`,
        why: {
          fc: "A tense, well-structured narrative with a clear problem, solution and outcome, ending with a practical lesson. Time markers are precise ('About an hour before', 'Luckily', 'When I finally went on stage', 'At the time', 'afterwards').",
          lr: "Natural, precise vocabulary: 'research conference', 'survey', 'timed it carefully', 'my heart racing', 'withdraw', 'supervisor', 'rebuilt', 'engaged', 'polished talks', 'handled it'.",
          gra: "Wide, accurate range: 'be supposed to', past perfect ('I'd spent', 'I'd sent'), 'wouldn't turn on' for refusal, 'convinced that I'd have to', comparatives with past perfect ('more engaged than they had been') and 'can't' for impossibility.",
          pr: "To imitate: a faster, tense pace for the laptop crisis, a relieved tone at 'Luckily', and a calm, confident close.",
        },
        study: {
          grammar: [
            ["'be supposed to' + verb", "when I was supposed to give a presentation", "Describes what was planned or expected."],
            ["'wouldn't' for refusal", "it simply wouldn't turn on", "Says that something refused to work."],
            ["Comparative with past perfect", "more engaged than they had been during some of the more polished talks", "Compares with an earlier past situation."],
          ],
          vocab: [
            ["conference", "a large formal meeting for discussion"],
            ["survey", "a set of questions asked to many people"],
            ["supervisor", "a person who guides your studies or work"],
            ["polished", "carefully prepared and smooth"],
            ["engaged", "interested and paying attention"],
          ],
          phrases: ["timed it carefully", "with my heart racing", "to my surprise", "talk more and show less"],
          idioms: [["my heart racing", "feeling very nervous or frightened"]],
          sentences: ["At the time, I felt pure panic, but afterwards I was proud of how I'd handled it."],
        },
      },
    ],
    language: ["at the last minute", "looking forward to", "a change of plan", "supposed to", "to my surprise", "handled it"],
    part3: [
      {
        q: "Why do some people find it hard to deal with changes of plan?",
        tip: "Give reasons and examples.",
        ideas: ["need for control", "time and money invested", "personality"],
        sample: "For many people, a plan gives a sense of control, so when it falls apart, they feel anxious and uncertain. It's especially hard when they've invested a lot of time or money, like a holiday that's been booked for months. Personality matters too. Some people are naturally flexible and treat a change as a new opportunity, while others need routine, and for them even a small change can spoil the whole day.",
        sample2: "I think it's mainly about expectations. Once we've imagined how something will go, we become attached to that picture, so a change feels like losing something, even if the new situation is perfectly fine in every practical way.",
        why: "Both answers explain causes with examples. 'A sense of control', 'falls apart', 'invested a lot of time or money', 'naturally flexible', 'spoil the whole day' and 'attached to that picture' show precise, sophisticated vocabulary.",
      },
      {
        q: "Is it important to make detailed plans?",
        tip: "Give both sides and your opinion.",
        ideas: ["big events need plans", "flexibility", "over-planning causes stress"],
        sample: "For big things, definitely. A wedding, a move abroad or a business launch would be chaos without a detailed plan. But for everyday life or a holiday, I think it's better to have a rough plan and leave room for surprises. People who plan every hour often get stressed when something goes wrong, and they can miss opportunities that weren't in the plan.",
        sample2: "I think a plan should be detailed about the important parts and flexible about the rest. When I travel, for instance, I book the transport and the first night, and then decide the rest day by day.",
        why: "The answers distinguish between situations and give a clear view. 'Would be chaos', 'a rough plan', 'leave room for surprises', 'miss opportunities' and 'day by day' are natural and precise.",
      },
      {
        q: "How do businesses prepare for unexpected events?",
        tip: "Give practical examples.",
        ideas: ["backup plans", "insurance", "flexible staff"],
        sample: "Well-run businesses usually have backup plans for the most likely problems, such as a second supplier in case the first one fails, or systems that save data in more than one place. Many also buy insurance against things like fire or flooding. Since the pandemic, a lot of companies have also learned to let staff work from home, which means they can keep running even when offices have to close.",
        sample2: "Small businesses often rely on keeping some money aside for emergencies, because they can't afford expensive insurance. Good relationships with customers help too, since loyal customers are more patient when something goes wrong and are more likely to come back once the problem is fixed.",
        why: "Both answers give concrete examples of preparation. 'Backup plans', 'a second supplier', 'insurance against', 'keep running', 'keeping some money aside' and 'loyal customers are more patient' show topic-specific vocabulary.",
      },
      {
        q: "Do you think people's lives are less predictable than in the past?",
        tip: "Compare past and present.",
        ideas: ["changing jobs", "technology", "global events"],
        sample: "In many ways, yes. My grandparents usually stayed in the same village and often did the same job all their lives, so they could predict their future quite accurately. Today, technology is changing industries so fast that many young people will probably change careers several times. On the other hand, we have much better information, like weather forecasts and health care, so some risks are actually easier to predict than before.",
        sample2: "I'd say life is more unpredictable in terms of careers and where people live, but safer in terms of basic survival. A drought or an illness was far more likely to destroy a family's plans in the past than it is today.",
        why: "The answers compare generations with balanced reasoning. 'Predict their future quite accurately', 'change careers several times', 'easier to predict than before', 'in terms of' and 'far more likely to destroy' show high-level control.",
      },
    ],
    part3Study: {
      grammar: [
        ["'in case' for precaution", "a second supplier in case the first one fails", "Says what you do to be ready for a possible problem."],
        ["'would be' for an imagined result", "would be chaos without a detailed plan", "Imagines what happens without something."],
        ["'in terms of' + noun", "more unpredictable in terms of careers", "Says which aspect you are talking about."],
      ],
      vocab: [
        ["invested", "put time or money into something"],
        ["supplier", "a company that provides goods"],
        ["insurance", "paying a company to protect you against loss"],
        ["drought", "a long time without rain"],
      ],
      phrases: ["a sense of control", "leave room for surprises", "keep running", "day by day"],
      idioms: [["falls apart", "stops working or fails completely"]],
      sentences: ["Once we've imagined how something will go, we become attached to that picture, so a change feels like losing something, even if the new situation is perfectly fine in every practical way."],
    },
  },
  {
    id: "p2-shop-like",
    part: 2,
    topic: "places",
    title: "A shop you like to visit",
    cue: "Describe a shop you like to visit.",
    points: ["where it is", "what it sells", "how often you go there"],
    explain: "and explain why you like visiting this shop.",
    thinking: [
      "Choose a real shop with character: a bookshop, a stationery shop, a bakery, a music shop.",
      "Describe what you see, hear or smell inside, and the owner if you know them.",
      "Give one or two reasons that go beyond 'it is cheap'.",
    ],
    samples: [
      {
        approach: "Where and what → inside the shop → the owner → why I keep going back",
        notes: ["a second-hand bookshop near my old school", "narrow, books piled to the ceiling", "Mr Hai, knows everyone's taste", "go about twice a month", "surprise finds, calm, conversation"],
        text: `The shop I'd like to describe is a small second-hand bookshop on a side street near the secondary school I went to. I've been going there for almost ten years now, and it's still my favourite place to spend an hour on a Saturday.

From the outside, it doesn't look like much: just a narrow front with a faded sign and a few boxes of cheap books by the door. Inside, though, it's like a different world. The shop is long and dark, and there are books everywhere, piled on the floor and stacked right up to the ceiling. There's a particular smell of old paper that I love, and it's always quiet, apart from an old radio playing softly at the back.

It sells mostly used books in Vietnamese and English, from old novels and history books to university textbooks and children's comics. Prices are very low, and if you bring books back after reading them, the owner gives you a discount on your next ones.

The owner, Mr Hai, is a big part of why I go. He's a retired literature teacher, and he seems to have read every book in the shop. He remembers what each regular customer likes, so when I walk in, he'll often pull out something he's put aside for me. Some of my favourite novels are ones I would never have chosen myself.

I go about twice a month, usually on a Saturday morning. I like it partly because you never know what you'll find, which makes every visit feel like a small treasure hunt. But mainly, I think, it's because it's so calm. In a city that's noisy and always rushing, spending an hour there, talking about books with Mr Hai, is the most relaxing part of my week.`,
        why: {
          fc: "Covers all points in a natural order, from location to atmosphere, products, owner and reasons, with a strong final sentence. Linking is smooth ('From the outside', 'Inside, though', 'is a big part of why', 'partly because', 'But mainly').",
          lr: "Vivid and precise: 'side street', 'doesn't look like much', 'faded sign', 'piled', 'stacked right up to the ceiling', 'regular customer', 'put aside for me', 'treasure hunt', 'always rushing'.",
          gra: "Accurate range: present perfect continuous ('I've been going there'), 'it's like', conditional ('if you bring books back'), 'he'll often' for typical behaviour, third conditional meaning ('would never have chosen') and a gerund subject ('spending an hour there ... is').",
          pr: "To imitate: a slow, warm pace describing the inside of the shop, stress on 'different world' and 'treasure hunt', and a relaxed, falling tone at the end.",
        },
        study: {
          grammar: [
            ["'will' for typical behaviour", "he'll often pull out something he's put aside for me", "Describes what someone usually does."],
            ["'would never have' + past participle", "ones I would never have chosen myself", "Talks about an imagined past that didn't happen."],
            ["Gerund as a subject", "spending an hour there, talking about books with Mr Hai, is the most relaxing part of my week", "Uses an -ing phrase as the subject."],
          ],
          vocab: [
            ["second-hand", "owned by someone before"],
            ["faded", "with colour that has become pale"],
            ["stacked", "placed one on top of another"],
            ["retired", "no longer working because of age"],
            ["discount", "a lower price"],
          ],
          phrases: ["doesn't look like much", "stacked right up to the ceiling", "put aside for me", "always rushing"],
          idioms: [["a small treasure hunt", "a search where you might find something special"]],
          sentences: ["In a city that's noisy and always rushing, spending an hour there, talking about books with Mr Hai, is the most relaxing part of my week."],
        },
      },
      {
        approach: "A modern shop → what makes it different → a typical visit → reasons",
        notes: ["a zero-waste shop in my neighbourhood", "bring your own containers, sell by weight", "rice, soap, spices, bamboo toothbrushes", "go every Sunday", "feel I'm doing something useful, friendly staff, community board"],
        text: `I'm going to talk about a zero-waste shop that opened in my neighbourhood about two years ago. It's only a ten-minute walk from my flat, and it's become part of my weekly routine.

What makes it different from an ordinary shop is that almost nothing is sold in plastic packaging. Instead, the products are kept in large glass jars and wooden containers along the walls, and customers bring their own bags and bottles. You fill them with exactly the amount you want, and the staff weigh them at the counter, so you only pay for what you take. If you forget your containers, they have clean second-hand jars you can borrow.

They sell a surprising range of things: rice, beans, nuts and spices, but also shampoo, washing-up liquid and soap, which you pour from big refill tanks. There's also a shelf of reusable products, like bamboo toothbrushes and cloth shopping bags, many of them made by small local producers.

I usually go every Sunday morning with a bag full of empty jars. It takes a little longer than going to the supermarket, because you have to fill everything yourself, but I've come to enjoy it. It's quite peaceful, and I often end up chatting to the staff, who are all young and very passionate about the environment.

The main reason I like it is that it makes me feel I'm doing something useful, even if it's small. Since I started shopping there, the amount of plastic I throw away each week has dropped dramatically. I also like the community feeling: there's a noticeboard where people advertise repair workshops and plant swaps, and I've met several neighbours there. For me, it's not just a shop but a small reminder of the kind of life I want to live.`,
        why: {
          fc: "Clear organisation from what makes the shop different to its products, a typical visit and well-developed reasons, ending with a personal reflection. Linking is varied ('What makes it different', 'Instead', 'There's also', 'The main reason', 'For me').",
          lr: "Precise, topic-specific vocabulary: 'zero-waste', 'packaging', 'glass jars', 'weigh', 'refill tanks', 'reusable', 'local producers', 'passionate about the environment', 'dropped dramatically', 'plant swaps'.",
          gra: "Accurate range: cleft structure ('What makes it different ... is that'), passives ('is sold', 'are kept'), relative clauses, 'come to' + verb for gradual change, present perfect with 'Since' and 'not just ... but'.",
          pr: "To imitate: clear chunking of the product list, a calm, positive tone throughout, and stress on 'dropped dramatically' and 'the kind of life I want to live'.",
        },
        study: {
          grammar: [
            ["Cleft sentence with 'What'", "What makes it different from an ordinary shop is that almost nothing is sold in plastic packaging", "Focuses on the most important difference."],
            ["'come to' + verb", "I've come to enjoy it", "Describes a gradual change in feeling."],
            ["Present perfect with 'Since'", "Since I started shopping there, the amount of plastic I throw away each week has dropped dramatically", "Shows change from a past point until now."],
          ],
          vocab: [
            ["packaging", "the material used to wrap products"],
            ["reusable", "can be used again"],
            ["refill", "to fill something again"],
            ["producers", "people or companies that make goods"],
          ],
          phrases: ["part of my weekly routine", "end up chatting to the staff", "dropped dramatically", "not just a shop"],
          idioms: [["passionate about", "having very strong feelings for something"]],
          sentences: ["For me, it's not just a shop but a small reminder of the kind of life I want to live."],
        },
      },
    ],
    language: ["doesn't look like much", "put aside for me", "a treasure hunt", "part of my weekly routine", "come to enjoy", "dropped dramatically"],
    part3: [
      {
        q: "Why do some people enjoy shopping while others hate it?",
        tip: "Give reasons for both groups.",
        ideas: ["pleasure and relaxation", "crowds and decisions", "money worries"],
        sample: "For some people, shopping is a form of relaxation and even entertainment. They enjoy browsing, comparing products and the small thrill of finding something they like. Others find it exhausting, because shops are crowded and noisy, and making lots of small decisions is tiring. Money plays a part too. If someone is worried about their budget, every shopping trip becomes a reminder of what they can't afford, which takes all the pleasure out of it.",
        sample2: "I think it depends on what people are shopping for. Many people who hate buying clothes, for example, love spending hours in a bookshop or a hardware store, so it's often the product, not shopping itself, that matters.",
        why: "Both answers explain both sides with developed reasons. 'A form of relaxation', 'browsing', 'the small thrill', 'a reminder of what they can't afford', 'takes all the pleasure out of it' and 'hardware store' show precise vocabulary.",
      },
      {
        q: "How have shopping habits changed in your country?",
        tip: "Compare past and present.",
        ideas: ["markets to supermarkets", "online shopping", "paying by phone"],
        sample: "They've changed enormously in just one generation. My parents bought almost everything at traditional markets, often from the same sellers for years. Now, in cities, people do much more of their shopping in supermarkets and convenience stores, and online shopping has exploded, especially during big sales events. Even the way people pay has changed, since almost everyone now pays by scanning a code with their phone, even at small street stalls.",
        sample2: "One big change is speed. People now expect to order something in the morning and receive it the same day, so delivery has become a huge industry, with motorbike couriers everywhere in the big cities.",
        why: "The answers compare generations with concrete details. 'In just one generation', 'convenience stores', 'online shopping has exploded', 'scanning a code' and 'motorbike couriers' are precise and natural.",
      },
      {
        q: "What can small local shops do to compete with large companies?",
        tip: "Suggest practical strategies.",
        ideas: ["personal service", "specialist products", "using social media"],
        sample: "Their biggest advantage is personal service. A local shop owner can get to know customers, give real advice and order special items, which a huge chain rarely does well. They can also specialise, offering products that big companies don't stock, like local crafts or very high-quality food. Using social media cleverly helps too, because a shop with a real personality can build loyal followers online at very low cost.",
        sample2: "Working together can help. In some towns, independent shops create shared loyalty cards or hold street events, so they attract customers as a group rather than competing alone against a big supermarket, and the whole street benefits from the extra visitors.",
        why: "Both answers give practical, developed strategies. 'Personal service', 'specialise', 'don't stock', 'loyal followers', 'shared loyalty cards' and 'competing alone' show topic-specific, flexible vocabulary.",
      },
      {
        q: "Will physical shops disappear in the future?",
        tip: "Make a prediction with reasons.",
        ideas: ["convenience of online", "experiences and touching products", "shops as showrooms"],
        sample: "I don't think they'll disappear, but many will change. People still like to touch clothes, try on shoes or taste food before buying, and shopping with friends is a social activity that online stores can't replace. What I expect is fewer shops, but better ones, places that offer an experience, like cafés inside bookshops or workshops in craft shops, rather than simply a place to collect products.",
        sample2: "Some types of shop probably will, especially those selling things that are easy to buy online, like electronics or books. But shops for daily needs, like bakeries and pharmacies, will stay, because people want them close by.",
        why: "The answers predict with clear reasons and distinctions. 'Try on shoes', 'a social activity', 'fewer shops, but better ones', 'offer an experience' and 'close by' show sophisticated reasoning and natural vocabulary.",
      },
    ],
    part3Study: {
      grammar: [
        ["Gerund as a subject", "making lots of small decisions is tiring", "Uses an -ing form as the subject."],
        ["'which' referring to a whole idea", "order special items, which a huge chain rarely does well", "Comments on the whole previous clause."],
        ["Cleft with 'What I expect is'", "What I expect is fewer shops, but better ones", "Focuses attention on your prediction."],
      ],
      vocab: [
        ["browsing", "looking at things without a plan to buy"],
        ["couriers", "people who deliver packages"],
        ["specialise", "focus on one area"],
        ["pharmacies", "shops that sell medicine"],
      ],
      phrases: ["the small thrill", "online shopping has exploded", "loyal followers", "fewer shops, but better ones"],
      idioms: [["takes all the pleasure out of it", "makes it no longer enjoyable"]],
      sentences: ["Even the way people pay has changed, since almost everyone now pays by scanning a code with their phone, even at small street stalls."],
    },
  },
  {
    id: "p2-water-place",
    part: 2,
    topic: "nature",
    title: "A river, lake or sea you enjoyed",
    cue: "Describe a river, lake or sea that you enjoyed visiting.",
    points: ["where it is", "when you went there", "what you did there"],
    explain: "and explain why you enjoyed visiting it.",
    thinking: [
      "Choose one place and one visit, so you can give real details.",
      "Use your senses: the colour of the water, the sound, the temperature, the smell.",
      "Explain the feeling the place gave you, not only the activities.",
    ],
    samples: [
      {
        approach: "Where and when → arriving → what we did → why it stayed with me",
        notes: ["Ba Be Lake, in the mountains in the north", "a class trip after graduation, three days", "kayaking, a cave, swimming, a homestay", "clear green water, mist in the morning", "peaceful, last trip with classmates"],
        text: `The place I'd like to describe is Ba Be Lake, a large natural lake in the mountains of northern Vietnam. I went there about three years ago with my university classmates, on a trip we organised to celebrate our graduation.

It took about six hours by bus from Hanoi, and the last part of the journey was on narrow, winding mountain roads, so by the time we arrived, we were exhausted. But the first view of the lake made it all worthwhile. The water was a deep, clear green, and it was surrounded on all sides by steep hills covered in forest. It was so quiet that you could hear birds from the other side.

We stayed for three days in a wooden homestay run by a local family, right on the edge of the water. On the first day, we hired kayaks and paddled across the lake, which was harder than it looked, and a lot of us ended up soaking wet. The next day, a local guide took us by boat to a huge cave that a river flows straight through, and in the afternoon we swam in a quiet part of the lake. In the evenings, we ate fish that the family had caught that morning and sat outside talking until late.

The moment I remember best was waking up early on the last morning. A thick mist was lying on the water, and the hills slowly appeared as the sun rose. I sat on the steps of the homestay with a cup of tea, and for once I didn't take a photo; I just watched.

I enjoyed it for two reasons. The place itself was the most peaceful I've ever been to, a complete contrast with the noise of the city. But it was also special because it was our last trip together before we all started work in different cities, so it felt like the end of an important chapter in my life.`,
        why: {
          fc: "A vivid, coherent account that moves from the journey to activities to one special moment and two clear reasons. Time references and linking are smooth ('by the time we arrived', 'On the first day', 'The next day', 'The moment I remember best', 'But it was also').",
          lr: "Rich, precise vocabulary: 'winding mountain roads', 'made it all worthwhile', 'surrounded on all sides', 'steep hills', 'paddled across', 'soaking wet', 'a thick mist', 'for once', 'a complete contrast', 'the end of an important chapter'.",
          gra: "Wide, accurate range: 'so ... that', reduced relative clauses ('covered in forest', 'run by a local family'), past perfect ('the family had caught'), past continuous for background ('A thick mist was lying'), superlative with present perfect ('the most peaceful I've ever been to').",
          pr: "To imitate: a slower, softer pace when describing the mist, stress on 'made it all worthwhile' and 'for once', and a reflective, falling tone at the end.",
        },
        study: {
          grammar: [
            ["Reduced relative clause", "a wooden homestay run by a local family", "Adds detail with a past participle instead of a full clause."],
            ["Past continuous for background", "A thick mist was lying on the water", "Sets the scene for a story."],
            ["Superlative + present perfect", "the most peaceful I've ever been to", "Compares with all your experiences."],
          ],
          vocab: [
            ["winding", "with many bends"],
            ["kayaks", "small, light boats you move with a paddle"],
            ["mist", "a thin cloud near the ground or water"],
            ["contrast", "a clear difference between two things"],
          ],
          phrases: ["made it all worthwhile", "surrounded on all sides", "ended up soaking wet", "for once"],
          idioms: [["the end of an important chapter", "the end of an important period in life"]],
          sentences: ["It was so quiet that you could hear birds from the other side."],
        },
      },
      {
        approach: "A sea and a childhood memory → going back as an adult → what changed → why it matters",
        notes: ["the beach at Sam Son, near my hometown", "every summer as a child, went back last year", "busier, hotels, but the same sea", "swimming at sunrise with my father again", "memories, family, a sense of home"],
        text: `I'm going to talk about the sea at Sam Son, a beach town in Thanh Hoa province, not far from where I grew up. I spent nearly every summer there as a child, and last year I went back for the first time in almost ten years.

When I was little, my whole family would rent a simple room near the beach for a week. My strongest memories are of swimming at sunrise with my father, because he believed the water was cleanest and calmest early in the morning, and of building sandcastles with my cousins until it got dark. The sea there is quite rough compared with the beaches in the south, with big waves and a strong wind, and I remember being both scared and excited by it.

Last summer, my parents suggested a family trip there, and I agreed mainly for their sake. To be honest, I expected to be disappointed. And in some ways, the town had changed a lot. There were tall hotels along the seafront where there used to be small guesthouses, the beach was much more crowded, and there were loud karaoke bars that hadn't existed before.

But on the second morning, my father woke me up at five o'clock, just like he used to, and we walked down to the water together. The beach was almost empty, the sky was turning pink, and the waves sounded exactly the same as I remembered. We swam for about half an hour, and for a moment I felt like a child again.

That's why I enjoyed the visit so much. The town had changed, but the sea hadn't, and sharing that early swim with my father, who's getting older now, meant a great deal to me. It reminded me how much a place can hold your memories, and how important it is to go back to the places that made you who you are.`,
        why: {
          fc: "A moving, well-organised account built on contrast between past and present, with a clear turning point ('But on the second morning') and a reflective conclusion. Linking is natural and varied ('When I was little', 'To be honest', 'in some ways', 'That's why').",
          lr: "Natural and precise: 'beach town', 'rent a simple room', 'quite rough', 'for their sake', 'seafront', 'guesthouses', 'turning pink', 'meant a great deal to me', 'made you who you are'.",
          gra: "Accurate range: 'would' and 'used to' for past habits, past perfect ('had changed', 'hadn't existed'), 'where there used to be', 'just like he used to', a non-defining relative clause ('who's getting older now') and embedded clauses with 'how'.",
          pr: "To imitate: a nostalgic tone for the childhood memories, a slight drop in energy for the disappointing changes, and a warm, slower pace from 'But on the second morning'.",
        },
        study: {
          grammar: [
            ["'would' for past habits", "my whole family would rent a simple room near the beach for a week", "Describes repeated actions in the past."],
            ["'where there used to be'", "tall hotels along the seafront where there used to be small guesthouses", "Contrasts what is there now with the past."],
            ["Past perfect for change", "The town had changed, but the sea hadn't", "Compares the past with an earlier past."],
          ],
          vocab: [
            ["province", "a large area of a country with its own government"],
            ["seafront", "the part of a town next to the sea"],
            ["guesthouses", "small, simple hotels"],
            ["rough", "with big waves and strong wind"],
          ],
          phrases: ["for their sake", "just like he used to", "felt like a child again", "meant a great deal to me"],
          idioms: [["made you who you are", "shaped your character and identity"]],
          sentences: ["The town had changed, but the sea hadn't, and sharing that early swim with my father, who's getting older now, meant a great deal to me."],
        },
      },
    ],
    language: ["made it all worthwhile", "surrounded on all sides", "for once", "for their sake", "meant a great deal", "felt like a child again"],
    part3: [
      {
        q: "Why do people like to spend time near water?",
        tip: "Give two or three reasons.",
        ideas: ["calming sound and views", "activities", "cooler air"],
        sample: "One reason is that water has a calming effect. The sound of waves or a river and the wide, open view seem to slow people down and help them forget their worries. Water also offers lots of activities, like swimming, fishing or simply walking along the shore. And in hot countries like Vietnam, the air near a lake or the sea is noticeably cooler, which is a big attraction in summer.",
        sample2: "I think it's partly instinct. Humans have always settled near rivers and seas for food and transport, so being near water might give us a deep sense of safety and plenty, even if we don't realise it.",
        why: "Both answers give developed reasons. 'A calming effect', 'slow people down', 'along the shore', 'noticeably cooler', 'partly instinct', 'settled near rivers' and 'a deep sense of safety' show precise, sophisticated vocabulary.",
      },
      {
        q: "What are the main causes of water pollution?",
        tip: "Give causes with examples.",
        ideas: ["factories", "farming chemicals", "household rubbish and plastic"],
        sample: "In many developing countries, one of the biggest causes is waste from factories that is released into rivers without proper treatment. Farming is another major cause, because fertilisers and pesticides wash off the fields into streams and lakes. And in cities, household rubbish, especially plastic, often ends up in canals and eventually the sea. Weak enforcement makes things worse, since the fines for polluting are often cheaper than cleaning the waste properly.",
        sample2: "Untreated sewage is a huge problem in fast-growing cities, because building proper treatment systems is expensive and the population is growing faster than the infrastructure, so much of it still flows straight into rivers and lakes.",
        why: "The answers give specific causes and explain them. 'Released into rivers', 'without proper treatment', 'fertilisers and pesticides', 'weak enforcement', 'untreated sewage' and 'faster than the infrastructure' show topic-specific vocabulary.",
      },
      {
        q: "Should access to beaches and lakes be free for everyone?",
        tip: "Give both sides and your view.",
        ideas: ["natural spaces belong to all", "private resorts", "fees for cleaning"],
        sample: "In principle, yes, because natural places like the sea and lakes belong to everyone, not just people who can afford expensive resorts. In some areas, hotels have taken over whole beaches, which I think is unfair to local people. That said, a small fee at very popular spots can be reasonable if the money is clearly used for cleaning and safety, such as lifeguards, rather than for profit.",
        sample2: "I'd say the shore itself should always be public, but services like sunbeds, parking or showers can be paid for. That way, everyone can still walk and swim there, while the people who want extra comfort cover the costs.",
        why: "Both answers take a clear position with a sensible condition. 'In principle', 'belong to everyone', 'taken over whole beaches', 'That said', 'lifeguards', 'rather than for profit' and 'cover the costs' show high-level control.",
      },
      {
        q: "How can tourism near rivers and seas be made more sustainable?",
        tip: "Suggest practical solutions.",
        ideas: ["limits on building", "rubbish collection", "involving local people"],
        sample: "First, governments need to control building along the coast, because too many hotels destroy the very scenery tourists come for. Good rubbish collection and bans on single-use plastic at beaches can make a big difference too. I also think local communities should be involved and benefit from tourism, because when people earn a living from a clean river or beach, they have a strong reason to protect it.",
        sample2: "Educating visitors helps. Simple signs, guided tours and fines for leaving rubbish can change behaviour, and some places now limit the number of boats or swimmers in sensitive areas to protect fish and coral. Tourism only stays sustainable if visitors understand why the rules exist.",
        why: "The answers propose practical, well-reasoned solutions. 'Destroy the very scenery', 'single-use plastic', 'earn a living from', 'a strong reason to protect it', 'sensitive areas' and 'coral' show precise, sophisticated vocabulary.",
      },
    ],
    part3Study: {
      grammar: [
        ["Passive with 'is released'", "waste from factories that is released into rivers without proper treatment", "Focuses on what happens to the waste."],
        ["'the very' + noun for emphasis", "destroy the very scenery tourists come for", "Stresses that it is exactly that thing."],
        ["'That way' for a result", "That way, everyone can still walk and swim there", "Explains the result of a suggestion."],
      ],
      vocab: [
        ["fertilisers", "chemicals that help plants grow"],
        ["sewage", "dirty water and waste from toilets"],
        ["enforcement", "making sure people obey rules"],
        ["sustainable", "able to continue without harming the environment"],
        ["infrastructure", "basic systems like roads, water and power"],
      ],
      phrases: ["a calming effect", "along the shore", "taken over whole beaches", "earn a living from"],
      idioms: [["That said", "however (used to add a contrasting point)"]],
      sentences: ["When people earn a living from a clean river or beach, they have a strong reason to protect it."],
    },
  },
];
