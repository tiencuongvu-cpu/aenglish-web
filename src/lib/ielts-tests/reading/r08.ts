import type { ReadingTest } from "../types";

/** Academic Reading Test 8. Original passages written for A* English. */
export const R08: ReadingTest = {
  id: "reading-08",
  skill: "reading",
  title: "Academic Reading Test 8",
  topics: ["The return of the wolf", "Measuring time at sea", "The four-day week"],
  level: "Band 7–8+",
  passages: [
    {
      title: "The Return of the Wolf",
      subtitle: "How the reintroduction of one animal changed a famous national park.",
      paragraphs: [
        { text: "Grey wolves once lived across most of North America, but by the 1920s they had been hunted almost to extinction in the United States outside Alaska. In Yellowstone National Park, the last wolves were killed in 1926 as part of a government programme to protect farm animals and game such as deer and elk. For the next seventy years, the park had no large predator able to hunt adult elk." },
        { text: "Without wolves, the elk population grew rapidly. Large herds spent long periods grazing in river valleys, eating young willow and aspen trees before they could grow tall. Park managers tried to control elk numbers by shooting or moving animals, but the practice was unpopular with the public and was stopped in the late 1960s. Over the following decades, scientists recorded a steady decline in the trees along Yellowstone's rivers." },
        { text: "In 1995 and 1996, after years of public debate, 31 wolves captured in Canada were released into the park. The reintroduction was strongly opposed by many farmers in the surrounding area, who feared that wolves would leave the park and kill their cattle and sheep. To reduce this opposition, a conservation group set up a fund to pay farmers for any animals killed by wolves." },
        { text: "The wolves quickly established themselves, and their numbers rose to more than 170 within the park by 2003. Elk numbers fell, but researchers noticed that the wolves seemed to have an effect beyond simply reducing the size of the herds. Elk began to avoid open valleys and riverbanks, where they could easily be trapped. Some scientists described this change in behaviour as creating a 'landscape of fear'." },
        { text: "Along some rivers, willow and aspen began to recover. Taller willows provided food and building material for beavers, which had almost disappeared from the northern part of the park. By 2009, the number of beaver colonies there had risen from one to twelve. Beaver dams created ponds that supported fish, frogs and birds. Wolves also left the remains of their kills, which provided food for scavengers such as ravens, eagles and bears." },
        { text: "This sequence of effects, in which a predator at the top of the food chain changes the whole ecosystem, is known as a 'trophic cascade', and Yellowstone became the most famous example of one. In recent years, however, some ecologists have argued that the story has been simplified. They point out that elk numbers were also reduced by human hunting outside the park, by bears and by a series of dry years. Recent studies have also found that tree recovery has been patchy, and that in many places willows have not regained their former height. The wolves made a difference, these researchers conclude, but they were one cause among several." },
      ],
      sections: [
        {
          instruction: "Complete the notes below. Choose ONE WORD ONLY from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD ONLY",
            title: "Wolves in Yellowstone",
            lines: [
              "## Before 1995",
              "- wolves were killed to protect farm animals and game such as deer and {1}",
              "- elk ate young trees in river {2}",
              "- shooting elk was stopped because it was not popular with the {3}",
              "## After 1995",
              "- the wolves released in the park came from {4}",
              "- a fund paid {5} for animals killed by wolves",
              "- elk avoided open areas where they could be {6}",
              "- the number of {7} colonies rose in the north of the park",
            ],
            answers: {
              1: { a: ["elk"], why: "The programme protected farm animals and game such as deer and elk.", quote: "game such as deer and elk" },
              2: { a: ["valleys"], why: "Large herds grazed in river valleys, eating young trees.", quote: "grazing in river valleys" },
              3: { a: ["public"], why: "The practice was unpopular with the public.", quote: "the practice was unpopular with the public" },
              4: { a: ["Canada"], why: "31 wolves captured in Canada were released.", quote: "31 wolves captured in Canada were released into the park" },
              5: { a: ["farmers"], why: "A fund paid farmers for animals killed by wolves.", quote: "a conservation group set up a fund to pay farmers" },
              6: { a: ["trapped"], why: "Elk avoided valleys and riverbanks where they could easily be trapped.", quote: "where they could easily be trapped" },
              7: { a: ["beaver"], why: "Beaver colonies rose from one to twelve.", quote: "the number of beaver colonies there had risen from one to twelve" },
            },
          },
        },
        {
          instruction: "Do the following statements agree with the information given in Reading Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.",
          group: {
            kind: "tfng",
            items: [
              { n: 8, text: "Wolves disappeared from Alaska in the 1920s.", answer: "FALSE", why: "Wolves were hunted almost to extinction in the United States outside Alaska.", quote: "in the United States outside Alaska" },
              { n: 9, text: "The decision to bring wolves back was made quickly.", answer: "FALSE", why: "It came after years of public debate.", quote: "after years of public debate" },
              { n: 10, text: "Some wolves later left the park and killed cattle.", answer: "NOT GIVEN", why: "Farmers feared this, but the passage does not say whether it happened." },
              { n: 11, text: "Wolves helped other animals by leaving food behind.", answer: "TRUE", why: "The remains of their kills provided food for scavengers.", quote: "Wolves also left the remains of their kills, which provided food for scavengers" },
              { n: 12, text: "Some researchers believe dry weather also affected elk numbers.", answer: "TRUE", why: "Elk numbers were also reduced by a series of dry years.", quote: "by a series of dry years" },
              { n: 13, text: "Willows have returned to their original height across the park.", answer: "FALSE", why: "In many places willows have not regained their former height.", quote: "in many places willows have not regained their former height" },
            ],
          },
        },
      ],
    },
    {
      title: "Measuring Time at Sea",
      subtitle: "The long search for a way to find longitude.",
      paragraphs: [
        { label: "A", text: "For centuries, sailors could work out how far north or south they were with reasonable accuracy. By measuring the height of the sun at midday, or of certain stars at night, a navigator could calculate the ship's latitude. Longitude, a ship's position east or west, was a far harder problem. Without it, sailors often had only a rough idea of where they were, and ships regularly ran aground or became lost, sometimes with great loss of life." },
        { label: "B", text: "In principle, the solution was simple. The Earth turns through 360 degrees in 24 hours, or 15 degrees every hour. If a navigator knew the time at the ship's position and, at the same moment, the time at a fixed reference point such as the home port, the difference between the two would give the longitude. Local time could be found from the sun. The difficulty lay in knowing the time at home, because no clock of the period could keep accurate time on a moving ship." },
        { label: "C", text: "The problem became a matter of national importance. In 1707, four British warships were wrecked on the Isles of Scilly, off the south-west coast of England, in part because the navigators had misjudged their position, and around 1,500 sailors died. Seven years later, the British parliament passed the Longitude Act, offering a prize of up to £20,000, a huge fortune at the time, for a practical method of finding longitude at sea. A committee known as the Board of Longitude was set up to judge the proposals." },
        { label: "D", text: "Many leading scientists believed the answer lay in astronomy. One method, known as the lunar distance method, involved measuring the angle between the moon and a particular star and comparing it with tables showing when that angle would be seen at the reference point. The method was sound, but the calculations were long and complicated, and it required accurate tables of the moon's movements, which took decades to produce." },
        { label: "E", text: "An alternative came from an unexpected source. John Harrison was a carpenter from the north of England with no formal scientific training, who had taught himself to build clocks. He believed that a clock could be made accurate enough to carry home time across the ocean, and he spent more than forty years trying to prove it. His first sea clock, completed in 1735, was a large and heavy machine, but it performed well on a trial voyage. His fourth design, finished in 1759, was very different: it was about the size of a large pocket watch." },
        { label: "F", text: "On a voyage to Jamaica in 1761–62, Harrison's watch lost just five seconds in over 80 days, a far better result than the Act required. Even so, the Board was reluctant to give him the full prize. Some members favoured the astronomical approach, and they demanded further trials and that Harrison explain exactly how his watch was built so that others could copy it. Harrison, by then in his seventies, eventually appealed to King George III, and in 1773 parliament awarded him a large sum, though he never officially received the prize itself." },
        { label: "G", text: "For several decades after Harrison's success, the two methods were used side by side. Marine chronometers, as accurate sea clocks came to be called, were expensive to produce, and many ships continued to rely on lunar distances. As manufacturing improved and prices fell during the nineteenth century, the chronometer gradually became standard equipment on ocean-going ships. It remained the main tool for finding longitude until radio time signals, and later satellite navigation, made it unnecessary." },
      ],
      sections: [
        {
          instruction: "Reading Passage 2 has seven paragraphs, A–G. Which paragraph contains the following information? You may use any letter more than once.",
          group: {
            kind: "match",
            prompt: "Paragraphs",
            reuse: true,
            options: [
              { key: "A", text: "Paragraph A" },
              { key: "B", text: "Paragraph B" },
              { key: "C", text: "Paragraph C" },
              { key: "D", text: "Paragraph D" },
              { key: "E", text: "Paragraph E" },
              { key: "F", text: "Paragraph F" },
              { key: "G", text: "Paragraph G" },
            ],
            items: [
              { n: 14, text: "a reason why one method was slow to become widely used", answer: "G", why: "Chronometers were expensive, so many ships kept using lunar distances.", quote: "were expensive to produce, and many ships continued to rely on lunar distances" },
              { n: 15, text: "an explanation of how time differences relate to position", answer: "B", why: "Paragraph B explains that the Earth turns 15 degrees an hour, so a time difference gives longitude.", quote: "the difference between the two would give the longitude" },
              { n: 16, text: "a disaster that led to government action", answer: "C", why: "Four warships were wrecked in 1707, and parliament later passed the Longitude Act.", quote: "four British warships were wrecked on the Isles of Scilly" },
              { n: 17, text: "a description of how sailors found how far north or south they were", answer: "A", why: "Measuring the height of the sun or stars gave latitude.", quote: "a navigator could calculate the ship's latitude" },
              { n: 18, text: "a mention of an appeal to a ruler", answer: "F", why: "Harrison appealed to King George III.", quote: "eventually appealed to King George III" },
            ],
          },
        },
        {
          instruction: "Complete the summary below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "NO MORE THAN TWO WORDS AND/OR A NUMBER",
            title: "John Harrison",
            lines: [
              "Harrison worked as a {19} and had no scientific training. He spent over {20} years trying to build a clock that could keep accurate time at sea. His fourth design was about the size of a large {21}. On a trip to {22}, it lost only five seconds. The Board, some of whose members preferred an {23} method, asked for more trials.",
            ],
            answers: {
              19: { a: ["carpenter"], why: "Harrison was a carpenter from the north of England.", quote: "John Harrison was a carpenter from the north of England" },
              20: { a: ["forty", "40"], why: "He spent more than forty years trying to prove it.", quote: "he spent more than forty years trying to prove it" },
              21: { a: ["pocket watch"], why: "It was about the size of a large pocket watch.", quote: "it was about the size of a large pocket watch" },
              22: { a: ["Jamaica"], why: "On a voyage to Jamaica, the watch lost just five seconds.", quote: "On a voyage to Jamaica in 1761–62" },
              23: { a: ["astronomical"], why: "Some members favoured the astronomical approach.", quote: "Some members favoured the astronomical approach" },
            },
          },
        },
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              { n: 24, text: "What was the main problem with the lunar distance method?", options: ["It was not accurate enough.", "It could only be used at night.", "It needed difficult calculations and tables.", "It was opposed by the Board of Longitude."], answer: "C", why: "The calculations were long and complicated and required accurate tables of the moon.", quote: "the calculations were long and complicated" },
              { n: 25, text: "The Board asked Harrison to explain how his watch was built so that", options: ["they could check it was not a trick.", "other people could make copies of it.", "it could be shown to the king.", "they could compare it with the lunar method."], answer: "B", why: "They demanded he explain exactly how it was built so that others could copy it.", quote: "so that others could copy it" },
              { n: 26, text: "What finally replaced the chronometer for finding longitude?", options: ["improved lunar tables", "cheaper sea clocks", "radio and satellite technology", "better maps of the coast"], answer: "C", why: "Radio time signals and later satellite navigation made it unnecessary.", quote: "until radio time signals, and later satellite navigation, made it unnecessary" },
            ],
          },
        },
      ],
    },
    {
      title: "The Four-Day Week",
      subtitle: "Can people do the same work in less time?",
      paragraphs: [
        { label: "A", text: "For most of the past century, the standard working week in industrialised countries has been five days and around forty hours. This pattern dates largely from the 1920s and 1930s, when campaigns by trade unions and the decisions of some major employers reduced the six-day week common in the nineteenth century. Since then, despite huge increases in productivity, the length of the working week has changed surprisingly little. Recently, however, a growing number of organisations have experimented with reducing it further, to four days." },
        { label: "B", text: "The most common model is sometimes described as '100-80-100': employees receive 100 per cent of their pay for working 80 per cent of their previous hours, in return for a commitment to maintain 100 per cent of their output. This is different from simply squeezing five days' work into four longer days, an arrangement known as a compressed week, which has existed for decades in some industries. The goal of the newer model is to reduce total working time, not merely to rearrange it." },
        { label: "C", text: "The largest trials so far have produced encouraging results. In a six-month programme in the United Kingdom in 2022, involving around 60 companies and nearly 3,000 workers, the great majority of firms chose to continue with a shorter week afterwards. Employees reported lower levels of stress and burnout, better sleep and more time for family and hobbies. Revenue at the participating companies stayed broadly the same over the period, and the number of staff leaving fell considerably." },
        { label: "D", text: "How can people do the same amount of work in fewer hours? Supporters argue that a great deal of time in a typical office week is wasted. Companies in the trials commonly cut the length and number of meetings, reduced interruptions and set aside periods for focused work without email. Some argue, too, that tired workers make more mistakes, so rest days improve the quality of work. Not everyone is convinced. Critics note that companies volunteered for the trials, so they were likely to be organisations already suited to the change, and that results from small, enthusiastic firms may not apply to the economy as a whole." },
        { label: "E", text: "The model also fits some types of work far better than others. In an office where output is measured by completed projects, it may be possible to work more efficiently. In jobs where a person must be present for a fixed number of hours, such as nursing, teaching or running a shop, a shorter week for each employee often means hiring additional staff to cover the same hours, which raises costs. Some public services that have tried shorter weeks have found it difficult to maintain service without extra spending." },
        { label: "F", text: "There is also the question of what happens over a longer period. Many of the benefits reported in trials could be partly due to novelty: employees who know they are part of an experiment may work especially hard to make it succeed. Researchers have called for longer studies that follow companies for several years. In my view, however, the evidence so far is strong enough to justify further experiments, particularly in office-based industries. The five-day week was itself once a radical idea, and it is not obvious why the arrangements of the 1930s should be the best possible pattern for work today." },
      ],
      sections: [
        {
          instruction: "Reading Passage 3 has six paragraphs, A–F. Choose the correct heading for each paragraph from the list of headings below.",
          group: {
            kind: "headings",
            options: [
              { key: "i", text: "Unanswered questions about the long term" },
              { key: "ii", text: "Why some jobs are harder to change" },
              { key: "iii", text: "A working pattern that has barely changed" },
              { key: "iv", text: "Workers demand higher pay" },
              { key: "v", text: "Positive findings from a large experiment" },
              { key: "vi", text: "Explaining the gains, and doubts about them" },
              { key: "vii", text: "Defining the new approach" },
            ],
            items: [
              { n: 27, text: "Paragraph A", answer: "iii", why: "Paragraph A says the length of the working week has changed surprisingly little.", quote: "the length of the working week has changed surprisingly little" },
              { n: 28, text: "Paragraph B", answer: "vii", why: "Paragraph B explains the '100-80-100' model and how it differs from a compressed week.", quote: "The most common model is sometimes described as '100-80-100'" },
              { n: 29, text: "Paragraph C", answer: "v", why: "Paragraph C reports encouraging results from the UK trial.", quote: "The largest trials so far have produced encouraging results." },
              { n: 30, text: "Paragraph D", answer: "vi", why: "Paragraph D explains how the work gets done and gives critics' doubts.", quote: "Not everyone is convinced." },
              { n: 31, text: "Paragraph E", answer: "ii", why: "Paragraph E explains that jobs such as nursing need staff present for fixed hours.", quote: "The model also fits some types of work far better than others." },
              { n: 32, text: "Paragraph F", answer: "i", why: "Paragraph F asks what happens over a longer period and calls for longer studies.", quote: "There is also the question of what happens over a longer period." },
            ],
          },
        },
        {
          instruction: "Choose TWO letters, A–E.",
          group: {
            kind: "multi",
            ns: [33, 34],
            text: "Which TWO methods did companies in the trials use to save time?",
            options: ["hiring temporary staff", "having fewer and shorter meetings", "using new software", "setting times when staff did not check email", "starting work earlier in the day"],
            answer: ["B", "D"],
            why: "Companies cut the length and number of meetings and set aside periods for focused work without email.",
            quote: "set aside periods for focused work without email",
          },
        },
        {
          instruction: "Do the following statements agree with the claims of the writer in Reading Passage 3? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.",
          group: {
            kind: "ynng",
            items: [
              { n: 35, text: "A compressed week reduces the total number of hours worked.", answer: "NO", why: "A compressed week squeezes five days' work into four longer days; it rearranges hours rather than reducing them.", quote: "The goal of the newer model is to reduce total working time, not merely to rearrange it." },
              { n: 36, text: "Fewer employees left the companies during the UK trial.", answer: "YES", why: "The number of staff leaving fell considerably.", quote: "the number of staff leaving fell considerably" },
              { n: 37, text: "Shorter weeks may increase costs in some public services.", answer: "YES", why: "Some public services found it hard to maintain service without extra spending.", quote: "found it difficult to maintain service without extra spending" },
              { n: 38, text: "Most workers would accept lower pay for a four-day week.", answer: "NOT GIVEN", why: "The writer does not say whether workers would accept lower pay." },
              { n: 39, text: "More trials of the four-day week should take place.", answer: "YES", why: "The writer says the evidence is strong enough to justify further experiments.", quote: "the evidence so far is strong enough to justify further experiments" },
              { n: 40, text: "The five-day week is still the best arrangement for modern workplaces.", answer: "NO", why: "The writer says it is not obvious why the 1930s pattern should be the best for work today.", quote: "it is not obvious why the arrangements of the 1930s should be the best possible pattern for work today" },
            ],
          },
        },
      ],
    },
  ],
};
