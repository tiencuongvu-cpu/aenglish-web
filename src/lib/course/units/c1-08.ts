/** C1 Unit 8, "Who pays for art?". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const C1_08: CourseUnit = {
  level: "C1",
  no: 8,
  code: "C1-08",
  title: "Who pays for art?",
  theme: "Arts and funding",
  topic: "culture",
  ielts: "C1 Advanced Writing: essay and review; C1 Advanced Speaking: long turn and collaborative task",
  goals: [
    "follow a long article that presents several sides of an argument, and identify the writer's own view",
    "express concession and contrast precisely with although, even though, whereas, despite, albeit and much as",
    "follow a public debate and identify which speaker holds which opinion",
    "use contrastive stress and intonation to make a point clearly in a discussion",
    "compare pictures of people enjoying the arts, and discuss with a partner the best ways to pay for them (C1 Advanced Speaking)",
    "write a C1 Advanced essay on who should pay for the arts and a review of an exhibition or performance",
  ],

  warmup: {
    intro: "Work in pairs. Think about the last concert, play, film, exhibition or traditional performance you saw.",
    questions: [
      "How much did you pay to see it? Was it worth the price?",
      "Should a ticket for a traditional performance, such as water puppetry, be cheap or expensive? Why?",
      "Should tax money be spent on museums and theatres, or on other things?",
    ],
  },

  reading: {
    title: "The price of a song: who should pay for art?",
    lead: "Public money keeps many theatres, orchestras and museums alive. Is that a wise use of taxes, or a gift to the few?",
    paras: [
      "Every evening, in a small theatre on the edge of Thái Bình, a troupe of traditional chèo performers takes the stage before an audience that rarely exceeds sixty people. The tickets are cheap, the costumes are hand-sewn and the actors, despite decades of experience, earn less than many factory workers. Were it not for a modest grant from the provincial culture department, the troupe would almost certainly have closed long ago. Whether it should be kept open with public money is a question that divides opinion far beyond Thái Bình. Similar debates take place wherever governments fund theatres, museums or orchestras, and they tend to grow louder whenever budgets are tight.",
      "The case for public funding begins with the claim that the arts are a public good, much like parks or libraries. A society, its supporters argue, benefits from the existence of orchestras, theatres and museums even if most citizens rarely visit them, just as people value a national park they may never walk through. Art preserves memory, shapes identity and allows a community to see itself from new angles. Left entirely to the market, much of this would disappear, since the most valuable work is not always the most popular, at least not at first.",
      "There is also an economic argument, albeit one that is easily exaggerated. Cultural institutions attract tourists, create jobs and make cities more pleasant places to live and work. Several cities have deliberately invested in museums and festivals as a way of regenerating neglected districts, and some have seen rising visitor numbers and new businesses follow. Yet the evidence is uneven: for every success, there are arts centres that opened with great ceremony and closed within a decade, having never found an audience.",
      "Opponents of public funding start from a different place. Taxes, they point out, are paid by everyone, whereas audiences for opera, ballet and contemporary art tend to be wealthier and better educated than average. A system in which a bus driver's taxes help to reduce the price of a concert ticket for a lawyer seems, to them, difficult to defend. Even though defenders of subsidy reply that grants keep tickets affordable for those who could not otherwise attend, surveys in many countries suggest that subsidised audiences remain stubbornly unrepresentative.",
      "A second objection concerns who decides. When officials or expert panels choose which projects deserve support, their tastes inevitably shape what gets made. Artists may learn to write applications rather than take risks, producing work designed to satisfy committees instead of audiences. Some critics go further, arguing that art which depends on official approval loses part of its independence, and with it the capacity to challenge, surprise or provoke. Defenders of the system reply that independent panels, rather than ministers, usually make these decisions, and that the alternative is not freedom but dependence on a different kind of patron.",
      "The alternative most often proposed is private funding: ticket sales, sponsorship from companies and donations from wealthy individuals. Private money has undeniably supported some remarkable work, and it frees public budgets for hospitals and schools. Its weaknesses, however, mirror those of public money. Sponsors prefer safe, prestigious projects that reflect well on their brand, while donors tend to give to institutions they already love, which are usually the large, famous ones in capital cities. A small folk troupe in the provinces is unlikely to appeal to either.",
      "Some countries have tried to combine the two approaches. Under \"matching\" schemes, the state adds a sum equal to every amount an arts organisation raises privately, encouraging institutions to build their own audiences and supporters while still receiving public help. Others set aside a fixed share of public funding for community projects, touring productions and work in rural areas, precisely so that subsidy reaches people who would never buy a ticket to the opera.",
      "In my view, the debate is often framed too narrowly, as a choice between the state and the market. Much as I sympathise with taxpayers who resent subsidising the pleasures of the rich, I believe the stronger argument concerns what would be lost without public support: not the large institutions, which would mostly survive, but the small, unfashionable and local forms of art that no sponsor will ever find attractive. Public money should therefore be judged less by how much it spends than by where it goes. A grant that keeps sixty people in Thái Bình laughing at a centuries-old chèo play may do more for a nation's culture than a far larger one for an already famous stage.",
    ],
    words: 0,
    tasks: [
      {
        kind: "headings",
        title: "Reading skills: Matching headings",
        instruction: "The text has eight paragraphs, A–H. Choose the correct heading for paragraphs B, D, E and G from the list of headings. There are more headings than paragraphs.",
        headings: [
          "Mixing state and private support",
          "Why famous museums attract the most visitors",
          "A question of fairness between taxpayers and audiences",
          "Art as something that benefits everyone",
          "How artists are trained and paid",
          "The danger of art shaped by committees",
          "A boost for struggling neighbourhoods",
        ],
        items: [
          { para: "Paragraph B", answer: 3 },
          { para: "Paragraph D", answer: 2 },
          { para: "Paragraph E", answer: 5 },
          { para: "Paragraph G", answer: 0 },
        ],
      },
      {
        kind: "match",
        title: "C1 Advanced Reading Part 8: Multiple matching",
        instruction: "For questions 1–8, choose from the paragraphs (A–H). The paragraphs may be chosen more than once.",
        list: "Paragraphs",
        options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G", "Paragraph H"],
        items: [
          {
            q: "In which paragraph does the writer describe performers who earn very little despite long experience?",
            answer: 0,
          },
          {
            q: "compare the arts with other things that benefit society as a whole?",
            answer: 1,
          },
          {
            q: "warn that an economic argument can be overstated?",
            answer: 2,
          },
          {
            q: "object that people who pay for the arts are not those who enjoy them most?",
            answer: 3,
          },
          {
            q: "suggest that public funding may make artists less willing to take risks?",
            answer: 4,
          },
          {
            q: "say that private funding has weaknesses similar to those of public funding?",
            answer: 5,
          },
          {
            q: "describe a scheme in which the state adds money to what organisations raise themselves?",
            answer: 6,
          },
          {
            q: "give the writer's own view of what is at stake?",
            answer: 7,
          },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS from the text for each answer.",
        items: [
          "Supporters of public funding compare the arts to parks or [[libraries]].",
          "Some cities have used museums and festivals to regenerate [[neglected districts]].",
          "Critics worry that artists may learn to write [[applications]] instead of taking risks.",
          "Sponsors tend to choose projects that are safe and [[prestigious]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["grant", "noun", "an amount of money given by a government or organisation for a particular purpose", "The museum received a grant to repair its roof."],
      ["troupe", "noun", "a group of actors, dancers or singers who perform together", "A puppet troupe from Nam Định toured schools across the province."],
      ["public good", "noun", "something that benefits everyone in society, not only the people who pay for it", "Clean air is a public good: everyone breathes it, whether they pay for it or not."],
      ["subsidy", "noun", "money from the government that helps to reduce the cost of something", "Without a subsidy, ticket prices would double."],
      ["regenerate", "verb", "bring new life and investment to an area that has declined", "The old factory district was regenerated with galleries, cafés and studios."],
      ["exaggerate", "verb", "make something seem larger, better or worse than it really is", "The brochure exaggerated the size of the new concert hall."],
      ["unrepresentative", "adj", "not typical of the whole group", "A survey of only fifty people is likely to be unrepresentative."],
      ["sponsorship", "noun", "financial support from a company in return for advertising", "The festival lost its main sponsorship when the bank withdrew."],
      ["prestigious", "adj", "admired and respected, often because of high quality or status", "She won a place at a prestigious music school in Vienna."],
      ["resent", "verb", "feel angry because something seems unfair", "Many residents resented paying for a stadium they would never use."],
      ["provoke", "verb", "cause a strong reaction, such as anger or discussion", "The sculpture provoked a heated debate in the local newspaper."],
      ["unfashionable", "adj", "not popular at a particular time", "Traditional opera was unfashionable for years, but young audiences are returning."],
      ["box office", "noun", "the place where tickets are sold; also, how many tickets a show sells", "The film was a huge success at the box office."],
      ["patron", "noun", "a person who gives money or support to an artist or an arts organisation", "The gallery's oldest patron has supported it for forty years."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "The theatre applied for a [[grant]] to pay for a new sound system.",
          "Critics say that the new museum's economic benefits have been greatly [[exaggerated]].",
          "The orchestra depends on [[sponsorship]] from two large companies.",
          "Some taxpayers [[resent]] paying for performances they never attend.",
          "The documentary [[provoked]] a lively discussion about the future of traditional music.",
          "The play was praised by critics but failed at the [[box office]].",
        ],
      },
    ],
  },

  grammar: {
    title: "Concession and contrast",
    notice: "Find these words in the text: despite (A), albeit (C), Yet (C), whereas (D), Even though (D), while (F), Much as (H). Which ones are followed by a full clause (subject + verb)? Which are followed by a noun or a short phrase? Which one starts a new sentence?",
    rules: [
      ["although / even though + clause", "Even though defenders of subsidy reply that grants keep tickets affordable", "Introduces a fact that is true but does not change the main point. Even though is stronger than although. Never add but to the main clause."],
      ["whereas / while + clause", "Taxes, they point out, are paid by everyone, whereas audiences for opera, ballet and contemporary art tend to be wealthier and better educated than average", "Contrasts two facts directly. Whereas is more formal; it often comes in the middle of the sentence, after a comma."],
      ["despite / in spite of + noun or -ing", "the actors, despite decades of experience, earn less than many factory workers", "Followed by a noun or -ing, never by a clause. With a clause, use despite the fact that…"],
      ["albeit + adjective, adverb or noun phrase", "albeit one that is easily exaggerated", "Formal = although it is. Adds a short concession without a new clause: a small, albeit important, change."],
      ["Much as + clause", "Much as I sympathise with taxpayers who resent subsidising the pleasures of the rich", "Formal = although I really… Used with verbs of feeling (like, love, admire, sympathise) before a strong opposite view."],
    ],
    signals: {
      head: ["+ clause", "+ noun or -ing", "Starts a new sentence"],
      rows: [
        ["although, even though, though", "despite, in spite of", "However, … / Nevertheless, …"],
        ["whereas, while", "unlike", "By contrast, … / On the other hand, …"],
        ["much as (I admire…)", "albeit (+ adjective or phrase)", "Yet … / Even so, …"],
      ],
    },
    trap: [
      { wrong: "Although the tickets are cheap, but few people go.", right: "Although the tickets are cheap, few people go.", why: "Vietnamese says \"Mặc dù… nhưng…\", but English uses only one linker: although OR but, never both." },
      { wrong: "Despite the tickets are cheap, few people go.", right: "Despite the low ticket prices, few people go. / Despite the fact that the tickets are cheap, few people go.", why: "despite and in spite of are followed by a noun or -ing, not by a clause." },
      { wrong: "The gallery is popular, albeit it is very small.", right: "The gallery is popular, albeit very small.", why: "albeit is followed by an adjective or a phrase, not by a full clause with a subject and verb." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct linker",
        instruction: "Choose the best answer.",
        items: [
          { q: "___ the rain, hundreds of people came to the open-air concert.", options: ["Although", "Despite", "Whereas"], answer: 1 },
          { q: "The museum is free, ___ the theatre charges quite high prices.", options: ["whereas", "despite", "albeit"], answer: 0 },
          { q: "The festival was a success, ___ a rather expensive one.", options: ["even though", "albeit", "despite"], answer: 1 },
          { q: "___ I admire his paintings, I would not pay that much for one.", options: ["Despite", "Albeit", "Much as"], answer: 2 },
          { q: "___ she had never acted before, she gave a wonderful performance.", options: ["Even though", "In spite of", "Whereas"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Complete the sentences",
        instruction: "Write ONE word in each gap.",
        items: [
          "In [[spite]] of the low pay, many young actors join traditional troupes.",
          "The concert hall received a large grant, [[whereas|while]] the small theatre received nothing.",
          "Despite the [[fact]] that tickets were free, the hall was half empty.",
          "The new gallery attracted visitors, [[albeit]] fewer than expected.",
          "Ticket prices have risen. [[Nevertheless|However|Yet]], audiences are larger than ever.",
        ],
      },
      {
        kind: "open",
        title: "C. Rewrite the sentences",
        instruction: "Rewrite each sentence using the word in brackets. Keep the meaning the same.",
        items: [
          { q: "The play was long, but it was never boring. (Although)", answer: "Although the play was long, it was never boring." },
          { q: "Although the weather was bad, the festival went ahead. (Despite)", answer: "Despite the bad weather, the festival went ahead." },
          { q: "Older people enjoy chèo. Young people prefer pop music. (whereas)", answer: "Older people enjoy chèo, whereas young people prefer pop music." },
          { q: "I love classical music, but I think the tickets are too expensive. (Much as)", answer: "Much as I love classical music, I think the tickets are too expensive." },
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "Even though the museum is small, but it has a fine collection.", answer: "Even though the museum is small, it has a fine collection." },
          { q: "In spite of the theatre was old, it was very comfortable.", answer: "In spite of the theatre being old, it was very comfortable. / Although the theatre was old, it was very comfortable." },
          { q: "The project was successful, albeit it was expensive.", answer: "The project was successful, albeit expensive." },
        ],
      },
    ],
  },

  listening: {
    title: "Debate: should the arts pay for themselves?",
    context: "You will hear part of a public debate. The chair introduces two speakers: David Hart, an economist, and Rebecca Wilson, who manages a community arts centre in Huế.",
    speakers: {
      Chair: "male, Vietnamese accent, debate chair, neutral and brisk",
      David: "male, British, economist, confident and direct",
      "Rebecca": "female, Vietnamese accent, arts centre manager, warm but firm",
    },
    script: [
      ["Chair", "Good evening, and welcome to tonight's debate. The motion is: this house believes that the arts should pay for themselves. Speaking for the motion is David Hart, an economist who writes about public spending. Speaking against it is Rebecca Wilson, who manages a community arts centre in Huế. David, the floor is yours."],
      ["David", "Thank you. Let me start by saying what I'm not arguing. I'm not against the arts. I go to concerts, I take my children to museums. What I object to is the idea that everyone should pay for my evening out. Last year, our city spent over four hundred thousand dollars supporting the concert hall, and the average ticket buyer earned nearly twice the local average income. Now, I'd call that a subsidy for the people who need it least."],
      ["Chair", "Rebecca, your response?"],
      ["Rebecca", "Well, David's figures are about the concert hall. But that's not where most arts funding goes, at least not in my experience. Our centre gets a grant that's smaller than his concert hall's lighting budget, and with it we run free music classes for about three hundred children a year. Those children aren't wealthy. Their parents are market traders, motorbike-taxi drivers…"],
      ["David", "And I'd happily support that, but through the education budget, where it can be judged like any other school programme. The trouble with arts funding is that it mixes the useful things up with the vanity projects."],
      ["Rebecca", "Vanity projects?"],
      ["David", "Expensive new buildings that look wonderful on opening night and are half empty two years later. The box office tells you very quickly whether people actually want something."],
      ["Rebecca", "The box office tells you whether people want something now. It doesn't tell you what they'll value in fifty years. Almost every traditional art form we're proud of today, water puppetry, ca trù, tuồng, went through periods when hardly anyone would have paid to see it. If the box office had decided, they'd be gone."],
      ["Chair", "David, is that a fair point?"],
      ["David", "It's a fair point about heritage, I'll grant you that. Preserving traditional forms is a bit like preserving old buildings, and I can see a case for public money there. But that's a narrow exception, not a reason to fund everything."],
      ["Rebecca", "I'd say it's not narrow at all. Anything new can become heritage. And private patrons don't fill the gap. In Huế, sponsors queue up to support the big festival, because it's on television. Nobody queues up to support a Tuesday night class for teenagers."],
      ["Chair", "We're nearly out of time, so a final word from each of you. David?"],
      ["David", "Fund children's music through schools. Protect heritage, by all means. But beyond that, let artists find their audience. If a work is good, people will pay for it. Maybe not at first, but eventually."],
      ["Rebecca", "And I'd say that by the time they're ready to pay, the artist has often given up. Public money doesn't replace the audience. It buys time for an audience to be found."],
      ["Chair", "Thank you both. We'll now move to the vote."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listening skills: Matching opinions",
        instruction: "Which speaker expresses each opinion? Choose A (David), B (Rebecca) or C (both speakers).",
        items: [
          { q: "Music classes for children deserve public money.", options: ["David", "Rebecca", "both speakers"], answer: 2 },
          { q: "Ticket sales show clearly what the public wants.", options: ["David", "Rebecca", "both speakers"], answer: 0 },
          { q: "Sponsors prefer events that bring publicity.", options: ["David", "Rebecca", "both speakers"], answer: 1 },
          { q: "Public money gives artists time to build an audience.", options: ["David", "Rebecca", "both speakers"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "C1 Advanced Listening Part 2: Sentence completion",
        instruction: "For each question, complete the sentence with a word or short phrase. Write the words as you hear them.",
        items: [
          "Last year, the city spent over [[400,000|four hundred thousand]] dollars supporting the concert hall.",
          "The average ticket buyer earned nearly [[twice]] the local average income.",
          "Rebecca's centre runs free music classes for about [[300|three hundred]] children a year.",
          "David thinks children's music should be paid for from the [[education budget]].",
          "David calls expensive new buildings that are soon half empty [[vanity projects]].",
          "In Huế, sponsors support the big festival because it is on [[television]].",
        ],
      },
    ],
  },

  pron: {
    title: "Contrastive stress and intonation",
    explain: [
      "When you contrast two ideas, put strong stress on the two words that carry the contrast, not on the words they share: I'm not against the ARTS; I'm against the SUBSIDY.",
      "The first contrasted word often has a fall-rise (it sounds unfinished: \"not THIS…\"), and the second has a clear fall (it sounds final: \"…but THAT\").",
      "In a debate, contrastive stress lets you correct someone politely and quickly: It tells you what people want NOW, not what they'll value in FIFTY years.",
    ],
    drill: [
      "I'm not against the ARTS. I'm against the SUBSIDY.",
      "It tells you what people want NOW, not what they'll value in FIFTY years.",
      "Public money doesn't REPLACE the audience. It buys TIME for an audience to be found.",
      "The MUSEUM is free, whereas the THEATRE is expensive.",
      "Much as I LIKE the idea, I can't SUPPORT it.",
      "It's not the SIZE of the grant that matters, it's WHERE it goes.",
      "SPONSORS support festivals; NOBODY supports a Tuesday night class.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Find the contrastive stress",
        instruction: "Read each sentence aloud. Which word carries the strongest stress in the second part?",
        items: [
          { q: "I didn't say the play was bad; I said it was long.", options: ["said", "long", "was"], answer: 1 },
          { q: "The concert hall got the money, not the community centre.", options: ["community", "not", "the"], answer: 0 },
          { q: "Young people don't dislike traditional music; they just haven't heard it.", options: ["they", "just", "heard"], answer: 2 },
          { q: "It's not who pays that matters, it's who benefits.", options: ["benefits", "who", "matters"], answer: 0 },
          { q: "Whereas older people prefer chèo, younger people prefer rap.", options: ["people", "prefer", "rap"], answer: 2 },
          { q: "I'm not asking for more money; I'm asking for fairer money.", options: ["asking", "fairer", "money"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    exam: "C1 Advanced",
    part1: [
      "Do you enjoy going to concerts, the theatre or exhibitions?",
      "Is there a traditional art form from your country that you like?",
      "Did you study art or music at school?",
      "Would you pay to see a performer who isn't famous?",
    ],
    pictures: [
      "An orchestra is performing in a grand concert hall. The audience are wearing formal clothes.",
      "A street artist is painting a huge mural on the side of a building while people stop to watch.",
      "Young people are queuing outside a free museum on a weekend morning, some of them with sketchbooks.",
    ],
    longTurn: {
      task: "Your pictures show people experiencing the arts in different ways. Look at two of the pictures.",
      question: "What might people get from these experiences? Who might find them difficult to access?",
      partner: "Which of these experiences would you enjoy most? Why?",
    },
    collab: {
      task: "Here are some ways that the arts are paid for, and a question for you to discuss.",
      question: "What are the advantages and disadvantages of paying for the arts in these ways?",
      prompts: ["government money", "sponsorship by companies", "ticket sales", "donations from the public", "lotteries"],
      decide: "Which way of paying for the arts is the fairest?",
    },
    model: {
      band: "C1 Advanced: a strong answer (Grade A)",
      text:
        "I'll compare the orchestra and the street artist. Much as the concert hall looks rather formal, people probably get something quite profound from a live orchestra: the sheer scale of the sound, and the sense of a shared occasion. The mural offers something different. It isn't so much an event as part of daily life; people come across it on their way to work, and it might change how they feel about their own street.\n\nAs for access, the concert is likely to exclude quite a lot of people. Even when tickets are subsidised, some people feel they don't belong in a place like that, whereas nobody needs a ticket or the right clothes to look at a wall. On the other hand, the mural depends on the building owner's permission, and it might be painted over next year.\n\nSo while the orchestra might be the more intense experience, the mural is the more democratic one.",
    },
    part4: [
      "Should governments spend money on the arts when there are more urgent needs, such as health care?",
      "Why do you think many young people are less interested in traditional art forms than older people are?",
      "Could art created by machines ever be as valuable as art created by people?",
    ],
    phrases: [
      "Much as the concert hall looks formal, …",
      "It isn't so much an event as …",
      "some people feel they don't belong",
      "whereas nobody needs a ticket to …",
      "the more democratic one",
      "Even though I'd …, I'd never …",
      "I see where you're coming from.",
      "So it comes down to …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · C1 Advanced Part 1 (essay)",
        task: 2,
        prompt:
          "Your class has attended a panel discussion on paying for the arts. You have made the notes below.\n\nWho should pay for theatres, museums and orchestras?",
        notes: ["the government", "private companies", "the people who use them"],
        opinions: [
          "Culture belongs to everyone, so everyone should pay through taxes.",
          "When companies pay, they want to choose what is shown.",
          "Why should I pay for an opera I'll never see?",
        ],
        instruction:
          "Write an essay discussing two of the sources of money in your notes. You should explain which source you think should pay the larger share, giving reasons in support of your answer.\n\nYou may, if you wish, make use of the opinions expressed in the discussion, but you should use your own words as far as possible.",
        target: "Write your essay in 220–260 words in an appropriate style.",
        plan: [
          { role: "Intro", idea: "Government vs audiences", develop: [] },
          { role: "Source 1", idea: "Government, with concession", develop: ["access for all; though taxpayers may resent it"] },
          { role: "Source 2", idea: "Audiences", develop: ["fair in theory; prices exclude many; risky programming disappears"] },
          { role: "Which larger share", idea: "Government, with conditions", develop: ["free museums, cheap tickets for young people"] },
          { role: "Conclusion", idea: "Mix, with public money as the base", develop: [] },
        ],
        model:
          "Theatres, museums and orchestras are expensive to run, and few could survive on ticket sales alone. The question of who should make up the difference usually comes down to a choice between public money and the audiences themselves.\n\nThe argument for government funding rests on the idea that culture belongs to everyone. Public subsidies allow museums to remain free and theatres to keep prices low, so that a student or a retired worker can enjoy the same performance as a wealthy professional. Admittedly, not all taxpayers are happy with this arrangement. Some resent paying for art forms they never experience, and it is true that audiences for opera, for instance, tend to be relatively unrepresentative of the population as a whole.\n\nThe alternative, asking audiences to pay the full cost, may seem fairer in principle. Yet in practice it would make tickets so expensive that only the well-off could afford them. Moreover, it would discourage risk-taking: an orchestra that depends entirely on box office income is unlikely to perform new or unfamiliar music, however valuable it might be.\n\nOn balance, I believe the government should pay the larger share, although not unconditionally. Public funding should be linked to clear commitments, such as free entry to permanent collections or reduced prices for young people, to ensure that the money genuinely widens access. Audiences and private sponsors can then contribute the rest, but it is public funding that keeps the arts open to everyone rather than a privilege of the few.",
        trap: "Concession is not the same as changing your mind. After \"Admittedly …\" or \"It is true that …\", return to your own position with \"Yet\" or \"However\".",
      },
      {
        label: "Writing 2 · C1 Advanced Part 2 (review)",
        task: 2,
        prompt:
          "An arts magazine has asked readers to review an exhibition or performance they have attended recently. Your review should describe the event, explain what made it memorable, and say whether it would appeal to people who do not usually go to such events.\n\nWrite your review.",
        target: "Write your answer in 220–260 words in an appropriate style.",
        plan: [
          { role: "Title", idea: "Name and angle", develop: ["Water and Silk: an exhibition for people who don't go to exhibitions"] },
          { role: "The event", idea: "What, where", develop: ["contemporary textile art in an old water tower"] },
          { role: "Memorable", idea: "Two details", develop: ["touchable fabrics; the sound of water"] },
          { role: "Appeal to newcomers", idea: "Yes, with reasons; one weakness", develop: ["labels too academic"] },
        ],
        model:
          "Water and Silk: an exhibition for people who don't go to exhibitions\n\nI have to admit that I rarely visit art galleries. Much as I enjoy looking at paintings online, I usually find galleries too quiet and too serious. Water and Silk, a small exhibition of contemporary textile art currently on show in a converted water tower, completely changed my mind.\n\nThe exhibition brings together the work of six young artists who use traditional silk-weaving techniques to create large, flowing installations. What makes it memorable is that visitors are actively encouraged to engage with the work. In one room, you walk through curtains of silk that move as you pass, while in another, the recorded sound of the river that once supplied the tower fills the space. It is not so much an exhibition you look at as one you move through.\n\nThe venue itself adds to the experience. The circular building, with its high ceilings and narrow windows, gives each piece a sense of drama that a conventional gallery could never achieve.\n\nMy only criticism concerns the information panels, which are written in rather academic language. Visitors without an art background may find them hard to follow, although the friendly volunteers are happy to explain.\n\nWould it appeal to people who do not usually go to exhibitions? Absolutely. In fact, I would say it is ideal for them, since it requires no knowledge, only curiosity. I came away thinking that I had been visiting the wrong kind of galleries for years.",
      },
    ],
  },

  study: {
    grammar: [
      ["albeit + phrase", "albeit one that is easily exaggerated", "a short, formal concession without a full clause"],
      ["whereas + clause", "Taxes, they point out, are paid by everyone, whereas audiences for opera, ballet and contemporary art tend to be wealthier and better educated than average", "a direct contrast between two facts"],
      ["Much as + clause", "Much as I sympathise with taxpayers who resent subsidising the pleasures of the rich", "admits a feeling before a stronger opposite view"],
      ["Even though + clause", "Even though defenders of subsidy reply that grants keep tickets affordable", "a strong concession; no but in the main clause"],
    ],
    vocab: [
      ["grant", "money given for a particular purpose"],
      ["subsidy", "government money that reduces the cost of something"],
      ["unrepresentative", "not typical of the whole group"],
      ["prestigious", "admired and respected"],
      ["resent", "feel angry because something seems unfair"],
      ["box office", "where tickets are sold; how many tickets a show sells"],
    ],
    phrases: [
      "a public good",
      "divides opinion",
      "regenerating neglected districts",
      "difficult to defend",
      "reflect well on their brand",
      "the debate is often framed too narrowly",
      "a distant second",
      "concentrated on what the market neglects",
    ],
    sentences: [
      "Public money should therefore be judged less by how much it spends than by where it goes.",
      "Public money doesn't replace the audience. It buys time for an audience to be found.",
      "Much as I enjoy looking at paintings online, I usually find galleries too quiet and too serious.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "[[Despite]] the high ticket prices, the concert sold out in an hour.",
        "The museum is free, [[whereas|while]] the theatre charges quite a lot.",
        "The festival made a profit, [[albeit]] a very small one.",
        "[[Much]] as I admire her work, I think the painting is overpriced.",
        "The troupe survives on a small [[grant]] from the city.",
        "Some taxpayers [[resent]] paying for concerts they never attend.",
      ],
    },
  ],

  vnTip:
    "Lỗi phổ biến nhất của người Việt với câu nhượng bộ là dùng cả \"although\" và \"but\" trong một câu (vì tiếng Việt nói \"Mặc dù… nhưng…\"). Hãy chọn một: Although A, B. Hoặc: A, but B. Nhớ thêm: despite + danh từ, although + mệnh đề. Khi tranh luận, nhấn mạnh hai từ đối lập (not the ARTS, but the SUBSIDY) để người nghe hiểu ngay ý bạn.",
};
