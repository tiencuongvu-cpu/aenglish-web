import type { Part2Card } from "../types";

export const PART2_E: Part2Card[] = [
  {
    id: "p2-childhood-toy",
    part: 2,
    topic: "objects",
    title: "A toy you loved as a child",
    cue: "Describe a toy you liked when you were a child.",
    points: ["what the toy was", "who gave it to you", "how you played with it"],
    explain: "and explain why you liked it so much.",
    thinking: [
      "Choose a toy with a story attached: who gave it, a special day, what happened to it later.",
      "Describe it physically in two sentences (size, colour, material), then move on to how you played.",
      "The 'why' is the heart of the talk: link it to a feeling (safety, pride, imagination) or a person.",
    ],
    samples: [
      {
        approach: "Gift from a person → how I played → what it meant",
        notes: ["wooden truck, grandfather made it", "age 5, Tet", "carried sand, rice, the cat", "took it everywhere", "now on my shelf: patience, love"],
        text: `I'd like to talk about a wooden toy truck that my grandfather made for me when I was about five.

He was a carpenter, and one Tet he gave me this little truck, maybe thirty centimetres long, painted bright red, with wheels that actually turned and a back that you could tip up to empty it. Compared with the plastic toys my friends had, it looked quite simple, but to me it was the most impressive thing in the world.

I played with it constantly. I'd fill it with sand in the yard and drive it around building imaginary roads, or load it up with grains of rice from the kitchen, which didn't make my mum very happy. At one point I even tried to give our cat a ride in it, which ended badly for both of us!

I think the main reason I loved it so much was that I knew someone had made it just for me. My grandfather spent several evenings on it, and when I got older, he showed me the little marks where he'd carved my initials underneath. Store-bought toys broke or got lost, but this one survived years of rough treatment.

He passed away when I was in secondary school, and now the truck sits on a shelf in my bedroom. Whenever I look at it, I remember how patient he was, and it reminds me that the most meaningful presents aren't necessarily the most expensive ones.`,
        why: {
          fc: "A clear arc: the object, how it was played with, why it mattered, and what it means now. Linking is natural ('At one point', 'I think the main reason… was that', 'Whenever I look at it'), and the humorous cat story adds spontaneity.",
          lr: "Precise, vivid vocabulary: 'carpenter', 'tip up', 'load it up', 'carved my initials', 'rough treatment', 'passed away', 'meaningful presents'. Comparison 'store-bought toys' versus a handmade one is lexically rich.",
          gra: "Wide range: 'would' for past habits ('I'd fill it with sand'), past perfect ('where he'd carved'), relative clauses, a cleft-like structure ('the main reason… was that'), and a generalisation in the present ('aren't necessarily').",
          pr: "To imitate: a warm, smiling tone in the cat story, a slower and softer delivery for 'He passed away', and stress on 'MADE it just for ME'.",
        },
        study: {
          grammar: [
            ["'would' for repeated past play", "I'd fill it with sand in the yard and drive it around building imaginary roads", "Brings childhood habits to life."],
            ["'the main reason … was that …'", "the main reason I loved it so much was that I knew someone had made it just for me", "A clear way to give the most important reason."],
            ["Past perfect inside a relative clause", "the little marks where he'd carved my initials underneath", "Shows the action happened earlier."],
          ],
          vocab: [
            ["carpenter", "a person who makes things from wood"],
            ["tip up", "tilt so the contents fall out"],
            ["carved", "cut a shape or letters into wood"],
            ["initials", "the first letters of your names"],
            ["passed away", "died (polite)"],
          ],
          phrases: ["the most impressive thing in the world", "load it up with", "ended badly for both of us", "survived years of rough treatment", "the most meaningful presents"],
          idioms: [["ended badly for both of us", "end badly = have an unhappy result"]],
          sentences: ["the most meaningful presents aren't necessarily the most expensive ones"],
        },
      },
      {
        approach: "A toy that taught me something",
        notes: ["Rubik's cube, age 9", "from my aunt in Saigon", "couldn't solve it for months", "YouTube, step by step, timed myself", "patience; problem-solving; still carry one"],
        text: `The toy I remember best from my childhood is a Rubik's cube, which my aunt brought back from Ho Chi Minh City when I was about nine.

At first, I had no idea what to do with it. I twisted it around for hours and managed to get one side all the same colour, but whenever I tried to do the next side, I'd mess up the first one. I remember getting so frustrated that I hid it in a drawer for about a month.

Then my cousin showed me a video online that explained how to solve it step by step, using a set of moves you have to memorise. I practised every evening after homework, writing the moves on a little card, and I still remember the moment I solved the whole thing for the first time. I actually ran around the house shouting.

After that, I became slightly obsessed. I started timing myself, and by the end of the year I could solve it in under two minutes, which impressed everyone at school.

The reason I liked it so much is that it was the first time I realised that something that seemed impossible could be broken down into small, learnable steps. It taught me patience and a kind of quiet confidence. Even now, when I face a big assignment, I sometimes think of that cube: just take it one step at a time. And I still carry one in my bag, because it's a great way to relax on long bus journeys.`,
        why: {
          fc: "Strong narrative: frustration, a turning point, success, then a lasting lesson. Each stage is linked smoothly ('At first', 'Then', 'After that', 'The reason… is that'), and the talk flows without hesitation.",
          lr: "Precise collocations and idioms: 'had no idea', 'mess up', 'step by step', 'slightly obsessed', 'broken down into small, learnable steps', 'quiet confidence', 'take it one step at a time'.",
          gra: "A wide range of structures used accurately: 'managed to', 'so frustrated that', past continuous and simple, 'by the end of the year I could', relative clauses, passive infinitive ('could be broken down').",
          pr: "To imitate: rising excitement in 'I actually ran around the house shouting', clear chunking in the lesson, and stress on 'one STEP at a TIME'.",
        },
        study: {
          grammar: [
            ["'so' + adjective + 'that'", "I remember getting so frustrated that I hid it in a drawer for about a month", "Shows a strong feeling and its result."],
            ["Passive infinitive after 'could'", "something that seemed impossible could be broken down into small, learnable steps", "Talks about what can be done to something."],
            ["'by the end of …' + 'could'", "by the end of the year I could solve it in under two minutes", "Shows progress up to a point."],
          ],
          vocab: [
            ["twisted", "turned in different directions"],
            ["frustrated", "annoyed because you can't succeed"],
            ["memorise", "learn so you can remember exactly"],
            ["obsessed", "thinking about something all the time"],
            ["learnable", "possible to learn"],
          ],
          phrases: ["had no idea what to do with it", "step by step", "slightly obsessed", "broken down into small, learnable steps", "a kind of quiet confidence"],
          idioms: [
            ["mess up the first one", "mess up = spoil or ruin"],
            ["take it one step at a time", "deal with a problem slowly, one part at a time"],
          ],
          sentences: ["It taught me patience and a kind of quiet confidence."],
        },
      },
    ],
    language: ["the most impressive thing in the world", "I'd + verb (past habit)", "survived years of rough treatment", "the main reason … was that", "slightly obsessed", "take it one step at a time"],
    part3: [
      {
        q: "What kinds of toys are popular with children today?",
        tip: "Describe current trends and give a reason.",
        ideas: ["electronic toys, tablets", "collectible toys", "influence of cartoons and YouTube"],
        sample: "Electronic toys are clearly the biggest trend: robots, toys that talk, and of course tablets, which many parents treat as a toy. Collectible toys are also huge, where children buy small boxes without knowing which figure is inside. A lot of this is driven by YouTube channels where children watch other kids unbox toys. Personally, I think the most popular toys today are the ones children see on screens first, so in a way the advertising has moved from TV into the videos children watch every day.",
        sample2: "It depends on the age group. Younger children still love building blocks and dolls, but from about seven or eight, many want whatever is connected to a popular game or cartoon. So toys today are often part of a bigger entertainment brand, rather than standing on their own.",
        why: "Both answers identify clear trends and explain the causes, which is what Part 3 requires. Passive structures ('is driven by'), relative clauses and abstract vocabulary ('collectible', 'entertainment brand', 'standing on their own') show Band 9 range.",
      },
      {
        q: "Do you think expensive toys are better for children?",
        tip: "Give a clear view, a reason and an example.",
        ideas: ["not necessarily", "imagination matters", "simple toys, cardboard box"],
        sample: "Not necessarily. Often the simplest toys encourage the most imagination. Every parent has a story about buying an expensive present and finding the child more interested in the box it came in. What children really need is something they can use in lots of different ways. I remember my little cousin ignoring a remote-control car for weeks but playing for hours with a set of plain wooden blocks, because he could turn them into a house, a bridge or a whole city.",
        sample2: "Expensive toys can be better made and safer, which matters for very young children. But beyond that, price has little to do with value. A cheap set of building blocks can keep a child busy for years, while a costly electronic toy may only do one thing and be forgotten in a week.",
        why: "Each answer takes a clear position and develops it with an example or a contrast. The cleft sentence 'What children really need is…' and phrases like 'price has little to do with value' show sophisticated grammar and precise, abstract vocabulary.",
      },
      {
        q: "Should parents limit the time children spend on electronic toys?",
        tip: "Agree or disagree, with reasons and a practical suggestion.",
        ideas: ["yes: health, sleep, social skills", "set rules", "use together"],
        sample: "I think they should, especially for young children. Too much screen time can affect sleep, eyesight and attention span, and it reduces the time children spend playing with others, which is how they learn social skills. Clear rules, like no screens at dinner or before bed, seem to work well. I think the most important thing is that the rules are applied to the whole family, because children quickly notice when parents ask them to put devices away but stay on their own phones all evening.",
        sample2: "Yes, but limits work best when they're explained rather than simply imposed. If parents sit with their children and choose good educational games together, electronic toys can be very useful. The problem is mainly when screens are used as a babysitter so that adults can get some peace.",
        why: "The answers give reasoned arguments and practical solutions, showing depth. Contrastive structures ('explained rather than simply imposed') and precise vocabulary ('attention span', 'social skills', 'used as a babysitter') demonstrate full flexibility.",
      },
      {
        q: "How have children's toys changed since your parents' time?",
        tip: "Compare then and now with reasons.",
        ideas: ["homemade vs factory-made", "more choice, cheaper plastic", "technology"],
        sample: "Enormously. My parents mostly played with homemade toys, like kites made from bamboo or dolls sewn from old clothes, because families had very little money. Now there's a huge variety of cheap, factory-made toys, and many of them have batteries or screens. Children have far more choice, but perhaps less need to be creative. On the other hand, modern toys can teach useful skills, like simple coding, so I wouldn't say things are worse, just different, with a bit less room for children to invent their own games.",
        sample2: "The biggest change is probably that toys are now designed for children to play alone. In my parents' childhood, most games needed other kids from the neighbourhood. Today a child can be entertained for hours by a single device, which is convenient but also a little isolating.",
        why: "Both answers compare the past and the present clearly and evaluate the change. Passive and participle structures ('kites made from bamboo', 'dolls sewn from old clothes', 'are designed for') and evaluative language ('a little isolating') show Band 9 control.",
      },
    ],
    part3Study: {
      grammar: [
        ["Passive 'is driven by'", "A lot of this is driven by YouTube channels where children watch other kids unbox toys", "Explains the cause of a trend."],
        ["Cleft sentence 'What … need is …'", "What children really need is something they can use in lots of different ways", "Focuses on the key point."],
        ["'rather than simply' + past participle", "limits work best when they're explained rather than simply imposed", "Contrasts two ways of doing something."],
      ],
      vocab: [
        ["collectible", "made to be collected as a set"],
        ["imposed", "forced on someone"],
        ["attention span", "how long you can concentrate"],
        ["isolating", "making you feel alone"],
        ["variety", "many different kinds"],
      ],
      phrases: ["part of a bigger entertainment brand", "price has little to do with value", "keep a child busy for years", "used as a babysitter", "far more choice"],
      idioms: [["get some peace", "have time without noise or demands"]],
      sentences: ["Children have far more choice, but perhaps less need to be creative."],
    },
  },
  {
    id: "p2-special-photo",
    part: 2,
    topic: "objects",
    title: "A photo that is special to you",
    cue: "Describe a photograph that is special to you.",
    points: ["who took the photograph", "where and when it was taken", "what is in the photograph"],
    explain: "and explain why it is special to you.",
    thinking: [
      "Describe the photo like a painter: foreground, background, people, expressions. It gives you rich language.",
      "Tell the story of the moment just before or after the photo was taken.",
      "'Why special' can be about a person, a turning point, or a memory that would otherwise be lost.",
    ],
    samples: [
      {
        approach: "Describe the image → the story → why it matters",
        notes: ["black-and-white, grandparents' wedding 1975", "village photographer", "standing stiffly, borrowed clothes", "grandma's half-smile", "the only photo; family history"],
        text: `The photograph that's most special to me isn't one I took. It's a small black-and-white picture of my grandparents on their wedding day in 1975.

It was taken by the only photographer in their village, who used to travel around on a bicycle with his camera. In the photo, they're standing side by side in front of a plain wall. My grandfather is wearing a white shirt that, as I found out later, he'd borrowed from his brother, and my grandmother has a simple ao dai and a flower in her hair.

What I love about it is their expressions. In those days people didn't really smile in photos, so my grandfather looks very serious, almost stiff. But my grandmother has this tiny half-smile, as if she's trying very hard not to laugh. When I asked her about it, she told me the photographer's dog had just run past and knocked over a chair.

The reason it's so special is that it's the only photo from that period of their lives. They were very poor, and a photograph was a real luxury. Everything else from that time, their stories and their struggles, exists only in their memories.

A few years ago, I had it scanned and restored, and I printed copies for everyone in the family. Now it hangs in my parents' living room, and whenever relatives visit, it starts a conversation about how far our family has come in just two generations.`,
        why: {
          fc: "Logically sequenced (the photo, the details, the story behind the smile, why it matters, what happened next) with smooth links ('What I love about it is', 'The reason it's so special is that'). Fluent and engaging.",
          lr: "Precise descriptive language: 'side by side', 'stiff', 'a tiny half-smile', 'a real luxury', 'scanned and restored', 'how far our family has come'. Natural reporting of the anecdote.",
          gra: "Passives ('It was taken by', 'had it scanned and restored'), past perfect in reported speech ('had just run past'), 'as if she's trying', causative 'have something done', and cleft structures. All accurate.",
          pr: "To imitate: a lighter, amused tone for the dog anecdote, a pause before 'a real luxury', and stress on 'the ONLY photo'.",
        },
        study: {
          grammar: [
            ["Causative 'have something done'", "I had it scanned and restored", "Says you arranged for someone else to do it."],
            ["'as if' + present for appearance", "as if she's trying very hard not to laugh", "Describes how someone looks."],
            ["Reported past perfect", "she told me the photographer's dog had just run past and knocked over a chair", "Reports an earlier event."],
          ],
          vocab: [
            ["stiff", "not relaxed"],
            ["luxury", "something expensive you don't really need"],
            ["restored", "repaired to look like new"],
            ["struggles", "difficulties"],
            ["generations", "groups of people born at about the same time"],
          ],
          phrases: ["standing side by side", "this tiny half-smile", "a real luxury", "scanned and restored", "how far our family has come"],
          idioms: [["starts a conversation", "makes people begin talking"]],
          sentences: ["What I love about it is their expressions."],
        },
      },
      {
        approach: "A photo I took that marks a turning point",
        notes: ["my own photo, top of Fansipan, 2023", "with my best friend, sunrise", "clouds below us", "nearly gave up halfway", "proof I can do hard things"],
        text: `I'd like to describe a photo that I took myself on the summit of Fansipan, the highest mountain in Vietnam, about two years ago.

My best friend and I decided to hike to the top instead of taking the cable car, which most tourists do. We set off before dawn, and after about seven hours of climbing, we finally reached the peak just as the clouds were clearing. I took the photo on my phone, holding it out at arm's length.

In the picture, we're both completely exhausted but grinning from ear to ear. Behind us, there's a sea of white clouds, with just a few dark mountain tops poking through, and the sky is turning orange. My hair is a mess and my jacket is covered in mud, but I wouldn't change a thing about it.

It's special because of what it took to get there. Halfway up, I twisted my ankle slightly and seriously wanted to give up. My friend wouldn't let me. She carried part of my bag and kept telling me we were almost there, even though we weren't! Without her, I definitely would have turned back.

So for me, the photo isn't really about the view. It's proof that I can do much more than I think I can, especially with the right people around me. I've made it the background on my laptop, and whenever I'm facing something difficult, like an exam, I look at it and remind myself of that morning.`,
        why: {
          fc: "Clear structure: context, the moment, the description, the struggle and the meaning. Ideas are developed at length with no loss of coherence, and the final paragraph links the photo to the present.",
          lr: "Vivid and idiomatic: 'before dawn', 'at arm's length', 'grinning from ear to ear', 'a sea of white clouds', 'poking through', 'I wouldn't change a thing', 'turned back'.",
          gra: "Varied and accurate: relative clauses ('which most tourists do'), past continuous ('were clearing'), 'wouldn't let me', third conditional ('Without her, I definitely would have turned back'), present perfect.",
          pr: "To imitate: stress on 'COMpletely exhausted but GRINning', a small laugh in 'even though we weren't!', and a calm, confident tone at the end.",
        },
        study: {
          grammar: [
            ["Third conditional with 'Without'", "Without her, I definitely would have turned back", "Imagines a different past result."],
            ["'just as' + past continuous", "we finally reached the peak just as the clouds were clearing", "Two things happening at exactly the same time."],
            ["'wouldn't' for refusal in the past", "My friend wouldn't let me.", "'wouldn't' can mean 'refused to'."],
          ],
          vocab: [
            ["summit", "the top of a mountain"],
            ["exhausted", "extremely tired"],
            ["grinning", "smiling widely"],
            ["poking through", "appearing through something"],
            ["proof", "something that shows a fact is true"],
          ],
          phrases: ["set off before dawn", "at arm's length", "a sea of white clouds", "give up", "with the right people around me"],
          idioms: [
            ["grinning from ear to ear", "smiling very widely"],
            ["I wouldn't change a thing", "it's perfect as it is"],
            ["turned back", "turn back = return before reaching your goal"],
          ],
          sentences: ["It's proof that I can do much more than I think I can, especially with the right people around me."],
        },
      },
    ],
    language: ["standing side by side", "as if + clause", "a real luxury", "had it scanned and restored", "grinning from ear to ear", "it's proof that"],
    part3: [
      {
        q: "Why do people like taking photos?",
        tip: "Give two or three reasons, then the main one.",
        ideas: ["keep memories", "share with others", "express creativity"],
        sample: "The most obvious reason is to hold on to memories, because we know we'll forget the details of a moment over time. Photos are also a way of sharing our lives with people who weren't there. And for some people, it's a creative hobby, a way of noticing beauty in ordinary things. Personally, I take photos mainly to remember ordinary days, like a meal with friends, because those are the moments I'd otherwise forget, while big events tend to stay in my memory anyway.",
        sample2: "I think a lot of it is about telling a story about ourselves. On social media, people choose the photos that show the life they want others to see. So photography today is partly about memory and partly about identity and image.",
        why: "Both answers give layered reasons and move from general to deeper explanation. Phrases such as 'hold on to memories', 'noticing beauty in ordinary things' and the balanced 'partly about… and partly about…' show Band 9 precision and coherence.",
      },
      {
        q: "Do you think people take too many photos nowadays?",
        tip: "Take a position and explain with an example.",
        ideas: ["yes: concerts, food", "don't enjoy the moment", "thousands never looked at"],
        sample: "In many cases, yes. At concerts, half the audience watches the show through their phone screens instead of actually experiencing it. And most of us have thousands of photos we never look at again, so the value of each one has gone down. I've started trying to take fewer, better photos when I travel, and I find I actually remember the place more clearly, because I spend more time looking at it with my own eyes.",
        sample2: "I don't think the number itself is a problem. Taking lots of photos is cheap and easy now, so why not? The problem is when the photo becomes more important than the moment, like spending ten minutes arranging food for a picture while it goes cold.",
        why: "One answer agrees with examples; the other reframes the issue thoughtfully. Clear examples, accurate comparatives and phrases like 'the value of each one has gone down' and 'more important than the moment' show sophisticated reasoning.",
      },
      {
        q: "How has technology changed photography?",
        tip: "Compare past and present: cost, skill, sharing.",
        ideas: ["film vs digital", "everyone is a photographer", "editing and filters"],
        sample: "Completely. In the past, you had a roll of film with maybe thirty-six pictures, so every shot had to count, and you waited days to see the results. Now everyone has a camera in their pocket, you can take hundreds of photos for free, and you can edit and share them instantly. Editing has changed things too. With a few filters, almost anyone can make a photo look professional, which is great for creativity, but it also means we can't always trust that a photo shows reality.",
        sample2: "It's made photography far more democratic. Anyone can take a beautiful picture with a phone, and editing apps can fix lighting or colours in seconds. On the other hand, filters have made it harder to know what's real, because so many images are heavily edited.",
        why: "Both answers compare the past and present precisely and evaluate the change. Idiomatic and abstract vocabulary ('every shot had to count', 'far more democratic', 'heavily edited') and clear contrast markers show Band 9 range.",
      },
      {
        q: "Are printed photos still important?",
        tip: "Give a view with a reason.",
        ideas: ["yes: physical, lasts", "albums with family", "digital can be lost"],
        sample: "I think they are, maybe more than ever. Digital photos are easy to lose when a phone breaks or an account is closed. A printed photo on a wall or in an album is something you actually see every day, and it can be passed down to the next generation. In my grandparents' house, for example, there's a wall of old black-and-white family photos, and visitors always stop to look at them, which almost never happens with pictures on a phone.",
        sample2: "For special moments, yes. Looking through an album together is a completely different experience from scrolling through a phone. It slows you down and gets people talking. But for everyday pictures, digital storage makes much more sense.",
        why: "Each answer gives a clear view supported by practical and emotional reasons. Passive forms ('can be passed down'), the comparison 'a completely different experience from' and phrases like 'gets people talking' show natural, precise language.",
      },
    ],
    part3Study: {
      grammar: [
        ["'had to' for necessity in the past", "every shot had to count", "Shows how limited film was."],
        ["Passive with a modal", "it can be passed down to the next generation", "Shows what can happen to an object over time."],
        ["'partly about … and partly about …'", "photography today is partly about memory and partly about identity and image", "Gives two reasons in balance."],
      ],
      vocab: [
        ["instantly", "immediately"],
        ["democratic", "available to everyone"],
        ["filters", "effects that change how a photo looks"],
        ["storage", "a place to keep things"],
        ["identity", "how people see themselves"],
      ],
      phrases: ["hold on to memories", "noticing beauty in ordinary things", "every shot had to count", "heavily edited", "gets people talking"],
      idioms: [["has gone down", "go down = decrease"]],
      sentences: ["The problem is when the photo becomes more important than the moment"],
    },
  },
];
