import type { CourseCheck } from "../types";

/** Grade 10 Entrance English, mock exam 3: a full 40-question paper at the level of the 2026 Hà Nội paper (meaning in context, collocations). All texts and questions are original. */
export const G9_M3: CourseCheck = {
  level: "G9",
  kind: "mock",
  code: "G9-M3",
  title: "Mock exam 3",
  covers: "The whole paper",
  minutes: 60,
  intro:
    "A full practice paper in the format of the Hà Nội Grade 10 entrance exam: 40 questions in 60 minutes. The texts are about a volunteer reading programme, healthy sleep for teenagers, a museum's new interactive gallery, bike-sharing in a European city and wildlife corridors. This paper is at the level of the 2026 exam, with more questions on meaning in context and collocations.",
  exercises: [
    {
      kind: "choice",
      title: "Question 1: Paragraph completion",
      instruction: "Read the paragraph and choose the sentence that best fills the gap.",
      passage: {
        paras: [
          "Last autumn, students at Oakfield School started a volunteer programme called Reading Buddies. Twice a week, they visit a nearby primary school and spend half an hour reading with young children who find reading difficult. ______ Teachers say the children's confidence has grown, and several of them now choose to read for pleasure in their free time.",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "Many primary schools do not have a library.",
            "The volunteers are paid a small amount for each visit.",
            "Reading on screens is bad for young children's eyes.",
            "The results after just one term have been encouraging.",
          ],
          answer: 3,
          why: "The next sentence gives good results (more confidence, reading for pleasure), so the gap introduces those results. Volunteers are not paid.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Question 2: Sentence order",
      instruction: "Choose the best order of the sentences a–c to complete the paragraph.",
      passage: {
        paras: [
          "Renting a shared bike in Fernwick takes less than two minutes.",
          "a. Once the lock opens, you can ride anywhere in the city centre.",
          "b. First, download the city's bike app and scan the code on any bike at a docking station.",
          "c. When you have finished, simply return the bike to any station, and the app will stop charging you.",
        ],
      },
      items: [
        {
          q: "Choose the best order of the sentences a–c.",
          options: ["b – a – c", "a – b – c", "b – c – a", "c – a – b"],
          answer: 0,
          why: "You scan the code first (b), the lock opens and you ride (a), and you return the bike at the end (c).",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 3–8: Reading comprehension",
      instruction: "Read the passage and choose the best answer to each question.",
      passage: {
        title: "Safe Passages for Wildlife",
        paras: [
          "Roads, farms and new housing estates are spreading across the countryside in many parts of the world. As a result, natural habitats are being cut into small, separate pieces. For animals, this is a serious problem. A deer, a bear or even a tiny frog may need to cross a busy motorway to find food, water or a partner, and many are killed while trying.",
          "One solution that conservationists have developed is the wildlife corridor. This is a strip of natural land that connects two habitats, allowing animals to move safely between them. Some corridors are simple lines of trees and hedges along the edge of farmland. Others are impressive bridges covered with grass and bushes that carry animals over major roads, or tunnels that let them pass underneath.",
          "Corridors bring several benefits. They reduce the number of accidents between vehicles and animals, which protects drivers as well as wildlife. They also allow different groups of the same species to meet and breed, which keeps populations healthy. Without such connections, small isolated groups can slowly die out.",
          "However, corridors are not always easy to create. They can be expensive to build, and landowners are sometimes reluctant to give up part of their land. Scientists also need to study animal movements carefully, because a corridor in the wrong place will simply be ignored by the animals it was built for.",
          "Despite these difficulties, the idea is gaining support. In several countries, road builders must now include crossings for wildlife in their plans. Supporters say that if humans and animals are to share the planet, we must leave space for both.",
        ],
      },
      items: [
        {
          q: "What is the passage mainly about?",
          options: [
            "why deer and bears are dangerous to drivers",
            "how wildlife corridors help animals move between habitats",
            "the history of road building in the countryside",
            "how farmers protect their land from wild animals",
          ],
          answer: 1,
          why: "The text explains the problem of cut-up habitats and then describes wildlife corridors, their benefits and difficulties.",
        },
        {
          q: "According to paragraph 1, why do animals cross busy roads?",
          options: [
            "to escape from farmers",
            "to find warmer places in winter",
            "to look for food, water or a partner",
            "because they are attracted by car lights",
          ],
          answer: 2,
          why: "Paragraph 1: animals 'may need to cross a busy motorway to find food, water or a partner'.",
        },
        {
          q: "The word 'This' in paragraph 2 refers to ______.",
          options: ["the wildlife corridor", "a busy motorway", "a natural habitat", "a conservationist"],
          answer: 0,
          why: "'… is the wildlife corridor. This is a strip of natural land …': 'This' describes the wildlife corridor.",
        },
        {
          q: "The word 'reluctant' in paragraph 4 is closest in meaning to ______.",
          options: ["eager", "able", "proud", "unwilling"],
          answer: 3,
          why: "Being 'reluctant' to do something means not wanting to do it, so 'unwilling' is closest; 'eager' is the opposite.",
        },
        {
          q: "According to paragraph 3, how do corridors keep animal populations healthy?",
          options: [
            "by giving animals more food",
            "by allowing different groups of a species to meet and breed",
            "by keeping animals away from humans completely",
            "by reducing the number of animals in each group",
          ],
          answer: 1,
          why: "Paragraph 3: corridors 'allow different groups of the same species to meet and breed, which keeps populations healthy'.",
        },
        {
          q: "Which of the following is NOT mentioned as a difficulty in creating corridors?",
          options: [
            "the cost of building them",
            "landowners not wanting to give up land",
            "bad weather during building work",
            "the need to study where animals move",
          ],
          answer: 2,
          why: "Paragraph 4 mentions cost, landowners and studying animal movements, but not the weather.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 9–14: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "Why Teenagers Need More Sleep",
        paras: [
          "Most teenagers need between eight and ten hours of sleep a night, but surveys show that many get (9) ______ less. Part of the reason is biological. During the teenage years, the body clock shifts, so teenagers naturally feel sleepy later in the evening and find it hard to wake up early.",
          "Modern habits make the problem worse. The blue light from phones and tablets tells the brain that it is still daytime, (10) ______ it even harder to fall asleep. Many students also stay up late to finish homework or chat with friends online.",
          "A lack of sleep can have serious (11) ______. Tired students find it difficult to concentrate, remember new information and control their emotions. Over time, poor sleep (12) ______ also affect physical health.",
          "Experts recommend a few simple changes. Try to go to bed and get up at the same time every day, even (13) ______ weekends. Switch off screens at least an hour before bed, and keep your bedroom cool, dark and quiet. Small changes like these can make a real (14) ______ to how you feel.",
        ],
      },
      items: [
        {
          q: "",
          options: ["far", "very", "more", "most"],
          answer: 0,
          why: "'Far' (or 'much') makes a comparative stronger: far less. 'Very less' is wrong.",
        },
        {
          q: "",
          options: ["make", "made", "to make", "making"],
          answer: 3,
          why: "An -ing clause after a comma shows the result of the first action: …, making it even harder.",
        },
        {
          q: "",
          options: ["reasons", "consequences", "advantages", "benefits"],
          answer: 1,
          why: "The results described next are bad, and 'serious consequences' is a common collocation for bad results.",
        },
        {
          q: "",
          options: ["should", "ought", "can", "need"],
          answer: 2,
          why: "'Can' expresses what is possible. 'Ought' needs 'to', 'need' is not followed by a bare verb here, and 'should' gives advice.",
        },
        {
          q: "",
          options: ["at", "in", "for", "by"],
          answer: 0,
          why: "British English says 'at weekends'.",
        },
        {
          q: "",
          options: ["effort", "progress", "success", "difference"],
          answer: 3,
          why: "The collocation is 'make a difference to something'.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 15–16: Signs and notices",
      instruction: "Look at the sign or notice. Choose the answer that best explains what it says.",
      items: [
        {
          q: `SIGN (on a path): "Cyclists dismount. Pedestrians only beyond this point."`,
          options: [
            "Cyclists should ride slowly past this point.",
            "Cyclists must get off and walk their bikes from here.",
            "People on foot must not walk past this point.",
            "Bikes can be rented beyond this point.",
          ],
          answer: 1,
          why: "'Dismount' means get off the bike; after this point the path is only for people walking.",
        },
        {
          q: `NOTICE: "Library books may be renewed online up to two times, unless another reader has reserved them."`,
          options: [
            "You can keep a book longer by renewing it online twice, but not if someone else has asked for it.",
            "You must return every book online after two weeks.",
            "You can reserve up to two books online at a time.",
            "Books reserved by other readers can be renewed twice.",
          ],
          answer: 0,
          why: "'Renew' means borrow for longer; 'unless another reader has reserved them' means not when someone else is waiting.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 17–20: Notice completion",
      instruction: "Read the notice and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "NEW AT HARBOURVIEW SCIENCE MUSEUM: THE DISCOVERY GALLERY",
        paras: [
          "Our new interactive gallery opens to the public (17) ______ 1 May. Visitors can build a bridge, control a robot arm and explore a 3D model of the human heart.",
          "Entry to the gallery is free, but visitors must book a time slot (18) ______ advance on our website, as numbers are limited.",
          "School groups are welcome. Teachers can (19) ______ a free guided tour by calling our education team.",
          "Please note that the café next to the gallery is closed (20) ______ further notice, but visitors may eat their own food in the picnic area.",
        ],
      },
      items: [
        {
          q: "",
          options: ["in", "at", "since", "on"],
          answer: 3,
          why: "We use 'on' with dates: on 1 May.",
        },
        {
          q: "",
          options: ["at", "on", "in", "for"],
          answer: 2,
          why: "The fixed phrase is 'in advance', meaning before the visit.",
        },
        {
          q: "",
          options: ["do", "arrange", "spend", "make"],
          answer: 1,
          why: "'Arrange a tour' means plan and organise it, which teachers do by calling.",
        },
        {
          q: "",
          options: ["until", "by", "since", "for"],
          answer: 0,
          why: "The fixed phrase is 'until further notice', meaning until the museum announces a change.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 21–28: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "The new bridge for wildlife ______ next year if the plan is approved.",
          options: ["builds", "has built", "is building", "will be built"],
          answer: 3,
          why: "The bridge does not build itself, so we need the passive; 'next year' needs the future: will be built.",
        },
        {
          q: "Tom suggested ______ to the museum by bike instead of by bus.",
          options: ["to go", "going", "go", "went"],
          answer: 1,
          why: "'Suggest' is followed by the -ing form: suggest going.",
        },
        {
          q: "The museum, ______ was built in 1890, has just opened a new gallery.",
          options: ["that", "who", "which", "where"],
          answer: 2,
          why: "A non-defining clause (between commas) about a thing uses 'which'; 'that' cannot be used after a comma.",
        },
        {
          q: "I wish my little brother ______ so much time playing computer games.",
          options: ["didn't spend", "doesn't spend", "won't spend", "hasn't spent"],
          answer: 0,
          why: "A wish about a present situation uses the past simple: I wish he didn't spend.",
        },
        {
          q: "Our class decided to ______ a campaign to collect old books for the children's library.",
          options: ["make", "launch", "put", "take"],
          answer: 1,
          why: "The collocation is 'launch a campaign', meaning start it.",
        },
        {
          q: "Sleeping with your phone next to your bed is not a good idea ______ it can disturb your sleep.",
          options: ["although", "so", "despite", "because"],
          answer: 3,
          why: "The second part gives the reason, so we need 'because'. 'Despite' cannot be followed by a clause.",
        },
        {
          q: "The bike-sharing scheme has become so popular ______ the city is adding 500 more bikes.",
          options: ["as", "than", "that", "so"],
          answer: 2,
          why: "The pattern is 'so + adjective + that + result'.",
        },
        {
          q: `Sophie: "I think every city should have a bike-sharing scheme." – Daniel: "______ The bikes are cheap and good for the environment."`,
          options: ["I couldn't agree more.", "I don't think so.", "That's a pity.", "Never mind."],
          answer: 0,
          why: "Daniel goes on to give reasons in favour, so he strongly agrees: 'I couldn't agree more.'",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 29–30: Pronunciation",
      instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
      items: [
        {
          q: "",
          options: ["^^th^^ink", "^^th^^ese", "^^th^^eatre", "heal^^th^^"],
          answer: 1,
          why: "'These' has the voiced sound /ð/; think, theatre and health have /θ/.",
        },
        {
          q: "",
          options: ["h^^o^^tel", "s^^o^^cial", "m^^o^^bile", "m^^o^^ther"],
          answer: 3,
          why: "'Mother' has /ʌ/; hotel, social and mobile have /əʊ/.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 31–32: Sentences from cues",
      instruction: "Choose the sentence that is correctly made from the cues given.",
      items: [
        {
          q: "Lucy / used / read / stories / her younger brother / every night / when / she / be / ten.",
          options: [
            "Lucy used to read stories to her younger brother every night when she was ten.",
            "Lucy used to reading stories to her younger brother every night when she was ten.",
            "Lucy was used to read stories her younger brother every night when she is ten.",
            "Lucy used read stories for her younger brother every night when she was ten.",
          ],
          answer: 0,
          why: "'Used to + bare verb' describes a past habit (used to read), and 'read stories to someone'.",
        },
        {
          q: "It / take / me / twenty minutes / cycle / school / every day.",
          options: [
            "It takes me twenty minutes cycling to school every day.",
            "It is taking me twenty minutes to cycle to school every day.",
            "It takes me twenty minutes to cycle to school every day.",
            "It takes me twenty minutes for cycle to school every day.",
          ],
          answer: 2,
          why: "The pattern is 'It takes + person + time + to-infinitive', in the present simple for a daily habit.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 33–34: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "The room was so dark that we couldn't see anything.",
          options: [
            "The room was dark enough for us to see everything.",
            "The room was too dark for us to see anything.",
            "The room was not dark, so we could see everything.",
            "It was such dark room that we couldn't see anything.",
          ],
          answer: 1,
          why: "'So … that … couldn't' = 'too … to'. 'Such' needs 'a dark room'.",
        },
        {
          q: "\"Don't stay up too late, Ben,\" said his mother.",
          options: [
            "Ben's mother told him to stay up late.",
            "Ben's mother asked him why he stayed up late.",
            "Ben's mother said that she didn't stay up late.",
            "Ben's mother told him not to stay up too late.",
          ],
          answer: 3,
          why: "A negative command is reported with 'tell someone not to do something'.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 35–36: Word stress",
      instruction: "Choose the word that has its main stress on a different syllable from the other three.",
      items: [
        {
          q: "",
          options: ["habitat", "species", "connect", "corridor"],
          answer: 2,
          why: "'Connect' is stressed on the second syllable (con-NECT); the others on the first.",
        },
        {
          q: "",
          options: ["volunteer", "library", "confidence", "difficult"],
          answer: 0,
          why: "'Volunteer' is stressed on the last syllable (vol-un-TEER), as words ending in -eer are; the others on the first.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 37–40: Sentence insertion",
      instruction: "Read the passage and choose the sentence or phrase that best fits each numbered gap.",
      passage: {
        title: "Two Wheels for Everyone",
        paras: [
          "Ten years ago, the streets of Eldenburg, a medium-sized city in central Europe, were full of traffic jams, and the air was often polluted. (37) ______ Today, more than 3,000 shared bikes stand at 250 stations across the city.",
          "The system is simple. Users pay a small yearly fee and can take a bike from any station for up to forty-five minutes free of charge. (38) ______ This means that most short journeys cost nothing at all.",
          "The scheme has changed the way people travel. Car traffic in the centre has fallen by about a fifth, and many residents now cycle to work, school and the shops. (39) ______ Doctors say regular cycling also improves people's fitness and mood.",
          "Of course, there have been problems. In the first year, some bikes were damaged or thrown into the river, and stations in popular areas were often empty. (40) ______ The council now uses vans to move bikes from full stations to empty ones, and users who damage a bike must pay for the repair. Today, other cities send teams to Eldenburg to learn from its success.",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "Most residents agreed that cars were the only way to travel.",
            "As a result, the council built three new motorways.",
            "Then the city council decided to try a bold idea: a public bike-sharing scheme.",
            "The city has never had any problems with pollution.",
          ],
          answer: 2,
          why: "The gap links the old problems to 'Today, more than 3,000 shared bikes …', so it must introduce the bike scheme.",
        },
        {
          q: "",
          options: [
            "Every ride, however short, costs two euros.",
            "Only longer rides are charged by the minute.",
            "Bikes must be booked a week before the ride.",
            "Users must return the bike to the same station by midnight.",
          ],
          answer: 1,
          why: "'This means that most short journeys cost nothing' follows from free short rides and paid longer ones.",
        },
        {
          q: "",
          options: [
            "However, nobody uses the bikes at weekends.",
            "Because of this, the shops in the centre have all closed.",
            "Unfortunately, the number of cars has doubled.",
            "As a result, the air in the city centre is noticeably cleaner than before.",
          ],
          answer: 3,
          why: "Less traffic leads to cleaner air, and 'also' in the next sentence adds a second benefit (fitness and mood).",
        },
        {
          q: "",
          options: [
            "So the council closed the scheme after just one year.",
            "Nobody has ever found out who damaged the bikes.",
            "Instead of giving up, the city found practical solutions to these problems.",
            "Most users said that the bikes were too expensive.",
          ],
          answer: 2,
          why: "The next sentence describes the solutions (vans, repair payments), so the gap introduces them.",
        },
      ],
    },
  ],
  speaking: [],
  writing: { prompt: "", target: "", model: "" },
  vnTip:
    "Ở phần chèn câu (câu 37–40), hãy đọc kỹ câu ngay trước và ngay sau chỗ trống, chú ý các từ nối như However, As a result, Instead, This means: đáp án đúng phải nối được cả hai câu về ý lẫn về từ nối. Loại ngay các đáp án mâu thuẫn với thông tin trong bài.",
};
