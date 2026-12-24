import type { Part2Card } from "../types";

export const PART2_F: Part2Card[] = [
  {
    id: "p2-family-member",
    part: 2,
    topic: "people",
    title: "A family member you are close to",
    cue: "Describe a family member you are close to.",
    points: ["who this person is", "what this person is like", "what you do together"],
    explain: "and explain why you are close to this person.",
    thinking: [
      "Pick one person and one or two personality traits; prove each trait with a short example.",
      "'What you do together' should include a routine and one specific memory.",
      "For 'why close', think of trust, shared interests, or a time they supported you.",
    ],
    samples: [
      {
        approach: "Traits with examples → shared routine → why close",
        notes: ["older sister Mai, 6 years older", "calm, honest, funny", "Sunday breakfast pho, long walks", "helped me choose university", "she listens, doesn't judge"],
        text: `I'm going to talk about my older sister, Mai, who's six years older than me and works as an accountant in Hanoi.

If I had to describe her in a few words, I'd say she's calm, honest and surprisingly funny. She's the kind of person who stays relaxed when everyone else is panicking. When our kitchen caught fire a few years ago, for example, she was the one who turned off the gas and grabbed the fire blanket while the rest of us were just shouting. She's also brutally honest; if I ask her opinion about a dress or an essay, she'll tell me exactly what she thinks, which isn't always pleasant, but it's always useful.

These days we live in the same city, so we have a little tradition: every Sunday morning we go for a bowl of pho at the same small place near the lake, and then we take a long walk around the water and talk about our week. It sounds simple, but it's honestly the highlight of my weekend.

The main reason we're so close is the way she supported me when I was choosing a university. My parents wanted me to study economics, but I really wanted to become a teacher. Mai sat down with them and explained, very patiently, why teaching suited me. Without her, I'm not sure I'd have had the courage to follow my own path.

Above all, she listens without judging. I can tell her things I wouldn't tell anyone else, and I know they'll stay between us. I hope I can be that kind of person for her too.`,
        why: {
          fc: "Each trait is supported by an example, then the talk moves to a routine and a key reason, ending with a reflective summary. Linking is natural and varied ('If I had to describe her', 'These days', 'The main reason', 'Above all').",
          lr: "Precise character vocabulary: 'brutally honest', 'stays relaxed when everyone else is panicking', 'listens without judging', 'follow my own path', 'stay between us'.",
          gra: "Complex and accurate: second conditional ('If I had to describe her… I'd say'), relative clauses, past continuous for background, third conditional ('I'm not sure I'd have had the courage'), and 'the kind of person who'.",
          pr: "To imitate: a warm, affectionate tone, stress on 'BRUtally honest', and a slight pause before the final sentence.",
        },
        study: {
          grammar: [
            ["'If I had to describe her …, I'd say …'", "If I had to describe her in a few words, I'd say she's calm, honest and surprisingly funny", "A natural way to start describing a person."],
            ["'the kind of person who …'", "She's the kind of person who stays relaxed when everyone else is panicking", "Describes typical behaviour."],
            ["Mixed/third conditional with 'Without'", "Without her, I'm not sure I'd have had the courage to follow my own path", "Shows how important someone's help was."],
          ],
          vocab: [
            ["accountant", "a person who keeps financial records"],
            ["panicking", "feeling sudden strong fear"],
            ["brutally honest", "very direct, even when the truth hurts"],
            ["courage", "the ability to do something difficult or frightening"],
            ["judging", "forming a negative opinion of someone"],
          ],
          phrases: ["surprisingly funny", "brutally honest", "the highlight of my weekend", "follow my own path", "listens without judging"],
          idioms: [["stay between us", "remain secret; not be told to others"]],
          sentences: ["She's the kind of person who stays relaxed when everyone else is panicking."],
        },
      },
      {
        approach: "An unexpected choice: grandmother as a best friend",
        notes: ["grandmother, 78", "sharp, stubborn, curious", "cooking lessons, phone calls", "learning to use a smartphone", "her life stories; perspective"],
        text: `The family member I feel closest to might be a slightly unexpected choice: my grandmother on my mother's side, who's seventy-eight.

She's tiny, maybe one metre fifty, but she has a very strong personality. She's sharp, stubborn and incredibly curious. Even now, she reads the newspaper every morning and has an opinion about everything, from politics to the price of vegetables.

When I was a child, she looked after me while my parents were at work, so we spent hours together. She taught me how to cook, how to bargain at the market and, more importantly, how to stand up for myself. These days, I live in another city, but we talk on the phone at least three times a week. Last year I taught her how to make video calls, which took a lot of patience on both sides! Now she calls me at random times just to show me what she's cooking.

The reason we're so close is that she treats me like an adult and always has. When I have a problem, she doesn't just tell me what to do. She tells me a story from her own life, about growing up during difficult times or raising five children with very little money, and somehow her story puts my problem into perspective. Things that seem like a disaster to me suddenly look quite small.

I know I won't have her forever, so I've started writing down her recipes and stories in a notebook. I think one day it'll be one of the most valuable things I own.`,
        why: {
          fc: "Well organised from description to shared history, the present relationship, the reason for closeness, and a forward-looking ending. Ideas are extended naturally and the humour ('patience on both sides') sounds spontaneous.",
          lr: "Rich and precise: 'sharp, stubborn and incredibly curious', 'bargain at the market', 'stand up for myself', 'at random times', 'puts my problem into perspective', 'one of the most valuable things I own'.",
          gra: "A wide range used accurately: present perfect ('and always has'), 'while' clauses, gerunds after prepositions, reported structures ('doesn't just tell me what to do'), future forms and relative clauses.",
          pr: "To imitate: a lively rhythm in the list 'SHARP, STUBborn and inCREDibly CURious', and a softer, slower delivery in the last paragraph.",
        },
        study: {
          grammar: [
            ["Short present perfect tag 'and always has'", "she treats me like an adult and always has", "Shows something has been true all your life."],
            ["'doesn't just … She …'", "she doesn't just tell me what to do. She tells me a story from her own life", "Shows someone does more than expected."],
            ["Future with 'I won't have …'", "I know I won't have her forever", "A gentle way to talk about something sad."],
          ],
          vocab: [
            ["stubborn", "not willing to change your mind"],
            ["curious", "wanting to learn and know things"],
            ["bargain", "argue about the price"],
            ["perspective", "a sensible way of judging how important something is"],
            ["valuable", "very important or worth a lot"],
          ],
          phrases: ["a slightly unexpected choice", "a very strong personality", "at random times", "patience on both sides", "puts my problem into perspective"],
          idioms: [["stand up for myself", "defend yourself and your opinions"]],
          sentences: ["somehow her story puts my problem into perspective"],
        },
      },
    ],
    language: ["the kind of person who", "brutally honest", "follow my own path", "listens without judging", "stand up for myself", "puts it into perspective"],
    part3: [
      {
        q: "Are families in your country as close as they used to be?",
        tip: "Compare past and present with reasons.",
        ideas: ["extended families split up", "work in big cities", "still strong at Tet"],
        sample: "In some ways, they're less close physically. In the past, three generations often lived under one roof, but now many young people move to big cities for work. However, emotionally I think families are still very close; technology helps, and almost everyone still goes home for Tet. In my own family, for example, we have a group chat where my grandmother sends photos of her garden every morning, so even though we live in different cities, we're part of each other's daily lives.",
        sample2: "Not quite. Busy schedules mean families eat together less often, and teenagers spend a lot of time on their own devices. But there's also been a positive change: fathers are much more involved in raising children now than they were a generation ago.",
        why: "Both answers compare past and present with clear reasons and a balancing point. Phrases like 'under one roof', 'busy schedules' and 'much more involved in raising children', and accurate comparatives, show Band 9 range and coherence.",
      },
      {
        q: "What role do grandparents play in families today?",
        tip: "Describe practical and emotional roles.",
        ideas: ["childcare", "passing on traditions", "advice"],
        sample: "A huge role, especially in Vietnam. With both parents usually working, grandparents often take care of young children during the day. They also pass on traditions, like cooking and family customs, that might otherwise be forgotten. The downside is that it can be exhausting for older people, and there can be disagreements about how children should be raised, so I think families need to show grandparents a lot of appreciation for what they do.",
        sample2: "I'd say they're the family's memory and its safety net. They have time and patience that busy parents often lack, and they can offer advice based on long experience. At the same time, some disagree with modern parenting styles, which can cause tension.",
        why: "Each answer identifies practical and emotional roles, with the second adding a realistic complication. Metaphors ('the family's memory and its safety net'), relative clauses and passive forms ('might otherwise be forgotten') show sophisticated language.",
      },
      {
        q: "Is it better for children to grow up in a large family or a small one?",
        tip: "Compare both and give your view.",
        ideas: ["large: sharing, company", "small: attention, resources", "depends on relationships"],
        sample: "Both have advantages. In a large family, children learn to share, compromise and look after each other, and they're rarely lonely. In a small family, parents can give each child more attention and money for education. Personally, I think the quality of relationships matters more than the number of people. I grew up as one of two children, and although I sometimes envied friends with lots of cousins in the house, I think my parents were able to support my studies in a way that larger families couldn't always manage.",
        sample2: "I'd lean towards a large family. Growing up with several brothers and sisters teaches you social skills you can't really learn any other way, like dealing with conflict every day. Children from small families can become a bit used to getting everything their own way.",
        why: "Both answers compare clearly and reach a reasoned conclusion. Phrases such as 'the quality of relationships matters more than the number', 'I'd lean towards' and 'getting everything their own way' show precision and natural fluency.",
      },
      {
        q: "How can busy families spend more time together?",
        tip: "Suggest practical ideas and explain why they work.",
        ideas: ["meals without phones", "weekend activities", "shared chores"],
        sample: "One simple thing is to protect family meals, ideally with phones away. Even twenty minutes of talking over dinner every day adds up. Families could also plan one fixed activity at the weekend, like a walk or a trip to the market, so it becomes a habit rather than something they never get round to. What matters most, I think, is consistency. A short, regular moment together does more for a family than an expensive holiday once a year that everyone is too tired to enjoy.",
        sample2: "I think doing ordinary tasks together can count as quality time. Cooking, cleaning or shopping as a family turns chores into chances to talk. It's more realistic than waiting for a free weekend, which busy families rarely have.",
        why: "The answers offer practical, well-explained suggestions. Natural expressions like 'adds up', 'never get round to' and 'quality time', and the clear contrast in 'more realistic than waiting for…', demonstrate full flexibility.",
      },
    ],
    part3Study: {
      grammar: [
        ["'might otherwise be forgotten'", "family customs, that might otherwise be forgotten", "Shows what would happen without someone's action."],
        ["'more … now than they were …'", "fathers are much more involved in raising children now than they were a generation ago", "Compares people in two periods."],
        ["'rather than' to contrast results", "so it becomes a habit rather than something they never get round to", "Shows the result you want versus the one you don't."],
      ],
      vocab: [
        ["tension", "a feeling of disagreement and stress"],
        ["compromise", "agree by each giving up something"],
        ["chores", "regular jobs at home"],
        ["safety net", "something that helps you when things go wrong"],
        ["schedules", "plans of when things happen"],
      ],
      phrases: ["under one roof", "busy schedules", "pass on traditions", "I'd lean towards", "quality time"],
      idioms: [
        ["adds up", "add up = become a large amount over time"],
        ["never get round to", "never find time to do"],
        ["getting everything their own way", "always having what they want"],
      ],
      sentences: ["Personally, I think the quality of relationships matters more than the number of people."],
    },
  },
  {
    id: "p2-interesting-stranger",
    part: 2,
    topic: "people",
    title: "An interesting person you met",
    cue: "Describe an interesting person you met recently.",
    points: ["who this person is", "where and how you met", "what you talked about"],
    explain: "and explain why you found this person interesting.",
    thinking: [
      "A stranger works well: you can describe the setting and how the conversation started.",
      "Focus on one or two things they said that surprised you.",
      "'Why interesting' can be their life story, their attitude, or how they changed your thinking.",
    ],
    samples: [
      {
        approach: "Setting → conversation → lesson",
        notes: ["old man on overnight train to Hue", "retired engineer, 80, travelling alone", "built bridges after the war", "learning English on his phone", "never too old to learn"],
        text: `I'd like to talk about an elderly man I met on an overnight train from Hanoi to Hue a few months ago.

I was travelling with a friend, and we shared a sleeper compartment with him. At first, I assumed he'd just want to sleep, but as soon as the train left the station, he took out a bag of oranges, offered us some, and started chatting.

It turned out he was eighty years old and travelling on his own to visit a friend he hadn't seen in almost fifty years. He was a retired civil engineer, and he told us that after the war he'd spent nearly two decades building bridges in central Vietnam. He pointed out of the window at a couple of them as we passed, with obvious pride.

What surprised me most, though, was that he was learning English. He showed me an app on his phone and asked me to check his pronunciation of some sentences. He said that his grandchildren were always speaking English to each other and he refused to be left out of the conversation. He practised with me for almost an hour, and he kept laughing at his own mistakes.

I found him fascinating because he completely changed my idea of what being old means. A lot of people his age believe their learning days are over, but he was more curious than many of my classmates. Since then, whenever I feel I'm too busy or too tired to learn something new, I think of him on that train, repeating 'Nice to meet you' with a huge smile.`,
        why: {
          fc: "Clear narrative with a setting, a turn ('It turned out'), a surprising detail ('What surprised me most, though') and a reflection. Excellent cohesion and no loss of pace.",
          lr: "Precise and natural: 'sleeper compartment', 'retired civil engineer', 'with obvious pride', 'refused to be left out', 'their learning days are over', 'changed my idea of'.",
          gra: "Varied tenses including past perfect ('hadn't seen', 'he'd spent'), reported speech, passive infinitive ('to be left out'), cleft sentences, and gerund subjects ('what being old means').",
          pr: "To imitate: a storyteller's rhythm, a pause before 'he was learning English', and a smiling tone when quoting 'Nice to meet you'.",
        },
        study: {
          grammar: [
            ["'It turned out (that) …'", "It turned out he was eighty years old and travelling on his own", "Introduces a surprising discovery."],
            ["Passive infinitive 'to be left out'", "he refused to be left out of the conversation", "Talks about something done to someone."],
            ["Cleft 'What surprised me most … was that …'", "What surprised me most, though, was that he was learning English", "Highlights the most surprising point."],
          ],
          vocab: [
            ["elderly", "old (polite)"],
            ["compartment", "a small room on a train"],
            ["retired", "no longer working because of age"],
            ["fascinating", "extremely interesting"],
            ["decades", "periods of ten years"],
          ],
          phrases: ["a sleeper compartment", "with obvious pride", "refused to be left out", "their learning days are over", "changed my idea of what being old means"],
          idioms: [["left out of the conversation", "be left out = not be included"]],
          sentences: ["he completely changed my idea of what being old means"],
        },
      },
      {
        approach: "A young person with an unusual job",
        notes: ["woman my age, coffee farmer, Da Lat", "met at a market stall", "left office job in Saigon", "organic coffee, sells online", "courage to change direction"],
        text: `The most interesting person I've met recently is a woman called Thao, who runs a small coffee farm near Da Lat. She's about my age, which is partly why she made such an impression on me.

I met her at a weekend farmers' market in Hanoi, where she had a stall selling coffee beans. I stopped to try a sample, and when I asked her a simple question about the taste, she gave me a ten-minute explanation of how altitude and rainfall affect the flavour. Her enthusiasm was so infectious that I ended up chatting with her for nearly half an hour.

She told me that, three years earlier, she'd been working in marketing for a big company in Ho Chi Minh City. She was earning a good salary, but she felt exhausted and disconnected from anything real. So she quit, moved back to her family's land, and started growing organic coffee, with no farming experience at all. The first year was a disaster, she said; a storm destroyed half her crop. But she kept going, learned from older farmers and from online courses, and now she sells her coffee to cafés all over the country.

What I found most interesting was her attitude. She talked about her failures openly and with humour, as if they were just part of the process. A lot of people I know, including me, are terrified of making the wrong career decision. Thao showed me that you can change direction and survive, even if it's hard at first. I bought two bags of her coffee, and every morning it reminds me of that conversation.`,
        why: {
          fc: "Coherent and engaging: meeting, her background, her struggle, and her attitude, ending with a personal link. Ideas are linked smoothly ('So she quit', 'But she kept going', 'What I found most interesting').",
          lr: "Wide and precise: 'altitude and rainfall', 'enthusiasm was so infectious', 'disconnected from anything real', 'organic', 'kept going', 'change direction'.",
          gra: "Excellent range: past perfect continuous ('she'd been working'), 'so… that' result clause, reported speech, 'as if they were', relative clauses and 'even if'. All accurate.",
          pr: "To imitate: lively stress on 'TEN-minute explanation', a lower tone for 'The first year was a disaster', and confident pacing at the end.",
        },
        study: {
          grammar: [
            ["Past perfect continuous", "three years earlier, she'd been working in marketing for a big company", "Describes a longer situation before another past event."],
            ["'so' + adjective + 'that'", "Her enthusiasm was so infectious that I ended up chatting with her for nearly half an hour", "Shows a cause and result."],
            ["'as if' + past (unreal)", "as if they were just part of the process", "Describes someone's attitude."],
          ],
          vocab: [
            ["altitude", "height above sea level"],
            ["infectious", "spreading quickly to others (feelings)"],
            ["disconnected", "not feeling part of something"],
            ["organic", "grown without chemicals"],
            ["terrified", "very frightened"],
          ],
          phrases: ["made such an impression on me", "her enthusiasm was so infectious", "disconnected from anything real", "change direction", "part of the process"],
          idioms: [["kept going", "keep going = continue despite problems"]],
          sentences: ["Thao showed me that you can change direction and survive, even if it's hard at first."],
        },
      },
    ],
    language: ["it turned out that", "with obvious pride", "refused to be left out", "her enthusiasm was infectious", "kept going", "change direction"],
    part3: [
      {
        q: "Is it easy to make friends with strangers?",
        tip: "Give a view with conditions and examples.",
        ideas: ["depends on personality", "travel makes it easier", "cities: people are busy"],
        sample: "It depends a lot on the situation. When you're travelling, people are more open, because you know you'll probably never see each other again, so there's less pressure. In everyday city life, though, people are usually in a hurry and a bit suspicious of strangers who start conversations. Personally, I find that small, shared situations make it easier, like waiting for a delayed train, because there's something natural to talk about and nobody feels the conversation is strange.",
        sample2: "Starting a conversation is easy; turning it into a real friendship is much harder. You need shared interests and repeated contact, which is why people tend to make friends at school, at work or in clubs rather than on the street.",
        why: "Both answers give conditions and reasons, with the second making a sharp distinction. Phrases like 'less pressure', 'a bit suspicious of strangers' and 'repeated contact' and the contrast with a semicolon show Band 9 precision.",
      },
      {
        q: "Why do some people find it easier to talk to strangers than others?",
        tip: "Personality, upbringing, culture.",
        ideas: ["introverts vs extroverts", "parents' example", "practice and confidence"],
        sample: "Personality plays a big part; extroverts gain energy from meeting people, while introverts often find it tiring. Upbringing matters too. Children whose parents chat to shopkeepers and neighbours learn that talking to strangers is normal and safe. Confidence in a language plays a part too. When I travel, I'm much more willing to chat to strangers if I can speak their language reasonably well, because I'm not worried about misunderstandings.",
        sample2: "A lot of it is about confidence and practice. People who work in sales or hospitality talk to strangers all day, so it becomes second nature. Others simply haven't had that practice, and they worry too much about saying the wrong thing.",
        why: "The answers identify several causes and explain each with an example. Accurate relative clauses ('Children whose parents…') and idioms such as 'plays a big part' and 'becomes second nature' show natural, sophisticated language.",
      },
      {
        q: "What can we learn from older people?",
        tip: "Give two or three things with an example.",
        ideas: ["perspective", "practical skills", "history"],
        sample: "Perspective, above all. Older people have lived through hard times, so they can show us that problems which feel huge today often pass. They also have practical knowledge, like traditional cooking or remedies, that isn't written down anywhere. My grandfather, for instance, taught me how to read the weather from the sky over the rice fields, which is a small thing, but it's knowledge that will disappear unless younger people take the time to learn it.",
        sample2: "We can learn history in a personal way. Reading about the past in a textbook is very different from hearing someone describe what they actually saw and felt. Older people can also teach patience, because they grew up without everything being instant.",
        why: "Each answer gives clear, developed reasons with examples. Phrases like 'lived through hard times', 'remedies', 'isn't written down anywhere' and 'without everything being instant' express abstract ideas precisely and naturally.",
      },
      {
        q: "Do you think the internet has made it easier to meet new people?",
        tip: "Discuss benefits and drawbacks.",
        ideas: ["groups and communities", "language exchange", "safety and shallow contact"],
        sample: "In many ways, yes. You can find people who share very specific interests, like a rare hobby, anywhere in the world. Language exchange apps, for example, let you practise English with native speakers. But online friendships can be shallow, and there are real safety risks. So I think the internet is a great way to start a connection, but the friendships that last usually move offline at some point, when people actually meet and spend time together.",
        sample2: "It's made it easier to meet people but not necessarily to know them. Many people have hundreds of online contacts and still feel lonely. The best results seem to come when online groups lead to real meetings, like a hiking club that organises trips.",
        why: "Both answers discuss benefits and drawbacks with examples and a thoughtful conclusion. The distinction 'easier to meet people but not necessarily to know them' and words like 'shallow' and 'safety risks' show high-level reasoning and vocabulary.",
      },
    ],
    part3Study: {
      grammar: [
        ["Relative clause with 'whose'", "Children whose parents chat to shopkeepers and neighbours learn that talking to strangers is normal and safe", "Shows possession inside a relative clause."],
        ["'very different from' + gerund", "Reading about the past in a textbook is very different from hearing someone describe what they actually saw and felt", "Compares two experiences."],
        ["'easier to … but not necessarily to …'", "It's made it easier to meet people but not necessarily to know them", "Makes a precise distinction."],
      ],
      vocab: [
        ["suspicious", "not trusting someone"],
        ["extroverts", "people who enjoy being with others"],
        ["hospitality", "hotels, restaurants and tourism"],
        ["remedies", "treatments for illness"],
        ["shallow", "not deep or serious"],
      ],
      phrases: ["less pressure", "repeated contact", "plays a big part", "lived through hard times", "safety risks"],
      idioms: [["becomes second nature", "become automatic through practice"]],
      sentences: ["Starting a conversation is easy; turning it into a real friendship is much harder."],
    },
  },
  {
    id: "p2-teamwork",
    part: 2,
    topic: "experiences",
    title: "A time you worked in a team",
    cue: "Describe a time when you worked with others as part of a team.",
    points: ["what the task was", "who you worked with", "what you did"],
    explain: "and explain how you felt about working in this team.",
    thinking: [
      "Choose a task with a clear goal and a problem along the way: it gives your story tension.",
      "Explain your role precisely; examiners like to hear what YOU did.",
      "Feelings can be mixed: stress at first, pride at the end. Say what you learned.",
    ],
    samples: [
      {
        approach: "Goal → problem → solution → feelings",
        notes: ["university charity event, 5 students", "raise money for flood victims", "I did social media", "two members argued, low ticket sales", "split tasks clearly; raised 30 million; proud"],
        text: `I'd like to describe a charity event that I organised with four classmates during my second year at university.

That autumn, there were terrible floods in central Vietnam, and we wanted to do something to help. We decided to organise a music night at a café near campus, with student performers, and to donate all the ticket money to families who had lost their homes.

There were five of us, and we divided the work according to our strengths. One person handled the venue and the performers, two looked after tickets and the money, another designed posters, and I was in charge of promoting the event on social media.

It didn't go smoothly at first. A week before the event, we'd sold fewer than thirty tickets, and two members of the team started blaming each other. The atmosphere became quite tense. So we had a meeting where everyone was honest about what wasn't working. We realised we'd been posting too much information and not enough emotion, so I started sharing short videos of the performers explaining why they wanted to help. They spread quickly, and within a few days, the tickets had sold out.

In the end, we raised about thirty million dong, which was far more than we'd expected. I felt incredibly proud, not just of the money but of the way we got through the conflict. It taught me that a good team isn't one where nobody disagrees, but one where people can disagree openly and still focus on the same goal.`,
        why: {
          fc: "Excellent narrative development: background, roles, a problem, a solution and a lesson. Cohesion is strong ('It didn't go smoothly at first', 'So', 'In the end'), and the final sentence gives a mature conclusion.",
          lr: "Precise and appropriate: 'donate', 'divided the work according to our strengths', 'in charge of promoting', 'blaming each other', 'tense', 'sold out', 'got through the conflict'.",
          gra: "A wide range used accurately: past perfect ('had lost', 'we'd sold', 'had sold out'), past perfect continuous ('we'd been posting'), relative clauses, and the parallel structure 'not… one where…, but one where…'.",
          pr: "To imitate: a tense, slower delivery in the conflict, faster pace as the tickets sell, and stress on 'disagree OPENly and STILL focus'.",
        },
        study: {
          grammar: [
            ["Past perfect continuous for an earlier mistake", "We realised we'd been posting too much information and not enough emotion", "Explains what had been going wrong."],
            ["'within' + time + past perfect", "within a few days, the tickets had sold out", "Shows how quickly something was completed."],
            ["Parallel contrast 'isn't one where … but one where …'", "a good team isn't one where nobody disagrees, but one where people can disagree openly and still focus on the same goal", "A memorable way to state a lesson."],
          ],
          vocab: [
            ["donate", "give money to help others"],
            ["venue", "the place where an event happens"],
            ["promoting", "advertising to make popular"],
            ["tense", "nervous and uncomfortable"],
            ["conflict", "a serious disagreement"],
          ],
          phrases: ["divided the work according to our strengths", "in charge of promoting the event", "didn't go smoothly", "started blaming each other", "far more than we'd expected"],
          idioms: [
            ["sold out", "all tickets were sold"],
            ["got through the conflict", "get through = manage to deal with a difficult time"],
          ],
          sentences: ["It taught me that a good team isn't one where nobody disagrees, but one where people can disagree openly and still focus on the same goal."],
        },
      },
      {
        approach: "A sports team and the role I didn't want",
        notes: ["high school volleyball, regional tournament", "named a substitute, not a starter", "disappointed, sat on bench", "cheered, analysed other team, gave tips", "final: we won; every role matters"],
        text: `I'm going to talk about the time I played for my high school volleyball team in a regional tournament, when I was in Grade 11.

I'd been playing for about two years, and I really expected to be in the starting team. But a week before the tournament, our coach announced the line-up, and I was a substitute. I was honestly gutted. I remember going home and seriously thinking about quitting.

The night before the first match, the coach took me aside. He explained that the substitutes had a crucial job: watching the other teams closely and spotting their weaknesses, because players on the court are too busy to notice patterns. So that's what I did. During every match, I sat on the bench with a notebook, writing down things like which player always served to the same corner, or who struggled with high balls. At every break, I shared my notes with our captain.

It actually made a real difference. In the semi-final, I noticed that their best attacker always hesitated when two of our players blocked together, and our captain changed tactics based on that. We won in straight sets, and then we won the final too.

Looking back, I feel very differently about that experience now. At the time, I felt a bit invisible, but I learned that every role in a team matters, even the ones that don't get applause. It also taught me not to judge a situation too quickly. When I'm working in groups at university, I'm often the one who notices problems and organises everyone, and I think that started on that bench.`,
        why: {
          fc: "Coherent story with an emotional low point, a turning point and a lasting lesson. Discourse markers ('The night before', 'So that's what I did', 'Looking back') guide the listener effortlessly.",
          lr: "Precise sports vocabulary ('line-up', 'substitute', 'served', 'blocked', 'tactics', 'in straight sets') plus idiomatic language ('gutted', 'took me aside', 'don't get applause').",
          gra: "Past perfect continuous ('I'd been playing'), reported speech, gerund phrases ('watching the other teams closely and spotting their weaknesses'), relative clauses and 'not to judge'. Consistently accurate.",
          pr: "To imitate: an emphatic 'I was honestly GUTTED', a building pace in the semi-final, and a reflective tone in the last paragraph.",
        },
        study: {
          grammar: [
            ["Past perfect continuous for a background", "I'd been playing for about two years, and I really expected to be in the starting team", "Gives the background before a past event."],
            ["Gerunds in apposition", "the substitutes had a crucial job: watching the other teams closely and spotting their weaknesses", "Explains what a job involves."],
            ["'taught me not to' + verb", "It also taught me not to judge a situation too quickly", "States a lesson in the negative."],
          ],
          vocab: [
            ["tournament", "a competition with many matches"],
            ["substitute", "a player who replaces another"],
            ["crucial", "extremely important"],
            ["hesitated", "paused because of uncertainty"],
            ["tactics", "plans to win"],
          ],
          phrases: ["announced the line-up", "spotting their weaknesses", "made a real difference", "changed tactics", "won in straight sets"],
          idioms: [
            ["I was honestly gutted", "gutted = extremely disappointed (informal British)"],
            ["took me aside", "take someone aside = speak to them privately"],
          ],
          sentences: ["I learned that every role in a team matters, even the ones that don't get applause"],
        },
      },
    ],
    language: ["divided the work according to our strengths", "in charge of", "didn't go smoothly", "got through the conflict", "took me aside", "every role matters"],
    part3: [
      {
        q: "What makes a good team member?",
        tip: "Give two or three qualities with reasons.",
        ideas: ["reliability", "communication", "putting the team first"],
        sample: "Reliability is probably the most important quality. If you say you'll do something by Friday, you do it. Good team members also communicate early when there's a problem, instead of hiding it until it's too late. And they're willing to put the team's goal ahead of their own ego. In my experience, the best team members also make others look good: they share credit, help quieter people to speak in meetings, and treat mistakes as something to fix together rather than someone to blame.",
        sample2: "I'd say listening is underrated. Many people think a good team member is someone with lots of ideas, but a team also needs people who can listen, build on others' suggestions and notice when someone quieter hasn't had a chance to speak.",
        why: "Both answers name qualities and explain them with concrete behaviour. Phrases like 'put the team's goal ahead of their own ego', 'underrated' and 'build on others' suggestions' show sophisticated, precise vocabulary and logical development.",
      },
      {
        q: "Is it better to work alone or in a team?",
        tip: "Compare and conclude, maybe 'it depends on the task'.",
        ideas: ["team: ideas, skills", "alone: focus, speed", "depends"],
        sample: "It depends on the task. Complex projects that need different skills, like building an app, clearly benefit from teamwork. But for work that requires deep concentration, like writing or research, working alone is often faster, because you avoid endless meetings. I've also noticed that some people simply prefer one style, and good managers take that into account, giving quieter, more independent people tasks where they can work on their own.",
        sample2: "Ideally, a mixture of both. Teams are excellent for generating ideas and checking each other's work, but people often do their best thinking alone. The most effective approach I've seen is to brainstorm together, work individually and then come back to combine the results.",
        why: "Each answer compares the options and reaches a clear conclusion, with the second proposing an effective process. Vocabulary such as 'clearly benefit from', 'deep concentration', 'generating ideas' and 'brainstorm' shows natural, high-level range.",
      },
      {
        q: "Should schools teach children teamwork skills?",
        tip: "Agree and suggest how.",
        ideas: ["yes: needed at work", "group projects, sports", "assess fairly"],
        sample: "Definitely, because almost every job involves working with others. Schools could use more group projects, where children have clear roles and are assessed partly on how well they cooperate. Sports and clubs also teach teamwork in a natural way. In my experience, teamwork skills are best taught through real responsibility, like running a school event, because students quickly learn to cooperate when the result actually matters to them.",
        sample2: "Yes, but it has to be done carefully. In many group projects, one hardworking student ends up doing everything while others relax. Teachers need to design tasks so that every member has a real responsibility, and check individual contributions.",
        why: "Both answers agree and give practical suggestions, with the second identifying a real problem and solution. Passive forms ('are assessed partly on', 'has to be done carefully') and phrases like 'individual contributions' show Band 9 control.",
      },
      {
        q: "What problems can happen when people work in teams?",
        tip: "Give problems and possible solutions.",
        ideas: ["unequal effort", "conflict", "poor communication"],
        sample: "One common problem is unequal effort, where a few people do most of the work and feel resentful. Another is conflict between strong personalities who all want to lead. Clear roles and regular, honest check-ins can prevent a lot of these issues. Good leadership makes a big difference too. A leader who listens and makes decisions fairly can turn a group of very different people into a team that actually works well together.",
        sample2: "Communication breakdowns are probably the biggest issue, especially in online teams. People assume someone else is doing a task, and it falls through the cracks. Simple tools, like a shared list with names and deadlines, make a huge difference.",
        why: "The answers identify realistic problems and propose solutions, showing analytical depth. Idioms like 'falls through the cracks', words such as 'resentful' and 'communication breakdowns', and accurate relative clauses demonstrate Band 9 range.",
      },
    ],
    part3Study: {
      grammar: [
        ["'put … ahead of …'", "they're willing to put the team's goal ahead of their own ego", "Shows priority."],
        ["Passive 'are assessed partly on'", "children have clear roles and are assessed partly on how well they cooperate", "Describes how students are judged."],
        ["'so that' for purpose in a design", "Teachers need to design tasks so that every member has a real responsibility", "Explains the aim of a plan."],
      ],
      vocab: [
        ["reliability", "being someone others can trust to do things"],
        ["underrated", "more important than people think"],
        ["resentful", "angry because of unfair treatment"],
        ["contributions", "what each person adds"],
        ["brainstorm", "think of many ideas together"],
      ],
      phrases: ["put the team's goal ahead of their own ego", "build on others' suggestions", "deep concentration", "generating ideas", "communication breakdowns"],
      idioms: [["falls through the cracks", "is forgotten because nobody takes responsibility"]],
      sentences: ["The most effective approach I've seen is to brainstorm together, work individually and then come back to combine the results."],
    },
  },
];
