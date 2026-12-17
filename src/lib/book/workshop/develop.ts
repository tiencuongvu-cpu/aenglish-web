/** "Developing and linking ideas" for Task 1, Task 2 and Speaking. Original material written for Aenglish. See ./types.ts. */
import type { DevelopGuide } from "./types";

export const DEVELOP: Record<"task1" | "task2" | "speaking", DevelopGuide> = {
  task2: {
    intro:
      "Most Band 6 essays have enough ideas; what they lack is development. The examiner's descriptors ask for main ideas that are 'extended and supported' (Task Response) and for 'logical sequencing' with cohesion that 'attracts no attention' (Coherence and Cohesion). In practice that means fewer ideas, each taken one or two levels deeper, joined so that every sentence grows out of the one before.",
    method: [
      { move: "Claim (topic sentence)", what: "One sentence with the paragraph's single idea, answering the question directly.", example: "The strongest argument for keeping handwriting is its effect on memory." },
      { move: "Explain", what: "Answer 'why?' or 'how?' about your own claim. Go one level deeper than the obvious.", example: "Forming each letter by hand forces a child to slow down and notice the shape and order of letters." },
      { move: "Example", what: "Make it concrete: a specific group, place, situation or typical result. Specific beats general.", example: "A pupil who writes out a list of spelling words is likely to remember them better than one who taps them on a tablet." },
      { move: "Consequence", what: "Show what follows: the result, the bigger picture, who is affected.", example: "Abandoning handwriting would therefore remove a valuable learning tool." },
      { move: "Link back", what: "Tie the paragraph to your position, in new words (not a copy of the topic sentence).", example: "… rather than an outdated habit, which is why it should stay in the curriculum." },
    ],
    extend: [
      { how: "A reason behind the reason", phrases: ["This is because …", "The reason for this is that …", "…, since …"], example: "Fees deter poorer students, since they are understandably reluctant to take on heavy debts." },
      { how: "A consequence", phrases: ["As a result, …", "…, which means that …", "This, in turn, …"], example: "…, which means that talented students from low-income families may never apply." },
      { how: "A specific example", phrases: ["For instance, …", "Take … , for example.", "A … who … is likely to …"], example: "Take a nurse who has to care for her parents: flexible hours allow her to keep working." },
      { how: "A comparison or contrast", phrases: ["Whereas …, …", "Unlike …, …", "…, while …"], example: "Whereas copying once meant rewriting a book by hand, an essay can now be generated in seconds." },
      { how: "A concession and reply", phrases: ["Admittedly, …. However, …", "It is true that …, but …", "Although …, this does not mean that …"], example: "Admittedly, typing is essential. However, this is an argument for adding it, not for replacing handwriting." },
      { how: "A condition or limit", phrases: ["…, provided that …", "This is only true if …", "…, at least in …"], example: "Early language lessons work well, provided that teachers are fluent and lessons are short." },
    ],
    weak:
      "Secondly, working from home has many advantages. Employees can save time. They do not need to travel to the office. Moreover, they can spend more time with their family. Furthermore, companies can save money. In addition, it is good for the environment because there is less traffic.",
    strong:
      "Another major benefit of working from home is the time it gives back to employees. In large cities, a daily commute can easily take two hours, and removing it leaves people with more energy for both their work and their families. A parent who no longer has to leave the house at seven, for example, can take their children to school and still start work on time. This extra time is likely to make staff more satisfied, which in turn helps companies keep experienced employees.",
    changes: [
      "One idea (time) instead of five listed ideas.",
      "The idea is explained (commutes are long, so energy is saved), illustrated (a parent at seven o'clock) and followed to a consequence (staff stay).",
      "Linkers are fewer and do real work ('for example', 'which in turn'); 'Moreover, Furthermore, In addition' have gone.",
      "'This extra time' points back to the previous sentence, so the paragraph flows.",
    ],
    linking: [
      { tool: "Topic sentences", what: "Each body paragraph opens with a sentence that names its idea and connects it to the question.", example: "The chief drawback, however, is that early lessons can fail if they are badly taught." },
      { tool: "Reference", what: "Point back with this / these / such + a summary noun, or with it, they, the former, the latter.", example: "Fees discourage poorer students. This problem …  /  Such a policy …" },
      { tool: "Substitution and synonyms", what: "Avoid repeating the same noun: use a near-synonym or a pronoun.", example: "university → higher education → a degree → it" },
      { tool: "Given → new", what: "Start a sentence with what the reader already knows; end with the new information.", example: "… a single exam result. When the stakes are this high, some students …" },
      { tool: "Signals between paragraphs", what: "Show how the next paragraph relates to the last: another reason, the other side, the answer to a problem.", example: "Since cheating is driven by opportunity and pressure, effective solutions must reduce both." },
      { tool: "Linkers inside sentences", what: "Prefer linking inside sentences (because, which, while, so that) to starting every sentence with a linker.", example: "Graduates earn more, so they pay more tax, which effectively repays the cost of their degrees." },
    ],
    overuse: [
      { wrong: "Firstly, … Secondly, … Thirdly, … Lastly, …", right: "The main reason … Another factor … Finally …", why: "Mechanical counting is listed in the descriptors as a Band 6 feature." },
      { wrong: "Moreover, … Furthermore, … In addition, … Besides, …", right: "Join related points inside one sentence, or use reference ('This also …').", why: "A linker at the start of every sentence is noticeable and often wrong." },
      { wrong: "On the other hand, I also think it is good.", right: "In addition, I think it is good.", why: "'On the other hand' introduces the opposite side, not an extra point." },
      { wrong: "Besides that, the government should …", right: "The government should also …", why: "'Besides' is informal and often misused; 'also' inside the sentence is cleaner." },
      { wrong: "In conclusion, … (in the middle of the essay)", right: "Therefore, … / As a result, …", why: "Use 'In conclusion' only for the final paragraph." },
      { wrong: "However, it has some advantages. However, …", right: "Nevertheless, … / Even so, … / …, but …", why: "Vary contrast signals and don't use two in a row." },
      { wrong: "Children use phones too much. It makes them tired. It also makes them lazy. It is bad.", right: "Children use phones too much, which makes them tired and, over time, less active.", why: "Too many short sentences with unclear 'it'; combine and make reference clear." },
    ],
    exercises: [
      {
        title: "A. Go one level deeper",
        task: "Add one explanation and one example to each claim.",
        items: [
          { q: "Public transport should be free.", a: "Model: … because fares are a real burden for low-income workers, who often live furthest from the centre. A cleaner in Hà Nội who spends 15% of her wage on buses would have more money for food and rent." },
          { q: "Advertising aimed at children should be banned.", a: "Model: … since young children cannot yet tell an advert from information. A six-year-old who sees a cartoon character with a sugary drink simply believes it is good for them." },
          { q: "Museums should be free to enter.", a: "Model: … because a ticket price stops families from visiting regularly. A family with three children may visit once a year instead of once a month." },
        ],
      },
      {
        title: "B. Fix the linking",
        task: "Rewrite each pair using reference (this / these / such / which) instead of a linker at the start.",
        items: [
          { q: "Many students cheat in online exams. Moreover, cheating makes the results unreliable.", a: "Many students cheat in online exams, which makes the results unreliable." },
          { q: "Cities are building more cycle lanes. Furthermore, cycle lanes reduce traffic and pollution.", a: "Cities are building more cycle lanes. These lanes reduce both traffic and pollution." },
          { q: "Some parents give children smartphones at six. In addition, giving phones early can harm sleep.", a: "Some parents give children smartphones at six, a habit that can harm their sleep." },
        ],
      },
      {
        title: "C. Order the paragraph",
        task: "Put the sentences in the best order: (a) As a result, they are more likely to keep the habit as adults. (b) Sport at school teaches children to enjoy exercise. (c) A child who plays football every week, for instance, learns that being active is fun, not a duty. (d) This is because they try it in a relaxed setting, with friends, and without pressure to win.",
        items: [{ q: "Correct order", a: "b – d – c – a (claim → explain → example → consequence)" }],
      },
    ],
  },

  task1: {
    intro:
      "In Task 1, 'developing' means selecting and grouping information, not adding opinions. The descriptors reward a clear overview, key features 'appropriately highlighted' and data used to support them. A strong body paragraph groups related figures around one key feature and compares them; a weak one lists every number in the order it appears.",
    method: [
      { move: "Feature sentence", what: "Open the paragraph with the key feature it will show.", example: "Full-time study remained by far the most common mode throughout the period." },
      { move: "Support with data", what: "Give two or three figures that prove it, with units and years.", example: "Numbers rose steadily from 820,000 in 2005 to just over one million in 2025." },
      { move: "Compare", what: "Set the figures against another category, the start or the end.", example: "…, roughly four times the number of part-time students." },
      { move: "Notable detail", what: "Add the exception, turning point or crossover that a reader should notice.", example: "Online enrolment overtook part-time study in 2020." },
    ],
    extend: [
      { how: "Grouping similar items", phrases: ["Both A and B …", "A, B and C followed a similar pattern, …", "The remaining categories …"], example: "Coal and oil followed a similar pattern, each falling by about a third." },
      { how: "Comparing", phrases: ["…, compared with …", "…, twice as high as …", "…, whereas …"], example: "Spending on rent reached 40%, whereas food took just under a quarter." },
      { how: "Showing proportion", phrases: ["the majority of", "roughly a third", "a small minority"], example: "Roughly a third of journeys were made by bus." },
      { how: "Marking a change point", phrases: ["after peaking at …", "before levelling off", "overtook … in …"], example: "After peaking at 60% in 2010, the figure levelled off." },
      { how: "Describing a process or map stage", phrases: ["Once …, …", "… is then …", "To the north of …, …"], example: "Once the beans have been dried, they are roasted at about 200°C." },
    ],
    weak:
      "In 2005 bus was 30%. In 2010 bus was 28%. In 2015 bus was 25%. Car was 45% in 2005, 50% in 2010 and 55% in 2015. Train was 15% in 2005. Train was 14% in 2010 and 12% in 2015. Bicycle was 10% in 2005, 8% in 2010 and 8% in 2015.",
    strong:
      "The car was the most common way to travel throughout, and its share grew steadily from 45% to 55%. All the other modes, by contrast, lost ground. Bus use fell from 30% to a quarter, while the train dropped slightly from 15% to 12%. Cycling was the least popular option, declining from 10% to 8% and then remaining stable.",
    changes: [
      "The paragraph is built around one key feature (cars grew, everything else fell) instead of the order of the table.",
      "Figures are grouped and compared ('by contrast', 'while') rather than listed.",
      "Only the start and end figures are given, plus the one detail worth noticing (cycling stayed stable).",
      "Language varies: 'share', 'lost ground', 'a quarter', 'least popular'.",
    ],
    linking: [
      { tool: "Overview first", what: "Put the two or three main features in a separate overview, so the body can develop them.", example: "Overall, … , while … . The most striking change was …" },
      { tool: "One feature per paragraph", what: "Divide the body by feature or by group, never by year.", example: "Body 1: the categories that rose. Body 2: those that fell." },
      { tool: "Reference to data", what: "Use this figure / the former / the latter / the remaining … to avoid repeating names.", example: "Oil and gas both rose; the latter doubled." },
      { tool: "Comparison signals", what: "Whereas, while, by contrast, similarly, in comparison.", example: "Similarly, spending on transport …" },
      { tool: "Sequencing for processes", what: "Use stage numbers, 'once', 'after', 'at the next stage', and passive verbs.", example: "At the next stage, the mixture is heated and then cooled." },
    ],
    overuse: [
      { wrong: "In 2005 … In 2010 … In 2015 …", right: "Group by trend: rose / fell / stayed level.", why: "A year-by-year list shows no selection; Task Achievement drops." },
      { wrong: "It increased. It decreased. It increased again.", right: "Bus use fell, while car use rose.", why: "Unclear 'it' and no comparison; name the category and compare." },
      { wrong: "In conclusion, the chart shows that …", right: "Overall, …", why: "Task 1 needs an overview, not an essay-style conclusion; put it early." },
      { wrong: "Moreover, the car increased.", right: "The car, meanwhile, increased …", why: "'Moreover' adds an argument; Task 1 reports data." },
      { wrong: "First, … Second, … Third, … (for a process)", right: "First, … Next, … Once …, … Finally, …", why: "Vary sequence signals and use 'once' / 'after' to join stages." },
    ],
    exercises: [
      {
        title: "A. Group the data",
        task: "Sort each set into groups you could write one sentence about.",
        items: [
          { q: "Rice 40→20, wheat 10→25, maize 15→30, potatoes 35→25 (% of farmland, 1990→2020)", a: "Rose: wheat and maize. Fell: rice and potatoes. Key feature: rice lost its top place to maize." },
          { q: "Coal 50→20, gas 20→35, wind 0→20, solar 0→15, oil 30→10", a: "Fossil fuels except gas fell; gas and renewables rose. Key: renewables grew from nothing to over a third." },
        ],
      },
      {
        title: "B. Add a comparison",
        task: "Join each pair with whereas, while, by contrast or compared with.",
        items: [
          { q: "Men spent 2 hours a day on housework. Women spent 4.5 hours.", a: "Women spent 4.5 hours a day on housework, compared with just 2 hours for men." },
          { q: "Online sales doubled. Shop sales fell slightly.", a: "Online sales doubled, while shop sales fell slightly." },
        ],
      },
    ],
  },

  speaking: {
    intro:
      "In Speaking, development is how you keep talking with purpose. Fluency and Coherence rewards speaking 'at length' with ideas that are 'coherent' and linked with a 'range of connectives and discourse markers'. Most short answers are short because the speaker stops after the first idea. A few simple moves turn one sentence into a natural, extended answer.",
    method: [
      { move: "Answer", what: "Answer directly in the first few words.", example: "Yes, quite a lot, actually." },
      { move: "Reason", what: "Say why.", example: "…mainly because I live close to the river and it's the easiest way to relax." },
      { move: "Detail or example", what: "Add a real detail: when, where, who, how often, a small story.", example: "Most evenings I walk along the bank for about half an hour after dinner." },
      { move: "(Part 3) Other side", what: "Show the other view or an exception.", example: "That said, not everyone has a park nearby, especially in the city centre." },
      { move: "(Part 3) Round off", what: "Finish with a short summary of your view.", example: "So overall, I'd say it depends a lot on where you live." },
    ],
    extend: [
      { how: "Past and present", phrases: ["When I was younger, …, but these days …", "I used to …, whereas now …"], example: "I used to hate cooking, whereas now I cook most evenings." },
      { how: "A small story", phrases: ["Just last week, …", "I remember once …", "The last time I …"], example: "Just last week, I tried a new noodle place near my office." },
      { how: "A feeling or reaction", phrases: ["…, which was really satisfying.", "I found it a bit …", "What I like most is …"], example: "What I like most is how quiet it is early in the morning." },
      { how: "Generalising (Part 3)", phrases: ["Generally speaking, …", "Many people tend to …", "In Vietnam, …"], example: "In Vietnam, many people tend to rely on family first." },
      { how: "Speculating (Part 3)", phrases: ["I imagine that …", "It's likely that …", "In the future, … will probably …"], example: "It's likely that more people will work from home in future." },
    ],
    weak:
      "Q: Do you like reading?\nA: Yes, I like reading. I read books. Reading is good.",
    strong:
      "Q: Do you like reading?\nA: Yes, I do, although I read more on my phone than in books these days. I mostly read articles about technology on the way to work, because it's the only quiet time I get. I'd like to read more novels, actually; the last one I finished was months ago.",
    changes: [
      "The answer adds a contrast (phone vs books), a reason (quiet time on the bus) and a real detail (months ago).",
      "Natural spoken linkers ('although', 'because', 'actually') replace repetition of 'reading'.",
      "It is still short enough for Part 1 (about 20 seconds) and sounds unrehearsed.",
    ],
    linking: [
      { tool: "Spoken discourse markers", what: "Use the signals people use in conversation, not essay linkers.", example: "Well, … / Actually, … / The thing is, … / Mind you, …" },
      { tool: "Reference", what: "Use it, that, those, the place, someone like that instead of repeating nouns.", example: "My grandmother … Someone like that really …" },
      { tool: "Story signals (Part 2)", what: "Move through time clearly.", example: "At first … Then … That's when … In the end … Looking back, …" },
      { tool: "Contrast and concession", what: "Show balance naturally.", example: "…, but … / …, though. / That said, … / On the other hand, …" },
      { tool: "Paraphrase the question", what: "Start with your own words, not the examiner's.", example: "Q: Is it easy to make friends? → A: Not really, at least not once you've left school." },
    ],
    overuse: [
      { wrong: "Firstly, … Secondly, … In conclusion, …", right: "Well, … mainly because … So overall, …", why: "Essay linkers sound memorised in speech and lower Fluency marks." },
      { wrong: "Furthermore, moreover, in addition …", right: "And also … / Plus, … / On top of that, …", why: "Formal written linkers sound unnatural in conversation." },
      { wrong: "That's a very interesting question. Let me think about it.", right: "Hmm, I haven't really thought about that, but …", why: "Memorised fillers are recognised; a short, natural pause is fine." },
      { wrong: "As I said before, …", right: "(Add something new.)", why: "Repeating yourself fills time without adding ideas." },
      { wrong: "Yes. Because it is good.", right: "Yes, definitely, mainly because …", why: "Don't start with 'Because'; join the reason to the answer." },
    ],
    exercises: [
      {
        title: "A. Answer + reason + detail",
        task: "Extend each short answer to 3 sentences. Say it aloud and time it (about 20 seconds).",
        items: [
          { q: "Do you like rainy days? – No.", a: "Model: Not really, to be honest. The traffic in Hà Nội gets terrible and my motorbike trip to work takes twice as long. The only nice thing is staying in with a hot drink afterwards." },
          { q: "Do you cook? – Sometimes.", a: "Model: Sometimes, mostly at the weekend, because I don't have time during the week. My speciality is a simple chicken soup my mother taught me." },
          { q: "Do you use public transport? – Yes.", a: "Model: Yes, quite a lot, because parking in the centre is so hard. I usually take the metro to work, which is quicker than it used to be." },
        ],
      },
      {
        title: "B. Part 3: four moves",
        task: "Answer with opinion → reason → example → other side → round-off.",
        items: [
          { q: "Should children learn to cook at school?", a: "Model: I think so, mainly because many young people leave home without basic skills. In my class at university, for example, a lot of students lived on instant noodles. On the other hand, schools already have a full timetable, so it might work better as an after-school club. So overall, yes, but in a flexible way." },
        ],
      },
    ],
  },
};

