/** Listening book, Chapter 13 exam practice: a complete Part 2 with multiple choice and note completion. */
import { X } from "../../exam";
import { listenExam } from "./make";

export const EXAM_13 = listenExam({
  chapter: 13,
  part: 2,
  title: "Changes to the city bike scheme",
  intro: "You will hear a radio presenter talking about changes to a city's bike-sharing scheme.",
  lead: "This is a complete Part 2 of the kind you met in L-21: one speaker, practical information, a pause in the middle. Expect the speaker to mention what used to happen as well as what happens now, and to give more than one number, day or price before the right one. In the two-answer question, the three wrong options are all mentioned too.",
  speakers: { Presenter: "female, American, radio presenter" },
  pause: 7,
  lines: [
    { who: "Presenter", text: "And now, as promised, some news for everyone who uses the city's bike-sharing scheme, CityCycle. The scheme is five years old this month, and from the first of April there are some important changes." },
    { who: "Presenter", text: "We've had a lot of messages about this over the past week, so I've spoken to the council's transport team to get the facts, and I'll try to answer the questions you've been sending in. If I miss yours, the full details are on the council's website, and the transport team will be on the programme again next Friday to take your calls." },
    { who: "Presenter", text: "First, a little background. When CityCycle started, there were just three hundred bikes, almost all of them in the city centre. There are now over two thousand, at a hundred and forty docking stations. The council says the scheme was set up mainly to reduce traffic jams, but the surveys show that most members actually joined to save money on bus fares, and that's still the most common reason people give." },
    { who: "Presenter", text: "The biggest change is the arrival of electric bikes. Five hundred of the old bikes are being replaced, and electric bikes will make up about a quarter of the fleet. The council chose them because of the hills in the north of the city, where the stations have always been the least used." },
    { who: "Presenter", text: "The second change is to how you pay. Until now, you could pay at the docking station with a card or use the app. From April, the machines at the stations are being removed, so you'll need the app or a membership card for every journey." },
    { who: "Presenter", text: "There's one more change that has caused some discussion. The old rule was that you could keep a bike for up to two hours. That limit is going, and you can now keep a bike all day, as long as you pay for the extra time. The council hopes this will encourage people to use the bikes for day trips, not only for short journeys." },
    { who: "Presenter", text: "Of course, not everything is changing. Bikes can still be returned to any station, and the scheme will still run twenty-four hours a day. The age limit, sixteen and over, also stays the same." },
    { who: "Presenter", text: "Now, the question everyone asks: what will it cost? Annual membership goes up from sixty to seventy-five pounds, which includes the first half hour of every ordinary bike journey. For electric bikes, there's an extra charge of fifty pence for each journey, whatever its length." },
    { who: "Presenter", text: "If you're not a member, you can still use the scheme: it's two pounds to unlock a bike, then fifteen pence a minute. And there's good news for students: the student discount, which used to be twenty percent, is going up to thirty, but you'll need to show a valid student card when you register." },
    { who: "Presenter", text: "If you have a problem with a bike, a flat tyre, say, you report it in the app, and you won't be charged for that journey. The council says its repair team will now check every bike once a week, instead of once a month." },
    { who: "Presenter", text: "A few of you have asked about helmets. The scheme doesn't provide them, and they're not required by law, but the council strongly recommends wearing one, especially on the electric bikes, which can reach twenty-five kilometres an hour. Several bike shops in the city are offering members ten percent off a helmet until the end of May." },
    { who: "Presenter", text: "To celebrate the scheme's fifth birthday, there's a free event in Riverside Park on Saturday the sixth of April. You'll be able to try the new electric bikes, and there's a free safety check for your own bike, too. It starts at ten in the morning. And if you join the scheme on the day, your first month is free." },
    { who: "Presenter", text: "That's all from me. Safe cycling, everyone." },
  ],
  groups: [
    {
      from: 11,
      to: 13,
      instr: X.mcq("A, B or C"),
      items: [
        { q: "According to surveys, most people joined CityCycle to", opts: ["avoid traffic jams.", "get more exercise.", "spend less on transport."] },
        { q: "Why has the council introduced electric bikes?", opts: ["Some parts of the city are hilly.", "Members asked for them.", "The old bikes were often damaged."] },
        { q: "From April, users will not be able to", opts: ["use a membership card.", "pay at the docking stations.", "use the app."] },
      ],
      answers: [
        "**C** {{most members actually joined to save money on bus fares}}: reducing traffic jams was the council's aim.",
        "**A** {{because of the hills in the north of the city}}",
        "**B** {{the machines at the stations are being removed}}",
      ],
    },
    {
      from: 14,
      to: 15,
      instr: X.multi("TWO", "A–E"),
      box: { items: ["**A** where bikes can be returned", "**B** how long a bike can be kept", "**C** the hours the scheme operates", "**D** the minimum age of users", "**E** how often bikes are checked"] },
      items: [{ q: "Which **TWO** things are changing?", span: 2 }],
      answers: [
        "**B** (in either order) {{That limit is going, and you can now keep a bike all day}}",
        "**E** (in either order) {{check every bike once a week, instead of once a month}}. A, C and D {{still}} stay the same.",
      ],
    },
    {
      from: 16,
      to: 20,
      instr: X.complete("notes", "1n", "recording"),
      notes: {
        title: "CityCycle from 1 April",
        lines: [
          "Annual membership: £**16** __ (includes first 30 minutes of each journey)",
          "Electric bikes: extra **17** __ p per journey",
          "Non-members: £2 to unlock, then 15p per minute",
          "Student discount: **18** __ %; students must show their card",
          "Birthday event: Riverside Park, Saturday 6 April, from **19** __ a.m.",
          "People who join at the event get their first **20** __ free",
        ],
      },
      items: [{ q: "16" }, { q: "17" }, { q: "18" }, { q: "19" }, { q: "20" }],
      answers: [
        "**75** {{goes up from sixty to seventy-five pounds}}: £60 is the old price.",
        "**50** {{an extra charge of fifty pence for each journey}}",
        "**30** {{is going up to thirty}}: 20% is the old discount.",
        "**10/ten** {{It starts at ten in the morning.}}",
        "**month** {{your first month is free}}",
      ],
    },
  ],
});
