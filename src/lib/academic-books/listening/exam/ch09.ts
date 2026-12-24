/** Listening book, Chapter 9 exam practice: a complete Part 2 with multiple choice and matching. */
import { X } from "../../exam";
import { listenExam } from "./make";

export const EXAM_9 = listenExam({
  chapter: 9,
  part: 2,
  title: "Volunteering at Marshfield Wetlands",
  intro: "You will hear the volunteer coordinator at a nature reserve talking to a group of new volunteers.",
  lead: "In Part 2, matching often follows a short set of multiple-choice questions. Use L-15: read the list of options before the talk starts, expect the roles to come in the order of the questions, and listen for the paraphrase of each option, because the words in the box are rarely the words you hear. There are more options than questions.",
  speakers: { Coordinator: "female, British, volunteer coordinator" },
  pause: 7,
  lines: [
    { who: "Coordinator", text: "Good morning, everyone, and welcome to Marshfield Wetlands. My name's Claire, and I coordinate the volunteers here. Before we start the tour, I'd like to tell you a little about the reserve and about the different ways you can help." },
    { who: "Coordinator", text: "The reserve was created thirty years ago on land that had been used to extract gravel. When the digging stopped, the pits filled with water, and birds began to arrive almost immediately. Today we have over two hundred species recorded on the site, and the reserve is best known for its wintering ducks, which arrive from northern Europe in October. Many visitors assume we're famous for our herons, and we do have a few, but it's the ducks that bring the birdwatchers here." },
    { who: "Coordinator", text: "We're a charity, and you might expect that most of our income comes from the government. In fact, grants make up less than a fifth. Membership fees help, but the biggest share comes from the café and the shop, so please do encourage visitors to stop for a cup of tea." },
    { who: "Coordinator", text: "The reserve faces a number of challenges. Visitor numbers have doubled in five years, which is good news, but the main problem at the moment is water. The summers have become so dry that some of the shallower pools disappear completely by August, and that affects the insects the birds feed on. Litter used to be a serious issue, but the bins we installed last year have largely solved it." },
    { who: "Coordinator", text: "Before you choose a role, a word about safety. You'll all be given a high-visibility jacket, and you must wear it whenever you're near the car park or the access road. Boots are your own responsibility, and gloves are provided for any practical work." },
    { who: "Coordinator", text: "As for hours, most volunteers give us one morning or one afternoon a week, but that's entirely up to you. Tea and coffee are free in the volunteers' room, which is behind the visitor centre, and you're welcome to bring your own lunch and eat it there." },
    { who: "Coordinator", text: "And there's one more rule that people sometimes forget. If you see an injured bird, please don't try to pick it up. Note where it is and phone the warden; the number's on the back of your volunteer card." },
    { who: "Coordinator", text: "Right, let's look at the roles. First, path maintenance. This is outdoor work: cutting back plants and repairing the boardwalks. It's hard work, so we ask everyone who does it to attend a half-day course on using the tools safely before they start." },
    { who: "Coordinator", text: "Next, the education team. They lead groups of school pupils round the reserve, mostly on weekday mornings. You don't need to be a teacher, and we'll give you all the materials, but you do need to enjoy being with young people, because that's what the whole job is." },
    { who: "Coordinator", text: "Then there's the visitor centre. You'll be welcoming people, answering questions and selling tickets. This is the role nearly everyone asks for first, so there may be a short wait before a place comes up." },
    { who: "Coordinator", text: "The bird survey team counts the birds on the main lake once a week. Some experience of identifying birds is useful, but the most important thing is reliability: we need people who can promise to come every week for at least six months, otherwise the figures aren't comparable." },
    { who: "Coordinator", text: "Our newest role is social media. The volunteers write short posts and choose photos for our accounts. Several of them never come to the reserve at all; they do everything on their own computers." },
    { who: "Coordinator", text: "And finally, the transport volunteers. Some of our older members and visitors can't get here by bus, so these volunteers collect them from the station in the reserve's minibus. For insurance reasons they must hold a full driving licence, and we check it before they start." },
    { who: "Coordinator", text: "So, have a think about which of those appeals to you. There's no need to decide today: you can tell me at the end of the tour, or email me during the week. Now, if you'd like to follow me, we'll start at the first hide, which looks out over the main lake." },
  ],
  groups: [
    {
      from: 11,
      to: 14,
      instr: X.mcq("A, B or C"),
      items: [
        { q: "The reserve is best known for", opts: ["herons.", "wintering ducks.", "the number of species."] },
        { q: "Most of the reserve's income comes from", opts: ["government grants.", "membership fees.", "the café and the shop."] },
        { q: "According to Claire, the main problem at the reserve now is", opts: ["the number of visitors.", "a shortage of water.", "litter."] },
        { q: "What should volunteers do if they find an injured bird?", opts: ["Take it to the visitor centre.", "Call the warden.", "Pick it up wearing gloves."] },
      ],
      answers: [
        "**B** {{it's the ducks that bring the birdwatchers here}}: the herons are what visitors wrongly assume.",
        "**C** {{the biggest share comes from the café and the shop}}",
        "**B** {{the main problem at the moment is water}}",
        "**B** {{Note where it is and phone the warden}}",
      ],
    },
    {
      from: 15,
      to: 20,
      instr: [
        "What does Claire say about each volunteer role?",
        "Choose **SIX** answers from the box and write the correct letter, **A–G**, next to Questions 15–20.",
      ],
      box: {
        title: "Comments",
        items: [
          "**A** requires a licence to be checked",
          "**B** can be done without visiting the reserve",
          "**C** involves working with children",
          "**D** requires a long-term commitment",
          "**E** is only available in the summer",
          "**F** requires a training session first",
          "**G** is the most popular choice",
        ],
      },
      items: [{ q: "path maintenance" }, { q: "education team" }, { q: "visitor centre" }, { q: "bird survey" }, { q: "social media" }, { q: "transport" }],
      answers: [
        "**F** {{attend a half-day course on using the tools safely before they start}}",
        "**C** {{They lead groups of school pupils round the reserve}}",
        "**G** {{This is the role nearly everyone asks for first}}",
        "**D** {{promise to come every week for at least six months}}",
        "**B** {{Several of them never come to the reserve at all}}",
        "**A** {{they must hold a full driving licence, and we check it before they start}}",
      ],
    },
  ],
});
