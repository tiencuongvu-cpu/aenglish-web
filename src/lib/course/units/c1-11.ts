/** C1 Unit 11, "Truth and trust". Original material, written to the CEFR. All people, stories, studies and figures are invented. */
import type { CourseUnit } from "../types";

export const C1_11: CourseUnit = {
  level: "C1",
  no: 11,
  code: "C1-11",
  title: "Truth and trust",
  theme: "Media",
  topic: "society",
  ielts: "Reading: the writer's purpose and opinion (Yes / No / Not Given and multiple choice)",
  goals: [
    "read an opinion article critically and identify the writer's purpose, attitude and views",
    "report and evaluate sources precisely with verbs such as claim, contend, maintain and concede, and adverbs such as allegedly",
    "follow a tutorial in which students evaluate three sources, and complete IELTS-style tasks",
    "use intonation (fall, fall-rise, rise-fall) to show certainty, doubt and surprise",
    "talk for two minutes about a piece of news that turned out to be untrue",
    "write a Band 8 report on a table and a discuss-both-views essay about misinformation",
  ],

  warmup: {
    intro: "Work in small groups. Think about the news and information you saw on your phone this week.",
    questions: [
      "Where do you get most of your news? How much do you trust it?",
      "Have you ever shared something online and later found out it was wrong? What happened?",
      "What makes a news story believable: the source, the details, the photos or the number of people who share it?",
    ],
  },

  reading: {
    title: "Believe it or not: why the way we report evidence matters",
    lead: "False stories spread quickly, but the bigger problem, this writer argues, may be how ordinary news reports describe evidence, and how readers respond to it.",
    paras: [
      "Last spring, a short video began circulating on Vietnamese social media. In it, a strawberry farmer from Đà Lạt claimed that playing traditional music to his plants had doubled his harvest. Within a week, the clip had reportedly been viewed several million times, and a number of news websites had picked it up, one under the headline \"Music makes fruit grow faster, study finds\". The study that allegedly proved this, it later emerged, was a secondary-school science project involving twelve plants and no comparison group. The farmer himself was later quoted as saying that he had no idea how his remarks had grown into a scientific finding. By the time a correction appeared, the original story had been shared far more widely than the correction ever would be.",
      "It would be easy to treat this as a story about gullible audiences or careless influencers. I would contend, however, that the strawberry story is a fairly typical example of how evidence is reported every day, even by careful journalists. The farmer did not lie, exactly; he sincerely believed his plants were healthier. The problem lay in the chain of reporting, in which a personal impression became a claim, the claim became a finding, and the finding became a fact.",
      "Consider the language involved. Reporters have a rich set of verbs for describing what sources say, and each carries a different degree of confidence. To write that a scientist \"states\" something is neutral. To write that she \"claims\" it introduces a note of doubt, while \"contends\" or \"maintains\" suggests a position held against opposition. \"Allegedly\" and \"reportedly\" signal that the writer is not taking responsibility for the truth of what follows. These distinctions are subtle, and most readers, understandably, do not notice them. As a result, a cautious word in the sixth paragraph has little chance against a confident headline, especially since many people read only the headline before sharing a story.",
      "Then there is the phrase \"experts say\". It is, in my view, one of the most overused expressions in modern journalism. Which experts? How many? Were they asked about this specific question, or about a related one? A story that quotes a named specialist, explains how she reached her conclusion and acknowledges what she does not know is far more useful than one that hides behind an anonymous crowd of authorities. Vagueness of this kind does not merely fail to inform. Over time, it teaches readers that all expert opinions are interchangeable, which makes every one of them easier to dismiss.",
      "It is often claimed that the solution is simply to trust less. A widespread response to misinformation has been to encourage scepticism: question everything, and believe nothing until you have checked it yourself. The instinct is understandable, but in its extreme form it is as unhelpful as blind trust. Nobody has the time or the expertise to verify every claim about medicine, engineering or the economy. Readers who decide that every source is equally unreliable do not become better informed; they simply fall back on whatever they already believed. Cynicism, in other words, is not the opposite of gullibility. It is often its partner.",
      "What, then, should we do instead? I would suggest three habits. The first is to ask where a claim originally came from, rather than who repeated it most recently: a viral post that quotes a news site that quotes another post may have no original source at all. The second is to notice how much uncertainty a report admits. Paradoxically, a source that tells you what it does not know is usually more trustworthy than one that claims to know everything. The third is to give corrections the same attention we give to original stories, something that news organisations could make easier by placing them as prominently as the errors they correct.",
      "Schools have a part to play, too. In several Vietnamese cities, secondary teachers have begun to run short lessons in which students trace a viral story back to its origins. Teachers involved in one such programme report that students enjoy the detective work and that, after a term, they are noticeably more likely to ask \"How do we know?\" before sharing something. I concede that it is not yet clear whether these effects last into adulthood, but the approach seems to me far more promising than lectures about the dangers of the internet.",
      "As for the strawberry farmer, he has reportedly taken his sudden fame in good humour. He still plays music to his plants, he maintains, simply because he enjoys it, and his customers seem to like the story. There is nothing wrong with that. The lesson of the episode is not that the farmer was foolish, or that journalists are dishonest, but that trust is built, and lost, in the small choices of language that most of us barely notice.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "IELTS Reading: The writer's purpose and opinion",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          { q: "Why does the writer describe the strawberry video in paragraph A?", options: ["to criticise the farmer's growing methods", "to show how easily a weak claim can become news", "to argue that videos should be removed from social media"], answer: 1 },
          { q: "What is the main purpose of paragraph C?", options: ["to explain how reporting verbs signal different levels of confidence", "to complain that journalists use too many difficult words", "to teach readers how to write a news report"], answer: 0 },
          { q: "In paragraph E, the writer suggests that extreme scepticism is", options: ["a sensible response to misinformation", "as unhelpful as believing everything", "the best way to become well informed"], answer: 1 },
          { q: "Which best summarises the writer's overall argument?", options: ["Journalists are mainly responsible for false stories.", "Readers should trust nothing they read online.", "Trust depends on careful choices about how evidence is described and read."], answer: 2 },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: Yes / No / Not Given",
        instruction:
          "Do the following statements agree with the views of the writer? Write YES if the statement agrees with the views of the writer, NO if the statement contradicts the views of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.",
        items: [
          { q: "The original story about the farmer reached more people than the correction did.", answer: "YES" },
          { q: "The farmer deliberately tried to mislead the public.", answer: "NO" },
          { q: "Journalists should stop using the word \"allegedly\".", answer: "NOT GIVEN" },
          { q: "Stories that name their experts are more useful than stories that do not.", answer: "YES" },
          { q: "There is clear evidence that school lessons on tracing stories have long-lasting effects.", answer: "NO" },
          { q: "Telling people to doubt everything can make them rely more on their existing beliefs.", answer: "YES" },
          { q: "Fact-checking websites are the most effective way to fight misinformation.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Summary completion",
        instruction: "Complete the summary of the writer's three habits. Choose NO MORE THAN TWO WORDS from the text for each answer.",
        items: [
          "First, find out where a claim originally came from, not who repeated it [[most recently]].",
          "Second, notice how much [[uncertainty]] a report admits.",
          "Third, pay attention to [[corrections]], which news organisations could place as prominently as the original errors.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["circulate", "verb", "move or be passed from person to person", "A rumour about a typhoon circulated in the class group chat."],
      ["viral", "adj", "spreading very quickly online", "Her cooking video went viral overnight."],
      ["emerge", "verb", "become known, often in the pattern it emerged that …", "It later emerged that the photo had been edited."],
      ["gullible", "adj", "too ready to believe what people tell you", "Don't be so gullible: that offer is far too good to be true."],
      ["sincerely", "adv", "honestly, really meaning what you say or believe", "He sincerely believed that he was helping."],
      ["anonymous", "adj", "with a name that is not known or not given", "The report was based on an anonymous survey of 500 teachers."],
      ["interchangeable", "adj", "able to replace each other with no difference", "In this sentence, big and large are interchangeable."],
      ["dismiss", "verb", "decide that something is not worth thinking about", "She dismissed the idea as completely unrealistic."],
      ["misinformation", "noun", "false information, often spread by people who think it is true", "During the storm, misinformation spread faster than the official warnings."],
      ["scepticism", "noun", "an attitude of doubting whether something is true", "Doctors greeted the new diet with scepticism."],
      ["verify", "verb", "check that something is true", "A good journalist verifies a story before publishing it."],
      ["paradoxically", "adv", "in a way that is surprising because it seems the opposite of what you expect", "Paradoxically, the busiest people often reply to emails the fastest."],
      ["prominently", "adv", "in a place where it is easily seen", "The opening hours were displayed prominently on the door."],
      ["trace", "verb", "find the origin of something by following it back", "We traced our family history back to a village in Nam Định."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word from the list above. Change the form if you need to.",
        items: [
          "Before you share a story, take a minute to [[verify]] it on an official website.",
          "It later [[emerged]] that the photo had been taken in a different country.",
          "The video went [[viral]] and was shared by thousands of people in a single day.",
          "Only a very [[gullible]] person would believe that a drink can cure every illness.",
          "The correction was printed [[prominently]] on the front page.",
          "The scientists' warning was [[dismissed]] as exaggeration, but they turned out to be right.",
        ],
      },
    ],
  },

  grammar: {
    title: "Reporting and evaluating sources",
    notice:
      "Writers do not only report what a source says; they show how far they believe it. Find these words in the article: claimed (paragraph A), allegedly (A), contend (B), it is often claimed (E), concede (G), maintains (H). Which ones show doubt? Which one shows that the writer admits a weakness in their own argument?",
    rules: [
      ["claim / allege + that-clause", "a strawberry farmer from Đà Lạt claimed that playing traditional music to his plants had doubled his harvest", "Reports an idea but suggests the writer does not take responsibility for it; claim often signals doubt. Neutral alternatives: state, report, explain."],
      ["contend / maintain / insist + that", "I would contend, however, that the strawberry story is a fairly typical example", "A firm position, often held against opposition. I would contend is a polite, academic way to give your own view."],
      ["concede / acknowledge + that", "I concede that it is not yet clear whether these effects last into adulthood", "Admits a weakness or limitation, usually before a but-clause that defends the main argument."],
      ["allegedly / reportedly + verb", "The study that allegedly proved this", "The writer passes on a report without confirming it. allegedly is used especially for claims of wrongdoing or proof."],
      ["passive reporting: It is claimed that … / X is said to …", "It is often claimed that the solution is simply to trust less.", "Reports a common view without naming who holds it. With to: The video is said to have been filmed in 2023."],
    ],
    signals: {
      head: ["Stance", "Verbs and adverbs"],
      rows: [
        ["neutral", "state, report, note, explain, describe, according to"],
        ["doubtful", "claim, allege, allegedly, reportedly, supposedly"],
        ["firm position", "contend, maintain, insist, assert, argue"],
        ["admitting a weakness", "concede, acknowledge, admit, accept"],
      ],
    },
    trap: [
      { wrong: "According to the article said that sugar is addictive.", right: "According to the article, sugar is addictive. / The article said that sugar is addictive.", why: "According to already means 'the article says'. Do not add another reporting verb." },
      { wrong: "She suggested me to check the source.", right: "She suggested that I (should) check the source. / She suggested checking the source.", why: "suggest is not followed by object + to-infinitive." },
      { wrong: "He denied to share the video.", right: "He denied sharing the video.", why: "deny is followed by an -ing form (or a that-clause), never by to + verb." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the verb that fits the stance",
        instruction: "Choose the best answer.",
        items: [
          { q: "The company ___ that its drink improves memory, but it has published no evidence.", options: ["states", "claims", "acknowledges"], answer: 1 },
          { q: "The researcher ___ that her sample was small, which is why she calls her results 'early'.", options: ["acknowledges", "insists", "alleges"], answer: 0 },
          { q: "Despite strong criticism, the author ___ that her figures are correct.", options: ["concedes", "admits", "maintains"], answer: 2 },
          { q: "The singer ___ copied the melody from an older song, but nothing has been proven.", options: ["allegedly", "undoubtedly", "clearly"], answer: 0 },
          { q: "___ the survey, most teenagers now get their news from video platforms.", options: ["As claimed", "According to", "Reportedly by"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Rewrite the report",
        instruction: "Complete the second sentence so that it means the same as the first. Use the word in brackets if one is given.",
        items: [
          "People say that the farmer is very proud of his plants. → The farmer is said [[to be]] very proud of his plants.",
          "People believe that the video was filmed in 2023. → The video is believed [[to have been]] filmed in 2023.",
          "Reporters claim that the actor has left the country. → It [[is claimed]] that the actor has left the country.",
          "\"I didn't share the false story,\" said the influencer. → The influencer denied [[sharing|having shared]] the false story. (share)",
          "\"Let's check the original source before we publish,\" said the editor. → The editor suggested [[checking]] the original source before publishing. (check)",
        ],
      },
      {
        kind: "open",
        title: "C. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "According to the report said that most people trust television news.", answer: "According to the report, most people trust television news. (or: The report said that most people trust television news.)" },
          { q: "She suggested me to read the full report.", answer: "She suggested that I (should) read the full report. (or: She suggested reading the full report.)" },
          { q: "The video is said to be filmed last year.", answer: "The video is said to have been filmed last year." },
          { q: "He denied to post the photo.", answer: "He denied posting the photo." },
        ],
      },
    ],
  },

  listening: {
    title: "Tutorial: following a claim back to its source",
    context:
      "You will hear a tutorial. Two students, Linh and Raj, are writing an essay about whether music helps students remember. They discuss three sources with their tutor, Dr Wells. This is like IELTS Listening Section 3.",
    speakers: {
      "Dr Wells": "male, British, university tutor, dry sense of humour",
      Linh: "female, Vietnamese, media studies student, fluent and careful",
      Raj: "male, British Indian, media studies student, enthusiastic",
    },
    script: [
      ["Dr Wells", "Right, Linh, Raj, you've been looking at sources for your essay on music and memory. What have you found?"],
      ["Linh", "Three main ones. First, a blog post that's been shared everywhere. It claims that listening to classical music while you study improves your memory by forty per cent."],
      ["Dr Wells", "Forty per cent. That's quite a claim. Who wrote it?"],
      ["Raj", "That's the problem. There's no author's name, just the name of the website, and the website sells study playlists."],
      ["Dr Wells", "So there's a commercial interest. That doesn't automatically make it wrong, but…"],
      ["Linh", "But it's a reason to be careful. And the post doesn't link to any research. It just says, \"scientists have found\"."],
      ["Dr Wells", "Ah, the famous anonymous scientists. Okay. Second source?"],
      ["Raj", "A newspaper article from last year. It's much better. It reports on a study by a university team and quotes the lead researcher by name."],
      ["Dr Wells", "And does the article say forty per cent?"],
      ["Raj", "No, and that's what's interesting. The article says students who studied with quiet instrumental music did slightly better on a memory test. It says the researcher maintains the effect is real, but it also says she concedes the sample was small."],
      ["Dr Wells", "So the newspaper is more cautious than the blog. Good. And the third?"],
      ["Linh", "We found the original report. It was quite hard to read, honestly, but we got through it. The study had sixty-four participants, all university students."],
      ["Dr Wells", "Sixty-four. And what exactly did they find?"],
      ["Linh", "Students who listened to instrumental music remembered about six per cent more words than students who studied in silence. But students who listened to music with lyrics did worse than both groups."],
      ["Raj", "Which nobody mentions! The blog just says music. It doesn't make any distinction at all."],
      ["Dr Wells", "That's a really important detail. So where do you think the forty per cent came from?"],
      ["Raj", "We're not sure. Our best guess is that someone misread a graph. There's one chart in the report where the scale starts at sixty, so a small difference looks huge."],
      ["Dr Wells", "Plausible. You can't prove that, though, so in your essay you'd write something like \"the figure appears to come from\", rather than stating it as a fact."],
      ["Linh", "Right. Should we leave the blog out completely, then?"],
      ["Dr Wells", "Not necessarily. Actually, I'd keep it, but use it differently. It's a good example of how a claim changes as it travels. Your essay could follow the claim backwards: the blog, then the newspaper, then the original study."],
      ["Raj", "Oh, I like that. That could be our structure."],
      ["Dr Wells", "One more thing. The original study: who funded it?"],
      ["Linh", "Um, I think it said a university research grant."],
      ["Dr Wells", "Check that, and say so in the essay. Funding is one of the first things a careful reader looks for. And have you looked for any studies that tried to repeat the experiment?"],
      ["Linh", "Not yet."],
      ["Dr Wells", "Then that's your next step. One study with sixty-four students is a starting point, not a conclusion. If two or three other teams have found something similar, you can write with more confidence."],
      ["Raj", "So, to sum up: keep all three sources, compare how each one reports the result, and look for repeat studies."],
      ["Dr Wells", "Exactly. And watch your own reporting verbs. If you write that the blog proves anything, I'll be very disappointed."],
      ["Linh", "We'll stick to claims."],
      ["Dr Wells", "Good. Let's meet again in two weeks, on the fourteenth."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening Section 3: Questions 1–4",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          { q: "What does Dr Wells say about the website's commercial interest?", options: ["It shows that the claim is false.", "It is not important for the essay.", "It does not by itself prove the claim is wrong."], answer: 2 },
          { q: "Where do the students think the figure of forty per cent came from?", options: ["a mistake in the newspaper article", "a misreading of a chart", "a different study"], answer: 1 },
          { q: "What does Dr Wells suggest they do with the blog post?", options: ["use it to show how a claim changes as it spreads", "leave it out of the essay", "contact the owner of the website"], answer: 0 },
          { q: "What is the students' next step?", options: ["find out who funded the newspaper", "look for studies that repeated the experiment", "interview the lead researcher"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening Section 3: Questions 5–10",
        instruction: "Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Blog post: claims memory improves by [[40|forty]] per cent",
          "Blog post: no author; the website sells study [[playlists]]",
          "Newspaper article: the researcher concedes the [[sample]] was small",
          "Original report: [[64|sixty-four]] participants, all university students",
          "Music with [[lyrics]]: worse results than studying in silence",
          "Next tutorial: in two weeks, on the [[fourteenth|14th]]",
        ],
      },
    ],
  },

  pron: {
    title: "Attitude through intonation",
    explain: [
      "A fall (↘) sounds certain and complete: It's a good study ↘. A fall-rise (↘↗) sounds doubtful or incomplete, as if a 'but' is coming: It's a good study ↘↗ (but the sample is small).",
      "When we report a claim we do not believe, the reporting word often carries a fall-rise: He CLAIMS ↘↗ it works. / ALLEGEDLY ↘↗.",
      "A rise-fall (↗↘), starting low, going high and then falling, shows strong feeling such as surprise or disbelief: Forty per CENT ↗↘!",
    ],
    drill: [
      "It's TRUE ↘. (I'm sure.)",
      "It's TRUE ↘↗ … (but it's not the whole story.)",
      "She SAYS ↘↗ it's safe.",
      "He CLAIMS ↘↗ it doubled his harvest.",
      "ALLEGEDLY ↘↗.",
      "Forty per CENT ↗↘!",
      "Well, it's POSsible ↘↗ …",
      "The study was SMALL ↘, but the result is INteresting ↘↗.",
    ],
    practice: [
      {
        kind: "choice",
        title: "What does the speaker mean?",
        instruction: "Say each sentence with the tone shown. What does the speaker probably mean?",
        items: [
          { q: "It's a good study ↘.", options: ["The speaker fully accepts it.", "The speaker has some doubts."], answer: 0 },
          { q: "It's a good study ↘↗ …", options: ["The speaker fully accepts it.", "The speaker has a reservation."], answer: 1 },
          { q: "She SAYS ↘↗ it's safe.", options: ["She is certainly right.", "The speaker is not sure she is right."], answer: 1 },
          { q: "ALLEGEDLY ↘↗.", options: ["The speaker doubts the claim.", "The speaker is reporting a proven fact."], answer: 0 },
          { q: "Forty per CENT ↗↘!", options: ["The speaker is surprised or doesn't believe it.", "The speaker is bored by the figure."], answer: 0 },
          { q: "Well, it's POSsible ↘↗ …", options: ["The speaker strongly agrees.", "The speaker is not convinced."], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Where do you usually get your news?",
      "Do you prefer to read the news or watch it? Why?",
      "Do you ever share news stories with your friends?",
      "Is there a kind of news that you always follow?",
    ],
    card: {
      cue: "Describe a piece of news or information that you heard and that turned out to be untrue.",
      points: ["what the news was", "where and when you heard it", "how you found out that it was untrue"],
      explain: "and explain how you felt about it.",
    },
    notes: [
      "last Nov: 'all Hà Nội schools closed tomorrow, typhoon'",
      "brother's class group chat; photo of 'official notice'; I forwarded it",
      "brother (14) spotted: odd date format, blurred logo",
      "school + department websites: nothing; teacher: fake; storm weakened",
      "felt embarrassed; wanted to believe it; new rule: check the official site first",
    ],
    model: {
      band: "around Band 8",
      text:
        "I'd like to talk about something that happened last November, when a message started going round claiming that every school in Hà Nội would be closed the next day because a typhoon was heading for the city.\n\nI first saw it in the evening, in a group chat for my younger brother's class. One of the parents had posted a photo of what looked like an official notice from the city's education department, and within about ten minutes it had been forwarded to at least five other groups. To be honest, I forwarded it too, to my cousins, without thinking twice, because it looked completely genuine and there really was a storm in the news.\n\nWhat made me suspicious was actually my brother. He's fourteen, and he pointed out that the date on the notice was written in a strange format and the logo was slightly blurred. So I checked the school's website and the department's page, and neither of them mentioned any closure. Later that night, his form teacher confirmed in the group that the notice was fake, and the next morning the local news reported that the storm had weakened and was expected to miss the city altogether.\n\nAs for how I felt, I was mainly embarrassed, because I'm the one in my family who's always telling everyone to check their sources, and I'd fallen for it immediately. I suppose it worked on me because it was the kind of news I wanted to hear. A day off is always welcome! Since then, I've made a rule for myself: I don't forward anything official-looking unless I can find it on the organisation's own website first.",
    },
    part3: [
      "Why do false stories often spread faster than true ones?",
      "Whose job is it to stop false information: news organisations, technology companies or ordinary users?",
      "How can young people learn to judge whether a source is reliable?",
    ],
    phrases: [
      "… a message started going round claiming that …",
      "To be honest, I … without thinking twice.",
      "What made me suspicious was …",
      "Neither of them mentioned …",
      "I suppose it worked on me because …",
      "Since then, I've made a rule for myself: …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · IELTS Task 1 (table)",
        task: 1,
        prompt:
          "The table below shows the percentage of adults in three age groups who said they trusted five sources of news 'a lot' or 'quite a lot' in 2025 (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Adults who trust each news source 'a lot' or 'quite a lot', by age group, 2025 (%)",
          head: ["Source", "18–29", "30–49", "50 and over"],
          rows: [
            ["Television news", "34", "48", "67"],
            ["Newspapers (print and online)", "29", "41", "58"],
            ["Social media", "31", "22", "12"],
            ["Video-sharing platforms", "38", "25", "9"],
            ["Friends and family", "52", "44", "40"],
          ],
        },
        target: "170–200 words (the test asks for at least 150)",
        plan: [
          { role: "Intro", idea: "Paraphrase the table", develop: ["proportion who trusted five news sources", "three age groups, 2025"] },
          { role: "Overview", idea: "Two opposite patterns + the top source", develop: ["traditional media: trust rises with age", "online platforms: trust falls with age", "most trusted: friends and family (18–29), television (older groups)"] },
          { role: "Body 1", idea: "Traditional media", develop: ["TV 34 → 48 → 67 (roughly double)", "newspapers 29 → 41 → 58"] },
          { role: "Body 2", idea: "Online sources and personal contacts", develop: ["video 38 → 25 → 9; social media 31 → 22 → 12", "friends and family 52 → 44 → 40"] },
        ],
        model:
          "The table compares the proportion of adults in three age groups who said they trusted five different sources of news in 2025.\n\nOverall, trust in traditional media such as television and newspapers rose steadily with age, whereas trust in online platforms showed the opposite pattern. Friends and family were the most trusted source for the youngest group, while television was the most trusted for both older groups.\n\nTelevision news was trusted by 67% of people aged 50 and over, roughly twice the figure for 18- to 29-year-olds (34%), with the middle group in between at 48%. Newspapers followed a similar pattern, rising from 29% among the youngest adults to 41% and 58% in the two older groups.\n\nThe picture for online sources was reversed. Video-sharing platforms were trusted by 38% of young adults, but by only 25% of those aged 30 to 49 and just 9% of the oldest group. Social media saw a similar decline, from 31% to 22% and then 12%. Personal contacts were relatively trusted across all ages, although the figure fell from 52% among the youngest to 44% and then 40%.",
        trap:
          "Each row is a separate percentage, not a share of 100%. Do not write that television news was \"the largest share of news\"; write that it was trusted by 67% of older adults.",
      },
      {
        label: "Writing 2 · IELTS Task 2 (discuss both views)",
        task: 2,
        prompt:
          "The spread of false information online has become a serious problem. Some people believe that individuals are responsible for checking information before they share it, while others think that this is the responsibility of technology companies. Discuss both views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "270–320 words (the test asks for at least 250)",
        plan: [
          { role: "Introduction", idea: "Paraphrase the debate + give your position", develop: ["both have a role; companies' responsibility is greater"] },
          { role: "Body 1", idea: "The case for individual responsibility", develop: ["stories go viral because users forward them", "simple checking habits prevent harm", "concern about companies deciding what is true"] },
          { role: "Body 2", idea: "The case for company responsibility", develop: ["systems promote whatever attracts attention", "individuals lack time and expertise", "companies can slow, label and correct"] },
          { role: "Conclusion", idea: "Restate a qualified opinion", develop: ["better habits, but platforms shape the environment"] },
        ],
        model:
          "As false stories, edited images and misleading health advice circulate ever more rapidly online, a debate has arisen over who should bear the main responsibility for stopping them. Some argue that the burden lies with the individuals who share content, while others insist that the technology companies which profit from it must act. In my view, both have a role, but the companies' responsibility is greater.\n\nThose who emphasise individual responsibility make a reasonable point. Every false story that goes viral does so because thousands of ordinary users choose to forward it, often without reading beyond the headline. Simple habits, such as checking whether a claim appears on an official website or asking where a photograph originally came from, would prevent a great deal of harm. Moreover, relying entirely on companies to decide what is true raises understandable concerns about who controls information.\n\nOn the other hand, there are strong arguments for placing the main responsibility on the platforms. Their systems are designed to promote whatever attracts attention, and sensational falsehoods tend to attract more attention than careful truths. It seems unreasonable to expect individuals, who have limited time and expertise, to make up for a design that actively rewards misleading content. Companies, by contrast, have the data and resources to slow the spread of suspicious posts, label disputed claims and make corrections as visible as the original errors.\n\nOn balance, I believe that while individuals should certainly develop better checking habits, the greater share of responsibility belongs to the technology companies, since they shape the environment in which people make their choices. Teaching users to think critically is valuable, but it is unlikely to succeed if the platforms themselves continue to reward exactly the opposite behaviour.",
        trap:
          "Discuss BOTH views fairly, each in its own paragraph, and make your own opinion clear in the introduction and the conclusion. An essay that only presents your side answers half the question.",
      },
    ],
  },

  study: {
    grammar: [
      ["claim + that (the writer keeps a distance)", "a strawberry farmer from Đà Lạt claimed that playing traditional music to his plants had doubled his harvest", "report an idea without accepting it as true"],
      ["I would contend that … (your own firm view)", "I would contend, however, that the strawberry story is a fairly typical example", "a polite, academic way to argue a point"],
      ["concede + that (admit a weakness)", "I concede that it is not yet clear whether these effects last into adulthood", "admit a limit, then defend your main point with but"],
      ["passive reporting", "It is often claimed that the solution is simply to trust less.", "report a common view without naming who holds it"],
    ],
    vocab: [
      ["circulating", "passing from person to person"],
      ["gullible", "too ready to believe things"],
      ["misinformation", "false information that people spread"],
      ["scepticism", "an attitude of doubt"],
      ["verify", "check that something is true"],
      ["prominently", "where it is easily seen"],
    ],
    phrases: [
      "it later emerged",
      "a note of doubt",
      "hides behind an anonymous crowd of authorities",
      "fall back on whatever they already believed",
      "trace a viral story back to its origins",
      "taken his sudden fame in good humour",
      "without thinking twice",
      "a starting point, not a conclusion",
    ],
    sentences: [
      "Cynicism, in other words, is not the opposite of gullibility. It is often its partner.",
      "Paradoxically, a source that tells you what it does not know is usually more trustworthy than one that claims to know everything.",
      "One study with sixty-four students is a starting point, not a conclusion.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "[[According]] to the report, most adults over fifty trust television news.",
        "The photo is said to [[have]] been taken in another country.",
        "He denied [[sharing|having shared]] the video, but his name was on the post.",
        "The researcher [[concedes|acknowledges|admits]] that her sample was small, but she maintains that the effect is real.",
        "Always [[verify]] a story on an official website before you forward it.",
        "Too much [[scepticism]] can be as unhelpful as believing everything you read.",
      ],
    },
  ],

  vnTip:
    "Người Việt hay viết \"According to the report said that…\" vì dịch thẳng \"Theo báo cáo nói rằng…\". Hãy chọn một: \"According to the report, …\" hoặc \"The report said that …\". Khi đọc báo tiếng Anh, gạch chân các động từ tường thuật (claim, maintain, concede, allegedly) và tự hỏi: người viết có tin điều này không?",
};
