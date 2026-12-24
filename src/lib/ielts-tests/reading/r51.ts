import type { ReadingTest } from "../types";

/** Academic Reading Test 51. Original passages written for Aenglish. */
export const R51: ReadingTest = {
  id: "reading-51",
  skill: "reading",
  title: "Academic Reading Test 51",
  topics: ["The history of chewing gum", "Why earthquakes are so hard to predict", "Can economic growth and nature go together?"],
  level: "Band 6–7",
  passages: [
    {
      title: "A Sticky History",
      subtitle: "People have chewed resins and saps for thousands of years. The modern packet of gum is a much more recent invention.",
      paragraphs: [
        {
          text: "Few everyday products seem as modern as chewing gum, with its bright packets and artificial flavours. Yet the habit of chewing something that is not meant to be swallowed is extremely old. Archaeologists working in northern Europe have found lumps of birch-bark tar, some of them several thousand years old, that still carry the marks of human teeth, and some of the marks appear to have been made by children or teenagers. The tar may have been chewed to soften it before it was used as a glue for fixing stone blades to wooden handles, but some researchers think it was also chewed for pleasure, or to ease toothache, since birch tar contains substances that kill bacteria.",
        },
        {
          text: "In the ancient Mediterranean, the Greeks chewed mastic, a resin collected from a small evergreen tree that grows especially well on the island of Chios. It was valued for freshening the breath, and mastic is still produced on the island today. On the other side of the Atlantic, the Maya and later the Aztecs chewed chicle, a gum made from the sap of the sapodilla tree. Workers cut zigzag lines into the bark, collected the white sap that ran out and boiled it until it thickened. According to some historians, the Aztecs also had firm ideas about who could chew in public: it was considered acceptable for children and unmarried women, but other adults who did so openly risked being seen as ill-mannered.",
        },
        {
          text: "In North America, many Native American peoples chewed the hardened resin of spruce trees, and European settlers in New England adopted the custom. In 1848 a man named John Curtis began selling lumps of spruce resin in the state of Maine, and he is usually described as the first person to make chewing gum as a commercial product. Spruce gum had drawbacks, however. It tasted strongly of the forest, it could be bitter, and good supplies became harder to find as forests were cleared. Curtis and others soon turned to paraffin wax, which they sweetened and flavoured. Wax gum was cheaper, but it had little elasticity and soon lost its texture in the mouth.",
        },
        {
          text: "The modern product, according to the usual account, began with a failed experiment. In the 1860s Antonio López de Santa Anna, a former leader of Mexico then living in exile near New York, brought a supply of chicle with him. An inventor named Thomas Adams spent months trying to use it in place of rubber in products such as tyres and boots, but the material would not harden properly. Rather than throw away his stock, Adams remembered that Santa Anna liked to chew the substance, and in the early 1870s he began selling small pieces of boiled chicle as gum. It was smoother and more elastic than spruce or wax, and it held its shape for much longer. Adams's first gum had no flavour at all; liquorice, mint and fruit flavours were added by his company and its rivals over the following decades.",
        },
        {
          text: "It was salesmanship, more than invention, that turned gum into a national habit. William Wrigley Jr. arrived in Chicago in 1891 to sell soap, and he offered baking powder as a free gift to shopkeepers who placed orders. When the baking powder proved more popular than the soap, he switched to selling it, this time offering two packets of chewing gum with every can. Once again the free gift was what customers really wanted, and by 1893 Wrigley was selling gum under his own name. He spent enormous sums on advertising, and in one campaign in 1915 his company posted free gum to more than a million Americans whose names appeared in telephone directories.",
        },
        {
          text: "Bubble gum required a further breakthrough. An early version produced in 1906 was so sticky that it clung to the face when a bubble burst, and it was never a commercial success. The problem was solved in 1928 by Walter Diemer, an accountant at a Philadelphia gum company who experimented with recipes in his spare time. His mixture was less sticky and stretched without tearing, so that it could be blown into large bubbles. It was coloured pink, it is said, simply because pink was the only food colouring he had to hand, and pink has remained the standard colour of bubble gum ever since. During the Second World War, chewing gum was included in the rations of American soldiers, who handed it out wherever they went and helped to spread the habit around the world.",
        },
        {
          text: "By the middle of the twentieth century, demand had grown far beyond what the forests of Mexico and Central America could supply, and manufacturers gradually replaced chicle with synthetic gum bases made from plastics and rubbers produced from oil. Most gum today contains no tree sap at all, which is one reason why discarded pieces do not break down and stick so stubbornly to pavements. Singapore banned the import and sale of chewing gum in 1992, partly because pieces stuck to the doors of trains had caused delays, although gums with a health purpose have been sold through pharmacies there since 2004. Meanwhile, sugar-free gum has found a new role: chewing it after meals increases the flow of saliva, which helps to protect teeth from decay.",
        },
      ],
      sections: [
        {
          instruction: "Do the following statements agree with the information given in Reading Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.",
          group: {
            kind: "tfng",
            items: [
              { n: 1, text: "Researchers agree that birch-bark tar was chewed only in order to prepare it for use as a glue.", answer: "FALSE", why: "Chewing to soften the tar for glue is only one possibility; some researchers think it was also chewed for pleasure or to ease toothache.", quote: "some researchers think it was also chewed for pleasure, or to ease toothache", para: "\"agree ... only\" to prepare glue contradicts \"some researchers think it was also chewed for pleasure\"", trap: "The glue explanation does appear in the passage, so the first half of the statement looks familiar. The words \"agree\" and \"only\" make it wrong.", tip: "Underline strong words such as \"only\", \"all\" and \"agree\"; they are often what turns a statement FALSE." },
              { n: 2, text: "Mastic from Chios was sold throughout the ancient Mediterranean.", answer: "NOT GIVEN", why: "The passage says the Greeks chewed mastic and that the tree grows well on Chios, but it says nothing about mastic being traded or sold across the region.", para: "Where mastic grew and what it was used for are given; trade across the Mediterranean is not.", trap: "\"In the ancient Mediterranean\" and \"Chios\" are both in the paragraph, so it is easy to join them into a claim about trade.", tip: "Do not join two facts from the passage to make a third one; NOT GIVEN often hides in that gap." },
              { n: 3, text: "Chicle was obtained by cutting into the bark of the sapodilla tree.", answer: "TRUE", why: "Workers cut zigzag lines into the bark and collected the sap that ran out, which was then boiled to make chicle.", quote: "Workers cut zigzag lines into the bark, collected the white sap that ran out", para: "\"cutting into the bark\" = \"cut zigzag lines into the bark\"; \"obtained\" = \"collected\"", trap: "The statement does not mention boiling, but leaving out a step does not make it FALSE.", tip: "A TRUE statement may describe only part of a process; check that nothing in it is contradicted." },
              { n: 4, text: "Paraffin wax gum was more expensive than spruce gum.", answer: "FALSE", why: "The passage says wax gum was cheaper; its problem was its poor texture, not its cost.", quote: "Wax gum was cheaper", para: "\"more expensive\" contradicts \"was cheaper\"", trap: "The paragraph lists problems with wax gum, so you may expect cost to be one of them. The only problem given is texture.", tip: "When a statement compares two things, find the comparative word in the passage (cheaper, faster) and check its direction." },
              { n: 5, text: "Thomas Adams first tried to use chicle as a substitute for rubber.", answer: "TRUE", why: "Adams spent months trying to use chicle in place of rubber in tyres and boots before he sold it as gum.", quote: "spent months trying to use it in place of rubber in products such as tyres and boots", para: "\"as a substitute for rubber\" = \"in place of rubber\"; \"first tried\" = before he \"began selling\" it as gum", trap: "The experiment failed, but the statement is only about what Adams tried to do, not whether it worked.", tip: "\"In place of\", \"instead of\" and \"as a substitute for\" are common paraphrases of each other." },
              { n: 6, text: "Adams sold his chewing gum at a lower price than spruce gum.", answer: "NOT GIVEN", why: "The passage compares Adams's gum with spruce and wax for smoothness, elasticity and shape, but never mentions its price.", para: "Texture is compared (\"smoother and more elastic\"); price is not.", trap: "Price is mentioned for wax gum in the previous paragraph, so you may think a price comparison is also made here.", tip: "Check that the passage compares the same feature as the statement; a different comparison does not count." },
            ],
          },
        },
        {
          instruction: "Complete the notes below. Choose ONE WORD AND/OR A NUMBER from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD AND/OR A NUMBER",
            title: "Chewing gum from 1891",
            lines: [
              "## William Wrigley Jr.",
              "- went to Chicago in 1891 to sell {7}",
              "- gave away gum with cans of baking powder",
              "- in 1915, posted free gum to people listed in telephone {8}",
              "## Bubble gum",
              "- a version made in 1906 failed because it was too {9}",
              "- a successful recipe was created in {10} by an accountant",
              "- it was pink because no other food {11} was available",
              "- spread worldwide partly because it was included in soldiers' {12} during the Second World War",
              "## Gum today",
              "- usually made with synthetic gum bases, not tree sap",
              "- sugar-free gum chewed after meals increases the flow of {13}",
            ],
            answers: {
              7: { a: ["soap"], why: "Wrigley arrived in Chicago in 1891 to sell soap; baking powder was first a free gift.", quote: "William Wrigley Jr. arrived in Chicago in 1891 to sell soap", para: "\"went to Chicago ... to sell\" = \"arrived in Chicago ... to sell\"", trap: "Baking powder is in the same sentence, but it began as a free gift, and \"baking powder\" is also two words, over the limit.", tip: "Read the notes around the gap: the next line mentions baking powder, so the gap needs something different." },
              8: { a: ["directories"], why: "In 1915 Wrigley's company posted free gum to people whose names appeared in telephone directories.", quote: "whose names appeared in telephone directories", para: "\"people listed in telephone\" = \"Americans whose names appeared in telephone\"", trap: "\"Directory\" without the s is wrong here; the passage uses the plural for many books.", tip: "Copy the word exactly as it appears, including a plural -s or -ies ending." },
              9: { a: ["sticky"], why: "The 1906 bubble gum was so sticky that it clung to the face, and it never sold well.", quote: "An early version produced in 1906 was so sticky that it clung to the face when a bubble burst", para: "\"failed\" = \"was never a commercial success\"; \"too sticky\" = \"so sticky that\"", trap: "\"Less sticky\" appears later, but that describes the successful 1928 recipe.", tip: "Dates in notes help you find the right sentence quickly; scan for 1906 before reading." },
              10: { a: ["1928"], why: "The problem was solved in 1928 by Walter Diemer, an accountant.", quote: "The problem was solved in 1928 by Walter Diemer, an accountant", para: "\"a successful recipe was created\" = \"The problem was solved\"", trap: "1906 is the date of the failed version, given just before.", tip: "When two dates are close together, match each one to the event the notes describe." },
              11: { a: ["colouring", "coloring"], why: "The gum was pink because pink was the only food colouring Diemer had to hand.", quote: "pink was the only food colouring he had to hand", para: "\"no other food colouring was available\" = \"the only food colouring he had to hand\"", trap: "\"Colour\" fits the meaning loosely, but the phrase in the passage is \"food colouring\".", tip: "Negative paraphrase: \"no other ... was available\" means the same as \"the only ...\"." },
              12: { a: ["rations"], why: "Gum was included in the rations of American soldiers, who handed it out and spread the habit.", quote: "chewing gum was included in the rations of American soldiers", para: "\"included in soldiers' rations\" = \"included in the rations of American soldiers\"", trap: "\"Habit\" is in the same sentence, but the habit was spread, not something gum was included in.", tip: "Check grammar: after \"soldiers'\" you need a noun belonging to them." },
              13: { a: ["saliva"], why: "Chewing sugar-free gum after meals increases the flow of saliva, which helps protect teeth.", quote: "chewing it after meals increases the flow of saliva", para: "\"increases the flow of\" is copied from the passage", trap: "\"Teeth\" and \"decay\" come straight after, but they are what saliva protects, not what flows.", tip: "In the last gap of a set, the answer is usually near the end of the passage." },
            },
          },
        },
      ],
    },
    {
      title: "Why Earthquakes Defy Prediction",
      subtitle: "Scientists understand why earthquakes happen. Saying when the next one will strike is another matter.",
      paragraphs: [
        {
          label: "A",
          text: "Every year the world experiences more than a dozen earthquakes of magnitude 7 or above, each capable of destroying towns and killing thousands of people. Scientists can explain in great detail why they happen: the plates that make up the Earth's outer shell move slowly past one another, stress builds up along the faults where they meet, and eventually the rock gives way. Seismologists can also say, with considerable confidence, which regions are most at risk. What they cannot do, despite more than a century of effort, is predict an earthquake in the sense that most people understand the word. A useful prediction would have to state the place, the size and the time of a future earthquake, and it would have to be precise enough for people to act on, for example by leaving their homes for a few days. No method has yet passed this test reliably.",
        },
        {
          label: "B",
          text: "The most famous apparent success came in China in 1975. That winter, the area around the city of Haicheng experienced a series of small tremors, along with reports of changes in well water and unusual animal behaviour. Local officials ordered many people out of their homes, and on 4 February a magnitude 7.3 earthquake struck. Around 2,000 people died, but the toll would almost certainly have been far higher without the evacuation. Yet the success was not repeated. The following year, a larger earthquake hit the city of Tangshan without any warning at all, killing at least 240,000 people. Later studies of Haicheng suggested that officials had been helped by an unusually long and intense sequence of foreshocks, small earthquakes that come before a larger one, and that the decision to evacuate owed as much to local judgement as to any scientific method.",
        },
        {
          label: "C",
          text: "Foreshocks might seem to offer an obvious solution, but they create a basic difficulty. A small earthquake can only be identified as a foreshock after the larger earthquake has happened. At the time, it looks exactly like the thousands of other small earthquakes that are not followed by anything bigger. Moreover, many large earthquakes are not preceded by foreshocks at all. Other possible warning signs share the same weakness. Over the years, researchers have reported changes in the amount of radon gas escaping from the ground, in the electrical properties of rocks and in the level of water in wells before particular earthquakes, and stories about animals behaving strangely are told after almost every major disaster. But when such signals are examined systematically, they turn out either to appear before only some earthquakes or to appear frequently when no earthquake follows. A warning sign that is wrong most of the time is of little practical value.",
        },
        {
          label: "D",
          text: "Some seismologists hoped that earthquakes might follow regular cycles. The best-known test of this idea took place at Parkfield, a small town on the San Andreas Fault in California, where moderate earthquakes of about magnitude 6 had occurred in 1857, 1881, 1901, 1922, 1934 and 1966. The interval between them averaged roughly 22 years, and in 1985 the United States Geological Survey announced that the next one would very probably occur before 1993. The area was surrounded with instruments designed to record every stage of the event. The earthquake finally arrived in 2004, more than a decade late, and the instruments detected no clear signal in the days and hours beforehand. For many researchers, Parkfield was a lesson that even the most regular-looking fault does not keep to a timetable.",
        },
        {
          label: "E",
          text: "Why should earthquakes be so stubborn? Part of the answer lies in what happens deep underground. Most damaging earthquakes begin at depths of 10 to 20 kilometres, well beyond the boreholes used to study faults, which reach only a few kilometres, so scientists cannot directly measure the stress or the strength of the rock where a rupture starts. Faults are also far from uniform: they are made up of rough, irregular patches, some of which slip easily while others lock together. Many seismologists now believe that every earthquake starts small, and that whether a rupture stops after a few metres or races along a fault for hundreds of kilometres depends on the conditions it meets along the way. If that is correct, then the size of an earthquake may not be decided until it is already happening, and no measurement taken in advance could reveal it.",
        },
        {
          label: "F",
          text: "For these reasons, most scientists have shifted their effort away from prediction towards two more modest goals. The first is forecasting, which estimates the probability of an earthquake in a region over a period of decades. Such forecasts suggest, for instance, that the San Francisco Bay Area has roughly a 70 per cent chance of experiencing an earthquake of magnitude 6.7 or larger within thirty years. These figures cannot tell anyone when to leave home, but they are invaluable for setting building codes and insurance prices. The second goal is early warning. When an earthquake begins, it sends out fast but fairly harmless waves, followed by slower waves that cause most of the shaking. Sensors near the source can detect the first waves and send an alert electronically, giving people further away anything from a few seconds to perhaps a minute before the strong shaking arrives. Japan has operated such a system across the country since 2007, allowing trains to brake and surgeons to pause operations. It is not prediction, but it may be the most that science can honestly offer.",
        },
      ],
      sections: [
        {
          instruction: "Reading Passage 2 has six paragraphs, A–F. Choose the correct heading for each paragraph from the list of headings below.",
          group: {
            kind: "headings",
            options: [
              { key: "i", text: "What a genuine prediction would require" },
              { key: "ii", text: "A success that was not repeated" },
              { key: "iii", text: "Signals that cannot be trusted" },
              { key: "iv", text: "A fault that failed to keep time" },
              { key: "v", text: "Conditions hidden far below the surface" },
              { key: "vi", text: "More realistic aims for science" },
              { key: "vii", text: "Why some regions face greater danger" },
              { key: "viii", text: "Animal behaviour as the most promising warning" },
            ],
            items: [
              { n: 14, text: "Paragraph A", answer: "i", why: "Paragraph A explains that a useful prediction must give the place, size and time precisely enough for people to act, and that no method has managed this.", quote: "A useful prediction would have to state the place, the size and the time of a future earthquake", para: "\"What a genuine prediction would require\" = \"A useful prediction would have to state\"", trap: "Heading vii is tempting because the paragraph says scientists know which regions are at risk, but it does not explain why those regions face danger.", tip: "The main idea is often built up to at the end of a paragraph, after some background." },
              { n: 15, text: "Paragraph B", answer: "ii", why: "Paragraph B describes the Haicheng evacuation, then says the success was not repeated when Tangshan was hit without warning.", quote: "Yet the success was not repeated.", para: "\"A success that was not repeated\" = \"the success was not repeated\"", trap: "Animal behaviour is mentioned at Haicheng, but only as one report among others, so heading viii does not cover the paragraph.", tip: "\"Yet\" and \"However\" in the middle of a paragraph often mark the point the heading is about." },
              { n: 16, text: "Paragraph C", answer: "iii", why: "Paragraph C shows that foreshocks, radon, rock changes and animal stories are unreliable: they appear before only some earthquakes or when none follows.", quote: "A warning sign that is wrong most of the time is of little practical value.", para: "\"Signals that cannot be trusted\" = signs that are \"wrong most of the time\"", trap: "Animals are mentioned here, but as one unreliable sign, not the most promising one; heading viii says the opposite.", tip: "A heading that praises something can be a trap when the paragraph criticises it." },
              { n: 17, text: "Paragraph D", answer: "iv", why: "Paragraph D tells how the expected Parkfield earthquake came more than a decade late, showing that faults do not follow a timetable.", quote: "even the most regular-looking fault does not keep to a timetable", para: "\"failed to keep time\" = \"does not keep to a timetable\"", trap: "The list of dates may suggest the paragraph is about regular cycles working, but its point is that the cycle failed.", tip: "Use the paragraph's final sentence to check what the example was meant to show." },
              { n: 18, text: "Paragraph E", answer: "v", why: "Paragraph E explains that earthquakes start 10 to 20 kilometres down, where stress and rock strength cannot be measured, and that fault conditions decide their size.", quote: "so scientists cannot directly measure the stress or the strength of the rock where a rupture starts", para: "\"Conditions hidden far below the surface\" = conditions \"deep underground\" that \"cannot directly\" be measured", trap: "The paragraph opens with a question, which can make it look like a summary; the answer that follows is about hidden conditions underground.", tip: "When a paragraph starts with a question, the heading usually matches the answer to it." },
              { n: 19, text: "Paragraph F", answer: "vi", why: "Paragraph F says scientists have moved from prediction to two more modest goals: forecasting and early warning.", quote: "most scientists have shifted their effort away from prediction towards two more modest goals", para: "\"More realistic aims\" = \"more modest goals\"", trap: "Building codes and Japan's trains are details of the two goals, not the main idea.", tip: "\"Modest\" and \"realistic\" both describe aims that are smaller but achievable." },
            ],
          },
        },
        {
          instruction: "Look at the following statements and the list of places below. Match each statement with the correct place, A–E. You may use any letter more than once.",
          group: {
            kind: "match",
            prompt: "Places",
            reuse: true,
            options: [
              { key: "A", text: "Haicheng" },
              { key: "B", text: "Tangshan" },
              { key: "C", text: "Parkfield" },
              { key: "D", text: "the San Francisco Bay Area" },
              { key: "E", text: "Japan" },
            ],
            items: [
              { n: 20, text: "Officials moved people away from their homes before a major earthquake.", answer: "A", why: "At Haicheng, local officials ordered many people out of their homes before the magnitude 7.3 earthquake struck.", quote: "Local officials ordered many people out of their homes", para: "\"moved people away from their homes\" = \"ordered many people out of their homes\"", trap: "Tangshan is in the same paragraph, but there the earthquake came \"without any warning at all\", so nobody was moved.", tip: "When two places share a paragraph, read each sentence to see which place it belongs to." },
              { n: 21, text: "An expected earthquake arrived much later than scientists had said it would.", answer: "C", why: "The Parkfield earthquake was predicted before 1993 but arrived in 2004, more than a decade late.", quote: "The earthquake finally arrived in 2004, more than a decade late", para: "\"much later than scientists had said\" = \"more than a decade late\" after the 1985 announcement", trap: "Tangshan was also unexpected, but it was never predicted at all, so it could not arrive late.", tip: "\"Late\" needs an earlier expected date; check that the passage gives one." },
              { n: 22, text: "Equipment set up to study an earthquake recorded no clear warning before it happened.", answer: "C", why: "Instruments surrounded Parkfield, but they detected no clear signal in the days and hours before the 2004 earthquake.", quote: "the instruments detected no clear signal in the days and hours beforehand", para: "\"Equipment set up\" = \"surrounded with instruments\"; \"no clear warning\" = \"no clear signal\"", trap: "Tangshan had no warning either, but no instruments are mentioned there. The statement is about equipment.", tip: "In matching tasks a letter can be the answer twice; do not rule a place out because you have used it." },
              { n: 23, text: "A long-term estimate for this place helps to decide how buildings should be constructed.", answer: "D", why: "The 30-year forecast for the San Francisco Bay Area is used for setting building codes and insurance prices.", quote: "they are invaluable for setting building codes and insurance prices", para: "\"A long-term estimate\" = a forecast over \"thirty years\"; \"how buildings should be constructed\" = \"building codes\"", trap: "Parkfield is also in California, but the forecast with a probability is given for the Bay Area.", tip: "Learn common paraphrases: \"building codes\" are rules about how buildings must be made." },
              { n: 24, text: "Its warning system gives people a short time to stop certain activities before strong shaking.", answer: "E", why: "Japan's national early-warning system lets trains brake and surgeons pause operations before the strong shaking arrives.", quote: "allowing trains to brake and surgeons to pause operations", para: "\"stop certain activities\" = \"trains to brake and surgeons to pause operations\"", trap: "Haicheng had a warning of a kind, but it came from officials' decisions over days, not from an alert system.", tip: "Look for examples in the passage that match a general phrase in the question (\"certain activities\")." },
            ],
          },
        },
        {
          instruction: "Choose TWO letters, A–E.",
          group: {
            kind: "multi",
            ns: [25, 26],
            text: "Which TWO statements about earthquake early warning systems are made in the passage?",
            options: [
              "They detect the slower waves that cause most of the shaking.",
              "They may give people up to about a minute before strong shaking.",
              "They depend on sensors close to where an earthquake begins.",
              "They can tell people several days ahead to leave their homes.",
              "They were invented by scientists in Japan.",
            ],
            answer: ["B", "C"],
            why: "Sensors near the source pick up the first, fast waves and send an alert, giving people from a few seconds to perhaps a minute before strong shaking.",
            quote: "Sensors near the source can detect the first waves and send an alert electronically, giving people further away anything from a few seconds to perhaps a minute before the strong shaking arrives.",
            para: "\"close to where an earthquake begins\" = \"near the source\"; \"up to about a minute\" = \"perhaps a minute\"",
            trap: "A reverses the order: sensors detect the fast first waves, not the slow ones. Japan uses such a system, but the passage never says it invented one (E).",
            tip: "For \"choose TWO\", test every option against the same sentence; reject any that reverse the facts or add a claim not stated.",
          },
        },
      ],
    },
    {
      title: "Can the Economy Grow Without Costing the Earth?",
      subtitle: "A writer considers whether rising output and a healthy natural world can go together.",
      paragraphs: [
        {
          text: "For most of the past two centuries, economic growth and damage to the natural world have moved together. As output rose, forests were cleared, rivers polluted and the atmosphere filled with carbon dioxide. It is therefore not surprising that the relationship between the two has become one of the most fiercely argued questions in economics. On one side stand the advocates of 'green growth', who believe that clever policy and new technology will allow economies to keep expanding while their impact on nature shrinks. On the other stand the supporters of 'degrowth', who argue that in wealthy countries, at least, the economy will have to become smaller if ecosystems are to survive. Both camps, in my view, are asking the wrong question, although each has hold of an important part of the truth.",
        },
        {
          text: "The case for green growth rests on a concept known as decoupling. Relative decoupling occurs when environmental damage rises more slowly than output; absolute decoupling occurs when damage actually falls while the economy continues to grow. Relative decoupling is common and largely uncontroversial: as economies shift from heavy industry towards services, each unit of income tends to require less energy. Absolute decoupling is rarer, but it is real. In recent decades a number of wealthy countries, including Britain and Sweden, have increased their output while reducing the carbon dioxide emitted within their borders. For green-growth advocates, this is proof that the old link has been broken, and that what some countries have done, others can follow.",
        },
        {
          text: "Critics point out several weaknesses in this evidence. First, the figures usually count only emissions produced at home. When a country closes its factories and imports steel and electronics instead, its own emissions fall, but the pollution has merely moved elsewhere. Measured by what their citizens consume rather than what they produce, the improvement in many rich countries is considerably smaller, although in several cases it has not disappeared altogether. Second, carbon is only one measure of environmental harm. The quantity of raw materials the world extracts each year, from metals and minerals to timber and crops, has risen almost in step with global income, and the conversion of wild land into farms, the main cause of the loss of species, shows little sign of being decoupled at all. Third, the pace matters. Cutting emissions by one or two per cent a year while the economy grows is an achievement, but it is far slower than what scientists say is needed to limit global warming.",
        },
        {
          text: "There is also the stubborn problem known as the rebound effect. In 1865 the English economist William Stanley Jevons observed that more efficient steam engines had not reduced Britain's consumption of coal; by making coal cheaper to use, they had encouraged people to use far more of it. Modern examples are easy to find. Cars have become much more fuel-efficient, yet many drivers have responded by buying larger vehicles and driving greater distances. Efficiency on its own, then, is not a reliable route to lower impact; it can simply make growth cheaper.",
        },
        {
          text: "Does this mean that the degrowth camp is right? I am not convinced. Its supporters are correct that the endless expansion of material consumption is impossible on a finite planet, and they deserve credit for asking what an economy is actually for. But a deliberate reduction in output, pursued as a goal, would be extraordinarily difficult to manage. In the economies we know, falling output has meant recession: lost jobs, unpaid debts and, frequently, political instability, none of which tends to produce governments willing to spend money on protecting forests or rivers. It is also hard to see how such a programme could win the support of voters, and the argument has little to say to the billions of people in poorer countries for whom growth still means escaping hunger and illness.",
        },
        {
          text: "The more useful approach, I would argue, is to stop treating the rate of growth as the thing to be managed at all. Gross domestic product, the standard measure of output, was never designed to measure wellbeing, and it ignores the depletion of natural assets entirely: a forest cut down and sold adds to GDP, while a forest left standing contributes nothing, however much clean water and wildlife it supports. Governments should instead set direct limits on the things that matter, such as the volume of carbon emitted, the area of wild land converted and the quantity of fish taken from the sea, and enforce them through prices, regulation and protected areas. Whether the economy grows within those limits then becomes a secondary question. If innovation allows output to rise while the limits are respected, so much the better; if it does not, the limits should still take priority.",
        },
        {
          text: "This position has been criticised as a way of avoiding the argument, but I believe the opposite is true. It moves the debate away from a figure that tells us little about nature and towards measures that tell us a great deal. Some countries have already begun to publish 'natural capital' accounts, which record changes in their soils, forests and water alongside their economic statistics, and these deserve far wider adoption. The question is not whether economies can grow without harming nature; on present evidence, some can, for a while and in some respects. The real question is whether societies are prepared to set limits and keep to them, whatever happens to growth.",
        },
      ],
      sections: [
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              { n: 27, text: "In the first paragraph, the writer suggests that the supporters of green growth and of degrowth", options: ["agree with each other more than they realise.", "each understand only part of the issue.", "are mainly concerned with poorer countries.", "have failed to explain the terms they use."], answer: "B", why: "The writer says both camps ask the wrong question, but each has hold of an important part of the truth.", quote: "each has hold of an important part of the truth", para: "\"each understand only part of the issue\" = \"each has hold of an important part of the truth\" while \"asking the wrong question\"", trap: "Both camps are criticised together, which may suggest A, but the writer never says they secretly agree.", tip: "In multiple choice, find the writer's own comment (\"in my view\") rather than the description of others." },
              { n: 28, text: "What does the writer say about absolute decoupling?", options: ["It is more common than relative decoupling.", "It has taken place in some countries.", "It happens only when industry is replaced by services.", "It cannot be measured with any accuracy."], answer: "B", why: "Absolute decoupling is rarer than relative decoupling but real: some wealthy countries have grown while cutting emissions.", quote: "Absolute decoupling is rarer, but it is real.", para: "\"has taken place in some countries\" = \"is real\", with Britain and Sweden as examples", trap: "The move from industry to services is linked to relative decoupling, not given as the only cause of absolute decoupling (C).", tip: "Keep similar terms apart: note which facts the passage attaches to each one (relative, absolute)." },
              { n: 29, text: "What point does the writer make about measuring emissions by what citizens consume?", options: ["It shows that rich countries have made no progress at all.", "It shows a smaller improvement than figures based on production.", "It is harder to calculate than figures based on production.", "It is now the method preferred by most governments."], answer: "B", why: "Measured by consumption, the improvement in many rich countries is considerably smaller, though not always gone.", quote: "the improvement in many rich countries is considerably smaller, although in several cases it has not disappeared altogether", para: "\"a smaller improvement\" = \"considerably smaller\"", trap: "A goes too far: the passage says the improvement \"has not disappeared altogether\" in several cases.", tip: "Watch for options that exaggerate (\"no progress at all\"); the passage often uses a softer word." },
              { n: 30, text: "The writer mentions William Stanley Jevons in order to show that", options: ["coal was the most important fuel in nineteenth-century Britain.", "greater efficiency can lead people to use more of a resource.", "economists have long supported the idea of green growth.", "the steam engines of his time caused serious pollution."], answer: "B", why: "Jevons noticed that more efficient steam engines made coal cheaper to use and so increased its consumption, an example of the rebound effect.", quote: "by making coal cheaper to use, they had encouraged people to use far more of it", para: "\"greater efficiency can lead people to use more\" = \"more efficient steam engines ... encouraged people to use far more\"", trap: "Coal and steam engines are in the example, but the writer is not making a point about coal's importance or pollution.", tip: "\"In order to show\" questions ask about purpose: look at the idea the example supports (here, the rebound effect)." },
            ],
          },
        },
        {
          instruction: "Do the following statements agree with the claims of the writer in Reading Passage 3? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.",
          group: {
            kind: "ynng",
            items: [
              { n: 31, text: "Reducing emissions by one or two per cent a year is fast enough to meet scientific targets on global warming.", answer: "NO", why: "The writer says such cuts are an achievement but far slower than what scientists say is needed.", quote: "it is far slower than what scientists say is needed to limit global warming", para: "\"fast enough\" contradicts \"far slower than what scientists say is needed\"", trap: "The writer calls the cuts \"an achievement\", which sounds positive, but the next clause says they are too slow.", tip: "After \"but\", the writer usually gives the opinion that counts." },
              { n: 32, text: "Supporters of degrowth have been right to question the purpose of an economy.", answer: "YES", why: "The writer is not convinced by degrowth but says its supporters deserve credit for asking what an economy is for.", quote: "they deserve credit for asking what an economy is actually for", para: "\"right to question the purpose of an economy\" = \"deserve credit for asking what an economy is actually for\"", trap: "The writer rejects degrowth overall (\"I am not convinced\"), so you may answer NO; but this one point is praised.", tip: "A writer can disagree with a group overall and still agree with one of its points; judge each statement separately." },
              { n: 33, text: "A planned reduction in economic output would be fairly easy for governments to manage.", answer: "NO", why: "The writer says a deliberate reduction in output would be extraordinarily difficult to manage.", quote: "a deliberate reduction in output, pursued as a goal, would be extraordinarily difficult to manage", para: "\"fairly easy\" contradicts \"extraordinarily difficult\"; \"planned\" = \"deliberate\"", trap: "Do not choose NOT GIVEN just because the statement adds \"for governments\"; the writer's claim about difficulty covers it.", tip: "\"Deliberate\", \"planned\" and \"intentional\" are common paraphrases." },
              { n: 34, text: "For many people in poorer countries, economic growth still matters a great deal.", answer: "YES", why: "The writer says that for billions in poorer countries, growth still means escaping hunger and illness.", quote: "for whom growth still means escaping hunger and illness", para: "\"still matters a great deal\" = \"still means escaping hunger and illness\"", trap: "This sentence is part of the writer's criticism of degrowth, but it is still a claim the writer makes.", tip: "A claim the writer uses to support an argument is still the writer's view." },
              { n: 35, text: "Protected areas are the most effective way to conserve wildlife.", answer: "NOT GIVEN", why: "The writer lists prices, regulation and protected areas as ways to enforce limits but never says which works best.", para: "Protected areas are listed as one tool among three; no ranking is given.", trap: "Protected areas are mentioned, and wildlife appears in the same paragraph, so the statement feels familiar.", tip: "A superlative (\"the most effective\") needs a matching comparison in the passage; a simple list is not one." },
            ],
          },
        },
        {
          instruction: "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD ONLY",
            title: "The writer's proposal",
            lines: [
              "The writer argues that governments should no longer try to manage the {36} of growth. GDP was never meant to measure {37}, and it ignores the loss of natural assets: a forest that is left standing adds nothing to GDP, despite the clean water and {38} it supports. Governments should instead set direct {39} on such things as carbon emissions and the conversion of wild land. Some countries have also started to publish 'natural capital' {40}, which show changes in soils, forests and water.",
            ],
            answers: {
              36: { a: ["rate"], why: "The writer wants to stop treating the rate of growth as the thing to be managed.", quote: "stop treating the rate of growth as the thing to be managed at all", para: "\"no longer try to manage the rate of growth\" = \"stop treating the rate of growth as the thing to be managed\"", trap: "\"Output\" is close by, but the phrase \"output of growth\" makes no sense; the passage says \"rate of growth\".", tip: "Read the words after the gap (\"of growth\") and find the same phrase in the passage." },
              37: { a: ["wellbeing", "well-being"], why: "GDP was never designed to measure wellbeing.", quote: "was never designed to measure wellbeing", para: "\"was never meant to measure\" = \"was never designed to measure\"", trap: "\"Output\" is what GDP does measure, so it is the opposite of the answer.", tip: "\"Meant to\", \"intended to\" and \"designed to\" share a meaning; scan for any of them." },
              38: { a: ["wildlife"], why: "A standing forest adds nothing to GDP, however much clean water and wildlife it supports.", quote: "however much clean water and wildlife it supports", para: "\"despite the clean water and wildlife it supports\" = \"however much clean water and wildlife it supports\"", trap: "\"Assets\" appears earlier in the sentence, but it does not pair with \"clean water\" in the passage.", tip: "Words joined by \"and\" in the summary are often joined the same way in the passage." },
              39: { a: ["limits"], why: "The writer says governments should set direct limits on carbon, land conversion and fishing.", quote: "Governments should instead set direct limits on the things that matter", para: "\"set direct limits on\" is copied; \"such things as\" = \"the things that matter, such as\"", trap: "\"Prices\" are a way to enforce the limits, not what governments set \"on\" carbon in this sentence; the singular \"limit\" also does not fit.", tip: "Check whether the gap needs a singular or plural noun; here \"set direct ... on\" several things needs a plural." },
              40: { a: ["accounts"], why: "Some countries publish natural capital accounts that record changes in soils, forests and water.", quote: "Some countries have already begun to publish 'natural capital' accounts", para: "\"started to publish\" = \"begun to publish\"; \"show changes\" = \"record changes\"", trap: "\"Statistics\" is in the same sentence, but those are the economic statistics the accounts sit alongside.", tip: "Quotation marks around a term in the summary point to the same term in the passage." },
            },
          },
        },
      ],
    },
  ],
};
