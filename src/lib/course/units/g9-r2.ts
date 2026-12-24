/** Grade 10 Entrance English: Review 2 (Units 7–12). Original material. */
import type { CourseCheck } from "../types";

export const G9_R2: CourseCheck = {
  level: "G9",
  kind: "review",
  code: "G9-R2",
  title: "Review 2: Units 7–12",
  covers: "Units 7–12",
  intro:
    "This review brings together the grammar, vocabulary and exam question types of Units 7–12: travel, traditions, languages, protecting the planet, friendship and volunteering. Read the passage, do the three language exercises, then try the exam section, which has every question type of the paper, in about 25 minutes.",

  reading: {
    title: "Three weeks at Lake Arden",
    paras: [
      "Last July, sixteen-year-old Noah Clarke spent three weeks as a volunteer at the Lake Arden Nature Reserve. He had never travelled without his family before, and he admits that he was nervous on the first day. \"That evening, I wished I had stayed at home,\" he says. \"But by the end of the first week, I didn't want to leave.\"",
      "The volunteers came from eight different countries. Noah shared a tent with Pablo, a boy from Spain whose English was much better than Noah's Spanish. \"He asked me to teach him some English idioms, and I asked him to correct my Spanish,\" Noah explains. \"We got on with each other really well, and we still have video calls every week.\"",
      "The work was harder than Noah had expected. Every morning, the volunteers collected plastic and other rubbish from the lake shore, and in the afternoons they counted birds and planted young trees. \"On one beach, we picked up more than two thousand bottle tops in a single day,\" he says. \"It made me realise how careless people can be.\"",
      "In the evenings, a local guide called Mrs Fraser taught the group about the traditions of the area. The people who live around the lake have built wooden fishing boats in the same way for more than three hundred years. \"The older generation are worried that young people are losing interest,\" Mrs Fraser told them. \"If nobody learns these skills, they will disappear.\"",
      "Noah has already decided to go back to Lake Arden next summer. \"Although the work was tiring, it was the most useful thing I've ever done,\" he says. \"If more teenagers tried volunteering, they would understand how much our planet needs help.\"",
    ],
    tasks: [
      {
        kind: "choice",
        title: "A. Reading comprehension",
        instruction: "Read the passage and choose the best answer to each question.",
        items: [
          {
            q: "What is the passage mainly about?",
            options: [
              "how to build traditional fishing boats",
              "why young people should learn Spanish",
              "a teenager's experience as a volunteer at a nature reserve",
              "the problems of travelling without your family",
            ],
            answer: 2,
            why: "The passage follows Noah's three weeks at the reserve: the people he met, the work and what he learnt. The other options are only small parts of it.",
          },
          {
            q: "The word \"He\" in paragraph 2 refers to ______.",
            options: ["Pablo", "Noah", "Noah's father", "Mrs Fraser"],
            answer: 0,
            why: "Noah is speaking: 'He asked me to teach him some English idioms', so 'he' is Pablo, the boy who shared his tent.",
          },
          {
            q: "Which of the following is NOT mentioned as part of the volunteers' work?",
            options: ["collecting plastic", "counting birds", "planting trees", "feeding injured animals"],
            answer: 3,
            why: "Paragraph 3 mentions collecting plastic, counting birds and planting trees, but not feeding animals.",
          },
          {
            q: "The word \"careless\" in paragraph 3 is closest in meaning to ______.",
            options: ["worried about others", "not thinking about the results of what they do", "very tired after work", "unable to swim"],
            answer: 1,
            why: "People who leave thousands of bottle tops on a beach do not think about the harm they cause: they are careless.",
          },
        ],
      },
      {
        kind: "tfng",
        title: "B. True or false?",
        instruction: "Read the passage again. Are these sentences TRUE or FALSE?",
        items: [
          { q: "Noah felt nervous on his first day at the reserve.", answer: "TRUE" },
          { q: "Pablo spoke English better than Noah spoke Spanish.", answer: "TRUE" },
          { q: "The fishing boats around the lake are a modern invention.", answer: "FALSE" },
          { q: "Noah does not want to volunteer at the reserve again.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "C. Complete the sentences",
        instruction: "Complete the sentences with ONE or TWO words from the passage.",
        items: [
          "The volunteers came from [[eight]] different countries.",
          "In the afternoons, the volunteers counted birds and planted young [[trees]].",
          "On one beach, they picked up more than two thousand [[bottle tops]] in a single day.",
          "Mrs Fraser was a local [[guide]] who taught the group about traditions.",
        ],
      },
    ],
  },

  exercises: [
    {
      kind: "choice",
      title: "1. Conditionals, wishes, comparison and reported speech (Units 7–9)",
      instruction: "Choose the best answer.",
      items: [
        {
          q: "If it ______ tomorrow, we will walk to the waterfall.",
          options: ["won't rain", "doesn't rain", "didn't rain", "not rain"],
          answer: 1,
          why: "In a type 1 conditional, the if-clause uses the present simple, not 'will'.",
        },
        {
          q: "______ you book early, you won't get a cheap ticket.",
          options: ["If", "When", "Unless", "Because"],
          answer: 2,
          why: "'Unless' means 'if … not': if you don't book early, you won't get a cheap ticket.",
        },
        {
          q: "I wish I ______ more time to explore the old town.",
          options: ["had", "have", "will have", "am having"],
          answer: 0,
          why: "A wish about the present uses the past simple: I wish I had.",
        },
        {
          q: "This hotel is ______ than the one we stayed in last year.",
          options: ["comfortabler", "most comfortable", "as comfortable", "more comfortable"],
          answer: 3,
          why: "Adjectives of three or more syllables form the comparative with 'more', and 'than' follows a comparative.",
        },
        {
          q: "My brother doesn't speak French ______ fluently as my sister.",
          options: ["more", "as", "than", "such"],
          answer: 1,
          why: "The pattern is '(not) as + adjective/adverb + as'.",
        },
        {
          q: "The older my grandmother gets, ______ she enjoys telling stories about the past.",
          options: ["the more", "more", "the most", "much"],
          answer: 0,
          why: "'The + comparative …, the + comparative …' shows two things changing together.",
        },
        {
          q: "She said that she ______ the museum the day before.",
          options: ["has visited", "visits", "had visited", "will visit"],
          answer: 2,
          why: "'The day before' shows an earlier past time in reported speech, so the tense moves back to the past perfect.",
        },
        {
          q: "The guide asked us ______ our phones off inside the museum.",
          options: ["turn", "turning", "that we turn", "to turn"],
          answer: 3,
          why: "A reported request uses 'ask someone to do something'.",
        },
      ],
    },
    {
      kind: "gaps",
      title: "2. Word formation and linking words (Units 10–11)",
      instruction: "Complete the sentences. Use the correct form of the word in brackets. If there is no word in brackets, write one word.",
      items: [
        "Plastic bags are very (harm) [[harmful]] to sea animals.",
        "We need to reduce air (pollute) [[pollution]] in big cities.",
        "It is (responsible) [[irresponsible]] to leave rubbish on the beach.",
        "Many rare animals in the forest are now (danger) [[endangered]].",
        "The river was [[too]] dirty for the children to swim in.",
        "It was [[such]] a beautiful day that we decided to walk home.",
        "[[Despite]] the heavy rain, the volunteers kept working.",
        "Jack isn't old [[enough]] to join the climbing club yet.",
      ],
    },
    {
      kind: "open",
      title: "3. Say it another way (Units 7–12)",
      instruction: "Rewrite the sentence so it means the same. Use the word or words in brackets.",
      items: [
        { q: "\"I'm going to the beach tomorrow,\" said Chloe. (said that)", answer: "Chloe said that she was going to the beach the next day." },
        { q: "\"Where do you live?\" Sam asked me. (asked)", answer: "Sam asked me where I lived." },
        { q: "I can't speak Italian, so I can't talk to my cousins in Rome. (If)", answer: "If I could speak Italian, I could talk to my cousins in Rome." },
        { q: "I don't have a camera. (wish)", answer: "I wish I had a camera." },
        { q: "No river in the region is longer than this one. (the longest)", answer: "This is the longest river in the region." },
        { q: "The test was very difficult. Nobody finished it. (so … that)", answer: "The test was so difficult that nobody finished it." },
      ],
    },
    {
      kind: "choice",
      title: "Exam section A: Pronunciation",
      instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
      items: [
        {
          q: "",
          options: ["book^^s^^", "map^^s^^", "song^^s^^", "cake^^s^^"],
          answer: 2,
          why: "The -s in 'songs' is /z/ after the voiced sound /ŋ/. In 'books', 'maps' and 'cakes' it is /s/ after the voiceless sounds /k/ and /p/.",
        },
        {
          q: "",
          options: ["^^ch^^emistry", "^^ch^^ild", "^^ch^^eap", "^^ch^^ange"],
          answer: 0,
          why: "'Ch' in 'chemistry' is /k/. In 'child', 'cheap' and 'change' it is /tʃ/.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section B: Word stress",
      instruction: "Choose the word that has its main stress on a different syllable from the other three.",
      items: [
        {
          q: "",
          options: ["experience", "environment", "community", "information"],
          answer: 3,
          why: "'Information' is stressed on the third syllable (in-for-MA-tion). 'Experience', 'environment' and 'community' are stressed on the second.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section C: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "If I were you, I ______ the earlier train.",
          options: ["will take", "would take", "take", "took"],
          answer: 1,
          why: "'If I were you' is a type 2 conditional used for advice, so the main clause uses 'would + verb'.",
        },
        {
          q: "Ms Harper told us ______ late for the school trip.",
          options: ["don't be", "not be", "not to be", "to not being"],
          answer: 2,
          why: "A reported negative command uses 'tell someone not to do something'.",
        },
        {
          q: "You've made a lot of new friends this summer, ______?",
          options: ["haven't you", "didn't you", "have you", "don't you"],
          answer: 0,
          why: "A positive statement with 'have' (you've made) takes a negative tag with the same auxiliary: haven't you?",
        },
        {
          q: "Emma: \"Would you mind lending me your dictionary for a minute?\" – Jack: \"______\"",
          options: [
            "Yes, I'd love to.",
            "No, thanks. I've already got one.",
            "That's very kind of you.",
            "Not at all. Here you are.",
          ],
          answer: 3,
          why: "'Would you mind …?' means 'Is it a problem for you?', so 'Not at all' agrees to help. The other replies answer an invitation, an offer or a kind act.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section D: Signs and notices",
      instruction: "Look at the sign or notice. Choose the answer that best explains what it says.",
      items: [
        {
          q: "CAMPSITE: FIRES ONLY IN THE BARBECUE AREA",
          options: [
            "You must not have a barbecue at the campsite.",
            "You can light a fire only in the place marked for barbecues.",
            "The barbecue area is closed because of the danger of fire.",
            "You must bring your own barbecue to the campsite.",
          ],
          answer: 1,
          why: "'Fires only in the barbecue area' means fires are allowed there and nowhere else.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section E: Sentences from cues",
      instruction: "Choose the sentence that is correctly made from the cues given.",
      items: [
        {
          q: "Although / it / rain / heavily / volunteers / continue / clean / beach.",
          options: [
            "Although it rained heavily, but the volunteers continued cleaning the beach.",
            "Although it rained heavy, the volunteers continued cleaning the beach.",
            "Although it rained heavily, the volunteers continued cleaning the beach.",
            "Despite it rained heavily, the volunteers continued cleaning the beach.",
          ],
          answer: 2,
          why: "'Although' is followed by a clause and is not used with 'but'. We need the adverb 'heavily' after the verb, and 'despite' cannot be followed by a clause.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section F: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "\"I will help you with the posters,\" Leo said to me.",
          options: [
            "Leo said that he would help me with the posters.",
            "Leo said that I would help him with the posters.",
            "Leo asked me to help him with the posters.",
            "Leo said me that he would help me with the posters.",
          ],
          answer: 0,
          why: "In reported speech 'will' becomes 'would', 'I' becomes 'he' and 'you' becomes 'me'. We say 'said that' or 'told me that', not 'said me'.",
        },
        {
          q: "Mount Arden is not as high as Mount Selby.",
          options: [
            "Mount Arden is higher than Mount Selby.",
            "Mount Selby is not as high as Mount Arden.",
            "Mount Arden is the highest mountain in the area.",
            "Mount Selby is higher than Mount Arden.",
          ],
          answer: 3,
          why: "If Mount Arden is not as high as Mount Selby, then Mount Selby is higher.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section G: Paragraph completion",
      instruction: "Read the paragraph and choose the sentence that best fills the gap.",
      passage: {
        paras: [
          "Learning a new language takes time, and many learners give up when they stop seeing progress. ______ For example, you can change the language on your phone, listen to songs or watch cartoons with subtitles. Small habits like these help new words stay in your memory.",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "Most people learn a new language in only a few weeks.",
            "One useful idea is to make the language part of your everyday life.",
            "That is why you should never use your phone for learning.",
            "Learning grammar rules by heart is the only way to improve.",
          ],
          answer: 1,
          why: "The examples that follow (your phone, songs, cartoons) are ways to use the language every day, so the gap introduces that idea.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section H: Sentence order",
      instruction: "Choose the best order of the sentences a–c to complete the paragraph.",
      passage: {
        paras: [
          "In the village of Ashwell, the Lantern Festival has been held every autumn for more than two hundred years.",
          "a. Then, as soon as it gets dark, everyone walks down to the river to float their lanterns on the water.",
          "b. Many people believe that as the lanterns float away, they carry the family's hopes for the coming year.",
          "c. During the week before the festival, families make paper lanterns in different shapes and colours.",
        ],
      },
      items: [
        {
          q: "Choose the best order of the sentences a–c.",
          options: ["c – a – b", "b – a – c", "a – c – b", "c – b – a"],
          answer: 0,
          why: "First the families make lanterns (c), 'then' they float them on the river (a), and b explains what people believe as the lanterns float away.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section I: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "Young people against plastic",
        paras: [
          "Every year, millions of tonnes of plastic end up in the ocean, where it causes serious harm (36) ______ sea birds and turtles. Many of these animals are now (37) ______ because they mistake plastic for food. The good news is that more and more young people are taking (38) ______ to solve this problem, from organising beach clean-ups to persuading local shops to stop using plastic bags.",
        ],
      },
      items: [
        {
          q: "",
          options: ["for", "with", "on", "to"],
          answer: 3,
          why: "The collocation is 'cause harm to' someone or something.",
        },
        {
          q: "",
          options: ["danger", "dangerous", "endangered", "dangerously"],
          answer: 2,
          why: "An adjective is needed after 'are', and the meaning is 'in danger of disappearing': endangered. 'Dangerous' means able to hurt others.",
        },
        {
          q: "",
          options: ["place", "action", "part", "notice"],
          answer: 1,
          why: "'Take action to do something' means do something to solve a problem. 'Take part' is followed by 'in', and 'take place' means happen.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section J: Notice completion",
      instruction: "Read the notice and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "VOLUNTEERS NEEDED AT RIVERSIDE ANIMAL SHELTER",
        paras: [
          "Do you love animals? This is a great chance to (39) ______ a difference in your community! We are looking for young people who can give two hours a week to walk dogs and clean cages. No experience is needed. To sign (40) ______, visit our reception desk any weekday after 3 p.m.",
        ],
      },
      items: [
        {
          q: "",
          options: ["make", "do", "take", "have"],
          answer: 0,
          why: "The collocation is 'make a difference' (have a good effect).",
        },
        {
          q: "",
          options: ["off", "over", "up", "down"],
          answer: 2,
          why: "'Sign up' means put your name down to join an activity.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section K: Sentence insertion",
      instruction: "Read the passage and choose the sentence or phrase that best fits each numbered gap.",
      passage: {
        title: "My exchange trip",
        paras: [
          "Last spring, I spent two weeks with a host family in Edinburgh as part of a school exchange. Before I left, I was worried that I would not understand anyone. (41) ______. Luckily, my host sister, Amy, spoke slowly and explained any words that I didn't know. By the end of my stay, we had become close friends, (42) ______.",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "In fact, I understood every word from the very first day",
            "I had visited Edinburgh many times before",
            "My host family did not speak any English at all",
            "On my first evening, everyone at dinner spoke so fast that I could only catch a few words",
          ],
          answer: 3,
          why: "The gap shows that the writer's worry came true, and 'Luckily' then introduces the solution: Amy spoke slowly. The other sentences contradict the paragraph.",
        },
        {
          q: "",
          options: [
            "but we never spoke to each other again",
            "and we still send each other messages almost every day",
            "so I decided never to travel abroad again",
            "which is why I felt lonely for the whole trip",
          ],
          answer: 1,
          why: "'And' adds a result that fits 'close friends': they still keep in touch. The other endings contradict a happy friendship.",
        },
      ],
    },
  ],

  speaking: [
    "If you could visit any natural wonder in the world, where would you go? Why?",
    "Which tradition in your family would you like to keep alive? Why?",
    "What is the best way to learn new English words, in your opinion?",
    "What can students do to protect the environment at school?",
    "Talk for one minute about a time you helped other people or volunteered: what you did, who you did it with and how you felt.",
  ],

  writing: {
    prompt:
      "Your school is planning a weekend volunteering project for Year 9 students. Write a paragraph for the school website. Suggest one project (for example, cleaning a beach, helping at an animal shelter or teaching younger children), explain what students would do and say why it is a good idea.",
    target: "100–130 words",
    model:
      "I suggest that Year 9 students spend a Saturday cleaning the beach at Lake Arden. Last summer, volunteers there picked up so much plastic that they needed a lorry to take it away. If we organised a clean-up, we would protect the birds and fish that live by the lake. Students could work in small teams: some would collect rubbish, others would sort it for recycling, and one team could count what we find and write a report for the school newsletter. Although the work is tiring, it is a great chance to make a difference and to make new friends. It would also teach us that small actions matter. Why don't we start next month, before the weather gets cold?",
  },

  vnTip:
    "Ôn Unit 7–12: câu điều kiện loại 1 không dùng will sau if; câu ước ở hiện tại lùi về quá khứ (wish + V2/were). Câu tường thuật nhớ lùi thì và đổi đại từ, trạng từ (tomorrow → the next day). Although + mệnh đề, despite + danh từ/V-ing, và không dùng although cùng but trong một câu.",
};
