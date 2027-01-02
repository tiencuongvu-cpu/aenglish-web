import type { CourseCheck } from "../types";

/** Grade 10 Entrance English, mock exam 3: a full 40-question paper at the level of the 2026 Hà Nội paper (meaning in context, collocations). All texts and questions are original. */
export const G9_M3: CourseCheck = {
  level: "G9",
  kind: "mock",
  code: "G9-M3",
  title: "Mock exam 3",
  covers: "The whole paper",
  minutes: 60,
  intro: "A full practice paper in the format of the Hà Nội Grade 10 entrance exam: 40 questions in 60 minutes. The texts are about wildlife corridors, a museum's new interactive gallery, a volunteer reading programme, renting a shared bike, healthy sleep for teenagers and a city's bike-sharing scheme. This paper is at the level of the 2026 exam, with more questions on meaning in context and collocations.",
  exercises: [
    {
      kind: "choice",
      title: "Questions 1–6: Reading comprehension",
      instruction: "Read the passage and choose the best answer to each question.",
      passage: {
        title: "Safe Passages for Wildlife",
        paras: [
          "Roads, farms and new housing estates are spreading across the countryside in many parts of the world. As a result, natural habitats are being cut into small, separate pieces. For animals, this is a serious problem. A deer, a bear or even a tiny frog may need to cross a busy motorway to find food, water or a partner, and many are killed while trying.",
          "One solution that conservationists have developed is the wildlife corridor. This is a strip of natural land that connects two habitats, allowing animals to move safely between them. Some corridors are simple lines of trees and hedges along the edge of farmland. Others are impressive bridges covered with grass and bushes that carry animals over major roads, or tunnels that let them pass underneath.",
          "Corridors bring several benefits. They reduce the number of accidents between vehicles and animals, which protects drivers as well as wildlife. They also allow different groups of the same species to meet and breed, which keeps populations healthy. Without such connections, small isolated groups can slowly die out.",
          "However, corridors are not always easy to create. They can be expensive to build, and landowners are sometimes reluctant to give up part of their land. Scientists also need to study animal movements carefully, because a corridor in the wrong place will simply be ignored by the animals it was built for. Despite these difficulties, the idea is gaining support. In several countries, road builders must now include crossings for wildlife in their plans. Supporters say that if humans and animals are to share the planet, we must leave space for both.",
        ],
      },
      items: [
        {
          q: "The word 'isolated' in paragraph 3 is OPPOSITE in meaning to ______.",
          options: ["lonely", "separate", "connected", "small"],
          answer: 2,
          why: "'Isolated' groups are cut off from others; 'connected' groups are joined to them, so it is the opposite. 'Separate' means almost the same.",
        },
        {
          q: "The word 'This' in paragraph 2 refers to ______.",
          options: [
            "a busy motorway",
            "a natural habitat",
            "a conservationist",
            "the wildlife corridor",
          ],
          answer: 3,
          why: "'… is the wildlife corridor. This is a strip of natural land …': 'This' describes the wildlife corridor.",
        },
        {
          q: "The word 'reluctant' in paragraph 4 is CLOSEST in meaning to ______.",
          options: ["eager", "unwilling", "proud", "able"],
          answer: 1,
          why: "Being 'reluctant' to do something means not wanting to do it, so 'unwilling' is closest; 'eager' is the opposite.",
        },
        {
          q: "Which of the following is TRUE according to the passage?",
          options: [
            "Wildlife corridors are always cheap to build.",
            "Animals will use a corridor wherever it is built.",
            "Some corridors carry animals over major roads.",
            "Every country now requires wildlife crossings on new roads.",
          ],
          answer: 2,
          why: "Paragraph 2 describes bridges 'that carry animals over major roads'. Corridors can be expensive, animals ignore one in the wrong place, and only several countries require crossings.",
        },
        {
          q: "According to paragraph 1, why do animals cross busy roads?",
          options: [
            "to escape from farmers",
            "to find warmer places in winter",
            "because they are attracted by car lights",
            "to look for food, water or a partner",
          ],
          answer: 3,
          why: "Paragraph 1: animals 'may need to cross a busy motorway to find food, water or a partner'.",
        },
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
      ],
    },
    {
      kind: "choice",
      title: "Questions 7–8: Signs and notices",
      instruction: "Look at the sign or notice. Choose the answer that best explains what it says.",
      items: [
        {
          q: "SIGN (on a path): \"Cyclists dismount. Pedestrians only beyond this point.\"",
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
          q: "NOTICE: \"Library books may be renewed online up to two times, unless another reader has reserved them.\"",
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
      title: "Questions 9–10: Closest meaning",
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
          why: "'So … that … couldn't' = 'too … to'. 'Such' needs 'a dark room'. 'Dark enough to see' is the opposite idea, and 'not dark' contradicts the first sentence.",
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
          why: "A negative command is reported with 'tell someone not to do something'. 'Told him to stay up late' loses the word 'not', and 'asked why' would report a question.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 11–14: Notice completion",
      instruction: "Read the announcement and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "NEW AT HARBOURVIEW SCIENCE MUSEUM: THE DISCOVERY GALLERY",
        paras: [
          "Our new interactive gallery opens to the public (11) ______ 1 May. Visitors can build a bridge, control a robot arm and explore a 3D model of the human heart.",
          "Entry to the gallery is free, but visitors must book a time slot (12) ______ advance on our website, as numbers are limited.",
          "School groups are welcome. Teachers can (13) ______ a free guided tour by calling our education team.",
          "Please note that the café next to the gallery is closed (14) ______ further notice, but visitors may eat their own food in the picnic area.",
        ],
      },
      items: [
        {
          q: "",
          options: ["in", "at", "since", "on"],
          answer: 3,
          why: "We use 'on' with dates: on 1 May. 'In' goes with months and years alone (in May), 'at' with clock times, and 'since' needs a perfect tense.",
        },
        {
          q: "",
          options: ["at", "on", "in", "for"],
          answer: 2,
          why: "The fixed phrase is 'in advance', meaning before the visit. 'At', 'on' and 'for' do not form a phrase with 'advance' here. It tells visitors to book early.",
        },
        {
          q: "",
          options: ["do", "arrange", "spend", "make"],
          answer: 1,
          why: "'Arrange a tour' means plan and organise it, which teachers do by calling. We do not say 'do a tour', 'spend a tour' or 'make a tour' for planning a visit.",
        },
        {
          q: "",
          options: ["until", "by", "since", "for"],
          answer: 0,
          why: "The fixed phrase is 'until further notice', meaning until the museum announces a change. 'By' gives a last possible moment, 'since' a starting point and 'for' a length of time, so they do not fit this phrase.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Question 15: Paragraph completion",
      instruction: "Read the text and choose the sentence that best completes it.",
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
      title: "Question 16: Sentence order",
      instruction: "Choose the best order of the sentences a–c to complete the text.",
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
      title: "Questions 17–22: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "Why Teenagers Need More Sleep",
        paras: [
          "Most teenagers need between eight and ten hours of sleep a night, but surveys show that many get (17) ______ less. Part of the reason is biological. During the teenage years, the body clock shifts, so teenagers naturally feel sleepy later in the evening and find it hard to wake up early.",
          "Modern habits make the problem worse. The blue light from phones and tablets tells the brain that it is still daytime, (18) ______ it even harder to fall asleep. Many students also stay up late to finish homework or chat with friends online.",
          "A lack of sleep can have serious (19) ______. Tired students find it difficult to concentrate, remember new information and control their emotions. Over time, poor sleep (20) ______ also affect physical health.",
          "Experts recommend a few simple changes. Try to go to bed and get up at the same time every day, even (21) ______ weekends. Switch off screens at least an hour before bed, and keep your bedroom cool, dark and quiet. Small changes like these can make a real (22) ______ to how you feel.",
        ],
      },
      items: [
        {
          q: "",
          options: ["far", "very", "more", "most"],
          answer: 0,
          why: "'Far' (or 'much') makes a comparative stronger: far less. 'Very less' is wrong. 'More' and 'most' cannot stand before another comparative such as 'less'.",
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
          why: "British English says 'at weekends'. 'In' and 'by' are not used with 'weekends', and 'for' would describe how long, not when.",
        },
        {
          q: "",
          options: ["effort", "progress", "success", "difference"],
          answer: 3,
          why: "The collocation is 'make a difference to something'. 'Effort' goes with 'make an effort', 'progress' with 'make progress', without 'to something', and 'success' does not go with 'make'.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 23–30: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "Before the walk, the guide reminded us ______ on the path and not to feed the animals.",
          options: ["stay", "staying", "to stay", "stayed"],
          answer: 2,
          why: "Reported reminders use 'remind someone to do something': reminded us to stay (and not to feed).",
        },
        {
          q: "Tom suggested ______ to the museum by bike instead of by bus.",
          options: ["to go", "going", "go", "went"],
          answer: 1,
          why: "'Suggest' is followed by the -ing form: suggest going. We can also say 'suggest that we go', but never 'suggest to go'.",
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
          why: "A wish about a present situation uses the past simple: I wish he didn't spend. The brother does play a lot now, so the wish is negative. 'Doesn't', 'won't' and 'hasn't' are not used after 'I wish' in this meaning.",
        },
        {
          q: "Our class decided to ______ a campaign to collect old books for the children's library.",
          options: ["make", "launch", "put", "take"],
          answer: 1,
          why: "The collocation is 'launch a campaign', meaning start it. 'Make', 'put' and 'take' do not go with 'campaign'.",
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
          why: "The pattern is 'so + adjective + that + result'. 'As' and 'than' are for comparing, and 'so' has already been used before 'popular'.",
        },
        {
          q: "Sophie: \"I think every city should have a bike-sharing scheme.\" – Daniel: \"______ The bikes are cheap and good for the environment.\"",
          options: ["I couldn't agree more.", "I don't think so.", "That's a pity.", "Never mind."],
          answer: 0,
          why: "Daniel goes on to give reasons in favour, so he strongly agrees: 'I couldn't agree more.'",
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
      title: "Questions 33–34: Pronunciation",
      instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
      items: [
        {
          q: "",
          options: ["^^th^^ink", "^^th^^ese", "^^th^^eatre", "heal^^th^^"],
          answer: 1,
          why: "'These' has the voiced sound /ð/; think, theatre and health have /θ/. Put your fingers on your throat: you feel the voice in /ð/ but not in /θ/.",
        },
        {
          q: "",
          options: ["^^k^^nee", "^^k^^nife", "^^k^^nock", "^^k^^ind"],
          answer: 3,
          why: "The k in 'kind' is pronounced /k/; before n at the start of knee, knife and knock, the k is silent.",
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
          why: "'Connect' is stressed on the second syllable (con-NECT); the others on the first. HAB-i-tat, SPE-cies and COR-ri-dor all begin with the strong syllable.",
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
      title: "Questions 37–40: Passage completion",
      instruction: "Read the passage and choose the phrase or clause that best fits each numbered gap.",
      passage: {
        title: "Two Wheels for Everyone",
        paras: [
          "Ten years ago, the streets of Eldenburg, a medium-sized city in central Europe, were full of traffic jams, and the air was often polluted. That was when the city council (37) ______. Today, more than 3,000 shared bikes stand at 250 stations across the city.",
          "The system is simple. Users pay a small yearly fee and can take a bike from any station for up to forty-five minutes free of charge; (38) ______. This means that most short journeys cost nothing at all.",
          "The scheme has changed the way people travel. Car traffic in the centre has fallen by about a fifth, and many residents now cycle to work, school and the shops. As a result, (39) ______. Doctors say regular cycling also improves people's fitness and mood.",
          "Of course, there have been problems. In the first year, some bikes were damaged or thrown into the river, and stations in popular areas were often empty. Instead of (40) ______, the city found practical solutions. The council now uses vans to move bikes from full stations to empty ones, and users who damage a bike must pay for the repair. Today, other cities send teams to Eldenburg to learn from its success.",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "deciding to try a bold idea: a public bike-sharing scheme",
            "banned bicycles from the city centre",
            "decided to try a bold idea: a public bike-sharing scheme",
            "gave up trying to reduce the traffic",
          ],
          answer: 2,
          why: "After 'the city council' we need a past simple verb, and the next sentence about 3,000 shared bikes shows the council started a bike scheme.",
        },
        {
          q: "",
          options: [
            "only longer rides are charged by the minute",
            "every ride, however short, costs two euros",
            "so bikes must be booked a week before each ride",
            "although they must pay for every minute they ride",
          ],
          answer: 0,
          why: "'This means that most short journeys cost nothing' follows only if short rides are free and longer ones are paid. The other options contradict 'free of charge' or do not follow from it.",
        },
        {
          q: "",
          options: [
            "the number of cars in the centre has doubled",
            "the shops in the centre have all closed",
            "nobody uses the bikes at weekends",
            "the air in the city centre is noticeably cleaner than before",
          ],
          answer: 3,
          why: "'As a result' needs a result of less car traffic: cleaner air. 'Also' in the next sentence then adds a second benefit.",
        },
        {
          q: "",
          options: [
            "give up the scheme",
            "giving up the scheme",
            "solving these problems",
            "to give up the scheme",
          ],
          answer: 1,
          why: "'Instead of' is followed by an -ing form: instead of giving up. 'Solving these problems' makes no sense because the city did solve them.",
        },
      ],
    },
  ],
  speaking: [],
  writing: {
    prompt: "",
    target: "",
    model: "",
  },
  vnTip: "Ở phần hoàn thành đoạn văn (câu 37–40), hãy đọc kỹ phần ngay trước và ngay sau chỗ trống, chú ý các từ nối như As a result, Instead of, This means: đáp án đúng phải hợp cả về nghĩa, ngữ pháp lẫn từ nối. Loại ngay các đáp án sai ngữ pháp hoặc mâu thuẫn với thông tin trong bài.",
};
