/** Listening book, Chapter 4: Following the speaker. */
import type { LangChapterBody } from "../types";

export const FOLLOWING: LangChapterBody = {
  kicker: "Part B · Core skills",
  intro: [
    "Two things make a good listener lose several marks in a row: losing their place in the recording, and believing the first answer they hear. This chapter deals with both.",
    "L-07 shows how speakers signal where they are (signposts), and how the order of the questions follows the order of the recording, so that a missed answer never takes the next three with it. L-08 shows how distractors work: the wrong answer is usually said first, then corrected, refused or replaced, and the words that do this are always the same.",
  ],
  covers: [
    "Answers come in the order of the questions.",
    "Signposts that open a new topic: moving on to, as for, the next thing, finally.",
    "Listening for the next question while you write the current one.",
    "Distractors: offered and refused, said and corrected, past and present.",
    "Correction words: actually, sorry, I mean, no wait, not … but, used to.",
  ],
  units: [
    {
      code: "L-07",
      title: "Signposts and the order of answers",
      kicker: "Following the recording · Listening",
      topic: "Core skills",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "You are listening for question 14 and you hear: **“Right, so that's the accommodation. Now, as for meals …”**. Question 14 is about accommodation. What has happened, and what should you do?" },
            { k: "p", text: "The answer to 14 has gone past. Leave it, look at question 15 (meals) and listen. Guess 14 at the end. Students who keep waiting for 14 also lose 15 and 16." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            { k: "p", text: "In almost every question set, the answers come **in the same order as the questions**. (The main exception is some matching tasks, where the options in a box are not in order, but the numbered questions still are.) So keep two questions in view at once: the one you are listening for and the next one. If you hear the next one's answer, the current one has gone." },
            { k: "p", text: "Speakers also tell you when they change topic. These **signposts** are spoken headings: Let's move on to …; As for …; Another thing …; Turning now to …; The second point is …; Finally …; Right, so that's …. In Part 2 and Part 4 they often match the headings on the question paper word for word." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Worked example",
          body: [
            {
              k: "script",
              id: "Recording 4.1",
              audio: "/academic-listening/rec-4-1.mp3",
              title: "Orientation for new students",
              sub: "Part 2 style · a student services officer",
              lines: [
                { who: "Officer", text: "Good morning and welcome. I'm going to cover three things: the library, health services and sport." },
                { who: "Officer", text: "First, the library. It's open twenty-four hours during exam periods, and the rest of the year until midnight. You'll need your student card to get in, so please collect it from the registry before Friday." },
                { who: "Officer", text: "Moving on to health services. Every student can register with the campus medical centre, which is behind the science building. Appointments can be made online, and there's a walk-in service every morning." },
                { who: "Officer", text: "Finally, sport. Membership of the sports centre is included in your fees, but some activities, such as climbing, have an extra charge for equipment." },
              ],
            },
            {
              k: "table",
              head: ["Question", "Signpost before it", "Answer"],
              rows: [
                ["Library hours in exam periods", "First, the library.", "24 hours"],
                ["Collect student card from the __", "(same topic)", "registry"],
                ["Medical centre is behind the __ building", "Moving on to health services.", "science"],
                ["Extra charge for __ in some activities", "Finally, sport.", "equipment"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "plan",
          title: "Step by step",
          body: [
            {
              k: "bullets",
              items: [
                "Before the recording, read the headings and number the topics on your paper.",
                "Listen with your eyes on two questions: the current one and the next.",
                "When you hear a signpost, check which heading it matches.",
                "If you hear the answer to the next question, leave a mark in the gap you missed and move on.",
                "In transfer time, fill the gaps you missed with your best guess of the right type: a blank always scores zero.",
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Band 9 listeners miss answers too. What they never do is lose a chain of answers. Following signposts and watching the next question keeps one missed answer to one lost mark, and an intelligent guess of the right type sometimes wins that mark back." },
          ],
        },
        {
          k: "panel",
          tone: "trap",
          title: "Traps",
          body: [
            {
              k: "mistakes",
              rows: [
                ["Waiting for a missed answer.", "Moving to the next question at once.", "The recording does not go back."],
                ["Reading only the current question.", "Reading two questions ahead.", "You notice when an answer has passed."],
                ["Leaving a gap blank.", "Writing a guess of the predicted type.", "A blank cannot score."],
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
              id: "4.1",
              title: "Find the signposts",
              instr: "Use Recording 4.1. Write the words the speaker uses to start each topic, then answer.",
              items: [
                "Topic 1 begins with: __",
                "Topic 2 begins with: __",
                "Topic 3 begins with: __",
                "Outside exam periods, the library closes at __.",
                "Medical appointments can be booked __.",
              ],
              answers: [
                "{{First, the library.}}",
                "{{Moving on to health services.}}",
                "{{Finally, sport.}}",
                "midnight ({{the rest of the year until midnight}})",
                "online ({{Appointments can be made online}})",
              ],
            },
          ],
        },
      ],
    },
    {
      code: "L-08",
      title: "Distractors and corrections",
      kicker: "Distractors · Listening",
      topic: "Core skills",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Which day is the meeting? **“Shall we meet on Tuesday? Oh, wait, I've got a seminar then. How about Thursday? Actually, Wednesday would be even better, if that's OK with you.” “Wednesday's fine.”**" },
            { k: "p", text: "**Wednesday.** Three days are said, and only one is agreed. The words oh, wait, how about and actually each move the answer on, and the second speaker's agreement fixes it." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            { k: "p", text: "A **distractor** is a wrong answer that is mentioned on purpose, usually just before the right one. There are four common patterns." },
            {
              k: "table",
              head: ["Pattern", "Example", "Words to listen for"],
              rows: [
                ["Corrected", "It's on the fifth … sorry, the sixth.", "sorry, I mean, actually, no wait"],
                ["Refused", "Thursday? No, I can't do Thursday.", "no, I'm afraid, that won't work"],
                ["Changed over time", "It used to be in Room 4, but now it's Room 9.", "used to, before, this year, now"],
                ["Contrasted", "Not the red one, the blue one.", "not … but, rather than, instead"],
              ],
            },
            { k: "p", text: "In multiple-choice questions, all three options are usually mentioned, and two are rejected. In gap-fill questions, the wrong number or name usually comes first. The rule is the same: **the answer is the last version that nobody changes**." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Worked example",
          body: [
            {
              k: "script",
              id: "Recording 4.2",
              audio: "/academic-listening/rec-4-2.mp3",
              title: "Planning a field trip",
              sub: "Part 3 style · two students and a tutor",
              lines: [
                { who: "Tutor", text: "So, where are you thinking of taking the group for the field trip?" },
                { who: "Lan", text: "We considered the coastal wetlands first, but the bird survey there finished last month." },
                { who: "Tom", text: "So we're leaning towards the old quarry instead. It's got interesting rock layers, and it's only forty minutes by coach." },
                { who: "Tutor", text: "Good. How many students?" },
                { who: "Lan", text: "Twenty-five signed up, but three have dropped out, so twenty-two." },
                { who: "Tutor", text: "And who's leading the safety briefing?" },
                { who: "Tom", text: "I was going to do it, but Lan has done the first aid course, so it makes more sense for her to lead it." },
              ],
            },
            {
              k: "table",
              head: ["Question", "Distractor", "Answer", "Signal"],
              rows: [
                ["Destination", "coastal wetlands", "old quarry", "first … but; instead"],
                ["Number of students", "25", "22", "but three have dropped out"],
                ["Leads the safety briefing", "Tom", "Lan", "I was going to … but"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "A Band 7 listener writes the first plausible answer and stops listening. A Band 9 listener writes it lightly and keeps listening until the topic changes, because the recording is built to change it. In Recording 4.2 every answer is the second option, not the first." },
          ],
        },
        {
          k: "panel",
          tone: "trap",
          title: "Traps",
          body: [
            {
              k: "mistakes",
              rows: [
                ["Writing the first number heard.", "Waiting for but, so, actually.", "Numbers are corrected more than anything else."],
                ["Choosing an option because its word was said.", "Checking whether it was accepted or rejected.", "In multiple choice all options are usually said."],
                ["Ignoring the other speaker's reply.", "Listening for agreement: fine, great, let's do that.", "In conversations, agreement fixes the answer."],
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
              k: "script",
              id: "Recording 4.3",
              audio: "/academic-listening/rec-4-3.mp3",
              title: "Booking a room for a party",
              sub: "Part 1 style · a caller and a hotel events manager",
              lines: [
                { who: "Manager", text: "Which date were you thinking of?" },
                { who: "Caller", text: "Saturday the twelfth. Oh, sorry, I'm looking at the wrong month. The nineteenth." },
                { who: "Manager", text: "The nineteenth is fine. How many guests?" },
                { who: "Caller", text: "Around sixty, though it might be a few more." },
                { who: "Manager", text: "Then I'd suggest the Garden Room rather than the Library Room, which only holds fifty." },
                { who: "Caller", text: "The Garden Room sounds perfect." },
                { who: "Manager", text: "And for food, we do a sit-down dinner or a buffet." },
                { who: "Caller", text: "We'd originally planned a dinner, but a buffet is more relaxed, so let's go with that." },
              ],
            },
            {
              k: "exercise",
              id: "4.2",
              title: "Find the final answer",
              instr: "Use Recording 4.3. Write the answer and the distractor for each question.",
              items: [
                "Date of the party",
                "Room booked",
                "Type of food",
              ],
              answers: [
                "19th; distractor 12th ({{Oh, sorry, I'm looking at the wrong month. The nineteenth.}})",
                "Garden Room; distractor Library Room ({{the Garden Room rather than the Library Room}})",
                "buffet; distractor dinner ({{a buffet is more relaxed, so let's go with that}})",
              ],
            },
          ],
        },
      ],
    },
  ],
};
