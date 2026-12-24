/** B1 Unit 11, "Arts and entertainment". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B1_11: CourseUnit = {
  level: "B1",
  no: 11,
  code: "B1-11",
  title: "Arts and entertainment",
  theme: "Culture",
  topic: "culture",
  ielts: "B1 Preliminary Reading Part 3 and Listening Parts 3–4; Speaking: interview and a photograph; Writing: a Part 1 email and a Part 2 article",
  goals: [
    "read a review of a show and find the writer's opinions",
    "use the present perfect continuous for activities that started in the past and continue now",
    "understand a podcast interview with a young musician",
    "use the right intonation when you say a list",
    "give reasons and examples in longer answers (B1 Preliminary Speaking Part 4)",
    "write a B1 Preliminary email accepting an invitation and an article about a show you enjoyed",
  ],

  warmup: {
    intro: "Work with a partner. Think about films, music and art in your life.",
    questions: [
      "What was the last film you watched? Did you enjoy it?",
      "Have you ever been to a concert, a play or an art exhibition?",
      "Which is more popular with your friends: films, music or games? Why?",
    ],
  },

  reading: {
    title: "Review: Lanterns on the Water",
    lead: "A young theatre group is mixing wooden puppets with modern dance, and the whole city wants a ticket. Our reviewer went to see why.",
    paras: [
      "For the last three weeks, people in London have been talking about one show: Lanterns on the Water, a new performance by the young theatre group Silver Moon. Tickets for every evening have sold out, and the group has been adding extra afternoon shows because so many people want to see it. Last Saturday, I finally got a seat to find out what all the excitement was about.",
      "The story is simple but moving. Mia, a girl from a fishing village, wants to be a painter, but her father needs her to help with his lantern business. When a storm destroys the family's workshop, Mia uses her paintings to bring the village together. The show lasts ninety minutes without a break, and it never feels too long.",
      "What makes Lanterns on the Water special is the way it mixes old and new. The first half uses traditional wooden puppets on a real pool of water at the front of the stage. Then, slowly, the puppets are replaced by dancers, and the music changes from traditional instruments to electronic sounds. It sounds strange, but it works beautifully. The storm scene, with lights, rain and drums, is absolutely stunning.",
      "The performers are excellent. Poppy, who plays Mia, is only nineteen, and she has been dancing since she was six. Her performance is powerful and natural, and in the final scene, several people around me were in tears. The puppet players, who stand in the water for the whole first half, also deserve a lot of praise.",
      "However, the show is not perfect. The middle part is a little slow, and the dialogue is sometimes hard to hear over the music. Also, the seats at the back of the theatre are uncomfortable, and from there you cannot see the water very well, so try to book a seat near the front.",
      "Overall, this is one of the most original shows I have seen in years. I have been reviewing theatre for over a decade, and I rarely see a young audience so excited. If you have been looking for a way to introduce teenagers to traditional arts, this is it. Lanterns on the Water is on until the end of June at the Riverside Arts Centre, where you can also visit a small exhibition of the puppets. Rating: four stars out of five.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "B1 Preliminary Reading Part 3: Multiple choice",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "What does the writer say about the show's popularity?", options: ["Only a few people have heard of it.", "Tickets are cheap, so it is popular with students.", "It is so popular that the group has added more shows.", "It is only popular with older people."], answer: 2 },
          { q: "What is the story of the show about?", options: ["a girl who uses her paintings to help her village", "a father who wants to become a painter", "a group of fishermen lost in a storm", "a dancer who moves to London"], answer: 0 },
          { q: "What is special about the show?", options: ["It mixes traditional and modern arts.", "It has no music.", "It is performed outside.", "It lasts for three hours."], answer: 0 },
          { q: "What does the writer think could be better?", options: ["the actress who plays Mia", "the storm scene", "the middle part and the dialogue", "the puppets"], answer: 2 },
          { q: "What advice does the writer give?", options: ["Go to an afternoon show.", "Book a seat near the front.", "Read the story before you go.", "Take young children."], answer: 1 },
        ],
      },
      {
        kind: "tfng",
        title: "Reading skills: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the text? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "The writer saw the show on a Saturday.", answer: "TRUE" },
          { q: "There is a break in the middle of the show.", answer: "FALSE" },
          { q: "The wooden puppets are used in the second half of the show.", answer: "FALSE" },
          { q: "The actor who plays Mia has won a prize.", answer: "NOT GIVEN" },
          { q: "The writer thinks the middle of the show is a little slow.", answer: "TRUE" },
          { q: "The show will move to Glasgow after June.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "headings",
        title: "Reading skills: Matching headings",
        instruction: "Choose the correct heading for paragraphs B, C and E from the list of headings. There are more headings than paragraphs.",
        headings: [
          "A short history of wooden puppets",
          "A story of art and family",
          "Problems with buying tickets",
          "Some weak points",
          "Old meets new",
          "An interview with the director",
        ],
        items: [
          { para: "Paragraph B", answer: 1 },
          { para: "Paragraph C", answer: 4 },
          { para: "Paragraph E", answer: 3 },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer.",
        items: [
          "Tickets for every evening of the show have [[sold out]].",
          "Mia comes from a [[fishing village]].",
          "The show lasts [[ninety minutes|90 minutes]] without a break.",
          "In the first half, the puppets perform on a real [[pool]] of water.",
          "The writer gives the show [[four stars|4 stars]] out of five.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["performance", "noun", "the way a person acts, dances or plays in a show; also a show", "Her performance in the school play was wonderful."],
      ["sold out", "adj phrase", "with no tickets left to buy", "Sorry, tonight's concert is sold out."],
      ["moving", "adj", "making you feel strong emotions, often sadness", "It's a moving story about a boy and his grandfather."],
      ["stunning", "adj", "extremely beautiful or impressive", "The view from the top of the mountain was stunning."],
      ["original", "adj", "new and different, not like anything before", "The band has a very original sound."],
      ["scene", "noun", "one part of a film or play that happens in one place", "My favourite scene is the one in the market."],
      ["instrument", "noun", "a thing you play to make music, like a guitar or a piano", "Can you play a musical instrument?"],
      ["audience", "noun", "the people who watch or listen to a show", "The audience clapped for five minutes."],
      ["dialogue", "noun", "the words that the people in a film or play say", "The film has very little dialogue, but the pictures tell the story."],
      ["deserve", "verb", "should get something because of what you have done", "You worked so hard. You deserve a holiday."],
      ["rarely", "adv", "not often", "I rarely go to the cinema; maybe twice a year."],
      ["exhibition", "noun", "a show of art or other things in a gallery or museum", "There's a photo exhibition at the museum this month."],
    ],
    vn: "\"moving\" ở đây nghĩa là \"cảm động\", không phải \"di chuyển\". \"audience\" là cả nhóm khán giả của một buổi diễn: nói \"a big audience\", không nói \"many audiences\" khi nói về một buổi diễn.",
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "The concert was [[sold out]], so we watched it online.",
          "The ending of the film was so [[moving]] that I cried.",
          "There was a big [[audience]] at the opening night.",
          "I [[rarely]] go to the theatre, maybe once or twice a year.",
          "The guitar is my favourite musical [[instrument]].",
          "She practised every day for a year. She [[deserves]] to win the prize.",
        ],
      },
    ],
  },

  grammar: {
    title: "Present perfect continuous",
    notice: "Find these sentences in the text. When did each activity start? Is it still happening now? People in London have been talking about one show. / She has been dancing since she was six. / I have been reviewing theatre for over a decade.",
    rules: [
      ["have / has + been + -ing", "people in London have been talking about one show", "An activity that started in the past and is still happening now (or has only just stopped)."],
      ["+ for / since", "she has been dancing since she was six", "for + a length of time (for three weeks); since + a starting point (since 2022, since she was six)."],
      ["How long…? + present perfect continuous", "How long have you been playing the bagpipes?", "Use it to ask about the length of an activity up to now."],
      ["Continuous (how long) or simple (how many / finished)?", "I have been reviewing theatre for over a decade.", "Continuous: the activity and how long. Simple: the result, the number, or an experience: I have seen three shows this month."],
      ["State verbs: no continuous form", "I've known her for years. (NOT I've been knowing)", "know, like, love, want, believe and own usually take the present perfect simple."],
    ],
    signals: {
      head: ["Present perfect continuous (activity, how long)", "Present perfect simple (result, how many)"],
      rows: [
        ["I've been painting all morning.", "I've painted three pictures."],
        ["She's been learning the piano for two years.", "She's learned five songs."],
        ["They've been rehearsing since May.", "They've finished the show."],
      ],
    },
    vn: "Tiếng Việt chỉ nói \"Tôi học tiếng Anh được 3 năm rồi\", nên người học hay viết \"I learn English for 3 years\". Với hành động bắt đầu trong quá khứ và vẫn đang tiếp tục, dùng: \"I have been learning English for three years.\"",
    trap: [
      { wrong: "I am learning the guitar for two years.", right: "I have been learning the guitar for two years.", why: "With for or since about a period up to now, use the present perfect continuous, not the present continuous." },
      { wrong: "She has been knowing the director since 2019.", right: "She has known the director since 2019.", why: "know is a state verb, so use the present perfect simple." },
      { wrong: "How long are you waiting for the bus?", right: "How long have you been waiting for the bus?", why: "\"How long…?\" about an activity up to now takes the present perfect continuous." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "Your hands are covered in paint! What ___?", options: ["have you done", "have you been doing"], answer: 1 },
          { q: "I ___ three films this week.", options: ["have been watching", "have watched"], answer: 1 },
          { q: "She ___ the violin since she was eight.", options: ["has been playing", "is playing"], answer: 0 },
          { q: "How long ___ him?", options: ["have you been knowing", "have you known"], answer: 1 },
          { q: "We ___ for tickets for two hours, and the queue still hasn't moved!", options: ["have been waiting", "waited"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Write the present perfect continuous",
        instruction: "Write the verb in brackets in the present perfect continuous.",
        items: [
          "They (rehearse) [[have been rehearsing|'ve been rehearsing]] for the concert all week.",
          "My sister (paint) [[has been painting|'s been painting]] since nine o'clock this morning.",
          "How long (you / learn) [[have you been learning]] the piano?",
          "It (rain) [[has been raining|'s been raining]] all day, so the outdoor show is cancelled.",
          "I (not / sleep) [[haven't been sleeping|have not been sleeping]] well because of the noise from the street.",
        ],
      },
      {
        kind: "gaps",
        title: "C. Simple or continuous?",
        instruction: "Write the verb in brackets in the present perfect simple or the present perfect continuous.",
        items: [
          "I (read) [[have read|'ve read]] two of her books, and I loved them both.",
          "He (write) [[has been writing|'s been writing]] songs since he was a teenager.",
          "We (see) [[have seen|'ve seen]] this film four times!",
          "She (work) [[has been working|'s been working]] on the same painting for six months, and it still isn't finished.",
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "I am playing in this band since 2022.", answer: "I have been playing in this band since 2022." },
          { q: "How long have you been owning this guitar?", answer: "How long have you owned this guitar? (or: How long have you had this guitar?)" },
          { q: "They have been watch TV all evening.", answer: "They have been watching TV all evening." },
        ],
      },
    ],
  },

  listening: {
    title: "Culture Corner: old music, new sound",
    context: "You will hear part of a podcast about the arts. The presenter interviews Kai, a young musician who plays the bagpipes, a traditional Scottish instrument, in a pop band.",
    speakers: {
      Presenter: "female, British, podcast host, friendly and curious",
      "Kai": "male, musician in his twenties, relaxed",
    },
    script: [
      ["Presenter", "Hello and welcome to Culture Corner. My guest today plays the bagpipes, a Scottish instrument that's hundreds of years old, in a band called Blue Thistle. Kai, welcome."],
      ["Kai", "Thanks. It's great to be here."],
      ["Presenter", "So, how long have you been playing the bagpipes?"],
      ["Kai", "For about twelve years now. My grandfather taught me when I was nine. At first, I hated practising, to be honest. All my friends were learning the guitar, and I wanted to be like them."],
      ["Presenter", "What changed?"],
      ["Kai", "When I was fifteen, I heard a recording of my grandfather playing a pop song on it, just for fun. It sounded amazing, really modern. That's when I realised the instrument could do much more than traditional music."],
      ["Presenter", "And now you've got a band."],
      ["Kai", "Yes, there are four of us: drums, keyboard, a singer and me. We've been playing together since 2022. We mix folk songs with electronic beats."],
      ["Presenter", "Your videos have been getting a lot of attention online."],
      ["Kai", "Yeah, it's been crazy. One video has had over two million views. We didn't expect that at all."],
      ["Presenter", "What are you working on at the moment?"],
      ["Kai", "We've been recording our first album for the last six months. It's taking a long time because we're doing everything ourselves, in a small studio in Hackney."],
      ["Presenter", "When will it come out?"],
      ["Kai", "Hopefully in September. And we're planning a concert in October."],
      ["Presenter", "Some people say young Scottish people aren't interested in traditional music. Do you agree?"],
      ["Kai", "Not really. I think they just haven't heard it in the right way. When we play in schools, the students are always surprised. They film us on their phones, they ask lots of questions, and some of them want to try the instrument afterwards."],
      ["Presenter", "What advice would you give to a young musician?"],
      ["Kai", "Practise every day, even for ten minutes. And listen to everything: rock, jazz, folk, classical. You never know where your next idea will come from."],
      ["Presenter", "Kai, thank you so much."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "B1 Preliminary Listening Part 4: Multiple choice",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "Why didn't Kai like the bagpipes at first?", options: ["It was too difficult to play.", "He wanted to play the guitar like his friends.", "His grandfather was a strict teacher."], answer: 1 },
          { q: "What made Kai change his mind?", options: ["hearing his grandfather play a pop song", "a concert at his school", "a video he saw online"], answer: 0 },
          { q: "How does the band make its music?", options: ["It plays only traditional songs.", "It mixes folk songs with electronic beats.", "It plays rock music without bagpipes."], answer: 1 },
          { q: "Why is the album taking a long time?", options: ["The band is doing everything itself.", "The studio is too small.", "The band is touring at the same time."], answer: 0 },
          { q: "What does Kai say about young people and traditional music?", options: ["They are not interested in it.", "They prefer to listen to it at home.", "They often enjoy it when they hear it in a new way."], answer: 2 },
          { q: "What is Kai's advice for young musicians?", options: ["Only listen to one kind of music.", "Practise a little every day.", "Join a band as soon as possible."], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B1 Preliminary Listening Part 3: Gap fill",
        instruction: "For each question, write the correct answer in the gap. Write one or two words or a number or a date or a time.",
        items: [
          "Started learning the bagpipes at the age of [[9|nine]]",
          "Number of people in the band: [[4|four]]",
          "Band has been playing together since [[2022]]",
          "Most popular video: over two [[million]] views",
          "Album recorded in a small [[studio]] in Hackney",
          "Album should come out in [[September]]",
        ],
      },
    ],
  },

  pron: {
    title: "Intonation in lists",
    explain: [
      "When we say a list, the voice usually goes up ↗ on each item and down ↘ on the last one. The fall tells the listener that the list is finished: drums ↗, keyboard ↗, a singer ↗ and me ↘.",
      "If your voice goes up on the last item too, the list sounds unfinished, as if you have more to say. In Speaking Part 3, a clear fall at the end of a list of examples makes you sound confident.",
    ],
    drill: [
      "We need drums ↗, a keyboard ↗ and a singer ↘.",
      "I listen to rock ↗, jazz ↗, folk ↗ and classical music ↘.",
      "The show has puppets ↗, dancers ↗ and live music ↘.",
      "You can see paintings ↗, photos ↗ and old maps ↘.",
      "It was long ↗, slow ↗ and a bit boring ↘.",
      "Films ↗, concerts ↗, exhibitions ↗: I love them all ↘.",
    ],
    vn: "Tiếng Việt dùng thanh điệu cho từng chữ, nên người Việt hay đọc danh sách với giọng đều đều. Hãy luyện lên giọng ở mỗi mục và xuống giọng rõ ở mục cuối, nhất là sau \"and\".",
    practice: [
      {
        kind: "choice",
        title: "Up or down?",
        instruction: "Say each list aloud. Choose the correct intonation for the items in the list (↗ = voice goes up, ↘ = voice goes down).",
        items: [
          { q: "We visited York, Bath and Brighton.", options: ["↗ ↗ ↘", "↘ ↘ ↗", "↗ ↗ ↗"], answer: 0 },
          { q: "She plays the piano, the guitar and the violin.", options: ["↘ ↘ ↘", "↗ ↘ ↗", "↗ ↗ ↘"], answer: 2 },
          { q: "The film was funny, clever and very moving.", options: ["↗ ↘ ↘", "↗ ↗ ↘", "↘ ↗ ↗"], answer: 1 },
          { q: "I need a ticket, a map and a pen.", options: ["↗ ↗ ↘", "↗ ↗ ↗", "↘ ↗ ↘"], answer: 0 },
          { q: "The museum has paintings, photos, old maps and clothes.", options: ["↗ ↗ ↗ ↗", "↘ ↘ ↘ ↗", "↗ ↗ ↗ ↘"], answer: 2 },
          { q: "He sings and dances.", options: ["↗ ↘", "↘ ↗", "↗ ↗"], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    exam: "B1 Preliminary",
    part1: [
      "What's your name? Where do you live?",
      "What kind of music do you like?",
      "How often do you go to the cinema?",
      "Did you learn to play an instrument when you were a child?",
      "Do you prefer watching films at home or at the cinema? Why?",
    ],
    pictures: [
      "A young woman is playing the violin in the street. A small crowd is watching her, and a little boy is putting a coin into her open violin case.",
      "Some teenagers are painting a large picture on a wall at their school. They are wearing old clothes covered in paint, and they look very happy.",
    ],
    longTurn: {
      task: "Now, I'd like each of you to talk on your own about something. I'm going to give each of you a photograph and I'd like you to talk about it.",
      question: "Tell us what you can see in your photograph.",
      partner: "",
    },
    collab: {
      task: "A town wants more young people to enjoy the arts. Here are some ideas.",
      question: "Talk together about how popular each idea would be with young people.",
      prompts: ["free concerts in the park", "cheap theatre tickets for students", "a street art festival", "dance classes", "a film club"],
      decide: "Which idea would be the most popular?",
    },
    model: {
      band: "B1 Preliminary: a strong answer (Grade A)",
      text: "In my photograph, there's a young woman who's playing the violin in the street. She's standing in front of some shops, and she looks very relaxed, as if she's done this many times.\n\nA small crowd is watching her. On the left, a little boy is putting a coin into her violin case, and his mum is smiling. I think the people are enjoying the music, because nobody is looking at their phones.\n\nI really like street musicians. In my town, there's a man who plays the guitar outside the station every Saturday.",
    },
    part4: [
      "Why do you think many young people prefer watching films at home to going to the cinema?",
      "Should schools spend more time teaching music and art? Why or why not?",
      "How can traditional arts stay popular with young people?",
      "Is it important for a town to have a theatre or a concert hall? Why?",
    ],
    phrases: ["There's a … who's …", "She looks …, as if …", "On the left, …", "I think … because …", "I really like …", "In my town, there's …"],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · B1 Preliminary Part 1 (email)",
        task: 2,
        prompt: "Read this email from your English-speaking friend Tom and the notes you have made.\n\nFrom: Tom\n\nHi! I've got some exciting news. (1)\n\nI've got two tickets for a concert next Saturday. Would you like to come? (2)\n\nIt's a band that mixes traditional music with pop. (3)\n\nHow should we get there? (4)\n\nTom",
        notes: ["Ask what", "Yes!", "Say what you think", "Suggest …"],
        instruction: "Write your email to Tom using all the notes.",
        target: "Write about 100 words.",
        plan: [
          {
            role: "Opening",
            idea: "Reply to note 1",
            develop: ["Thanks for your email. I've been waiting to hear your news!"],
          },
          {
            role: "Note 2",
            idea: "Accept with enthusiasm",
            develop: ["I'd love to come!"],
          },
          {
            role: "Note 3",
            idea: "Your view of the music, with present perfect continuous",
            develop: ["I've been listening to …"],
          },
          {
            role: "Note 4 and close",
            idea: "Suggest how to travel; sign off",
            develop: ["Why don't we …?", "See you on Saturday!"],
          },
        ],
        model: "Hi Tom,\n\nThanks for your email. I've been waiting to hear your news!\n\nI'd love to come to the concert. Thank you so much for thinking of me.\n\nThat sounds like my kind of music. I've been listening to a lot of folk bands recently, and I love it when they mix old songs with new sounds.\n\nWhy don't we take the bus? It stops right outside the concert hall, and we won't have to look for a parking space. We could have pizza before the show.\n\nSee you on Saturday!\n\nJess",
        trap: "Use the present perfect continuous for something that started in the past and is still going on: I've been listening to folk bands recently.",
      },
      {
        label: "Writing 2 · B1 Preliminary Part 2 (article)",
        task: 2,
        prompt: "You see this announcement in an English-language magazine for teenagers.\n\nArticles wanted!\n\nWhat's the best show, film or concert you've ever seen? Why did you enjoy it so much?\n\nWrite an article answering these questions. The best articles will be published next month.\n\nWrite your article.",
        target: "Write about 100 words.",
        plan: [
          {
            role: "Title",
            idea: "A short title",
            develop: ["The night I'll never forget"],
          },
          {
            role: "What and where",
            idea: "The show, when and who with",
            develop: ["Last summer, I went to …"],
          },
          {
            role: "Why you enjoyed it",
            idea: "Two reasons with examples",
            develop: ["The main reason is that …", "Another reason is …"],
          },
          {
            role: "End",
            idea: "Recommend it",
            develop: ["If you ever get the chance, …"],
          },
        ],
        model: "The night I'll never forget\n\nThe best show I've ever seen was a puppet show on water called Lanterns on the Water. I saw it last summer with my best friend at an arts centre in London.\n\nThe main reason I loved it is that it was completely different from anything I'd seen before. Wooden puppets moved on a real pool of water, and then dancers took their place. Another reason is the music. It started with traditional instruments and slowly changed to electronic sounds, and the storm scene gave me goosebumps.\n\nIf you ever get the chance to see it, don't miss it. You'll be talking about it for weeks!",
      },
    ],
  },

  study: {
    grammar: [
      ["have / has been + -ing", "people in London have been talking about one show", "an activity that started in the past and continues now"],
      ["+ since + a starting point", "she has been dancing since she was six", "since + the time the activity started"],
      ["How long…? + present perfect continuous", "how long have you been playing the bagpipes?", "ask about the length of an activity up to now"],
      ["present perfect simple for experience", "one of the most original shows I have seen in years", "the result or experience, not the activity"],
    ],
    vocab: [
      ["sold out", "with no tickets left"],
      ["moving", "making you feel strong emotions"],
      ["stunning", "extremely beautiful or impressive"],
      ["audience", "the people who watch a show"],
      ["deserve", "should get something because of what you did"],
      ["rarely", "not often"],
    ],
    phrases: ["a new performance", "tickets have sold out", "simple but moving", "mixes old and new", "absolutely stunning", "deserve a lot of praise", "book a seat near the front", "four stars out of five"],
    sentences: ["The story is simple but moving.", "It sounds strange, but it works beautifully.", "You never know where your next idea will come from."],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "I [[have|'ve]] been learning the piano for three years.",
        "How long have you [[been]] waiting for the bus?",
        "Tickets for the concert [[sold]] out in one hour.",
        "The scenery in the film was absolutely [[stunning]].",
        "She has been painting [[since]] she was a child.",
        "The [[audience]] stood up and clapped at the end of the show.",
      ],
    },
  ],

  vnTip: "Khi trả lời Speaking Part 3, dùng công thức: ý kiến → lý do (because…) → ví dụ (For example, …). Mỗi tuần, viết một bài nhận xét 5 câu về một bộ phim hoặc bài hát bạn thích, dùng ít nhất 3 tính từ mới.",
};
