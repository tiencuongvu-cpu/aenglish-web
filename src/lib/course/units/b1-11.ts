/** B1 Unit 11, "Arts and entertainment". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B1_11: CourseUnit = {
  level: "B1",
  no: 11,
  code: "B1-11",
  title: "Arts and entertainment",
  theme: "Culture",
  topic: "culture",
  ielts: "Speaking Part 3: giving reasons and examples; reading and writing a review",
  goals: [
    "read a review of a show and find the writer's opinions",
    "use the present perfect continuous for activities that started in the past and continue now",
    "understand a podcast interview with a young musician",
    "use the right intonation when you say a list",
    "give reasons and examples in longer answers (Speaking Part 3)",
    "write a review of a film, show or exhibition, and a short opinion essay",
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
    lead: "A young theatre group is mixing water puppets with modern dance, and the whole city wants a ticket. Our reviewer went to see why.",
    paras: [
      "For the last three weeks, people in Hà Nội have been talking about one show: Lanterns on the Water, a new performance by the young theatre group Bamboo Moon. Tickets for every evening have sold out, and the group has been adding extra afternoon shows because so many people want to see it. Last Saturday, I finally got a seat to find out what all the excitement was about.",
      "The story is simple but moving. Mai, a girl from a fishing village, wants to be a painter, but her father needs her to help with his lantern business. When a storm destroys the family's workshop, Mai uses her paintings to bring the village together. The show lasts ninety minutes without a break, and it never feels too long.",
      "What makes Lanterns on the Water special is the way it mixes old and new. The first half uses traditional water puppets on a real pool of water at the front of the stage. Then, slowly, the puppets are replaced by dancers, and the music changes from traditional instruments to electronic sounds. It sounds strange, but it works beautifully. The storm scene, with lights, rain and drums, is absolutely stunning.",
      "The performers are excellent. Phương Thảo, who plays Mai, is only nineteen, and she has been dancing since she was six. Her performance is powerful and natural, and in the final scene, several people around me were in tears. The puppet players, who stand in the water for the whole first half, also deserve a lot of praise.",
      "However, the show is not perfect. The middle part is a little slow, and the dialogue is sometimes hard to hear over the music. Also, the seats at the back of the theatre are uncomfortable, and from there you cannot see the water very well, so try to book a seat near the front.",
      "Overall, this is one of the most original shows I have seen in years. I have been reviewing theatre for over a decade, and I rarely see a young audience so excited. If you have been looking for a way to introduce teenagers to traditional arts, this is it. Lanterns on the Water is on until the end of June at the Lotus Arts Centre, where you can also visit a small exhibition of the puppets. Rating: four stars out of five.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Check your understanding",
        instruction: "Choose the best answer.",
        items: [
          { q: "What does the writer say about the show's popularity?", options: ["Only a few people have heard of it.", "Tickets are cheap, so it is popular with students.", "It is so popular that the group has added more shows."], answer: 2 },
          { q: "What is special about the show?", options: ["It mixes traditional and modern arts.", "It has no music.", "It is performed outside."], answer: 0 },
          { q: "What advice does the writer give?", options: ["Go to an afternoon show.", "Book a seat near the front.", "Read the story before you go."], answer: 1 },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the text? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "The writer saw the show on a Saturday.", answer: "TRUE" },
          { q: "There is a break in the middle of the show.", answer: "FALSE" },
          { q: "The water puppets are used in the second half of the show.", answer: "FALSE" },
          { q: "The actor who plays Mai has won a prize.", answer: "NOT GIVEN" },
          { q: "The writer thinks the middle of the show is a little slow.", answer: "TRUE" },
          { q: "The show will move to Hồ Chí Minh City after June.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "headings",
        title: "IELTS Reading: Matching headings",
        instruction: "Choose the correct heading for paragraphs B, C and E from the list of headings. There are more headings than paragraphs.",
        headings: [
          "A short history of water puppets",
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
        title: "IELTS Reading: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer.",
        items: [
          "Tickets for every evening of the show have [[sold out]].",
          "Mai comes from a [[fishing village]].",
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
    notice: "Find these sentences in the text. When did each activity start? Is it still happening now? People in Hà Nội have been talking about one show. / She has been dancing since she was six. / I have been reviewing theatre for over a decade.",
    rules: [
      ["have / has + been + -ing", "people in Hà Nội have been talking about one show", "An activity that started in the past and is still happening now (or has only just stopped)."],
      ["+ for / since", "she has been dancing since she was six", "for + a length of time (for three weeks); since + a starting point (since 2022, since she was six)."],
      ["How long…? + present perfect continuous", "How long have you been playing the đàn bầu?", "Use it to ask about the length of an activity up to now."],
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
    context: "You will hear part of a podcast about the arts. The presenter interviews Khôi, a young musician who plays the đàn bầu, a traditional Vietnamese instrument, in a pop band.",
    speakers: {
      Presenter: "female, British, podcast host, friendly and curious",
      "Khôi": "male, Vietnamese accent, musician in his twenties, relaxed",
    },
    script: [
      ["Presenter", "Hello and welcome to Culture Corner. My guest today plays the đàn bầu, a Vietnamese instrument with only one string, in a band called Blue Rice. Khôi, welcome."],
      ["Khôi", "Thanks. It's great to be here."],
      ["Presenter", "So, how long have you been playing the đàn bầu?"],
      ["Khôi", "For about twelve years now. My grandfather taught me when I was nine. At first, I hated practising, to be honest. All my friends were learning the guitar, and I wanted to be like them."],
      ["Presenter", "What changed?"],
      ["Khôi", "When I was fifteen, I heard a recording of my grandfather playing a pop song on it, just for fun. It sounded amazing, really modern. That's when I realised the instrument could do much more than traditional music."],
      ["Presenter", "And now you've got a band."],
      ["Khôi", "Yes, there are four of us: drums, keyboard, a singer and me. We've been playing together since 2022. We mix folk songs with electronic beats."],
      ["Presenter", "Your videos have been getting a lot of attention online."],
      ["Khôi", "Yeah, it's been crazy. One video has had over two million views. We didn't expect that at all."],
      ["Presenter", "What are you working on at the moment?"],
      ["Khôi", "We've been recording our first album for the last six months. It's taking a long time because we're doing everything ourselves, in a small studio in Long Biên."],
      ["Presenter", "When will it come out?"],
      ["Khôi", "Hopefully in September. And we're planning a concert in October."],
      ["Presenter", "Some people say young Vietnamese people aren't interested in traditional music. Do you agree?"],
      ["Khôi", "Not really. I think they just haven't heard it in the right way. When we play in schools, the students are always surprised. They film us on their phones, they ask lots of questions, and some of them want to try the instrument afterwards."],
      ["Presenter", "What advice would you give to a young musician?"],
      ["Khôi", "Practise every day, even for ten minutes. And listen to everything: rock, jazz, folk, classical. You never know where your next idea will come from."],
      ["Presenter", "Khôi, thank you so much."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "Why didn't Khôi like the đàn bầu at first?", options: ["It was too difficult to play.", "He wanted to play the guitar like his friends.", "His grandfather was a strict teacher."], answer: 1 },
          { q: "What made Khôi change his mind?", options: ["hearing his grandfather play a pop song", "a concert at his school", "a video he saw online"], answer: 0 },
          { q: "What does Khôi say about young people and traditional music?", options: ["They are not interested in it.", "They prefer to listen to it at home.", "They often enjoy it when they hear it in a new way."], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Note completion",
        instruction: "Listen again. Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Started learning the đàn bầu at the age of [[9|nine]]",
          "Number of people in the band: [[4|four]]",
          "Band has been playing together since [[2022]]",
          "Most popular video: over two [[million]] views",
          "Album recorded in a small [[studio]] in Long Biên",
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
          { q: "We visited Huế, Hội An and Đà Nẵng.", options: ["↗ ↗ ↘", "↘ ↘ ↗", "↗ ↗ ↗"], answer: 0 },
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
    part1: [
      "What kind of music do you like?",
      "How often do you go to the cinema?",
      "Did you learn to play an instrument when you were a child?",
      "Do you prefer watching films at home or at the cinema? Why?",
    ],
    card: {
      cue: "Describe a film, show or concert that you enjoyed.",
      points: ["what it was and when you saw it", "who you went with", "what happened in it"],
      explain: "and explain why you enjoyed it.",
    },
    notes: ["film: Grandma's Island, last summer", "with two cousins, at the cinema", "city girl, summer on island, old letters", "3 reasons: drawings, music, story", "after: call my grandma every Sunday"],
    model: {
      band: "around Band 6",
      text:
        "I'd like to talk about an animated film called Grandma's Island, which I saw at the cinema last summer. I went with my two cousins, because they kept asking me to take them to the cinema.\n\nThe story is about a girl from the city who spends the summer with her grandmother on a small island. At first, she's bored, because there's no internet. But then she finds a box of old letters, and she learns a lot about her family's history.\n\nI enjoyed it for three reasons. First, the drawings were stunning: the sea, the boats and the little houses looked like paintings. Second, the music was beautiful. And finally, the story was funny, clever and very moving. My cousins laughed a lot, and I cried a little at the end.\n\nAfter the film, we talked about our own grandmother all the way home. Since then, I've been calling her every Sunday, and she really loves it.",
    },
    part3: [
      "Why do you think many young people prefer watching films at home to going to the cinema?",
      "Should schools spend more time teaching music and art? Why or why not?",
      "How can traditional arts stay popular with young people? Give an example.",
    ],
    phrases: [
      "The main reason is that…",
      "Another reason is…",
      "This is because…",
      "For example, … / For instance, …",
      "Take … as an example.",
      "In my experience, …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · Review",
        task: 2,
        prompt:
          "Your school's English website is looking for reviews of films, shows, concerts or exhibitions that students have seen recently. Write a review. In your review, say what it was and where you saw it, describe the best and worst parts, and say who you would recommend it to.",
        target: "120–150 words",
        plan: [
          { role: "Title and intro", idea: "What it was, where and when you saw it", develop: ["Last weekend, I went to…", "has been + -ing for… (background)"] },
          { role: "Best parts", idea: "Two good points with reasons", develop: ["opinion adjectives: stunning, moving, original", "My favourite… is…"] },
          { role: "Weak point", idea: "One problem", develop: ["However, it is not perfect.", "a little…, quite…"] },
          { role: "Recommendation", idea: "Who should go; rating", develop: ["I'd recommend it to anyone who…", "Rating: … stars out of five"] },
        ],
        model:
          "Faces of the Red River: a photo exhibition\n\nLast weekend, I went to Faces of the Red River, a photo exhibition at the Lotus Arts Centre. The photographer, Lê Hà, has been travelling along the river for five years, and the exhibition shows sixty of her best photos.\n\nThe photos are stunning. My favourite shows an old fisherman, his boat and the sunrise behind him. Many of the photos come with short stories from the people in them, which I found really moving.\n\nHowever, the exhibition is not perfect. The rooms are quite small, so it gets crowded at the weekend, and some of the stories are only in Vietnamese.\n\nOverall, I'd recommend it to anyone who loves photography, travel or history. Go on a weekday morning if you can. Rating: four stars out of five.",
        trap: "A review is not just a story. Do not spend all your words telling the plot or describing the place. Give your opinion with reasons, and finish with a clear recommendation.",
      },
      {
        label: "Writing 2 · IELTS Task 2 (short version)",
        task: 2,
        prompt:
          "Some people think that music and art lessons are a waste of time for secondary school students, who should spend more time on subjects like maths and science. To what extent do you agree or disagree?",
        target: "120–150 words at B1 (the real test asks for at least 250 words)",
        plan: [
          { role: "Intro", idea: "Say the topic in your own words; give your opinion", develop: ["I completely disagree with this view."] },
          { role: "Body 1", idea: "Reason 1 + example", develop: ["art and music help students relax", "For example, at my school…"] },
          { role: "Body 2", idea: "Reason 2 + example", develop: ["creativity is important in many jobs", "For instance, engineers and app designers…"] },
          { role: "Conclusion", idea: "Repeat your opinion", develop: ["In conclusion, …", "while still…"] },
        ],
        model:
          "Some people believe that secondary students should not study music and art, because maths and science are more useful. I completely disagree with this view.\n\nThe main reason is that art and music help students to relax. Secondary students study for long hours every day, and many of them feel stressed. For example, at my school, students say that the weekly music lesson is the best part of their week.\n\nAnother reason is that these subjects teach creativity, which is important in many jobs. For instance, engineers and app designers need to think of new ideas, not only use numbers. In addition, some students are very talented in art, and these lessons may lead them to a career.\n\nIn conclusion, music and art lessons are not a waste of time. Schools should keep them, while still giving students a strong base in maths and science.",
        trap: "Every reason needs an example. After a reason, write \"For example,\" or \"For instance,\" and give a real or typical case, not just another general sentence.",
      },
    ],
  },

  study: {
    grammar: [
      ["have / has been + -ing", "people in Hà Nội have been talking about one show", "an activity that started in the past and continues now"],
      ["+ since + a starting point", "she has been dancing since she was six", "since + the time the activity started"],
      ["How long…? + present perfect continuous", "how long have you been playing the đàn bầu?", "ask about the length of an activity up to now"],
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
