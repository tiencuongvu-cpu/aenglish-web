import type { Part2Card } from "../types";

/** More Part 2 cards added 24 Dec 2026 for mocks 51+ (original, Academic IELTS style). */
export const PART2_O: Part2Card[] = [
  {
    id: "p2-artwork",
    part: 2,
    topic: "media",
    title: "A piece of art you like",
    cue: "Describe a piece of art that you like.",
    points: ["what it is", "where you saw it", "what it looks like"],
    explain: "and explain why you like it.",
    thinking: [
      "Art can be a painting, a photo, a statue, street art or a handmade object.",
      "Describe colours, shapes and what is in the picture.",
      "Your reasons can be the feeling it gives you, a memory or the skill behind it.",
    ],
    samples: [
      {
        approach: "A street mural: where, what, why",
        notes: ["a mural on a wall near the river", "seen on my way to class", "an old woman selling flowers, bright colours", "makes a dull street cheerful", "reminds me of my grandmother"],
        text: `The piece of art I'd like to describe isn't in a museum. It's a large mural painted on the side of an old building near the river in my city, and I pass it almost every day on my way to class.

It was painted about three years ago as part of a project to brighten up the area, which used to be quite grey and run-down. The mural covers the whole wall, about four storeys high. It shows an elderly woman in a traditional conical hat, carrying two baskets of flowers on a bamboo pole across her shoulder. The flowers are painted in incredibly bright colours, pinks, yellows and oranges, while the background is a soft blue, so the woman really stands out. Her face is very detailed: you can see the lines around her eyes, and she's smiling as if she's just heard a joke.

There are a couple of reasons why I like it so much. The first is simply the effect it has on the street. Before it was painted, nobody stopped there. Now you often see tourists and young couples taking photos in front of it, and a small café has opened opposite.

The second reason is more personal. The woman reminds me of my grandmother, who sold vegetables at a local market for most of her life. She passed away when I was at secondary school, so seeing that kind, tired face every morning feels like a small greeting from her.

I think good art doesn't have to be expensive or hidden away in a gallery. Sometimes the most meaningful pieces are the ones that become part of ordinary people's daily lives.`,
        why: {
          fc: "A clear sequence: what and where, a detailed description, two reasons (one public, one personal) and a general conclusion. Very natural linking.",
          lr: "Precise descriptive language: 'mural', 'brighten up', 'run-down', 'storeys', 'bamboo pole', 'stands out', 'passed away', 'meaningful'.",
          gra: "Accurate passives ('was painted', 'is painted'), 'used to be', 'as if' + clause, relative clauses, and a general statement with 'doesn't have to be'.",
          pr: "To imitate: descriptive, slower pacing for the colours, and a softer tone for the personal part about the grandmother.",
        },
        study: {
          grammar: [
            ["Past passive", "It was painted about three years ago", "Describes an action when the doer is not important."],
            ["'as if' + clause", "she's smiling as if she's just heard a joke", "Describes how something seems."],
            ["'doesn't have to be'", "good art doesn't have to be expensive", "Says something is not necessary."],
          ],
          vocab: [
            ["mural", "a large painting on a wall"],
            ["run-down", "in poor condition, needing repair"],
            ["storeys", "floors or levels of a building"],
            ["detailed", "showing many small parts clearly"],
            ["meaningful", "important and full of feeling"],
          ],
          phrases: ["on my way to class", "brighten up the area", "really stands out", "passed away"],
          idioms: [["hidden away", "kept in a place where few people see it"]],
          sentences: ["Sometimes the most meaningful pieces are the ones that become part of ordinary people's daily lives."],
        },
      },
      {
        approach: "A painting in a gallery, and what I learned from it",
        notes: ["a lacquer painting of a village at night", "Fine Arts Museum, school trip", "dark black and gold, lanterns, river", "the slow technique, many layers", "calm, and respect for craft"],
        text: `I'd like to talk about a lacquer painting that I saw at a fine arts museum when I was in my final year of secondary school.

Lacquer painting is a traditional technique in my country. Artists paint on wooden boards using natural lacquer, then add many layers and polish them, sometimes for months, until the surface shines. Before that trip, I'd always thought of it as rather old-fashioned decoration, the kind of thing you see in hotel lobbies, so I wasn't expecting much.

The painting shows a small village beside a river at night. Most of it is a deep, glossy black, but there are tiny points of gold and red where lanterns are hanging outside the houses, and their reflections are shimmering on the water. In one corner, there's a small boat with a figure in it, but you have to look closely to notice it. The whole scene feels very still, almost silent.

What made me fall in love with it was a short talk by the museum guide. She explained that the artist had added more than twenty layers, sanding each one down before applying the next. That's why the gold seems to glow from inside the painting rather than sitting on top of it. When I looked again, I could see the depth she was describing, and I stood there for a long time.

I like it partly because it's calming to look at, but mostly because it changed my attitude. I realised that things I'd dismissed as boring could be incredibly skilful once I understood the work behind them. Since then, I've tried to learn a little about the process before I judge any kind of art.`,
        why: {
          fc: "Moves logically from the technique to the description to the moment of understanding, then the reasons. Linking ('Before that trip', 'What made me', 'When I looked again', 'Since then') is smooth.",
          lr: "Rich, accurate vocabulary: 'lacquer', 'layers', 'polish', 'glossy', 'shimmering', 'sanding each one down', 'glow', 'dismissed', 'skilful'.",
          gra: "Wide, controlled range: past perfect ('I'd always thought', 'had added'), past continuous ('wasn't expecting'), cleft 'What made me fall in love with it was', 'once' + clause, present perfect with 'Since then'.",
          pr: "To imitate: slower, quieter delivery for the night scene and clear stress on 'more than twenty layers' and 'from inside'.",
        },
        study: {
          grammar: [
            ["Cleft with 'What'", "What made me fall in love with it was a short talk by the museum guide.", "Puts the focus on the cause."],
            ["Past perfect for earlier beliefs", "I'd always thought of it as rather old-fashioned decoration", "Shows what you believed before a past event."],
            ["'rather than' + -ing", "seems to glow from inside the painting rather than sitting on top of it", "Contrasts two possibilities."],
          ],
          vocab: [
            ["lacquer", "a hard, shiny coating made from tree sap"],
            ["glossy", "smooth and shiny"],
            ["shimmering", "shining with a soft, moving light"],
            ["dismissed", "decided something was not important"],
            ["skilful", "showing great skill"],
          ],
          phrases: ["I wasn't expecting much", "look closely", "fall in love with it", "the work behind them"],
          idioms: [["sanding each one down", "making each layer smooth by rubbing it"]],
          sentences: ["things I'd dismissed as boring could be incredibly skilful once I understood the work behind them"],
        },
      },
    ],
    language: ["brighten up", "stands out", "as if", "I wasn't expecting much", "fall in love with", "dismissed as"],
    part3: [
      {
        q: "Why do you think some people are not interested in art?",
        tip: "Give reasons, maybe about education and access.",
        ideas: ["seen as for rich people", "no art at school", "busy lives"],
        sample: "One reason is that art is often presented as something for experts or wealthy people, so ordinary people feel it isn't for them. Galleries can feel intimidating if you don't know the right things to say. Also, many schools treat art as a minor subject, so children never learn how to enjoy it. I think social media is slowly changing this, because people now see art in their feeds every day, and many discover that they enjoy it once it's presented in a more relaxed and personal way.",
        sample2: "I think many people actually do like art; they just don't call it that. They enjoy music, design, photography or a nicely decorated café. It's mainly traditional art in museums that people feel disconnected from, often because they've never been taught the stories behind it.",
        why: "Both answers give developed reasons, and the second offers a thoughtful reframing. 'Intimidating', 'a minor subject', 'they just don't call it that' and 'disconnected from' show precise vocabulary and a high level of reasoning.",
      },
      {
        q: "Should governments spend money on public art?",
        tip: "Give a view with benefits and limits.",
        ideas: ["makes cities attractive", "tourism", "other needs first"],
        sample: "I think they should, within reason. Public art like murals, sculptures and well-designed parks makes cities more pleasant and gives neighbourhoods an identity. It can also attract tourists, which helps local businesses. Of course, basic needs like hospitals should come first, but art doesn't need to be expensive. Local artists can be involved too, which supports the creative community and means the artwork actually reflects the people who live there, rather than looking the same as in every other city.",
        sample2: "Yes, especially in poorer areas, where people rarely visit museums. Bringing art into streets and stations means everyone can enjoy it for free. The key is to involve local residents in choosing the works, so they feel proud of them rather than seeing them as a waste of money.",
        why: "The answers give a balanced view with benefits and conditions. 'Within reason', 'gives neighbourhoods an identity', 'should come first', 'The key is to involve' and 'a waste of money' are natural and precise.",
      },
      {
        q: "How has technology changed the way people create and enjoy art?",
        tip: "Talk about both creating and viewing art.",
        ideas: ["digital drawing", "online galleries", "AI images"],
        sample: "It has made creating art much more accessible. With a tablet and a cheap app, anyone can experiment with digital painting or design without buying expensive materials. People can also share their work online and build an audience without needing a gallery to accept them. On the other hand, there's now so much art online that it's hard for any single artist to stand out, and the question of whether AI-generated images count as real art is causing a lot of debate.",
        sample2: "For viewers, you can now take virtual tours of famous museums from home. On the other hand, AI tools that produce images in seconds have raised difficult questions about what counts as creativity and whether human artists will be fairly paid.",
        why: "Both answers cover different sides and use specific examples. 'More accessible', 'build an audience', 'virtual tours', 'raised difficult questions' and 'what counts as creativity' show sophisticated vocabulary.",
      },
      {
        q: "Is it important for children to learn art at school?",
        tip: "Give your opinion with reasons.",
        ideas: ["creativity", "self-expression", "useful skills like design"],
        sample: "Very important, in my view. Art teaches children to observe carefully, solve problems in creative ways and express feelings they might not have words for. These skills are useful in many jobs, from engineering to marketing, not only for people who become artists. I also think art lessons are good for students' wellbeing, because they offer a break from constant testing and give children who aren't strong academically a chance to succeed and feel proud of their work.",
        sample2: "Yes, partly because school can be very stressful, and art gives children a break from tests and right answers. In an art class, there isn't one correct result, so children who struggle in other subjects can discover something they're good at.",
        why: "The answers give clear opinions with well-developed reasons. 'Observe carefully', 'express feelings they might not have words for', 'a break from tests and right answers' and 'struggle in other subjects' are precise and natural.",
      },
    ],
    part3Study: {
      grammar: [
        ["'feel (that) it isn't for them'", "ordinary people feel it isn't for them", "Reports someone's feeling or belief."],
        ["'The key is to' + verb", "The key is to involve local residents in choosing the works", "Names the most important action."],
        ["'without' + -ing", "without needing a gallery to accept them", "Says something happens with no need for another thing."],
      ],
      vocab: [
        ["intimidating", "making you feel nervous or not confident"],
        ["identity", "the qualities that make a place or person different"],
        ["accessible", "easy to reach, use or understand"],
        ["virtual", "on a computer, not physically real"],
      ],
      phrases: ["within reason", "should come first", "build an audience", "a waste of money"],
      idioms: [["they just don't call it that", "they do it but use a different name for it"]],
      sentences: ["In an art class, there isn't one correct result"],
    },
  },
  {
    id: "p2-taught-someone",
    part: 2,
    topic: "experiences",
    title: "A time you taught someone something",
    cue: "Describe a time when you taught someone something new.",
    points: ["who you taught", "what you taught them", "how you taught it"],
    explain: "and explain how you felt about the experience.",
    thinking: [
      "Choose a clear skill: riding a bike, using a phone app, cooking a dish, a school subject.",
      "Describe the steps you used and any problems.",
      "Feelings: proud, patient, surprised at how hard teaching is.",
    ],
    samples: [
      {
        approach: "Teaching my father to use video calls",
        notes: ["my father, 60", "video calls with my brother in Japan", "wrote steps on paper, big letters", "practised every evening for a week", "patient, proud, closer to my dad"],
        text: `I'd like to talk about the time I taught my father how to make video calls on his smartphone.

My older brother moved to Japan to work about two years ago, and my parents missed him a lot. My mother picked up video calls quickly, but my father, who's in his sixties, found the whole thing confusing. He'd always relied on my mother to call, and I could tell he felt a bit embarrassed about it, so one weekend I offered to teach him.

My first attempt didn't go very well. I showed him on my own phone, tapping quickly from one screen to the next, and he just looked lost. I realised I was going much too fast and using words like "app" and "icon" that didn't mean anything to him. So I started again. I wrote each step on a piece of paper in big letters, with little drawings of the buttons he needed to press, and I let him hold the phone himself while I just sat beside him and watched. Every evening for a week, we practised calling my aunt, who was very patient about receiving five calls a night.

By the end of the week, he could call my brother on his own, and he was delighted. Now he calls him every Sunday morning, and he's even started sending photos of his garden.

I felt really proud, but I also learned a lot myself. It made me realise that teaching isn't about how much you know; it's about seeing things from the learner's point of view. As a future teacher, that's probably the most useful lesson I've had, and it brought me closer to my dad as well.`,
        why: {
          fc: "Clear background, a failed first attempt, a better method, the result and a reflection. The problem-and-solution structure makes it very coherent.",
          lr: "Natural, accurate language: 'picked up', 'relied on', 'looked lost', 'icon', 'on his own', 'delighted', 'from the learner's point of view'.",
          gra: "Good range: past perfect ('He'd always relied on'), 'I could tell', 'let him hold', 'while' clauses, present perfect ('he's even started'), and 'isn't about ... it's about'.",
          pr: "To imitate: a slightly humorous tone for the aunt's five calls, and clear stress on 'learner's point of view'.",
        },
        study: {
          grammar: [
            ["'let' + object + verb", "I let him hold the phone himself", "Allow someone to do something."],
            ["'isn't about ... ; it's about ...'", "teaching isn't about how much you know; it's about seeing things from the learner's point of view", "Corrects a common idea."],
            ["Past perfect for background", "He'd always relied on my mother to call", "Shows a situation before the main past events."],
          ],
          vocab: [
            ["confusing", "difficult to understand"],
            ["embarrassed", "feeling shy or ashamed"],
            ["attempt", "a try"],
            ["delighted", "very pleased"],
            ["point of view", "the way someone sees a situation"],
          ],
          phrases: ["picked up video calls quickly", "I could tell", "just looked lost", "on his own"],
          idioms: [["brought me closer to", "made the relationship stronger"]],
          sentences: ["My first attempt didn't go very well."],
        },
      },
      {
        approach: "Teaching a younger student to write an essay",
        notes: ["a neighbour's son, Minh, 15", "how to plan an English essay", "used a model essay and colours", "three lessons, his marks rose", "rewarding, and hard work"],
        text: `The experience I'm going to describe happened last summer, when I helped my neighbour's son, Minh, learn how to plan an English essay.

Minh was fifteen and quite good at grammar, but his essays were a mess. He would start writing immediately and just put down every idea as it came into his head, so his paragraphs jumped from one point to another. His mother asked me if I could help, because his teacher had said he was losing a lot of marks for organisation.

I decided not to correct his essays line by line, because I thought that would just make him feel bad. Instead, I gave him a short model essay and three highlighter pens. He had to colour the main idea of each paragraph in yellow, the examples in green and the linking words in pink. Once he could see the pattern, I asked him to plan his own essay in the same way before writing a single sentence. We did this over three afternoons, using topics he actually cared about, like football and online games.

The difference was obvious quite quickly. His second essay was much clearer, and a few weeks later his mother told me his mark had gone up by almost two points.

Overall, it was a really rewarding experience. It was satisfying to see him become more confident, and he even started explaining the colour method to his friends. At the same time, it was harder than I expected. I had to think carefully before every session and keep adjusting my plan when something didn't work. It gave me a lot of respect for teachers who do that every single day.`,
        why: {
          fc: "Logically ordered: the problem, the method, the result and a balanced reflection. Signposts like 'Instead', 'Once', 'Overall', 'At the same time' guide the listener clearly.",
          lr: "Precise educational vocabulary: 'a mess', 'organisation', 'line by line', 'model essay', 'highlighter pens', 'pattern', 'rewarding', 'keep adjusting'.",
          gra: "Accurate range: past habit 'would start', reported speech ('had said', 'told me his mark had gone up'), 'decided not to', 'Once he could see', 'before writing a single sentence'.",
          pr: "To imitate: clear listing rhythm for the three colours, and stress on 'obvious' and 'almost two points'.",
        },
        study: {
          grammar: [
            ["'decide not to' + verb", "I decided not to correct his essays line by line", "A negative decision."],
            ["Reported speech with past perfect", "his mother told me his mark had gone up by almost two points", "Reports what someone said about an earlier change."],
            ["'before' + -ing", "plan his own essay in the same way before writing a single sentence", "Shows the order of two actions."],
          ],
          vocab: [
            ["organisation", "the way ideas are arranged"],
            ["highlighter", "a bright pen for marking text"],
            ["pattern", "a regular way in which something is arranged"],
            ["rewarding", "making you feel satisfied"],
            ["adjusting", "changing a little to make it better"],
          ],
          phrases: ["line by line", "as it came into his head", "The difference was obvious", "every single day"],
          idioms: [["a mess", "very untidy or badly organised"]],
          sentences: ["It gave me a lot of respect for teachers who do that every single day."],
        },
      },
    ],
    language: ["picked up", "looked lost", "on his own", "line by line", "point of view", "brought me closer"],
    part3: [
      {
        q: "What qualities does a good teacher need?",
        tip: "Name a few qualities and explain them.",
        ideas: ["patience", "clear explanations", "care about students"],
        sample: "Patience is essential, because students learn at different speeds and need things explained more than once. A good teacher also needs to explain clearly, breaking difficult ideas into small steps. Most importantly, I think students learn best from teachers who genuinely care about them. I've noticed that the teachers I remember best weren't always the ones who knew the most, but the ones who made me believe I could improve, which shows how much confidence matters in learning.",
        sample2: "I'd add enthusiasm. If a teacher is excited about the subject, students usually become interested too. Good teachers are also good listeners: they notice when someone is confused or unhappy, even if the student doesn't say anything.",
        why: "Both answers name qualities and justify each one. 'Essential', 'breaking difficult ideas into small steps', 'genuinely care', 'enthusiasm' and 'good listeners' are precise, and the reasoning is clear.",
      },
      {
        q: "Do you think parents are the best teachers for their children?",
        tip: "Give a balanced view.",
        ideas: ["values and habits", "lack of time or knowledge", "emotion can get in the way"],
        sample: "For values and everyday habits, yes. Children learn honesty, kindness and manners mostly by watching their parents. But for school subjects, parents aren't always the best, because they may not know the material well or have the patience to teach it. In my opinion, the best thing parents can do for schoolwork is to show interest and encourage good study habits, then leave the detailed teaching to professionals, which also avoids a lot of family arguments.",
        sample2: "Not always, because parents often find it hard to stay calm with their own children. A child might listen carefully to a tutor but argue with a parent who explains exactly the same thing. So I'd say parents are the most important teachers, but not always the most effective.",
        why: "The answers give a balanced view with examples. 'Mostly by watching their parents', 'know the material well', 'argue with a parent' and the contrast 'the most important ... but not always the most effective' show sophisticated language.",
      },
      {
        q: "How has technology changed the way people learn new skills?",
        tip: "Give examples and mention any problems.",
        ideas: ["video tutorials", "learn any time", "too many sources, less focus"],
        sample: "It has made learning almost anything possible for free. You can learn to cook, fix a bike or play the guitar by watching video tutorials, and you can pause and repeat them as often as you need. Online courses also let people study while they're working full-time. The drawback is that there's so much information online that beginners don't know where to start, and they can't always tell whether the person in the video is actually an expert or just confident.",
        sample2: "It has made learning easier, but there's so much choice that people often jump from one video to another without making real progress. Without a teacher giving feedback, it's also easy to practise mistakes without noticing them.",
        why: "Both answers give specific examples and a clear downside. 'Video tutorials', 'pause and repeat', 'jump from one video to another', 'giving feedback' and 'practise mistakes without noticing them' show precise vocabulary.",
      },
      {
        q: "Is it better to learn a skill from a teacher or by yourself?",
        tip: "Compare and give your view.",
        ideas: ["teacher: feedback, structure", "self: freedom, cheaper", "depends on the skill"],
        sample: "It depends on the skill. For something physical or risky, like swimming or driving, a teacher is essential for safety. For hobbies like drawing, you can make good progress on your own, as long as you're disciplined and practise regularly. Self-study also teaches independence, which is valuable in itself, because people who learn to find information and practise on their own can keep developing long after any course has finished.",
        sample2: "I think a mix is best. A teacher can give you the basics and correct bad habits early, then you can continue by yourself. Many people waste years practising the wrong way simply because nobody pointed out their mistakes at the start.",
        why: "The answers compare both options and reach a reasoned conclusion. 'Physical or risky', 'make good progress', 'disciplined', 'correct bad habits early' and 'pointed out their mistakes' are precise and natural.",
      },
    ],
    part3Study: {
      grammar: [
        ["Superlative contrast", "parents are the most important teachers, but not always the most effective", "Contrasts two qualities."],
        ["'as long as' condition", "as long as you're disciplined and practise regularly", "Means 'only if'."],
        ["'simply because' + clause", "simply because nobody pointed out their mistakes at the start", "Stresses that the reason is just this."],
      ],
      vocab: [
        ["enthusiasm", "strong interest and excitement"],
        ["tutor", "a private teacher"],
        ["tutorials", "lessons, often videos, that show how to do something"],
        ["disciplined", "able to control yourself and work regularly"],
      ],
      phrases: ["more than once", "know the material well", "make good progress", "correct bad habits early"],
      idioms: [["pointed out", "showed or told someone about something"]],
      sentences: ["Children learn honesty, kindness and manners mostly by watching their parents."],
    },
  },
  {
    id: "p2-street-market",
    part: 2,
    topic: "places",
    title: "A market you enjoy visiting",
    cue: "Describe a market that you enjoy visiting.",
    points: ["where it is", "what is sold there", "when you go there"],
    explain: "and explain why you enjoy going there.",
    thinking: [
      "It can be a food market, a night market, a flower market or a weekend craft market.",
      "Use your senses: what you see, hear and smell.",
      "Reasons: food, atmosphere, prices, people, memories.",
    ],
    samples: [
      {
        approach: "A local morning market, told with the senses",
        notes: ["a wet market near my parents' home", "vegetables, fish, herbs, breakfast stalls", "early morning with my mum at weekends", "noise, smells, friendly sellers", "fresh food, community, memories"],
        text: `The market I'd like to talk about is a small morning market a few streets away from my parents' house. It isn't famous at all, and you won't find it in any guidebook, but it's one of my favourite places.

It's held every day along a narrow lane, and it starts very early, at about five o'clock. Most of the sellers are women from villages just outside the city, who bring fresh vegetables, herbs, fruit, fish and meat on the back of their motorbikes. There are also a few breakfast stalls selling sticky rice and noodle soup, where people sit on tiny plastic stools.

I usually go there with my mother at the weekend, around six. The first thing you notice is the noise: sellers calling out prices, motorbikes squeezing through, chickens complaining in their cages. Then there are the smells, fresh coriander, grilled pork and sometimes fish, which aren't always pleasant, to be honest.

I enjoy going for a few reasons. Firstly, the food is incredibly fresh. The vegetables were often picked the evening before, and they taste completely different from supermarket ones. Secondly, I love the atmosphere. My mother has been buying from the same sellers for over fifteen years, so they chat about their children and give her a few extra herbs for free. It feels more like a community than a shop.

But the main reason is probably nostalgia. I used to follow my grandmother around this market when I was little, holding her basket. Whenever I go back, I feel like a child again. I know modern supermarkets are cleaner and more convenient, but I really hope places like this survive.`,
        why: {
          fc: "Organised from location to products to a sensory description, then three clear reasons ending with the strongest. Very natural flow.",
          lr: "Vivid, precise vocabulary: 'guidebook', 'narrow lane', 'stalls', 'squeezing through', 'coriander', 'picked the evening before', 'nostalgia', 'convenient'.",
          gra: "Accurate passives ('It's held', 'were often picked'), present perfect continuous ('has been buying ... for over fifteen years'), 'used to', and comparatives ('cleaner and more convenient').",
          pr: "To imitate: lively rhythm for the list of noises, a slightly humorous tone for 'aren't always pleasant', and warmth at the end.",
        },
        study: {
          grammar: [
            ["Present passive", "It's held every day along a narrow lane", "Describes a regular event when the doer is not important."],
            ["Present perfect continuous with 'for'", "My mother has been buying from the same sellers for over fifteen years", "An action that started in the past and continues now."],
            ["'feel more like' + noun", "It feels more like a community than a shop.", "Compares how something seems."],
          ],
          vocab: [
            ["stalls", "small tables or shops in a market"],
            ["lane", "a narrow street"],
            ["coriander", "a herb with a strong taste, used in cooking"],
            ["nostalgia", "a happy but sad feeling about the past"],
            ["convenient", "easy and useful"],
          ],
          phrases: ["you won't find it in any guidebook", "calling out prices", "for free", "feel like a child again"],
          idioms: [["squeezing through", "moving through a very small space"]],
          sentences: ["they taste completely different from supermarket ones"],
        },
      },
      {
        approach: "A weekend night market for young people",
        notes: ["a weekend night market in the city centre", "street food, handmade jewellery, second-hand clothes", "Friday or Saturday night with friends", "music, cheap, try new things", "a break from studying, support small sellers"],
        text: `I'd like to describe the weekend night market in the centre of my city, which I go to with my friends about twice a month.

Every Friday and Saturday evening, from about seven until midnight, a few streets around the old quarter are closed to traffic and turned into a market. There are hundreds of stalls on both sides of the road. Some sell street food like grilled squid, spring rolls and coconut ice cream. Others sell handmade jewellery, phone cases, second-hand clothes and paintings by local students.

We usually meet there after dinner and just wander around without any particular plan. There's often live music, a guitarist or a group of students singing, and in the square at the end, people play traditional games like shuttlecock kicking. It gets very crowded, especially after nine, so you have to move slowly, but that's part of the fun.

The main reason I enjoy it is that it's a complete break from studying. During the week I spend most of my time in the library, so walking around in the evening air with friends, eating snacks and laughing at silly things is the perfect way to relax.

I also like the fact that it's affordable. You can have a great evening with less than a hundred thousand dong, which is important when you're a student. And finally, I like supporting the young sellers. Many of them make their products themselves and are trying to start small businesses. Last month, I bought a pair of earrings for my sister from a girl who makes them from recycled glass, and she was so happy that she gave me a discount.

For me, it shows the friendly, creative side of the city that you don't see during the busy working week.`,
        why: {
          fc: "Clear and well paced: when and what, the experience of visiting, then three reasons with a personal example and a closing thought. Linking is smooth and varied.",
          lr: "Natural, specific vocabulary: 'closed to traffic', 'wander around', 'live music', 'shuttlecock kicking', 'part of the fun', 'affordable', 'recycled glass', 'discount'.",
          gra: "Accurate passive ('are closed', 'turned into'), 'Some ... Others ...', 'without any particular plan', 'so ... that' result clause, and relative clauses.",
          pr: "To imitate: an energetic tone for the market scene, clear pausing between reasons, and stress on 'complete break'.",
        },
        study: {
          grammar: [
            ["'Some ... Others ...'", "Some sell street food like grilled squid, spring rolls and coconut ice cream. Others sell handmade jewellery", "Divides a group into parts."],
            ["'so ... that' result", "she was so happy that she gave me a discount", "Shows the result of a feeling."],
            ["'I like the fact that' + clause", "I also like the fact that it's affordable", "Introduces a reason you like something."],
          ],
          vocab: [
            ["handmade", "made by hand, not by machine"],
            ["affordable", "cheap enough to buy"],
            ["recycled", "made again from used materials"],
            ["discount", "a lower price"],
            ["crowded", "full of people"],
          ],
          phrases: ["closed to traffic", "wander around", "part of the fun", "a complete break from studying"],
          idioms: [["the perfect way to relax", "the best way to rest and feel calm"]],
          sentences: ["it shows the friendly, creative side of the city that you don't see during the busy working week"],
        },
      },
    ],
    language: ["you won't find it in any guidebook", "calling out", "feel like a child again", "wander around", "part of the fun", "a complete break"],
    part3: [
      {
        q: "Why do some people prefer traditional markets to supermarkets?",
        tip: "Give reasons about food, price and people.",
        ideas: ["fresher food", "bargaining, cheaper", "relationships with sellers"],
        sample: "Many people believe the food is fresher, because it often comes straight from farms nearby without being stored for days. Traditional markets can also be cheaper, and you can bargain a little. For older people especially, the relationship with the seller matters a lot; they trust someone they've known for years. For many people, it's also about atmosphere. A traditional market is noisy and colourful and full of conversation, which makes buying food feel like part of community life rather than just a chore.",
        sample2: "For many, it's the experience itself. A market is lively and social, while a supermarket can feel quite impersonal. Some people simply enjoy chatting, comparing produce and picking exactly what they want, instead of taking a plastic-wrapped packet from a shelf.",
        why: "Both answers give several developed reasons. 'Straight from farms nearby', 'bargain a little', 'the relationship with the seller matters', 'impersonal' and 'comparing produce' are precise and natural.",
      },
      {
        q: "Do you think traditional markets will disappear in the future?",
        tip: "Make a prediction and explain it.",
        ideas: ["online shopping grows", "young people prefer convenience", "tourism keeps some alive"],
        sample: "Some of them probably will, especially in big cities, where land is expensive and young people prefer the convenience of supermarkets and online shopping. However, I don't think they'll disappear completely, because many people still value fresh food and personal contact. I think the ones that survive will probably be those that adapt, for example by improving hygiene, accepting phone payments and offering delivery, while keeping the personal service that makes them special.",
        sample2: "I think they'll change rather than vanish. Some markets will become tourist attractions or food halls, and sellers will start taking orders through social media and delivering. So the traditional market may survive, just in a more modern form.",
        why: "The answers make careful predictions with reasons. 'Value fresh food and personal contact', 'change rather than vanish', 'tourist attractions' and 'in a more modern form' show precise vocabulary and good hedging.",
      },
      {
        q: "How important are markets for tourists visiting a country?",
        tip: "Explain what tourists can learn or gain.",
        ideas: ["see local life", "try street food", "buy souvenirs"],
        sample: "They're very important, because a market is one of the best places to see ordinary local life. Tourists can try street food, hear the local language and watch people bargaining, which tells them much more about a culture than a shopping mall ever could. That's also why the authorities should support markets rather than simply replace them, because once a famous market is turned into a modern shopping centre, the city loses an attraction that's almost impossible to recreate.",
        sample2: "Markets give visitors a chance to buy handmade souvenirs directly from the people who make them, so the money goes to local families rather than big companies. That kind of tourism benefits the community directly.",
        why: "Both answers explain the value clearly with examples. 'Ordinary local life', 'tells them much more about a culture than a shopping mall ever could', 'souvenirs' and 'benefits the community directly' show sophisticated language.",
      },
      {
        q: "What problems can large markets cause in a city?",
        tip: "Mention problems and possible solutions.",
        ideas: ["traffic and noise", "rubbish, hygiene", "need better planning"],
        sample: "The most common problems are traffic jams and noise, especially when markets spill onto the road. They can also produce a lot of rubbish and waste water, which causes hygiene problems if it isn't cleaned up properly. There can also be safety risks, such as fires in crowded wooden stalls or electrical wires hanging over the walkways, which is why regular inspections are so important.",
        sample2: "I think good planning can solve most of this. Cities can move markets into covered buildings, provide proper bins and drains, and limit opening hours in residential areas. That way, people keep the benefits without the mess.",
        why: "The answers name problems and offer practical solutions. 'Spill onto the road', 'hygiene problems', 'covered buildings', 'residential areas' and 'keep the benefits without the mess' are precise and natural.",
      },
    ],
    part3Study: {
      grammar: [
        ["'rather than' + verb", "they'll change rather than vanish", "Compares two possibilities and chooses one."],
        ["'than ... ever could'", "much more about a culture than a shopping mall ever could", "A strong comparison."],
        ["'That way' + result", "That way, people keep the benefits without the mess.", "Shows the result of a solution."],
      ],
      vocab: [
        ["impersonal", "without warmth or personal contact"],
        ["produce", "fruit and vegetables that are grown to sell"],
        ["souvenirs", "things you buy to remember a place"],
        ["hygiene", "keeping things clean to stay healthy"],
      ],
      phrases: ["straight from farms nearby", "in a more modern form", "ordinary local life", "keep the benefits without the mess"],
      idioms: [["spill onto the road", "spread out into the street"]],
      sentences: ["the money goes to local families rather than big companies"],
    },
  },
];
