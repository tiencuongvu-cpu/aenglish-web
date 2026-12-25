import type { Task2Prompt } from "../types";

const TWO_PART =
  "A two-part question asks two DIFFERENT questions. Give each one its own body paragraph and answer it directly in the first sentence of that paragraph. Missing or half-answering one question limits Task Response to Band 5–6.";

/** More Task 2 prompts added 25 Dec 2026 for mocks 91+ (original). */
export const TASK2_TWOPART_D: Task2Prompt[] = [
  {
    id: "t2-twopart-17",
    task: 2,
    type: "two-part",
    topic: "culture",
    title: "Watching films at home instead of the cinema",
    prompt:
      "Nowadays, many people prefer to watch new films at home on streaming services rather than going to the cinema.\n\nWhy is this the case? Is this a positive or negative development?",
    plan: {
      thinking: [
        TWO_PART,
        "Q1 (why): cost (one subscription vs tickets for a family), convenience (pause, any time, no travel), huge choice, large cheap TVs and good sound at home, films released online soon after the cinema.",
        "Q2 (positive or negative): mostly positive for viewers (cheaper, more choice, access for people far from cinemas); negative for cinemas, the shared experience and some film-making. Decide and explain.",
        "A balanced but clear judgement works well: positive for audiences overall, but worth protecting cinemas as a shared cultural space.",
      ],
      thesis: "People watch at home because it is cheaper, more convenient and offers more choice, and this is largely positive, although the decline of cinemas is a real cultural loss.",
      paragraphs: [
        { role: "Introduction", idea: "Answer both questions briefly.", develop: [] },
        { role: "Body 1", idea: "Why: cost, convenience, choice, home technology, early online release.", develop: ["Example: a family of four paying for tickets, snacks and parking."] },
        { role: "Body 2", idea: "Positive or negative: benefits for viewers vs loss of a shared experience.", develop: [] },
        { role: "Conclusion", idea: "Restate both answers.", develop: [] },
      ],
      language: ["streaming services", "a monthly subscription", "on demand", "a shared experience", "home cinema systems", "release dates", "a cultural loss"],
    },
    samples: [
      {
        approach: "Cost and convenience → mainly positive, with a loss",
        text: `In the past, the only way to see a new film was to buy a ticket and sit in a cinema, but today an increasing number of people choose to watch new releases on streaming services at home. This change is driven mainly by cost and convenience, and in my opinion it is a largely positive development, even though the gradual decline of cinemas is a genuine loss.

The main reason for this trend is financial. For a family of four, a trip to the cinema can easily cost more than a whole month's subscription to a streaming service once tickets, snacks, transport and parking are included. Convenience is another major factor. At home, viewers can start a film whenever they like, pause it to answer the door or make a drink, and watch it in comfortable surroundings without being disturbed by other people's phones or conversations. In addition, the technology inside people's homes has improved dramatically. Large flat-screen televisions and good sound systems are now affordable, so the difference in quality between a living room and a cinema is far smaller than it once was. Finally, many film studios now release their films online only a few weeks after, or even on the same day as, their cinema release, which removes much of the reason to go out.

On balance, I believe this is a positive change for most people. It makes new films available to those who live far from a cinema, those who cannot afford regular tickets, and people with disabilities or young children who find going out difficult. It also gives viewers access to a far wider range of films, including foreign and independent productions that local cinemas rarely show. Nevertheless, something valuable is being lost. Watching a film in a dark room full of strangers, laughing or gasping together, is a shared experience that a sofa cannot replace, and if cinemas continue to close, towns lose an important social space.

In conclusion, people increasingly watch films at home because it is cheaper, easier and offers more choice. Although I regret the decline of cinemas, I consider the overall development positive, because it makes film far more accessible to everyone.`,
        notes: {
          ta: "Both questions are answered directly in the introduction and in the first sentence of each body paragraph. The reasons are well developed with specific detail, and the judgement is clear and nuanced, with the disadvantage acknowledged but not allowed to change the overall position.",
          cc: "Logical progression in both body paragraphs, from the most important reason to supporting ones, and from benefits to the main drawback. Cohesive devices ('another major factor', 'In addition', 'Finally', 'On balance', 'Nevertheless') are accurate and varied without being mechanical.",
          lr: "Natural, precise vocabulary: 'new releases', 'gradual decline', 'a genuine loss', 'comfortable surroundings', 'improved dramatically', 'affordable', 'independent productions', 'laughing or gasping together', 'an important social space'.",
          gra: "A wide range of accurate structures: comparatives ('far smaller than it once was'), passive and active voices, gerund subjects ('Watching a film in a dark room… is'), a long parenthetical phrase ('or even on the same day as'), and conditionals ('if cinemas continue to close'). Error-free.",
        },
        study: {
          grammar: [
            ["Gerund phrase as the subject", "Watching a film in a dark room full of strangers, laughing or gasping together, is a shared experience", "A long -ing subject makes the idea vivid."],
            ["Comparative with 'than it once was'", "the difference in quality between a living room and a cinema is far smaller than it once was", "Compares the present with the past."],
            ["Shared object with 'after, or even on the same day as'", "only a few weeks after, or even on the same day as, their cinema release", "Two prepositions share one noun; commas mark the extra phrase."],
          ],
          vocab: [
            ["releases", "new films, songs or products made available to the public"],
            ["gradual", "happening slowly over time"],
            ["affordable", "cheap enough for most people"],
            ["gasping", "breathing in suddenly because of surprise or fear"],
            ["accessible", "easy to reach or use"],
          ],
          phrases: ["a whole month's subscription", "comfortable surroundings", "improved dramatically", "an important social space"],
          idioms: [["On balance", "after considering all the facts"]],
          sentences: ["This change is driven mainly by cost and convenience, and in my opinion it is a largely positive development, even though the gradual decline of cinemas is a genuine loss."],
        },
      },
      {
        approach: "Choice and lifestyle → mixed but more negative for culture",
        text: `Streaming platforms have changed the way many people watch films, and a growing number now prefer to see new releases on a screen at home instead of in a cinema. I believe this is the result of changing lifestyles and the enormous choice that streaming offers, and although it brings clear benefits to viewers, I see it as a somewhat negative development for film as a shared art form.

There are several reasons why people now favour watching at home. Firstly, modern life is busy, and many people simply do not have a free evening that matches a cinema's fixed showing times. Streaming allows them to watch on demand, even in short sessions spread over several days. Secondly, the choice available online is vast. A single subscription offers thousands of films from different decades and countries, whereas a local cinema may show only a handful of new blockbusters at any one time. Thirdly, the price of cinema tickets has risen steadily in many countries, so a visit has become an occasional treat rather than a regular habit. The experience of the pandemic, when cinemas were closed for long periods, also encouraged millions of people to form the habit of watching new films at home.

While this trend clearly benefits viewers in terms of cost and convenience, I believe its wider effects are more negative than positive. Cinemas are not just places to watch films; they are public spaces where people of different ages and backgrounds share the same story at the same moment, and this collective experience is being replaced by individual viewing on separate screens. The change may also affect what kinds of films are made. Films designed for small screens and distracted viewers tend to rely on quick plots and simple images, rather than the ambitious visual storytelling that a large screen allows. If audiences stop going to the cinema, fewer such films will be financed.

In conclusion, people prefer streaming at home because it fits busy lives, offers enormous choice and costs less. Although it is convenient for individuals, I believe this development is somewhat negative overall, as it weakens a shared cultural experience and may narrow the ambition of film-making.`,
        notes: {
          ta: "Both parts of the question are fully addressed. The reasons are developed with clear support, and the essay takes a reasoned negative position, explaining two distinct wider effects (loss of a collective experience and a possible effect on film-making) rather than simply listing disadvantages.",
          cc: "Very clear organisation, with each body paragraph opening with a direct answer. Sequencing ('Firstly… Secondly… Thirdly') and contrast ('whereas', 'While', 'rather than') are used accurately, and referencing ('this collective experience', 'such films') ties ideas together smoothly.",
          lr: "Sophisticated and precise: 'favour', 'fixed showing times', 'on demand', 'vast', 'a handful of new blockbusters', 'an occasional treat rather than a regular habit', 'collective experience', 'distracted viewers', 'ambitious visual storytelling', 'financed'.",
          gra: "Wide range with complete control: present perfect for recent change, passive continuous ('is being replaced'), participle phrases ('spread over several days', 'designed for small screens'), relative clauses with 'when' and 'where', and a first conditional with a passive result ('fewer such films will be financed'). Error-free.",
        },
        study: {
          grammar: [
            ["Present continuous passive for a change in progress", "this collective experience is being replaced by individual viewing on separate screens", "Shows that the change is happening now."],
            ["Reduced relative clause with a past participle", "Films designed for small screens and distracted viewers", "Shortens 'Films which are designed for'."],
            ["'rather than' for contrast", "an occasional treat rather than a regular habit", "Compares two things and chooses one."],
          ],
          vocab: [
            ["favour", "prefer"],
            ["vast", "extremely large"],
            ["blockbusters", "very popular and successful films"],
            ["collective", "shared by a group"],
            ["financed", "paid for"],
          ],
          phrases: ["fixed showing times", "on demand", "a handful of new blockbusters", "form the habit"],
          idioms: [["an occasional treat", "something enjoyable you do only now and then"]],
          sentences: ["Cinemas are not just places to watch films; they are public spaces where people of different ages and backgrounds share the same story at the same moment"],
        },
      },
    ],
  },
];
