import type { ListeningTest } from "../types";

/** Listening Test 42. Original scripts written for Aenglish. */
export const L42: ListeningTest = {
  "id": "listening-42",
  "skill": "listening",
  "title": "Listening Test 42",
  "topics": [
    "Enquiring about a dog-walking service",
    "A talk at a farmers' market about its new food hall",
    "Two students discuss a project on noise in open-plan offices",
    "A lecture on how sand dunes move"
  ],
  "level": "Band 6–7",
  "parts": [
    {
      "context": "You will hear a man phoning a dog-walking service to arrange walks for his dog.",
      "speakers": [
        { "name": "Fiona", "voice": "bf_isabella", "accent": "UK" },
        { "name": "Daniel", "voice": "am_michael", "accent": "US" }
      ],
      "script": [
        { "who": "Narrator", "text": "Part 1. You will hear a man phoning a dog-walking service to arrange walks for his dog. First you have some time to look at questions 1 to 6." },
        { "who": "Fiona", "text": "Good morning, Pawsteps Dog Walking, Fiona speaking." },
        { "who": "Daniel", "text": "Oh, hi. I'm calling because I've just started a new job, and I'm going to be out of the house most of the day, so I need someone to walk my dog. A colleague gave me your number." },
        { "who": "Fiona", "text": "Lovely. Well, you've come to the right place. Can I take a few details first, and then I'll explain how it all works? What's your name?" },
        { "who": "Daniel", "text": "It's Daniel Kershaw." },
        { "who": "Fiona", "text": "Could you spell the surname for me?" },
        { "who": "Daniel", "text": "Sure. K-E-R-S-H-A-W." },
        { "who": "Fiona", "text": "Thank you. And your address, Daniel?" },
        { "who": "Daniel", "text": "It's twenty-eight Maple Crescent. No, wait, sorry, that was my old apartment. I only moved last month. It's eighteen Maple Crescent." },
        { "who": "Fiona", "text": "Eighteen Maple Crescent. That's just behind the park, isn't it? That's handy, we walk a lot of dogs round there. Now, tell me about your dog." },
        { "who": "Daniel", "text": "He's called Biscuit, and he's a beagle. People always think he's part terrier, because he's quite small, but no, he's a beagle through and through." },
        { "who": "Fiona", "text": "Oh, I love beagles. Very friendly, but they do tend to follow their noses. And how old is he?" },
        { "who": "Daniel", "text": "He's four. Well, he'll be five in February, but he's four at the moment." },
        { "who": "Fiona", "text": "OK. And are there any health problems we should know about?" },
        { "who": "Daniel", "text": "Er, he's got a slight problem with his hip. The vet says it's nothing serious, but he shouldn't run up and down steps too much. His eyesight and his heart are fine, though. The vet checked those last time too." },
        { "who": "Fiona", "text": "That's useful to know. We'll keep him on flat paths. Now, we offer two kinds of walk. There are group walks, where one of our walkers takes up to four dogs out together, and there are solo walks, where your dog is the only one." },
        { "who": "Daniel", "text": "Hmm. I was going to ask for a group walk, because I thought he'd enjoy the company. But with his hip, maybe he'd be better on his own, so he can go at his own pace?" },
        { "who": "Fiona", "text": "To be honest, that's what I'd recommend. In a group, the younger dogs tend to race about, and he might try to keep up with them." },
        { "who": "Daniel", "text": "Then let's go for solo walks." },
        { "who": "Narrator", "text": "Before you hear the rest of the conversation, you have some time to look at questions 7 to 10." },
        { "who": "Fiona", "text": "Right. Which days would you like us to come?" },
        { "who": "Daniel", "text": "I'm in the office on Mondays, Wednesdays and Thursdays. Oh, no, hang on. They've just changed my schedule, so it's Mondays, Wednesdays and Fridays now. On Thursdays I work from home, so I can walk him myself." },
        { "who": "Fiona", "text": "Mondays, Wednesdays and Fridays. And what time would suit you? Our walkers usually come at some point between eleven and two." },
        { "who": "Daniel", "text": "Could it be around one o'clock? Actually, no, he gets restless before that. Half past twelve would be better." },
        { "who": "Fiona", "text": "Half past twelve is fine. Now, how will our walker get into the house? Some clients give us a key, and some have a key safe on the wall outside." },
        { "who": "Daniel", "text": "I don't have a key safe. I thought about leaving a key with my cleaner, but she only comes on Tuesdays. My neighbour is retired, and she's nearly always in, so I'll leave a spare key with her." },
        { "who": "Fiona", "text": "Perfect. We'll collect it from her the first time and keep it with us after that. And just to explain the prices: a group walk is eleven pounds, and a solo walk is normally sixteen pounds." },
        { "who": "Daniel", "text": "Sixteen. OK." },
        { "who": "Fiona", "text": "But because you're booking three walks a week, you'd pay fourteen pounds a walk. That discount applies to anyone who books three or more." },
        { "who": "Daniel", "text": "That's great. And how do I pay?" },
        { "who": "Fiona", "text": "We send an invoice at the end of each month. Before we start, though, I'd like to come round and meet Biscuit. There's no charge for that, and it only takes about twenty minutes." },
        { "who": "Daniel", "text": "That sounds sensible. Would Saturday morning work?" },
        { "who": "Fiona", "text": "Saturday at ten. I'll see you both then." },
        { "who": "Daniel", "text": "Great. Thanks so much, Fiona." },
        { "who": "Narrator", "text": "That is the end of Part 1. You now have half a minute to check your answers." }
      ],
      "sections": [
        {
          "instruction": "Complete the form below. Write ONE WORD AND/OR A NUMBER for each answer.",
          "group": {
            "kind": "gap",
            "limit": "ONE WORD AND/OR A NUMBER",
            "title": "Pawsteps Dog Walking: new client form",
            "lines": [
              "- Owner's name: Daniel {1}",
              "- Address: {2} Maple Crescent",
              "- Dog's name: Biscuit",
              "- Breed: {3}",
              "- Age: {4} years",
              "- Health: has a slight problem with his {5}",
              "- Type of walk chosen: {6}"
            ],
            "answers": {
              "1": {
                "a": ["Kershaw"],
                "why": "Daniel gives his surname and spells it letter by letter: K-E-R-S-H-A-W.",
                "quote": "K-E-R-S-H-A-W",
                "para": "\"Owner's name\" = \"What's your name?\" ... \"Could you spell the surname\"",
                "trap": "\"Daniel\" is printed on the form already; only the spelled surname is needed.",
                "tip": "Write each letter as you hear it, then check the spelling makes a whole name."
              },
              "2": {
                "a": ["18", "eighteen"],
                "why": "Daniel corrects himself: he now lives at eighteen Maple Crescent.",
                "quote": "It's eighteen Maple Crescent.",
                "para": "\"Address\" = \"your address\"",
                "trap": "Twenty-eight was his old apartment, so that number is wrong.",
                "tip": "\"No, wait, sorry\" signals a correction; the second number is the answer."
              },
              "3": {
                "a": ["beagle"],
                "why": "Biscuit is a beagle, as Daniel says twice.",
                "quote": "he's a beagle",
                "para": "\"Breed\" = the kind of dog: \"he's a beagle\"",
                "trap": "People think he is part terrier, but Daniel says that is wrong.",
                "tip": "\"People always think\" usually introduces a wrong idea, not the fact."
              },
              "4": {
                "a": ["4", "four"],
                "why": "Biscuit is four now; he will only be five in February.",
                "quote": "He's four.",
                "para": "\"Age\" = \"how old is he?\"",
                "trap": "Five is his age next February, not his age now.",
                "tip": "Listen for the tense: \"he'll be\" is the future, \"he's\" is now."
              },
              "5": {
                "a": ["hip"],
                "why": "The dog has a slight problem with his hip, though it is not serious.",
                "quote": "he's got a slight problem with his hip",
                "para": "\"has a slight problem with his\" is almost the same in the recording",
                "trap": "His eyesight and heart are mentioned, but they are fine.",
                "tip": "Words printed on the form are often repeated just before the answer."
              },
              "6": {
                "a": ["solo"],
                "why": "Daniel changes his mind and chooses solo walks because of the dog's hip.",
                "quote": "Then let's go for solo walks.",
                "para": "\"Type of walk chosen\" = \"let's go for\"",
                "trap": "He first wanted a group walk, but changes his mind after Fiona's advice.",
                "tip": "In Part 1 a speaker often changes their mind; wait for the final decision."
              }
            }
          }
        },
        {
          "instruction": "Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.",
          "group": {
            "kind": "gap",
            "limit": "ONE WORD AND/OR A NUMBER",
            "title": "Booking details",
            "lines": [
              "- Days: Mondays, Wednesdays and {7}",
              "- Walker arrives at: {8}",
              "- A spare key will be left with Daniel's {9}",
              "- Cost per walk: £{10}"
            ],
            "answers": {
              "7": {
                "a": ["Fridays", "Friday"],
                "why": "Daniel's schedule has changed, so the walks are on Mondays, Wednesdays and Fridays.",
                "quote": "so it's Mondays, Wednesdays and Fridays now",
                "para": "\"Days\" = \"Which days would you like us to come?\"",
                "trap": "Thursdays was his old office day; now he works from home then.",
                "tip": "\"Hang on\" warns you that the speaker is about to change what they said."
              },
              "8": {
                "a": ["12.30", "12:30", "half past twelve"],
                "why": "Daniel first suggests one o'clock, then decides half past twelve is better.",
                "quote": "Half past twelve would be better.",
                "para": "\"Walker arrives at\" = \"what time would suit you?\"",
                "trap": "One o'clock is rejected, and eleven to two is only the usual time range.",
                "tip": "Write a time in figures (12.30) to save time and avoid spelling mistakes."
              },
              "9": {
                "a": ["neighbour", "neighbor"],
                "why": "Daniel will leave a spare key with his neighbour, who is nearly always in.",
                "quote": "so I'll leave a spare key with her",
                "para": "\"will be left with\" = \"I'll leave ... with her\" (his neighbour)",
                "trap": "The cleaner only comes on Tuesdays, so he decides against her.",
                "tip": "When two people are mentioned, check which one the speaker finally chooses."
              },
              "10": {
                "a": ["14", "fourteen"],
                "why": "Because he books three walks a week, each solo walk costs fourteen pounds.",
                "quote": "you'd pay fourteen pounds a walk",
                "para": "\"Cost per walk\" = \"pounds a walk\"",
                "trap": "Sixteen pounds is the normal solo price, and eleven pounds is a group walk.",
                "tip": "Several prices are given; listen for the one that applies to this customer."
              }
            }
          }
        }
      ]
    },
    {
      "context": "You will hear the manager of a farmers' market talking to visitors about its new food hall.",
      "speakers": [
        { "name": "Manager", "voice": "bm_george", "accent": "UK" }
      ],
      "script": [
        { "who": "Narrator", "text": "Part 2. You will hear the manager of a farmers' market talking to visitors about its new food hall. First you have some time to look at questions 11 to 14." },
        { "who": "Manager", "text": "Good morning, everyone, and thank you for coming along on such a cold day. My name's Peter, and I've managed Elmbridge Farmers' Market for about nine years now. Today is a bit special, because in a few minutes you'll be among the first people to walk round our new food hall. Before we go in, I'd like to tell you a little about it." },
        { "who": "Manager", "text": "A lot of people have asked me why we went to all the trouble of putting up a building, when the outdoor market has done so well. Some assume it was to attract tourists, and of course we'd be delighted if more visitors came. Others heard a rumour that the council wanted the car park back for housing, which isn't true at all. The real reason is the weather. Every winter our traders were losing money, because on wet or icy Saturdays half our customers simply stayed at home. The hall means they can trade all year round, whatever the weather's doing." },
        { "who": "Manager", "text": "That brings me to opening times. The outdoor stalls will still be here every Saturday, just as before. The hall, though, is open seven days a week, from nine until half past five. We did talk about staying open late on Thursday evenings, but the traders weren't keen, so there are no evening openings for now. And unlike the old market, which never opened on a Monday, the hall is open on Mondays as well." },
        { "who": "Manager", "text": "Now, the traders. There are twenty-two of them in the hall, and there's one rule we're very strict about: every single one of them produces their food within thirty miles of this spot. That's what makes us a farmers' market rather than just a food shop. About a third of them have moved in from the outdoor stalls, and the rest are new to Elmbridge. I should say that they do pay rent, although it's a good deal lower than they'd pay for a shop in the town centre." },
        { "who": "Manager", "text": "Finally, one thing we'd really like your help with is cutting down on packaging. Please bring your own boxes, bags and jars when you come shopping. Every trader has agreed to take ten pence off your bill if you do. Paying is easy, by the way: every stall takes cards as well as cash. And if you're coming by car, the car park is free for the first two hours." },
        { "who": "Narrator", "text": "Before you hear the rest of the talk, you have some time to look at questions 15 to 20." },
        { "who": "Manager", "text": "Right, let's look at the plan of the hall. We're standing outside the main entrance, which is in the middle of the south wall. As soon as you go through the doors, the small unit immediately on your right is the information desk. That's where you can pick up a market map and sign up for our newsletter. The matching unit on your left looks similar, but it's just lockers for your coats and bags." },
        { "who": "Manager", "text": "If you walk straight ahead, through the seating area in the middle, you'll come to the north wall. The large unit right in the middle of that wall, next door to the café, is the bakery. It's the biggest space in the hall, because they bake everything on site, so you'll probably smell it before you see it." },
        { "who": "Manager", "text": "Now, if you stand facing the bakery, the fish counter is on your right, halfway along the east wall. We put it there because that's where the delivery doors are, so the fish comes straight in off the vans. Don't confuse it with the unit directly opposite, on the west wall. That's the butcher's." },
        { "who": "Manager", "text": "Back towards the entrance, the unit in the south-west corner is our cookery school. We run classes there every weekend, and some of the traders give free demonstrations on weekday afternoons." },
        { "who": "Manager", "text": "We'd originally planned to put the children's corner right next to the cookery school, but some parents were worried about the hot ovens, so we moved it. It's now in the north-west corner, well away from the cookery school's ovens, and there are plenty of seats nearby for parents." },
        { "who": "Manager", "text": "And finally, if you go back to the information desk and keep walking past it into the south-east corner, you'll find the flower stall. It's run by a family who've grown flowers just outside the town for three generations. OK, I think that's everything. Let's go inside and have a look around." },
        { "who": "Narrator", "text": "That is the end of Part 2. You now have half a minute to check your answers." }
      ],
      "sections": [
        {
          "instruction": "Choose the correct letter, A, B or C.",
          "group": {
            "kind": "mcq",
            "items": [
              {
                "n": 11,
                "text": "What was the main reason for building the food hall?",
                "options": [
                  "to attract more tourists",
                  "to protect trade from bad weather",
                  "because the car park was needed for housing"
                ],
                "answer": "B",
                "why": "Traders lost money in winter when bad weather kept customers away, so the hall lets them trade all year.",
                "quote": "The real reason is the weather.",
                "para": "\"main reason\" = \"The real reason\"; \"bad weather\" = \"wet or icy Saturdays\"",
                "trap": "Tourists are only a hoped-for bonus, and the housing story \"isn't true at all\".",
                "tip": "\"Some assume\" and \"a rumour\" introduce ideas the speaker is about to reject."
              },
              {
                "n": 12,
                "text": "What does the speaker say about the hall's opening times?",
                "options": [
                  "It is open every day of the week.",
                  "It stays open late on Thursdays.",
                  "It is closed on Mondays."
                ],
                "answer": "A",
                "why": "The hall is open seven days a week, from nine until half past five.",
                "quote": "is open seven days a week",
                "para": "\"every day of the week\" = \"seven days a week\"",
                "trap": "Late Thursdays were discussed but rejected; it was the OLD market that closed on Mondays.",
                "tip": "\"We did talk about\" means an idea was considered, not that it happened."
              },
              {
                "n": 13,
                "text": "What does the speaker say about the traders in the hall?",
                "options": [
                  "They all produce their food locally.",
                  "Most of them used to have outdoor stalls.",
                  "They pay no rent at first."
                ],
                "answer": "A",
                "why": "Every trader must produce their food within thirty miles of the market.",
                "quote": "every single one of them produces their food within thirty miles of this spot",
                "para": "\"all ... locally\" = \"every single one ... within thirty miles\"",
                "trap": "Only about a third came from the outdoor stalls, and they do pay rent, just less.",
                "tip": "Check quantity words: \"a third\" cannot match \"most\" in an option."
              },
              {
                "n": 14,
                "text": "What are visitors asked to do?",
                "options": [
                  "bring their own containers",
                  "pay by card where possible",
                  "stay in the car park for no more than two hours"
                ],
                "answer": "A",
                "why": "The manager asks visitors to bring their own boxes, bags and jars to cut packaging.",
                "quote": "Please bring your own boxes, bags and jars when you come shopping.",
                "para": "\"containers\" = \"boxes, bags and jars\"",
                "trap": "Cards are simply accepted, and two hours is how long parking is free, not a rule.",
                "tip": "A general word in the options often covers a list of examples in the talk."
              }
            ]
          }
        },
        {
          "instruction": "Label the plan below. Write the correct letter, A–H, next to questions 15–20.",
          "group": {
            "kind": "match",
            "prompt": "Places",
            "options": [
              { "key": "A", "text": "" },
              { "key": "B", "text": "" },
              { "key": "C", "text": "" },
              { "key": "D", "text": "" },
              { "key": "E", "text": "" },
              { "key": "F", "text": "" },
              { "key": "G", "text": "" },
              { "key": "H", "text": "" }
            ],
            "plan": {
              "title": "Elmbridge Farmers' Market: food hall",
              "w": 600,
              "h": 440,
              "north": true,
              "shapes": [
                { "x": 30, "y": 30, "w": 540, "h": 360, "look": "building" },
                { "x": 45, "y": 45, "w": 130, "h": 90, "key": "A", "look": "room" },
                { "x": 195, "y": 45, "w": 205, "h": 80, "key": "B", "look": "room" },
                { "x": 420, "y": 45, "w": 135, "h": 90, "name": "Café", "look": "room" },
                { "x": 45, "y": 165, "w": 110, "h": 100, "key": "C", "look": "room" },
                { "x": 205, "y": 160, "w": 190, "h": 110, "name": "Seating area", "look": "field" },
                { "x": 445, "y": 165, "w": 110, "h": 100, "key": "D", "look": "room" },
                { "x": 45, "y": 290, "w": 130, "h": 85, "key": "E", "look": "room" },
                { "x": 195, "y": 315, "w": 65, "h": 60, "key": "G", "look": "room" },
                { "x": 340, "y": 315, "w": 65, "h": 60, "key": "H", "look": "room" },
                { "x": 425, "y": 290, "w": 130, "h": 85, "key": "F", "look": "room" }
              ],
              "roads": [],
              "marks": [
                { "x": 300, "y": 408, "text": "Main entrance" }
              ]
            },
            "items": [
              {
                "n": 15,
                "text": "information desk",
                "answer": "H",
                "why": "Coming in through the main entrance, the small unit immediately on the right is the information desk.",
                "quote": "the small unit immediately on your right is the information desk",
                "para": "\"information desk\" is the same in the recording",
                "trap": "G is the matching unit on the left, which is only lockers.",
                "tip": "Imagine walking in from the entrance; \"right\" then means east on this plan."
              },
              {
                "n": 16,
                "text": "bakery",
                "answer": "B",
                "why": "The bakery is the large unit in the middle of the north wall, next to the café.",
                "quote": "The large unit right in the middle of that wall, next door to the café, is the bakery.",
                "para": "\"bakery\" is the same in the recording",
                "trap": "A is in the north-west corner, not in the middle of the wall.",
                "tip": "Use places already named on the plan, like the café, to check your letter."
              },
              {
                "n": 17,
                "text": "fish counter",
                "answer": "D",
                "why": "Facing the bakery, the fish counter is on the right, halfway along the east wall.",
                "quote": "the fish counter is on your right, halfway along the east wall",
                "para": "\"fish counter\" is the same in the recording",
                "trap": "C is directly opposite on the west wall; that is the butcher's.",
                "tip": "\"Don't confuse it with\" tells you exactly where the distractor is."
              },
              {
                "n": 18,
                "text": "cookery school",
                "answer": "E",
                "why": "The cookery school is the unit in the south-west corner, back towards the entrance.",
                "quote": "the unit in the south-west corner is our cookery school",
                "para": "\"cookery school\" is the same in the recording",
                "trap": "F is in the south-east corner, which is the flower stall.",
                "tip": "Learn the compass corners on the plan before the recording starts."
              },
              {
                "n": 19,
                "text": "children's corner",
                "answer": "A",
                "why": "The children's corner was moved away from the ovens and is now in the north-west corner.",
                "quote": "It's now in the north-west corner, well away from the cookery school's ovens",
                "para": "\"children's corner\" is the same in the recording",
                "trap": "It was planned next to the cookery school (E's area), but it was moved.",
                "tip": "\"Originally planned\" describes the old idea; \"now\" gives the real position."
              },
              {
                "n": 20,
                "text": "flower stall",
                "answer": "F",
                "why": "Walking past the information desk into the south-east corner, you reach the flower stall.",
                "quote": "keep walking past it into the south-east corner, you'll find the flower stall",
                "para": "\"flower stall\" is the same in the recording",
                "trap": "H, the unit you walk past, is the information desk itself.",
                "tip": "Follow the route from the last place mentioned, step by step, with your pencil."
              }
            ]
          }
        }
      ]
    },
    {
      "context": "You will hear two students, Grace and Josh, discussing their project on noise in open-plan offices.",
      "speakers": [
        { "name": "Grace", "voice": "bf_emma", "accent": "UK" },
        { "name": "Josh", "voice": "am_puck", "accent": "US" }
      ],
      "script": [
        { "who": "Narrator", "text": "Part 3. You will hear two students, Grace and Josh, discussing their project on noise in open-plan offices. First you have some time to look at questions 21 to 24." },
        { "who": "Grace", "text": "So, Josh, our tutor wants the literature section finished by Friday. Shall we go through what we've each found?" },
        { "who": "Josh", "text": "Sure. I've read most of the lab studies, and the most consistent finding, by far, is about memory. When people read a text while there's conversation going on nearby, they remember a lot less of it afterwards. And it doesn't even matter much whether the talk is loud. What matters is that the words can be understood." },
        { "who": "Grace", "text": "That fits with what I found. And there was one study I thought was really interesting, where people who'd spent the morning in a noisy office were noticeably less likely to help a colleague who asked for assistance. As if the noise made them less generous." },
        { "who": "Josh", "text": "I hadn't seen that one. What about the idea that noise makes people quit their jobs? I was sure we'd find something on that." },
        { "who": "Grace", "text": "So was I, but nobody seems to have actually measured it. There are surveys where people say they'd like to leave, but that's not the same thing. And the claim you see everywhere, that open-plan offices lead to more sick days? I tried to trace it back, and it came from a magazine article, not a proper study." },
        { "who": "Josh", "text": "Interesting. We should say that. I also looked for differences between men and women, but the studies I read didn't find any." },
        { "who": "Grace", "text": "OK. Now, our own measurements. I have to say, they caused more trouble than I expected." },
        { "who": "Josh", "text": "Tell me about it. At least the meter itself was fine. The technician checked it before we borrowed it, so we know the readings are accurate." },
        { "who": "Grace", "text": "True. But at the insurance company, they wouldn't let us put it anywhere near people's desks. We had to leave it next to the printers, which isn't really where people work." },
        { "who": "Josh", "text": "And then there was the way the readings jumped about. Monday mornings were quite calm, but straight after lunch it was nearly twice as loud. So a single average for each office doesn't really tell us much." },
        { "who": "Grace", "text": "I was worried that people would talk more quietly once they noticed the meter, but honestly, I don't think anyone paid any attention to it." },
        { "who": "Josh", "text": "No, they ignored it completely. And we kept it for the full two weeks, as we'd agreed with the department, so that wasn't a problem either." },
        { "who": "Narrator", "text": "Before you hear the rest of the conversation, you have some time to look at questions 25 to 30." },
        { "who": "Grace", "text": "Right. The last part of the literature section is about solutions. Let's decide what to say about each one. Sound masking first, where speakers play a low background hiss to cover up conversation." },
        { "who": "Josh", "text": "The companies that sell it say it's cheap and effective. But several papers point out that some people find the constant hiss distracting in itself, so for them it might actually make it harder to focus." },
        { "who": "Grace", "text": "Yes, we should mention that. What about noise-cancelling headphones?" },
        { "who": "Josh", "text": "Well, employees love them. In every survey I found, they were one of the most popular options. But managers are much less enthusiastic, because staff wearing headphones are harder to interrupt, and they worry about teamwork." },
        { "who": "Grace", "text": "Then there are quiet booths, the little soundproof rooms for one person. Some designers say they only work if you redesign the whole floor around them, but I don't think that's true. You can put them almost anywhere. The real issue is the price. A good one costs about as much as a small car, so most firms simply can't afford them." },
        { "who": "Josh", "text": "And then sound-absorbing panels on the ceiling. Of all the solutions, that's the one the research supports best. Study after study shows they cut the noise that travels across a room." },
        { "who": "Grace", "text": "Agreed. And for a large office they're cheaper than you'd think." },
        { "who": "Josh", "text": "What about plants? I keep reading that they absorb sound, but the evidence is pretty weak." },
        { "who": "Grace", "text": "That's why I thought we could look at them ourselves. The insurance company has offered to let us put a row of large plants along one side of the office, and we could take readings before and after." },
        { "who": "Josh", "text": "Good idea. Let's add that to our method. And finally, quiet hours, where everyone agrees not to talk for a set time each day." },
        { "who": "Grace", "text": "The problem there is that people stick to the rule for a week or two, but then they slowly go back to chatting, and nobody wants to be the one to complain." },
        { "who": "Josh", "text": "That matches what the people at the design firm told us. OK, I'll write up the solutions part tonight, and you can check it tomorrow." },
        { "who": "Narrator", "text": "That is the end of Part 3. You now have half a minute to check your answers." }
      ],
      "sections": [
        {
          "instruction": "Choose TWO letters, A–E.",
          "group": {
            "kind": "multi",
            "ns": [21, 22],
            "text": "Which TWO effects of office noise have been shown by earlier research, according to the students?",
            "options": [
              "People remember less of what they read.",
              "More people leave their jobs.",
              "People are less willing to help colleagues.",
              "Staff take more days off sick.",
              "Women are affected more than men."
            ],
            "answer": ["A", "C"],
            "why": "Lab studies show people remember less of a text when others talk nearby, and one study found people in noisy offices were less likely to help a colleague.",
            "quote": "they remember a lot less of it afterwards",
            "para": "A = \"remember a lot less of it\"; C = \"less likely to help a colleague\"",
            "trap": "Quitting was never measured, the sick-day claim came from a magazine, and no gender difference was found.",
            "tip": "An idea that \"nobody seems to have measured\" has not been shown by research."
          }
        },
        {
          "instruction": "Choose TWO letters, A–E.",
          "group": {
            "kind": "multi",
            "ns": [23, 24],
            "text": "Which TWO problems did the students have with their sound measurements?",
            "options": [
              "The meter was not accurate enough.",
              "They could not put the meter where they wanted.",
              "The noise level varied greatly at different times.",
              "Workers spoke more quietly when they saw the meter.",
              "They had to return the meter early."
            ],
            "answer": ["B", "C"],
            "why": "They were not allowed to put the meter near desks, and the readings changed a lot between calm mornings and loud afternoons.",
            "quote": "they wouldn't let us put it anywhere near people's desks",
            "para": "B = \"wouldn't let us put it anywhere near people's desks\"; C = \"the readings jumped about\"",
            "trap": "The meter was checked and accurate, workers ignored it, and they kept it for the full two weeks.",
            "tip": "Mark each option yes or no as you hear it; most options are discussed."
          }
        },
        {
          "instruction": "What do the students say about each way of reducing noise? Choose SIX answers from the box and write the correct letter, A–G, next to questions 25–30.",
          "group": {
            "kind": "match",
            "prompt": "Comments",
            "options": [
              { "key": "A", "text": "It is too expensive for most companies." },
              { "key": "B", "text": "Staff tend to stop following it after a short time." },
              { "key": "C", "text": "It may make concentration harder for some people." },
              { "key": "D", "text": "It has the strongest research evidence." },
              { "key": "E", "text": "Employees like it more than managers do." },
              { "key": "F", "text": "It works only if the office layout is changed." },
              { "key": "G", "text": "The students will test it in their own study." }
            ],
            "items": [
              {
                "n": 25,
                "text": "sound masking",
                "answer": "C",
                "why": "Some people find the constant hiss distracting, so it might make it harder for them to focus.",
                "quote": "for them it might actually make it harder to focus",
                "para": "\"make concentration harder\" = \"make it harder to focus\"; \"some people\" is the same",
                "trap": "\"Cheap and effective\" is only what the sellers claim.",
                "tip": "Separate what a company claims from what the research papers point out."
              },
              {
                "n": 26,
                "text": "noise-cancelling headphones",
                "answer": "E",
                "why": "Employees love them, but managers are much less enthusiastic.",
                "quote": "But managers are much less enthusiastic",
                "para": "\"Employees like it more than managers do\" = \"employees love them ... managers are much less enthusiastic\"",
                "trap": "Being popular in surveys does not mean they have the strongest evidence (D).",
                "tip": "A comparison option needs both halves; listen for the second group's view."
              },
              {
                "n": 27,
                "text": "quiet booths",
                "answer": "A",
                "why": "A good booth costs about as much as a small car, so most firms simply cannot afford them.",
                "quote": "The real issue is the price.",
                "para": "\"too expensive for most companies\" = \"most firms simply can't afford them\"",
                "trap": "Grace rejects the claim that booths only work after redesigning the floor (F).",
                "tip": "\"I don't think that's true\" cancels the idea that came just before it."
              },
              {
                "n": 28,
                "text": "ceiling panels",
                "answer": "D",
                "why": "Of all the solutions, ceiling panels are the one the research supports best.",
                "quote": "that's the one the research supports best",
                "para": "\"the strongest research evidence\" = \"the one the research supports best\"",
                "trap": "They are \"cheaper than you'd think\", so A is wrong.",
                "tip": "Superlatives such as \"best\" and \"strongest\" often signal a matching option."
              },
              {
                "n": 29,
                "text": "plants",
                "answer": "G",
                "why": "Because the evidence is weak, the students will put plants in the office and take readings themselves.",
                "quote": "That's why I thought we could look at them ourselves.",
                "para": "\"test it in their own study\" = \"look at them ourselves ... add that to our method\"",
                "trap": "\"The evidence is pretty weak\" is the opposite of D.",
                "tip": "\"Add that to our method\" tells you the students will do it themselves."
              },
              {
                "n": 30,
                "text": "quiet hours",
                "answer": "B",
                "why": "People follow the rule for a week or two and then slowly go back to chatting.",
                "quote": "people stick to the rule for a week or two, but then they slowly go back to chatting",
                "para": "\"stop following it after a short time\" = \"stick to the rule for a week or two, but then ... go back\"",
                "trap": "Nobody complaining is a reason it fails, not a comment about managers (E).",
                "tip": "Time phrases like \"for a week or two\" can match \"after a short time\"."
              }
            ]
          }
        }
      ]
    },
    {
      "context": "You will hear part of a lecture on how sand dunes move.",
      "speakers": [
        { "name": "Lecturer", "voice": "af_heart", "accent": "US" }
      ],
      "script": [
        { "who": "Narrator", "text": "Part 4. You will hear part of a lecture on how sand dunes move. First you have some time to look at questions 31 to 40." },
        { "who": "Lecturer", "text": "Good morning. Today I'm going to talk about sand dunes, and in particular about how they move. People often think of dunes as fixed features of the landscape, like hills, but many of them are in constant motion, and in some places they travel far enough each year to cause real problems for the people living nearby." },
        { "who": "Lecturer", "text": "Let's start with the conditions dunes need in order to form. First, there has to be a large supply of loose sand. That might come from a dry riverbed, from a beach, or from rock that's been broken down over thousands of years. Second, you need wind that's strong enough, and steady enough, to move that sand. And third, there must be very little vegetation. Plant roots hold sand in place, so where plants are able to grow, dunes tend to stop moving. That's why active dunes are found mainly in deserts and along some coastlines." },
        { "who": "Lecturer", "text": "So how does the wind actually move sand? There are three main processes. The most important is called saltation. Grains are lifted by the wind, carried a short distance, and then fall back to the surface, where they hit other grains and knock them into the air. So the grains bounce along the ground in a series of short jumps. Most of them stay within about half a metre of the surface, which is why, if you've ever walked through a sandstorm, your legs suffer much more than your face. Saltation is responsible for most of the sand that moves." },
        { "who": "Lecturer", "text": "The second process is creep. Larger grains, which are too heavy to be lifted, are pushed forward along the ground when bouncing grains crash into them. Creep is slower, but it still accounts for about a quarter of all sand movement. And finally, the very finest particles, the dust, can be lifted high into the air and carried for hundreds or even thousands of kilometres. This is called suspension. But dust doesn't build dunes, because it's carried right away from the desert." },
        { "who": "Lecturer", "text": "Now let's look at what happens to a dune as a whole. If you look at a typical dune from the side, you'll see that it isn't symmetrical. The side facing the wind, the windward side, has a long, gentle slope. Sand grains bounce up this slope and collect at the crest, the very top of the dune. Eventually the pile at the crest becomes too steep, and the sand slides down the other side in a small avalanche. This steep side is called the slip face, and its angle is remarkably constant, at around thirty-four degrees. Because sand is constantly taken from the windward side and dropped onto the slip face, the whole dune gradually moves forward in the direction the wind is blowing." },
        { "who": "Lecturer", "text": "One interesting consequence is that small dunes move faster than large ones. That's simply because a small dune contains less sand, so less needs to be shifted for it to advance. A dune just a few metres high may travel twenty or thirty metres in a year, whereas one that's a hundred metres high might move only a metre or so, or even less." },
        { "who": "Lecturer", "text": "Dunes also come in different shapes, depending mainly on the wind. Where the wind blows mostly from one direction and there isn't much sand, you get barchans. These are crescent-shaped dunes, and their two horns point downwind, in the direction the dune is travelling. Where the wind comes from two main directions, long, straight ridges called linear dunes can form, sometimes stretching for over a hundred kilometres. And where the wind blows from many directions during the year, you can get star dunes, with several arms spreading out from a central peak. Because the wind keeps changing, a star dune hardly moves across the ground at all. Instead, it grows upwards, and some of the tallest dunes on Earth are star dunes, reaching hundreds of metres." },
        { "who": "Lecturer", "text": "Finally, the human side. Moving dunes can bury roads, railway lines and even whole villages, and they can cover farmland, making it impossible to grow crops. People have tried many ways of stopping them. Fences can trap sand before it reaches a road, but they fill up and have to be replaced. A more lasting solution is to fix the surface of the dune itself. In northern China, for example, workers have laid large grids made of straw across dunes beside a railway line. Each square of straw is pushed partly into the sand, which slows the wind at ground level and gives plants a chance to grow. Once the plants are established, their roots hold the sand, and the dune stops moving. So, in a sense, the solution brings us back to where we began: vegetation." },
        { "who": "Narrator", "text": "That is the end of Part 4. You now have half a minute to check your answers." }
      ],
      "sections": [
        {
          "instruction": "Complete the notes below. Write ONE WORD ONLY for each answer.",
          "group": {
            "kind": "gap",
            "limit": "ONE WORD ONLY",
            "title": "How sand dunes move",
            "lines": [
              "## Conditions needed",
              "- a large supply of loose sand",
              "- strong, steady wind",
              "- very little {31}",
              "## How wind moves sand",
              "- Saltation: grains {32} along the surface; most stay within half a metre of the ground",
              "- Creep: heavier grains are pushed along; this is about a {33} of all sand movement",
              "- Suspension: the finest particles, or {34}, are carried long distances",
              "## Movement of a whole dune",
              "- Sand moves up the gentle windward slope and gathers at the {35}",
              "- It then slides down the slip face (about 34°), so the dune moves forward",
              "- Small dunes move {36} than large ones because they contain less sand",
              "## Types of dune",
              "- Barchan: crescent-shaped; its {37} point downwind",
              "- Star dune: wind from many directions; it grows {38} instead of travelling",
              "## Effects on people",
              "- Dunes can bury roads and villages and cover {39}",
              "- In northern China, grids of {40} are laid on dunes beside a railway"
            ],
            "answers": {
              "31": {
                "a": ["vegetation"],
                "why": "Dunes need very little vegetation, because plant roots hold the sand in place.",
                "quote": "there must be very little vegetation",
                "para": "\"Conditions needed\" = \"the conditions dunes need in order to form\"",
                "trap": "\"Roots\" explain why plants matter, but the note needs what must be absent.",
                "tip": "In a list of conditions, the gap usually comes with the last item said."
              },
              "32": {
                "a": ["bounce"],
                "why": "In saltation, grains bounce along the ground in a series of short jumps.",
                "quote": "So the grains bounce along the ground in a series of short jumps.",
                "para": "\"along the surface\" = \"along the ground\"",
                "trap": "\"Jumps\" is a plural noun here and does not fit the grammar after \"grains\".",
                "tip": "Check the gap needs a verb that agrees with the plural subject \"grains\"."
              },
              "33": {
                "a": ["quarter"],
                "why": "Creep accounts for about a quarter of all sand movement.",
                "quote": "it still accounts for about a quarter of all sand movement",
                "para": "\"this is about a ... of\" = \"accounts for about a quarter of\"",
                "trap": "\"Half a metre\" is about saltation height, not a share of movement.",
                "tip": "A fraction word like \"quarter\" can be the answer when ONE WORD ONLY is required."
              },
              "34": {
                "a": ["dust"],
                "why": "The very finest particles, the dust, are lifted high and carried a long way.",
                "quote": "the very finest particles, the dust, can be lifted high into the air",
                "para": "\"carried long distances\" = \"carried for hundreds or even thousands of kilometres\"",
                "trap": "\"Sand\" is wrong; the lecturer says dust doesn't build dunes.",
                "tip": "\"Or\" in the notes means the answer is another name for the words before it."
              },
              "35": {
                "a": ["crest", "top"],
                "why": "Grains bounce up the windward slope and collect at the crest, the very top of the dune; \"top\" is also accepted.",
                "quote": "collect at the crest, the very top of the dune",
                "para": "\"gathers at\" = \"collect at\"",
                "trap": "\"Slip face\" is where the sand goes next, and it is already in the notes.",
                "tip": "A technical term is often followed by its meaning, which confirms the answer."
              },
              "36": {
                "a": ["faster"],
                "why": "Small dunes move faster than large ones because less sand has to be shifted.",
                "quote": "small dunes move faster than large ones",
                "para": "\"because they contain less sand\" = \"because a small dune contains less sand\"",
                "trap": "\"Twenty or thirty metres\" is an example of distance, not the comparison.",
                "tip": "\"than\" after the gap tells you a comparative adjective or adverb is needed."
              },
              "37": {
                "a": ["horns"],
                "why": "A barchan is crescent-shaped, and its two horns point downwind.",
                "quote": "their two horns point downwind",
                "para": "\"point downwind\" is the same in the recording",
                "trap": "\"Arms\" belong to star dunes, not barchans.",
                "tip": "Plural verb \"point\" shows the answer must be a plural noun."
              },
              "38": {
                "a": ["upwards", "upward"],
                "why": "A star dune hardly moves across the ground; instead it grows upwards.",
                "quote": "Instead, it grows upwards",
                "para": "\"instead of travelling\" = \"hardly moves across the ground at all. Instead\"",
                "trap": "\"Hundreds of metres\" is how tall some get, not the direction of growth.",
                "tip": "\"Instead\" in the recording often matches \"instead of\" in the notes."
              },
              "39": {
                "a": ["farmland"],
                "why": "Moving dunes can cover farmland, making it impossible to grow crops.",
                "quote": "they can cover farmland",
                "para": "\"cover\" is the same in the recording",
                "trap": "\"Railway lines\" are buried too, but the gap follows \"cover\".",
                "tip": "Match the verb in the notes to the verb in the recording to find the right item."
              },
              "40": {
                "a": ["straw"],
                "why": "In northern China, grids made of straw are laid across dunes beside a railway line.",
                "quote": "workers have laid large grids made of straw across dunes beside a railway line",
                "para": "\"grids of\" = \"grids made of\"",
                "trap": "Fences are another method, but they fill up and are not grids.",
                "tip": "Place names in the notes, such as China, show you the answer is near."
              }
            }
          }
        }
      ]
    }
  ]
};
