import type { Part2Card } from "../types";

/** More Part 2 cards added 24 Dec 2026 for mocks 61+ (original, Academic IELTS style). */
export const PART2_T: Part2Card[] = [
  {
    id: "p2-pleasant-surprise",
    part: 2,
    topic: "experiences",
    title: "A pleasant surprise",
    cue: "Describe a time when you had a pleasant surprise.",
    points: ["when it happened", "who was involved", "what the surprise was"],
    explain: "and explain why it was a pleasant surprise.",
    thinking: [
      "Choose a surprise with a clear moment: a party, a visit, a gift, good news.",
      "Explain what you expected first, so the surprise is clear.",
      "Say why it mattered: who organised it, what it showed you.",
    ],
    samples: [
      {
        approach: "What I expected → what really happened → why it meant so much",
        notes: ["my graduation day", "thought my parents couldn't come", "my brother brought them from the village", "saw them in the hall", "first time in the city, proud"],
        text: `The pleasant surprise I'd like to describe happened on the day I graduated from university, about a year and a half ago.

My parents live in a small village in the countryside, around eight hours from the city by bus. A few weeks before the ceremony, my mother phoned to say that they couldn't come, because my father had hurt his back and the harvest was about to start. I told her it was fine, but honestly, I was quite disappointed, because I'm the first person in my family to go to university.

On the morning of the ceremony, I put on my gown and went to the hall with my friends. My older brother, who works in the city, had said he'd come, so I was looking for him in the crowd. Then I spotted him near the entrance, waving, and standing right next to him were my mum and dad.

I honestly couldn't believe my eyes. It turned out that my brother had secretly arranged everything. He'd driven to the village the day before, picked them up and brought them to the city overnight, with my dad lying on the back seat with a cushion behind his back.

What made it such a special surprise was that it was my parents' first time in the city in more than ten years, and they'd made a huge effort to be there. During the ceremony, I could see my father sitting very straight, trying not to show that his back hurt, and my mother taking photos of absolutely everything.

Afterwards, my dad told me it was the proudest day of his life. I don't think I've ever been happier.`,
        why: {
          fc: "A clear story that sets up the expectation, reveals the surprise at the right moment and explains its meaning. Linking is natural and varied ('A few weeks before', 'On the morning of', 'Then', 'It turned out that', 'Afterwards').",
          lr: "Precise and idiomatic: 'harvest', 'gown', 'spotted', 'couldn't believe my eyes', 'secretly arranged', 'overnight', 'made a huge effort', 'the proudest day of his life'.",
          gra: "A wide range used accurately: past perfect in reported speech, inversion for effect ('standing right next to him were my mum and dad'), 'It turned out that', a cleft sentence ('What made it such a special surprise was') and present perfect with a comparative.",
          pr: "To imitate: a quieter tone for the disappointment, a pause and rising excitement at the surprise, and stress on 'secretly', 'huge effort' and 'proudest'.",
        },
        study: {
          grammar: [
            ["Inversion after a place phrase", "standing right next to him were my mum and dad", "Puts the subject at the end for dramatic effect."],
            ["Cleft sentence with 'What'", "What made it such a special surprise was that", "Emphasises the main reason."],
            ["Present perfect with 'ever' + comparative", "I don't think I've ever been happier.", "Says this was the best feeling in your life."],
          ],
          vocab: [
            ["ceremony", "a formal event, such as a graduation"],
            ["harvest", "the time when crops are collected"],
            ["gown", "a long loose piece of clothing worn at a graduation"],
            ["spotted", "saw or noticed"],
            ["overnight", "during the night"],
          ],
          phrases: ["secretly arranged everything", "picked them up", "made a huge effort", "the proudest day of his life"],
          idioms: [["couldn't believe my eyes", "was very surprised by what I saw"]],
          sentences: ["I don't think I've ever been happier."],
        },
      },
      {
        approach: "A surprise from a stranger, told as a short story",
        notes: ["lost my wallet in a taxi", "a business trip, Da Nang", "gave up hope", "the driver came to my hotel", "kindness, trust in people"],
        text: `I want to talk about a surprise I had a couple of years ago while I was on a business trip to the coast. It isn't a party or a present, but it's one of the nicest surprises I've ever had.

On the first evening, I took a taxi from the airport to my hotel. I was tired and in a hurry, and it was only when I got to reception that I realised my wallet was missing. It must have fallen out of my pocket on the back seat. Inside were my ID card, two bank cards and quite a lot of cash.

I felt sick. I called the taxi company, but because I'd paid in cash and hadn't kept the receipt, they couldn't tell which car it was. I spent the evening cancelling my cards and trying to work out how I would get through the next three days, and I had pretty much given up hope of seeing the wallet again.

Then, at about eleven o'clock that night, the receptionist rang my room to say there was someone downstairs for me. I went down, and there was the taxi driver, holding my wallet. He'd found it after his shift, looked at my ID card, remembered dropping me off and driven back across the city to return it. Nothing was missing, not even a single note.

I tried to give him some money as a thank-you, but he refused at first, and only accepted it when I insisted that it was for his children.

It was a pleasant surprise because I'd expected the worst. It completely changed my mood, and it reminded me that most people are honest, even when nobody is watching.`,
        why: {
          fc: "Clearly told with a problem, a low point, an unexpected turn and a reflection. Sequencing is smooth ('On the first evening', 'it was only when', 'Then, at about eleven o'clock', 'I tried to'), and the ending links back to the title.",
          lr: "Natural, precise vocabulary: 'in a hurry', 'reception', 'I felt sick', 'cancelling my cards', 'get through', 'given up hope', 'his shift', 'dropping me off', 'insisted', 'expected the worst'.",
          gra: "Accurate and varied: 'it was only when ... that', modal perfect ('must have fallen'), inversion ('Inside were my ID card'), past perfect for earlier actions, and a series of past perfect verbs in one sentence.",
          pr: "To imitate: a worried tone for losing the wallet, a pause before 'there was the taxi driver', and stress on 'not even a single note' and 'honest'.",
        },
        study: {
          grammar: [
            ["'it was only when ... that'", "it was only when I got to reception that I realised my wallet was missing", "Emphasises the moment you understood something."],
            ["Modal perfect for a guess", "It must have fallen out of my pocket on the back seat", "A confident guess about what happened."],
            ["Inversion after a place word", "Inside were my ID card, two bank cards and quite a lot of cash", "Puts the important list at the end."],
          ],
          vocab: [
            ["reception", "the desk at a hotel where guests are welcomed"],
            ["receipt", "a piece of paper showing what you paid"],
            ["shift", "a period of work"],
            ["insisted", "said firmly that something must happen"],
          ],
          phrases: ["in a hurry", "I felt sick", "get through the next three days", "dropping me off"],
          idioms: [
            ["given up hope", "stopped believing something good would happen"],
            ["expected the worst", "thought the worst possible thing would happen"],
          ],
          sentences: ["most people are honest, even when nobody is watching"],
        },
      },
    ],
    language: ["couldn't believe my eyes", "secretly arranged", "made a huge effort", "given up hope", "expected the worst", "it turned out that"],
    part3: [
      {
        q: "Do people in your country like surprise parties?",
        tip: "Give an opinion with examples.",
        ideas: ["birthdays among young people", "older people prefer plans", "social media"],
        sample: "Young people do, especially for birthdays. Friends often plan a surprise with a cake and decorations and film the moment the person walks in, so they can post it online. Older people tend to prefer traditional family gatherings where everyone knows what's happening. Surprises have become more elaborate in recent years, partly because of social media. Some people now spend a lot of money on decorations and gifts, and I sometimes feel the video becomes more important than the moment itself.",
        sample2: "It depends on the person. Some people love being the centre of attention, but others feel embarrassed or even stressed when they're surprised in front of a crowd. A good friend should know which kind of person they're planning for.",
        why: "Both answers give a clear view and explain differences between people. 'Film the moment', 'tend to prefer', 'the centre of attention', 'in front of a crowd' and 'which kind of person they're planning for' show precise, flexible language.",
      },
      {
        q: "Why do some people dislike surprises?",
        tip: "Give reasons linked to personality.",
        ideas: ["like to be in control", "not prepared", "bad surprises"],
        sample: "Some people like to feel in control of their lives, and a surprise takes that away. They might not be dressed properly or they might have had other plans, which can make the experience uncomfortable rather than enjoyable. I think the key is knowing the person well. A shy friend might hate a big surprise party, but would love a small, unexpected gesture, like a handwritten note or their favourite snack on a stressful day.",
        sample2: "I think it's partly experience. If someone has had a lot of bad surprises, such as sudden bills or bad news, they might start to associate any surprise with worry, even a pleasant one from people who love them.",
        why: "The answers give developed reasons connected to personality and experience. 'Feel in control', 'takes that away', 'uncomfortable rather than enjoyable' and 'associate any surprise with worry' are natural and accurate.",
      },
      {
        q: "Is it better to give people a surprise gift or ask them what they want?",
        tip: "Give both sides and your opinion.",
        ideas: ["shows thought", "risk of wrong gift", "practical"],
        sample: "A surprise gift shows that you've thought about the person, which is what makes it special. But there's always a risk that they won't like it, so for expensive things, I think it's more sensible to ask, or to give them a choice. Personally, I like gifts that are useful and personal at the same time, so I often listen carefully to what friends mention wanting during the year and then surprise them with it later.",
        sample2: "For close friends and family, I prefer surprises, because you know them well enough to choose. For colleagues or people you don't know so well, asking is safer and avoids wasting money on something that will sit in a drawer.",
        why: "Both answers weigh both sides and add conditions. 'Thought about the person', 'more sensible', 'well enough to choose', 'avoids wasting money' and 'sit in a drawer' show careful reasoning and natural phrasing.",
      },
      {
        q: "How can unexpected events be good for people?",
        tip: "Give examples of positive effects.",
        ideas: ["new opportunities", "learning to adapt", "breaking routine"],
        sample: "Unexpected events can push people out of their comfort zone. Losing a job, for example, is stressful at first, but some people end up finding a career they enjoy much more. Without the shock, they might never have looked for something new. On a smaller scale, unexpected events like meeting a stranger on a trip or a cancelled plan can lead to new friendships and experiences, so I think a bit of unpredictability makes life richer.",
        sample2: "They teach us to adapt. When plans change suddenly, we have to think creatively and solve problems quickly, which is a skill that's valuable in every part of life. And sometimes they simply break a boring routine.",
        why: "The answers give developed examples and explain the benefits. 'Push people out of their comfort zone', 'end up finding', 'might never have looked', 'adapt' and 'break a boring routine' show sophisticated, accurate range.",
      },
    ],
    part3Study: {
      grammar: [
        ["'rather than' for contrast", "uncomfortable rather than enjoyable", "Compares two possible results."],
        ["'well enough to' + verb", "you know them well enough to choose", "Says you have enough of a quality to do something."],
        ["'might never have' + past participle", "they might never have looked for something new", "Imagines a different past result."],
      ],
      vocab: [
        ["decorations", "things used to make a place look attractive for a party"],
        ["associate", "connect in your mind"],
        ["sensible", "showing good judgement"],
        ["adapt", "change to suit a new situation"],
      ],
      phrases: ["the centre of attention", "feel in control", "sit in a drawer", "break a boring routine"],
      idioms: [["out of their comfort zone", "into a situation that is new and difficult"]],
      sentences: ["A good friend should know which kind of person they're planning for."],
    },
  },
  {
    id: "p2-history-period",
    part: 2,
    topic: "society",
    title: "A period in history you would like to know more about",
    cue: "Describe a period in history that you would like to know more about.",
    points: ["what period it is", "what you already know about it", "how you could learn more"],
    explain: "and explain why you would like to know more about it.",
    thinking: [
      "Choose a period you can say something about: an ancient empire, a revolution, your country's past.",
      "Give two or three facts you know, then admit what you don't know.",
      "Reasons can be curiosity, family links, or what it teaches about today.",
    ],
    samples: [
      {
        approach: "The period → what I know → what puzzles me → how I'd find out",
        notes: ["the Silk Road, around 1,300 years ago", "trade between China and Europe", "goods, ideas, religions travelled", "how did traders communicate?", "documentaries, a museum, travel"],
        text: `The period I'd love to know more about is the time when the Silk Road was at its busiest, roughly between the seventh and the tenth centuries.

What I know already is fairly basic. The Silk Road wasn't actually one road, but a huge network of routes that connected China with Central Asia, the Middle East and eventually Europe. Traders carried silk, tea and porcelain westwards, and brought back things like glass, horses and spices. But it wasn't only goods that travelled. Religions, languages, inventions such as paper-making, and unfortunately diseases, spread along the same routes.

What fascinates me is the everyday reality of it. I'd really like to know how traders from completely different cultures managed to communicate and trust each other, when they didn't share a language or a currency. I'm also curious about the cities along the route, places like Samarkand, which must have been incredibly diverse, with people from dozens of countries living side by side.

As for how I could learn more, there are some excellent documentaries online, and I've started reading a history book about it, although progress is slow. I'd also love to visit the museum in Xi'an, where the route began, and one day maybe travel through Uzbekistan to see some of the old trading cities for myself.

The main reason I'm interested is that I think it shows that globalisation isn't a modern idea. People were exchanging products and ideas across continents more than a thousand years ago, and many of the challenges they faced, like misunderstandings between cultures, are still relevant today.`,
        why: {
          fc: "Logically organised by the cue card points with clear signposting ('What I know already', 'What fascinates me', 'As for how I could learn more', 'The main reason'). Ideas are developed with examples rather than just listed.",
          lr: "Precise academic vocabulary used naturally: 'a huge network of routes', 'porcelain', 'westwards', 'spices', 'currency', 'incredibly diverse', 'side by side', 'globalisation', 'still relevant'.",
          gra: "A wide range used accurately: 'it wasn't only ... that', cleft sentences ('What fascinates me is'), embedded questions ('how traders ... managed to communicate'), modal perfect ('must have been'), and 'although'.",
          pr: "To imitate: careful pronunciation of names (Samarkand, Xi'an, Uzbekistan), stress on 'one road' versus 'network', and an interested, curious tone.",
        },
        study: {
          grammar: [
            ["'it wasn't only ... that'", "it wasn't only goods that travelled", "Emphasises that more things were involved."],
            ["Embedded question", "how traders from completely different cultures managed to communicate", "Asks a question inside a sentence."],
            ["Modal perfect for a guess", "which must have been incredibly diverse", "A strong guess about the past."],
          ],
          vocab: [
            ["porcelain", "fine, white china for cups and plates"],
            ["spices", "dried plant parts used to flavour food"],
            ["currency", "the money used in a country"],
            ["diverse", "including many different types"],
            ["globalisation", "the process of the world becoming more connected"],
          ],
          phrases: ["a huge network of routes", "side by side", "As for", "for myself"],
          idioms: [["at its busiest", "at the time with the most activity"]],
          sentences: ["globalisation isn't a modern idea"],
        },
      },
      {
        approach: "My own country's past, linked to my family",
        notes: ["the 1980s in my country", "hard times, food coupons", "my grandparents' stories", "interview them, old photos, newspapers", "understand my family and how fast things changed"],
        text: `I'd like to talk about a fairly recent period in my own country's history, the years before the big economic reforms in the mid-1980s.

I know a little about it, mainly from school and from my grandparents. It was a very difficult time. Most businesses were owned by the state, and many things, like rice, meat and cloth, were rationed. Families were given coupons, and they had to queue for hours to exchange them for basic food. My grandmother has told me that she sometimes waited in line before dawn, only to find that the shop had run out.

But I realise that what I know is quite general, and there's a lot I don't understand. For example, I'd like to know how ordinary people actually managed day to day, what they did for fun, and how they felt when the reforms came and life started to change so quickly.

The best way to learn more would be to talk properly to my grandparents while I still can. I'd like to record interviews with them and ask them to go through their old photo albums with me. I could also look at newspapers from that time in the national library, and I've seen that there are a few good documentaries made by local filmmakers.

I'm interested for two reasons. Firstly, it's my family's story, and I feel I should know it in more detail. Secondly, my country has changed so fast in just one generation that people my age find it hard to imagine how life used to be. I think understanding those years would help me appreciate what we have now, and why my grandparents never waste anything.`,
        why: {
          fc: "Coherent and personal, moving from what is known to what is not, then how to find out and two clear reasons. Linking is natural ('But I realise', 'For example', 'The best way', 'Firstly', 'Secondly').",
          lr: "Precise vocabulary for history and society: 'economic reforms', 'owned by the state', 'rationed', 'coupons', 'run out', 'day to day', 'filmmakers', 'one generation', 'appreciate'.",
          gra: "Accurate range: passives ('were owned', 'were rationed', 'were given'), present perfect for reported experience, 'only to find that', embedded questions, 'while I still can', and a second conditional idea ('would help me').",
          pr: "To imitate: a serious, reflective tone, clear stress on 'rationed', 'before dawn' and 'so fast', and steady pacing through the list of reasons.",
        },
        study: {
          grammar: [
            ["Passive voice for systems", "Most businesses were owned by the state", "Focuses on what happened, not who did it."],
            ["'only to find that'", "only to find that the shop had run out", "Introduces a disappointing result."],
            ["'while I still can'", "talk properly to my grandparents while I still can", "Means before it becomes impossible."],
          ],
          vocab: [
            ["reforms", "changes made to improve a system"],
            ["rationed", "limited to a fixed amount for each person"],
            ["coupons", "papers you exchange for goods"],
            ["generation", "people born around the same time"],
          ],
          phrases: ["day to day", "go through their old photo albums", "in more detail", "how life used to be"],
          idioms: [["run out", "have none left"]],
          sentences: ["my country has changed so fast in just one generation that people my age find it hard to imagine how life used to be"],
        },
      },
    ],
    language: ["at its busiest", "a huge network", "side by side", "as for", "owned by the state", "while I still can"],
    part3: [
      {
        q: "Why is it important for young people to learn history?",
        tip: "Give two or three reasons.",
        ideas: ["understand the present", "avoid mistakes", "identity"],
        sample: "History helps us understand why the world is the way it is today. Borders, conflicts and even the languages we speak all have historical causes. Without that knowledge, young people might find current events confusing or easy to misunderstand. History also teaches important skills, like comparing different sources and questioning who wrote an account and why, which helps young people deal with all the information they see online.",
        sample2: "It gives people a sense of identity. Knowing where your family and your country came from, and what earlier generations went through, can make you feel more connected to them and more grateful for what you have.",
        why: "Both answers give developed reasons with examples. 'The way it is today', 'historical causes', 'easy to misunderstand', 'a sense of identity' and 'what earlier generations went through' show precise, academic language.",
      },
      {
        q: "Is history taught well in schools in your country?",
        tip: "Give an opinion with examples.",
        ideas: ["memorising dates", "not interesting", "improving"],
        sample: "Not always, in my experience. A lot of the lessons focused on memorising dates and names for the exam, so many students found it boring. If teachers used more stories, films and discussions, I think students would remember much more. Things are improving, though. Some teachers now use projects where students interview their grandparents about the past, and that turns history into something personal and real rather than something in a textbook.",
        sample2: "It's improving. Some schools now take students to museums and historical sites, and teachers ask them to research their own family history, which makes the subject feel much more personal and relevant to their lives.",
        why: "The answers give an opinion with examples and suggestions. 'In my experience', 'memorising dates', 'If teachers used ..., students would remember', 'historical sites' and 'personal and relevant' show good control of conditionals.",
      },
      {
        q: "How can museums make history more interesting?",
        tip: "Suggest practical ideas.",
        ideas: ["interactive displays", "virtual reality", "real stories"],
        sample: "Interactive displays help a lot. Instead of just reading labels, visitors could touch copies of objects, listen to recordings or use virtual reality to walk through an ancient city. That's especially important for children, who learn by doing. Museums could also connect history to the present, for example by showing how something from the past still affects people's daily lives, so visitors see why it matters to them personally.",
        sample2: "Telling real people's stories is very powerful. A display about one ordinary family during a war is often more moving than a list of battles. Museums could also hold evening events and talks to attract younger visitors.",
        why: "Both answers give practical suggestions and explain their effect. 'Interactive displays', 'virtual reality', 'learn by doing', 'more moving than a list of battles' and 'attract younger visitors' show precise, natural vocabulary.",
      },
      {
        q: "Can we really learn from the mistakes of the past?",
        tip: "Give a balanced opinion.",
        ideas: ["some lessons learned", "history repeats", "different contexts"],
        sample: "To some extent. Many countries have made laws and built institutions specifically to prevent past disasters from happening again, such as international agreements after major wars. So some important lessons have clearly been learned and passed on. On the other hand, history also shows that people often repeat the same mistakes, especially when the generation that lived through a disaster is no longer alive to remind everyone what happened.",
        sample2: "I'm a little doubtful. Every generation seems to think its situation is completely new, so people often repeat similar mistakes in a slightly different form. Knowing history helps, but only if leaders actually pay attention to it.",
        why: "The answers give balanced, nuanced views. 'To some extent', 'built institutions', 'prevent past disasters from happening again', 'a little doubtful', 'in a slightly different form' and 'pay attention to it' show sophisticated reasoning.",
      },
    ],
    part3Study: {
      grammar: [
        ["Second conditional for suggestions", "If teachers used more stories, films and discussions, I think students would remember much more", "Imagines a change and its result."],
        ["'prevent ... from' + -ing", "prevent past disasters from happening again", "Says something stops an event."],
        ["'only if' for a strict condition", "Knowing history helps, but only if leaders actually pay attention to it", "Gives the one condition needed."],
      ],
      vocab: [
        ["identity", "who someone is and where they belong"],
        ["interactive", "allowing people to take part"],
        ["institutions", "large organisations such as courts or parliaments"],
        ["doubtful", "not sure, unlikely to believe"],
      ],
      phrases: ["the way it is today", "a sense of identity", "learn by doing", "To some extent"],
      idioms: [["went through", "experienced something difficult"]],
      sentences: ["A display about one ordinary family during a war is often more moving than a list of battles."],
    },
  },
];