/**
 * Pairs for the course units' Extra practice ("Develop and link"): the weaker and the stronger way to say the same thing.
 * Each IELTS unit gets four, in turn, so a course covers them all.
 */
export const DEVELOP_PAIRS: { weak: string; strong: string }[] = [
  { weak: "Public transport is good. Moreover, it is cheap. Furthermore, it is fast.", strong: "Public transport is cheap and often faster than driving, which makes it the obvious choice for commuters." },
  { weak: "Many young people move to cities. Cities have more jobs.", strong: "Many young people move to cities, mainly because that is where most well-paid jobs are." },
  { weak: "Fast food is unhealthy. For example, it is bad for health.", strong: "Fast food is unhealthy. A typical burger meal, for example, contains more salt than an adult should eat in a whole day." },
  { weak: "Firstly, tourism brings money. Secondly, tourism brings jobs. Thirdly, tourism brings culture.", strong: "Tourism brings money into an area, and much of it goes to local people through jobs in hotels, restaurants and transport." },
  { weak: "Governments should invest in renewable energy. In conclusion, it is important.", strong: "Governments should invest in renewable energy, since it would cut both pollution and the country's dependence on imported fuel." },
  { weak: "Some people say online learning is better. On the other hand, it is also cheaper.", strong: "Some people say online learning is better. It is certainly cheaper, but it also demands more self-discipline." },
  { weak: "Exams cause stress. Stress is bad. Students who are stressed cannot study well.", strong: "Exams cause stress, and this stress can make it harder for students to concentrate and remember what they have learnt." },
  { weak: "Working from home saves time. Working from home also saves money. Working from home is popular.", strong: "Working from home saves both time and money, which explains why it has become so popular." },
  { weak: "Admittedly, technology has disadvantages. However, technology has disadvantages too.", strong: "Admittedly, technology has some disadvantages. However, these are small compared with the benefits it brings." },
  { weak: "This problem can be solved. The government should do many things.", strong: "The most effective solution would be for the government to offer tax breaks to companies that use clean energy." },
  { weak: "In 2000, sales were 20. In 2005, sales were 25. In 2010, sales were 30. In 2015, sales were 35.", strong: "Sales rose steadily throughout the period, from 20 million in 2000 to 35 million in 2015." },
  { weak: "Coal was 50%. Gas was 20%. Wind was 0%. Solar was 0%.", strong: "Coal was by far the largest source, at half of the total, while renewables did not yet appear." },
  { weak: "Overall, the chart shows information about four countries.", strong: "Overall, Japan had the highest figure throughout, while Brazil saw the most dramatic growth." },
  { weak: "Men spent 2 hours. Women spent 4.5 hours.", strong: "Women spent more than twice as long on housework as men, at 4.5 hours a day compared with 2." },
  { weak: "First, the beans are picked. Second, the beans are dried. Third, the beans are roasted.", strong: "Once the beans have been picked, they are dried in the sun and then roasted at around 200°C." },
  { weak: "The car park was there in 2000. In 2020 the car park was not there. There was a hospital.", strong: "By 2020, the car park had been replaced by a hospital." },
  { weak: "Bus use decreased. It decreased from 30% to 25%. Car use increased.", strong: "Bus use fell from 30% to a quarter, while car use rose." },
  { weak: "Yes. Because I like it.", strong: "Yes, I really do, mainly because it helps me relax after work." },
  { weak: "Firstly, I like my hometown. Secondly, it has good food. In conclusion, I like it.", strong: "I love my hometown, partly because of the food. The street noodles there are the best I've ever had." },
  { weak: "That's a very interesting question. Let me think about it.", strong: "Hmm, I haven't really thought about that before, but I'd say …" },
  { weak: "I like reading. Reading is good. I read many books.", strong: "I like reading, although these days I read more on my phone than in books." },
  { weak: "In my country, everybody always eats rice.", strong: "In Vietnam, most families tend to eat rice at least once a day." },
  { weak: "Furthermore, moreover, I also like cooking.", strong: "On top of that, I've started cooking more at the weekends." },
  { weak: "Yes, I think so.", strong: "Yes, I think so. Young people today are under far more pressure than their parents were, for example from social media." },
];

/** Claims to extend (Extra practice, open task): the model shows one way to go one level deeper. */
export const DEVELOP_CLAIMS: { q: string; answer: string }[] = [
  ...DEVELOP.task2.exercises[0].items.map((x) => ({ q: x.q, answer: x.a.replace(/^Model: /, "") })),
  { q: "Cities should limit the number of cars.", answer: "… because traffic jams waste millions of working hours. A commuter in Hà Nội may spend two hours a day in traffic, time that could be spent with family or at work." },
  { q: "Students should do unpaid work in the community.", answer: "… since it teaches responsibility in a way a classroom cannot. A teenager who helps at a care home learns patience and sees how others live." },
  { q: "Older people should keep working after 65.", answer: "… because work gives them purpose and social contact. A retired engineer who mentors young staff keeps active and passes on skills that would otherwise be lost." },
];
