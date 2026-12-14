/** Vocabulary book, Chapter 22: Sounding natural. */
import type { LangChapterBody } from "../types";

export const NATURAL: LangChapterBody = {
  kicker: "Part E · Vocabulary for Speaking",
  intro: [
    "Many Vietnamese learners know enough words for Band 7 or 8 in Speaking but sound like they are reading an essay aloud. The difference at Band 9 is often in the small words: how an answer starts, how a speaker adds a second thought, how they buy a second to think, and which everyday verbs they choose. The public band descriptors describe Band 9 speakers as using vocabulary, including idiomatic language, naturally and accurately. The key word is naturally.",
    "V-61 covers discourse markers and thinking time. V-62 covers phrasal verbs for everyday topics. V-63 shows when idioms help a score and when they hurt it.",
  ],
  covers: [
    "Opening an answer: honestly, I'd say, not really, it depends, in some ways.",
    "Adding and contrasting: that said, to be fair, in reality though, at the same time.",
    "Phrasal verbs: cut down, end up, turn out, keep up with, put off, get round to.",
    "Idioms: natural, low-key expressions instead of memorised ones.",
  ],
  sources: [
    { label: "Speaking Part 1", codes: ["P1-05", "P1-21", "P1-24", "P1-34", "P1-35", "P1-36", "P1-38"] },
    { label: "Speaking Parts 2 and 3", codes: ["P2-01", "P2-04", "P2-06", "P2-09"] },
  ],
  units: [
    {
      code: "V-61",
      title: "Discourse markers and thinking time",
      kicker: "Speaking Parts 1 and 3 · Fluency",
      topic: "Discourse markers",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Answer aloud: **Do you prefer watching films at home or at the cinema?** Record yourself. Then count how many times you said “I think” or “because”." },
            { k: "p", text: "Most learners start every answer with “I think” and join every idea with “and” or “because”. Band 9 speakers use a wider range of short markers, each with a clear job." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "From the Band 9 models",
          body: [
            {
              k: "cites",
              items: [
                { code: "P1-05", where: "Q2A", quote: "Honestly, it's the pace of life.", mark: ["Honestly,"], note: "Opens with the answer at once. honestly signals a personal view." },
                { code: "P1-21", where: "Q3A", quote: "I'd say eating at home, mainly because you know exactly what's going into the food.", mark: ["I'd say", "mainly because"], note: "I'd say softens the opinion; mainly because gives the main reason." },
                { code: "P1-34", where: "Q2B", quote: "That said, I do enjoy Korean thrillers from time to time, because the plots are so unpredictable.", mark: ["That said,", "I do enjoy"], note: "That said adds a contrast to what came before." },
                { code: "P1-38", where: "Q3A", quote: "To be fair, they turned out to be pretty good, but I probably wouldn't have bought them otherwise.", mark: ["To be fair,"], note: "To be fair admits a point on the other side." },
                { code: "P1-36", where: "Q4B", quote: "In reality, though, it's become so tied to everyday life that leaving would cause more problems than it solves.", mark: ["In reality, though,"], note: "Moves from what you would like to what is true." },
                { code: "P2-06", where: "P3Q2A", quote: "Not really, at least not in the busiest parts of Vietnamese cities.", mark: ["Not really, at least not"], note: "A soft no, then a limit." },
                { code: "P2-01", where: "P3Q1A", quote: "Traditionally, family has always been the first place people go, partly because extended families often live close together in Vietnam.", mark: ["Traditionally,", "partly because"], note: "Part 3: frames the answer in time and gives a partial reason." },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Markers and their jobs",
          body: [
            {
              k: "table",
              head: ["Job", "Markers", "Example"],
              rows: [
                ["Answer directly", "Honestly, … / Definitely … / Not really, …", "Not really, at least not in big cities."],
                ["Soften an opinion", "I'd say … / I suppose … / I'd imagine …", "I'd say eating at home."],
                ["Add a contrast", "That said, … / Mind you, … / Having said that, …", "That said, I do enjoy thrillers."],
                ["Admit the other side", "To be fair, … / Admittedly, …", "To be fair, they were pretty good."],
                ["Wish against reality", "In theory … In reality, though, …", "In reality, though, I couldn't."],
                ["Limit a claim", "In some ways, … / To some extent, … / at least …", "In some ways, yes."],
                ["Look back", "Looking back, … / At the time, …", "Looking back, those rules were a good idea."],
                ["Buy thinking time", "That's an interesting question. / Let me think …", "Use once, then answer."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Look at P1-36 · Q4B: “I'd love to, in theory.” followed by “In reality, though, it's become so tied to everyday life that leaving would cause more problems than it solves.” The two markers, **in theory** and **in reality, though**, give the answer a shape: a wish, then the fact. Fluency at Band 9 is not speed. It is ideas that connect smoothly, with markers that show how each new sentence relates to the last one." },
          ],
        },
        {
          k: "panel",
          tone: "trap",
          title: "Common mistakes",
          body: [
            {
              k: "mistakes",
              rows: [
                ["Firstly, … Secondly, … In conclusion, …", "Well, mainly … And also … So overall …", "Essay linkers sound stiff in Part 1."],
                ["I think … I think … I think …", "I'd say … / Honestly, … / For me, …", "Vary the opener."],
                ["Moreover, I like it.", "Plus, I like it. / And on top of that, …", "Moreover is too formal for speech."],
                ["Ummm … ahhh … (long silence)", "Let me think … I'd say …", "A natural phrase keeps you fluent while you think."],
                ["That's a very good question!", "(say it at most once in the test)", "Repeated, it sounds like a trick."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "try",
          title: "Practice",
          body: [
            {
              k: "exercise",
              id: "22.1",
              title: "Choose the marker",
              instr: "Complete each answer with one marker from the box: That said / To be fair / I'd say / In reality, though / Not really",
              items: [
                "__, I don't cook much. I live in a dormitory with no kitchen.",
                "I hate adverts. __, some Tet adverts are really moving.",
                "My phone was expensive. __, it has lasted five years.",
                "I'd love to live by the sea. __, all the jobs are in the city.",
                "__ the cinema, because I get distracted at home.",
              ],
              answers: ["Not really", "That said", "To be fair", "In reality, though", "I'd say"],
            },
          ],
        },
        {
          k: "panel",
          tone: "learn",
          title: "Sentences to learn by heart",
          body: [
            {
              k: "learn",
              items: [
                { text: "In reality, though, it's become so tied to everyday life that leaving would cause more problems than it solves.", code: "P1-36 Q4B" },
              ],
            },
          ],
        },
      ],
    },
    {
      code: "V-62",
      title: "Phrasal verbs for everyday topics",
      kicker: "Speaking Parts 1 and 2 · Everyday verbs",
      topic: "Phrasal verbs",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Say these in a more natural way: **“I reduced my social media use.”** **“Finally I spent the whole afternoon there.”** **“The film was better than I expected.”**" },
            { k: "p", text: "Natural versions: I've **cut down on** social media. We **ended up** spending the whole afternoon there. The film **turned out** to be better than I expected." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "From the Band 9 models",
          body: [
            {
              k: "cites",
              items: [
                { code: "P1-36", where: "Q1B", quote: "I've cut down to just one, which is Instagram.", mark: ["cut down to"] },
                { code: "P1-35", where: "Q1A", quote: "The part I'm trying to cut down is the mindless scrolling before bed, which easily eats up an hour.", mark: ["cut down", "eats up an hour"] },
                { code: "P1-24", where: "Q2A", quote: "We ended up spending the whole afternoon there and came home with far more books than we'd planned to buy.", mark: ["ended up spending"] },
                { code: "P2-09", where: "B", quote: "But it turned out to be far more interesting than I'd imagined.", mark: ["turned out to be"] },
                { code: "P1-36", where: "Q1B", quote: "Now I mostly use it to follow photographers and keep up with a few close friends.", mark: ["keep up with"] },
                { code: "P2-04", where: "P3Q4A", quote: "Families could also plan one fixed activity at the weekend, like a walk or a trip to the market, so it becomes a habit rather than something they never get round to.", mark: ["get round to"] },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Key phrasal verbs",
          body: [
            {
              k: "words",
              rows: [
                ["cut down (on)", "phrasal verb", "do or use less of something", "I've [[cut down on]] coffee"],
                ["end up (doing)", "phrasal verb", "finally be in a situation you did not plan", "we [[ended up]] staying till midnight"],
                ["turn out (to be)", "phrasal verb", "prove to be, in the end", "it [[turned out]] to be great"],
                ["keep up with", "phrasal verb", "stay informed about; move at the same speed", "[[keep up with]] the news"],
                ["get round to", "phrasal verb", "finally find time to do", "I never [[get round to]] it"],
                ["put off", "phrasal verb", "delay; make someone not want to do something", "the price [[put]] me [[off]]"],
                ["take up", "phrasal verb", "start a new hobby", "I [[took up]] badminton last year"],
                ["give in", "phrasal verb", "stop resisting", "they were on sale, so I [[gave in]]"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "In P1-24 · Q2A, “We ended up spending the whole afternoon there” tells a small story in three words: we did not plan it, but it happened. A Band 7 speaker would say “we spent the whole afternoon there”, which is correct but flat. Band 9 vocabulary in speaking often means choosing the everyday phrasal verb that carries the extra meaning." },
          ],
        },
        {
          k: "panel",
          tone: "trap",
          title: "Common mistakes",
          body: [
            {
              k: "mistakes",
              rows: [
                ["I ended up to buy it.", "I ended up buying it.", "end up + -ing."],
                ["It turned out good.", "It turned out to be good. / It turned out well.", "turn out + to be + adjective, or + adverb."],
                ["I cut down social media.", "I cut down on social media.", "cut down on + noun."],
                ["I take up swimming since 2023.", "I took up swimming in 2023.", "take up is a single event: past simple."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "try",
          title: "Practice",
          body: [
            {
              k: "exercise",
              id: "22.2",
              title: "Phrasal verbs",
              instr: "Complete each sentence with the missing particle.",
              items: [
                "I'm trying to cut down __ sugar.",
                "We got lost and ended __ in a tiny village.",
                "The exam turned __ to be easier than I expected.",
                "I read the news every morning to keep up __ what's happening.",
                "I've been meaning to learn the guitar, but I never get round __ it.",
              ],
              answers: ["on", "up", "out", "with", "to"],
            },
          ],
        },
      ],
    },
    {
      code: "V-63",
      title: "Idioms: when they help and when they hurt",
      kicker: "Speaking · Idiomatic language",
      topic: "Idioms",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Which answer sounds more natural? **A:** “The exam was a piece of cake and I was over the moon, it was raining cats and dogs outside.” **B:** “The exam turned out to be easier than I expected, so I was really relieved.”" },
            { k: "p", text: "B. Answer A uses three memorised idioms in one sentence, and one of them (raining cats and dogs) has nothing to do with the question. Examiners notice idioms that are learned from lists and pushed into answers." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "From the Band 9 models",
          body: [
            {
              k: "cites",
              items: [
                { code: "P1-05", where: "Q1B", quote: "Growing up there, I sort of took all that history for granted.", mark: ["took all that history for granted"] },
                { code: "P2-06", where: "A", quote: "Sometimes I bring a book, but to be honest I rarely read much; I mostly just watch the world go by.", mark: ["watch the world go by"] },
                { code: "P1-34", where: "Q1B", quote: "So it really comes in waves rather than being a regular habit.", mark: ["comes in waves"] },
                { code: "P1-38", where: "Q3A", quote: "The advert made them look amazing, and they were on sale, so I gave in.", mark: ["I gave in"] },
                { code: "P2-06", where: "A", quote: "Around the lake, the traffic seems to fade into the background.", mark: ["fade into the background"] },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "None of the idioms in the Band 9 models is famous. They are ordinary expressions that native speakers use without noticing: take something for granted, watch the world go by, come in waves, fade into the background. Each one fits its sentence exactly. That is the difference between Band 7 (some idiomatic items, sometimes not quite right) and Band 9 (idiomatic language used naturally and accurately)." },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Idioms to use and idioms to avoid",
          body: [
            {
              k: "compare",
              head: ["Instead of this (sounds memorised)", "Say this (natural and precise)", "Why"],
              rows: [
                ["It's raining cats and dogs.", "It's pouring.", "The old idiom is rare in real speech."],
                ["It was a piece of cake.", "It was easier than I expected.", "Fine once, but overused by test-takers."],
                ["I was over the moon.", "I was really relieved / thrilled.", "Name the exact feeling."],
                ["It costs an arm and a leg.", "It's way too expensive for what it is.", "Add your reason."],
                ["I hit the books.", "I studied all weekend.", "Clear and natural."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "idiom",
          title: "Useful everyday expressions",
          body: [
            {
              k: "words",
              rows: [
                ["take something for granted", "phrase", "not appreciate it because it is always there", "I [[took]] it [[for granted]]"],
                ["watch the world go by", "phrase", "relax and watch people pass", "sit and [[watch the world go by]]"],
                ["come in waves", "phrase", "happen at times, not regularly", "my reading [[comes in waves]]"],
                ["a bit of a rush", "phrase", "too hurried", "the trip was [[a bit of a rush]]"],
                ["off the beaten track", "phrase", "away from tourist places", "a village [[off the beaten track]]"],
                ["make a difference", "phrase", "have a real effect", "it [[made a difference]] to my confidence"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "trap",
          title: "Common mistakes",
          body: [
            {
              k: "mistakes",
              rows: [
                ["I took it as granted.", "I took it for granted.", "Idioms have fixed words."],
                ["It is a piece of cakes.", "It was really easy.", "Changing an idiom is worse than not using it."],
                ["Using an idiom in every answer", "One natural expression per answer at most", "Too many sound rehearsed."],
                ["Idioms in a Task 2 essay", "Neutral academic words", "Most idioms are too informal for essays."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "try",
          title: "Practice",
          body: [
            {
              k: "exercise",
              id: "22.3",
              title: "Fix the idiom",
              instr: "Each sentence has one mistake in a fixed expression. Write the correct expression.",
              items: [
                "I took my parents' support as granted.",
                "We stayed in a village out of the beaten track.",
                "I sat in the café and watched the world going on.",
                "Learning English did a big difference to my career.",
                "The holiday was a bit rush.",
              ],
              answers: ["took … for granted", "off the beaten track", "watched the world go by", "made a big difference", "a bit of a rush"],
            },
          ],
        },
      ],
    },
  ],
  review: [
    {
      k: "panel",
      tone: "try",
      title: "Chapter review",
      body: [
        {
          k: "exercise",
          id: "22.4",
          title: "Natural answers",
          instr: "Rewrite each stiff answer so it sounds natural. Use at least one marker and one phrasal verb or everyday expression. Sample answers are in the key.",
          lines: true,
          items: [
            "Firstly, I use social media every day. Moreover, I spend three hours on it.",
            "In conclusion, I prefer the countryside because it is peaceful.",
          ],
          answers: [
            "Honestly, more than I'd like. I've cut down a bit recently, but I still end up scrolling for a couple of hours most evenings.",
            "I'd say the countryside, mainly because it's so peaceful. That said, I'd get bored after a week, so I'd only want to go there for weekends.",
          ],
        },
      ],
    },
  ],
};
