import type { Part2Card } from "../types";

/** More Part 2 cards added 24 Dec 2026 for mocks 51+ (original, Academic IELTS style). */
export const PART2_P: Part2Card[] = [
  {
    id: "p2-advert",
    part: 2,
    topic: "media",
    title: "An advertisement you remember",
    cue: "Describe an advertisement that you remember well.",
    points: ["what it was for", "where you saw it", "what happened in it"],
    explain: "and explain why you remember it.",
    thinking: [
      "It can be a TV advert, an online video, a poster or a billboard.",
      "Tell what happened in it like a short story.",
      "Reasons: it was funny, moving, clever, or annoying.",
    ],
    samples: [
      {
        approach: "A moving TV advert at Lunar New Year",
        notes: ["an advert for a milk company", "on TV and YouTube before Tet", "a grandfather waiting for his grandson to come home", "no words, just music, tears", "emotional, about family, not the product"],
        text: `The advertisement I remember best was a short video for a milk company that was shown on TV and YouTube a few weeks before the Lunar New Year, about four years ago.

It lasted only about two minutes, and there was almost no dialogue. It begins in a quiet village in the countryside, where an old man is preparing for the holiday. He cleans the house, buys flowers and cooks his grandson's favourite dish. Every evening he sits by the gate and looks down the road. In between, we see short scenes of the grandson in a big city, working late in an office, looking tired and checking bus tickets on his phone. On New Year's Eve, the grandfather is about to go inside, disappointed, when he hears a motorbike, and the grandson appears at the gate. The final shot shows the two of them sharing a glass of milk, and then the company's name appears for just a second.

I remember it for a couple of reasons. The main one is that it was incredibly moving. I watched it in my student room, far from home, and I have to admit I cried. Lots of my friends said the same thing, and it was shared millions of times online that week.

The other reason is that it was clever. It hardly talked about the product at all. Instead, it connected the brand to a feeling that almost everyone in my country understands: the pressure to work hard in the city and the guilt of not going home often enough.

To be honest, I still can't remember anything about the milk itself, but that advert reminded me to call my grandparents, and that's probably why it has stayed with me.`,
        why: {
          fc: "Tells the advert as a clear story with time markers, then gives two developed reasons and an honest, slightly ironic conclusion. Smooth and coherent.",
          lr: "Precise vocabulary for media and feelings: 'dialogue', 'final shot', 'moving', 'shared millions of times', 'connected the brand to a feeling', 'guilt'.",
          gra: "Accurate use of present tenses to retell a story, 'is about to', passives ('was shown', 'was shared'), 'have to admit' and a cleft-like ending ('that's probably why').",
          pr: "To imitate: a quiet, slow delivery for the waiting grandfather, a pause before the grandson appears, and stress on 'hardly' and 'feeling'.",
        },
        study: {
          grammar: [
            ["Present tenses to retell a story", "It begins in a quiet village in the countryside, where an old man is preparing for the holiday.", "Makes a story feel vivid."],
            ["'be about to' + verb", "the grandfather is about to go inside", "Something that will happen very soon."],
            ["'have to admit'", "I have to admit I cried", "Says something a little embarrassing honestly."],
          ],
          vocab: [
            ["dialogue", "words spoken by people in a film or advert"],
            ["moving", "making you feel strong emotion, often sadness"],
            ["brand", "the name of a company's product"],
            ["guilt", "a bad feeling about something you did or didn't do"],
            ["disappointed", "sad because something didn't happen"],
          ],
          phrases: ["the final shot", "shared millions of times", "hardly talked about the product", "not going home often enough"],
          idioms: [["stayed with me", "I still remember it"]],
          sentences: ["I still can't remember anything about the milk itself"],
        },
      },
      {
        approach: "An annoying but clever online advert",
        notes: ["an app for learning English", "before YouTube videos, for months", "a cartoon owl, a catchy song", "I couldn't skip it, the song stuck in my head", "annoying but it worked: I downloaded the app"],
        text: `I'd like to describe an advert that I remember not because I loved it, but because it drove me crazy for months. It was an online advert for an English-learning app, and it played before almost every YouTube video I watched last year.

It was very simple. It started with a cartoon owl wearing glasses, sitting at a desk covered in books, looking stressed. Then a cheerful voice said something like, "Learning English doesn't have to be boring," and the owl threw the books away, picked up a phone and started dancing while a very catchy song played in the background. The song had only one line, repeated again and again, and it ended with the app's logo and a big "Download now" button.

The worst part was that for the first five seconds you couldn't skip it, which is exactly long enough to get the song into your head. I'd find myself humming it on the bus or in the shower, and my flatmate, who saw it too, started singing it as a joke every time I opened my laptop.

So why do I remember it so clearly? Partly because it was so repetitive and irritating. But I also think it was actually a very clever piece of marketing. The company knew that most viewers were young people who were tired of traditional study, so it promised something fun and easy, and it made sure we couldn't forget its name.

And I have to confess that it worked. After a few months, I downloaded the app out of curiosity. I used it for a couple of weeks before I lost interest, but by then, of course, the company had already got what it wanted.`,
        why: {
          fc: "A clear, entertaining structure: why it's memorable, what happened, the effect on the speaker, analysis of why it worked and an ironic ending. Signposting is natural.",
          lr: "Lively, precise vocabulary: 'drove me crazy', 'catchy', 'skip it', 'humming', 'repetitive and irritating', 'a clever piece of marketing', 'out of curiosity'.",
          gra: "Good range: 'not because ... but because', past habit with 'would', relative clauses, 'exactly long enough to', past perfect at the end ('had already got').",
          pr: "To imitate: a humorous, slightly exaggerated tone for the annoying song, and a pause before 'And I have to confess that it worked'.",
        },
        study: {
          grammar: [
            ["'not because ... but because'", "I remember not because I loved it, but because it drove me crazy for months", "Corrects an expected reason."],
            ["'find myself' + -ing", "I'd find myself humming it on the bus", "Doing something without planning to."],
            ["'exactly long enough to' + verb", "which is exactly long enough to get the song into your head", "Says the time is just right for something to happen."],
          ],
          vocab: [
            ["catchy", "easy to remember, of a song"],
            ["logo", "a symbol that represents a company"],
            ["repetitive", "repeating the same thing many times"],
            ["irritating", "annoying"],
            ["marketing", "the work of persuading people to buy something"],
          ],
          phrases: ["in the background", "again and again", "out of curiosity", "lost interest"],
          idioms: [["drove me crazy", "annoyed me very much"]],
          sentences: ["And I have to confess that it worked."],
        },
      },
    ],
    language: ["the final shot", "stayed with me", "drove me crazy", "catchy", "out of curiosity", "lost interest"],
    part3: [
      {
        q: "What makes an advertisement effective?",
        tip: "Give a few features with examples.",
        ideas: ["emotion or humour", "clear message", "right audience"],
        sample: "An effective advert usually makes people feel something, whether it's laughter or nostalgia, because emotions are much easier to remember than facts. It also needs a clear, simple message, so people know what the product is and why they should want it. Repetition plays a big part too. Many adverts use a catchy song or slogan that people hear again and again, so the brand name stays in their minds even if they don't particularly like the advert.",
        sample2: "Knowing the audience is crucial. An advert for teenagers on social media needs to be fast and funny, while one for older people might focus on trust and reliability. The best adverts feel as if they were made especially for the person watching.",
        why: "Both answers give clear features with reasoning and examples. 'Whether it's laughter or nostalgia', 'crucial', 'trust and reliability' and 'feel as if they were made especially for the person watching' show sophisticated range.",
      },
      {
        q: "Do you think there is too much advertising nowadays?",
        tip: "Give your opinion with examples.",
        ideas: ["online ads everywhere", "people ignore them", "free services need ads"],
        sample: "I think so. Adverts are almost everywhere now: on buildings, buses, phones and even inside games. Online, they follow you around based on what you've searched for, which can feel quite intrusive. Many people have started using ad blockers simply to get some peace. The constant flow of adverts can also make people feel dissatisfied with what they already have, because they're always being shown a newer phone or a better lifestyle that they apparently need.",
        sample2: "There is a lot, but it's the price we pay for free services. Most social media and video platforms only exist because advertisers pay for them. So the real question is whether we'd rather see adverts or pay a monthly fee.",
        why: "The answers give a clear view and a realistic counterpoint. 'Follow you around', 'intrusive', 'ad blockers', 'the price we pay for free services' and 'whether we'd rather' show precise, flexible language.",
      },
      {
        q: "Should advertising aimed at children be controlled?",
        tip: "Give a view and reasons.",
        ideas: ["children can't judge", "unhealthy food, toys", "rules on times and content"],
        sample: "Yes, I believe it should. Young children can't always tell the difference between an advert and a normal programme, so they're easily persuaded. Adverts for sugary snacks and expensive toys can also put pressure on parents and encourage unhealthy habits. Parents and schools also have a role, teaching children to ask who made an advert and what it wants them to do, because that kind of awareness protects them even where rules are weak.",
        sample2: "I think there should be clear rules, such as no junk food adverts during children's programmes and no influencers secretly promoting products to young followers. Parents can't watch everything their children see online, so the law needs to help.",
        why: "Both answers give a clear position with developed reasons and specific suggestions. 'Tell the difference', 'easily persuaded', 'put pressure on parents', 'junk food' and 'secretly promoting products' are precise.",
      },
      {
        q: "How has advertising changed with social media?",
        tip: "Compare the past and now.",
        ideas: ["influencers", "targeted ads", "short videos"],
        sample: "In the past, companies mainly paid for TV, radio and newspaper adverts that everyone saw. Now advertising is much more targeted: platforms use your data to show you products based on your age, interests and location. It's cheaper for small businesses, but it raises serious privacy concerns. Another big change is that companies can now measure exactly how many people click and buy, so advertising has become much more like a science, constantly tested and adjusted.",
        sample2: "Influencers have become a huge part of it. People often trust someone they follow more than a traditional advert, so brands pay influencers to use their products. The problem is that it's not always clear when a post is actually an advert.",
        why: "The answers compare past and present with clear examples and a downside. 'Much more targeted', 'raises serious privacy concerns', 'a huge part of it' and 'it's not always clear when' show sophisticated vocabulary and coherent reasoning.",
      },
    ],
    part3Study: {
      grammar: [
        ["'whether it's ... or ...'", "whether it's laughter or nostalgia", "Gives two possible options."],
        ["'would rather' in a question", "whether we'd rather see adverts or pay a monthly fee", "Asks about a preference."],
        ["'it's not always clear when' + clause", "it's not always clear when a post is actually an advert", "Says something is hard to know."],
      ],
      vocab: [
        ["crucial", "extremely important"],
        ["intrusive", "entering your private life in an unwelcome way"],
        ["persuaded", "made to believe or do something"],
        ["targeted", "aimed at a particular group"],
      ],
      phrases: ["follow you around", "the price we pay for free services", "tell the difference", "raises serious privacy concerns"],
      idioms: [["junk food", "food with a lot of fat, sugar or salt and little goodness"]],
      sentences: ["Most social media and video platforms only exist because advertisers pay for them."],
    },
  },
  {
    id: "p2-saved-for",
    part: 2,
    topic: "objects",
    title: "Something you saved money to buy",
    cue: "Describe something that you saved money to buy.",
    points: ["what it was", "how long you saved for it", "how you saved the money"],
    explain: "and explain how you felt when you bought it.",
    thinking: [
      "Choose something real: a laptop, a bike, a phone, a guitar, a trip.",
      "Explain your saving plan: part-time job, cutting costs, birthday money.",
      "Feelings: proud, worth it, or a little disappointed.",
    ],
    samples: [
      {
        approach: "Saving for a laptop with a part-time job",
        notes: ["a second-hand laptop for university", "about eight months", "tutoring, no milk tea, notebook of spending", "bought it from a shop near uni", "proud, careful with it, value money"],
        text: `I'd like to talk about the laptop I saved up for during my first year at university.

When I started university, I didn't have my own computer. I used the ones in the library, but they were always busy, especially before deadlines, and I often had to wait an hour just to type an essay. My parents offered to help, but they'd already spent a lot on my fees and accommodation, so I decided I'd buy one myself.

It took me about eight months. I found a part-time job tutoring two secondary school students in maths and English, three evenings a week. I also cut back on small things. For example, I gave up buying milk tea, which I used to have almost every day, and I started cooking with my roommates instead of eating out. I kept a little notebook where I wrote down every single thing I spent, and that really opened my eyes. I hadn't realised how much those small treats added up to.

In the end, I didn't buy a brand-new laptop, because the one I wanted was too expensive. I found a good second-hand one in a shop near the university, with a guarantee, for about two thirds of the price.

I remember feeling incredibly proud when I carried it home. It wasn't the fanciest laptop, but I'd paid for every part of it myself. I've taken very good care of it, and I still use it now, three years later.

More importantly, the experience changed my attitude to money. I learned that saving isn't about one big sacrifice, but lots of small decisions, and I still keep a spending notebook today.`,
        why: {
          fc: "Clear structure: the need, how the money was saved, the purchase and a reflection. Linking ('When I started', 'It took me', 'In the end', 'More importantly') is natural.",
          lr: "Precise vocabulary for money: 'saved up for', 'fees and accommodation', 'cut back on', 'gave up', 'added up to', 'guarantee', 'two thirds of the price', 'sacrifice'.",
          gra: "Accurate past perfect ('they'd already spent', 'I hadn't realised', 'I'd paid'), 'used to', present perfect for continuing results, and 'isn't about ... but ...'.",
          pr: "To imitate: steady rhythm through the saving steps, stress on 'every single thing' and 'incredibly proud'.",
        },
        study: {
          grammar: [
            ["Past perfect for an earlier fact", "they'd already spent a lot on my fees and accommodation", "Explains a reason from before."],
            ["'remember' + -ing", "I remember feeling incredibly proud when I carried it home", "A memory of your own feeling."],
            ["'isn't about ... but ...'", "saving isn't about one big sacrifice, but lots of small decisions", "Corrects a common idea."],
          ],
          vocab: [
            ["deadlines", "times by which work must be finished"],
            ["accommodation", "a place to live"],
            ["guarantee", "a promise to repair or replace something if it breaks"],
            ["sacrifice", "giving up something you want for a more important aim"],
            ["treats", "small things you buy to enjoy yourself"],
          ],
          phrases: ["saved up for", "cut back on small things", "opened my eyes", "taken very good care of it"],
          idioms: [["added up to", "made a total of"]],
          sentences: ["I kept a little notebook where I wrote down every single thing I spent"],
        },
      },
      {
        approach: "Saving for a trip, and whether it was worth it",
        notes: ["a trip to Da Lat with friends after exams", "five months", "saved birthday money, sold old books, a summer café job", "the trip itself, cool weather, flowers", "worth it, memories more than objects"],
        text: `The thing I'd like to describe isn't really an object. It's a trip to Da Lat that I saved up for with three close friends after our final school exams.

We'd been talking about it for ages. Da Lat is a city in the highlands, famous for its cool weather, pine forests and flower farms, and none of us had ever been there. We agreed that we would each pay for the trip ourselves, without asking our parents, partly to prove that we were grown-up.

It took about five months to save enough. I put all my birthday and Lunar New Year money into a jar instead of spending it. I also sold my old textbooks and comics online, which brought in more than I expected. Then, during the summer before the trip, I worked in a café near my house, washing glasses and serving drinks at weekends. It was tiring and the pay wasn't great, but every week I could see the jar getting fuller.

When we finally booked the bus tickets and the guesthouse, I felt a mixture of excitement and nervousness, because it was the first time I'd spent such a large amount of money at once. The trip itself was wonderful. We hired motorbikes, visited waterfalls, and sat in tiny cafés wrapped in blankets because it was so cold in the evenings.

Looking back, I'm sure it was worth every penny. I've bought a few expensive things since then, like a new phone, but I can hardly remember the moment I bought them. The trip, on the other hand, I remember in detail, and it brought the four of us even closer. It taught me that experiences often give you more lasting happiness than things.`,
        why: {
          fc: "Well organised: what it was, the saving plan, the trip and an evaluation. Linking ('It took about', 'Then', 'When we finally', 'Looking back', 'on the other hand') is smooth.",
          lr: "Natural, precise vocabulary: 'for ages', 'highlands', 'pine forests', 'brought in more than I expected', 'a mixture of excitement and nervousness', 'worth every penny', 'lasting happiness'.",
          gra: "Wide range: past perfect continuous ('We'd been talking about it for ages'), 'none of us had ever been', 'partly to prove', past continuous, fronted object ('The trip, on the other hand, I remember in detail').",
          pr: "To imitate: rising excitement in the trip section and clear stress on 'worth every penny' and 'in detail'.",
        },
        study: {
          grammar: [
            ["Past perfect continuous", "We'd been talking about it for ages", "A long activity before a past moment."],
            ["'the first time' + past perfect", "it was the first time I'd spent such a large amount of money at once", "A new experience in the past."],
            ["Fronted object for emphasis", "The trip, on the other hand, I remember in detail", "Puts the object first to contrast it."],
          ],
          vocab: [
            ["highlands", "an area with mountains or high land"],
            ["guesthouse", "a small, cheap hotel"],
            ["nervousness", "a worried feeling"],
            ["waterfalls", "places where a river falls from a height"],
            ["lasting", "continuing for a long time"],
          ],
          phrases: ["for ages", "brought in more than I expected", "a mixture of excitement and nervousness", "worth every penny"],
          idioms: [["grown-up", "adult and responsible"]],
          sentences: ["experiences often give you more lasting happiness than things"],
        },
      },
    ],
    language: ["saved up for", "cut back on", "added up to", "for ages", "worth every penny", "a mixture of"],
    part3: [
      {
        q: "Why do some people find it difficult to save money?",
        tip: "Give reasons connected to income and habits.",
        ideas: ["low income, high costs", "online shopping, impulse buying", "no plan"],
        sample: "For many people, the problem is simply that their income barely covers rent, food and transport, so there's nothing left at the end of the month. Others earn enough but spend without thinking, especially now that buying something online takes only a few seconds. Easy credit makes it harder too. Buy-now-pay-later options let people take things home immediately, so it's easy to spend money they haven't actually earned yet.",
        sample2: "For many young people, social pressure plays a part. When friends are always eating out, travelling and buying new phones, it's hard to say no without feeling left out. And many young people have never been taught how to make a budget.",
        why: "Both answers give developed reasons. 'Barely covers', 'nothing left at the end of the month', 'Social pressure plays a part', 'feeling left out' and 'make a budget' are precise and natural.",
      },
      {
        q: "Should schools teach children how to manage money?",
        tip: "Give your opinion and examples.",
        ideas: ["budgeting, saving, debt", "families can't always teach it", "practical life skill"],
        sample: "Definitely. Children learn complicated maths but often leave school without knowing how to make a budget, compare prices or understand interest on a loan. Those are skills everyone needs, and not all families are able to teach them at home. It works best when it's practical, for example by giving students a small budget to plan a class event, so they learn by making real decisions rather than just memorising definitions.",
        sample2: "Yes, especially now that young people can borrow money so easily through apps and buy-now-pay-later schemes. If they understood how quickly debt can grow, they might avoid serious problems later in life, like owing money to several lenders at once.",
        why: "The answers give a strong opinion with concrete examples. 'Interest on a loan', 'not all families are able to', 'buy-now-pay-later schemes' and 'how quickly debt can grow' show precise financial vocabulary.",
      },
      {
        q: "Is it better to save money or to spend it on experiences?",
        tip: "Compare both and give a balanced view.",
        ideas: ["security vs enjoyment", "experiences create memories", "balance"],
        sample: "I think you need a balance. Saving gives you security, so an illness or losing your job doesn't become a disaster. But if you save everything and never enjoy yourself, you might regret it later. Experiences like travel often create memories that last much longer than the money would. Personally, I set aside a fixed amount every month for savings and another small amount for trips, which lets me enjoy travelling without feeling I'm putting my future at risk.",
        sample2: "It depends on your stage of life. Young people with no family to support can afford to spend more on experiences, while people with children or elderly parents need to think more about the future. The key is to save first and then enjoy what's left.",
        why: "Both answers compare both sides and reach a sensible conclusion. 'Gives you security', 'doesn't become a disaster', 'stage of life', 'can afford to' and 'save first and then enjoy what's left' are precise.",
      },
      {
        q: "How have people's spending habits changed in recent years?",
        tip: "Compare the past and now with examples.",
        ideas: ["cashless payments", "online shopping", "subscriptions"],
        sample: "The biggest change in my country is the move away from cash. People now pay for almost everything by scanning a code with their phone, even at street stalls. It's very convenient, but because you don't see the money leaving your hand, it's easier to overspend. At the same time, I think young people have become more interested in investing, with many using apps to buy shares or gold, although some do it without really understanding the risks involved.",
        sample2: "People now spend more on services than on things, like streaming subscriptions, food delivery and gym memberships. These small monthly payments seem cheap, but together they can take a big part of someone's salary without them really noticing.",
        why: "The answers compare past and present with clear examples and effects. 'The move away from cash', 'scanning a code', 'overspend', 'streaming subscriptions' and 'without them really noticing' show precise, current vocabulary.",
      },
    ],
    part3Study: {
      grammar: [
        ["'now that' + clause", "especially now that buying something online takes only a few seconds", "Gives a reason based on a new situation."],
        ["Second conditional", "If they understood how quickly debt can grow, they might avoid serious problems later in life", "An imagined situation and result."],
        ["'The key is to' + verb", "The key is to save first and then enjoy what's left.", "Names the most important action."],
      ],
      vocab: [
        ["income", "money you earn"],
        ["budget", "a plan for how to spend money"],
        ["debt", "money you owe"],
        ["subscriptions", "regular payments for a service"],
      ],
      phrases: ["nothing left at the end of the month", "feeling left out", "can afford to", "the move away from cash"],
      idioms: [["plays a part", "is one of the causes"]],
      sentences: ["because you don't see the money leaving your hand, it's easier to overspend"],
    },
  },
];
