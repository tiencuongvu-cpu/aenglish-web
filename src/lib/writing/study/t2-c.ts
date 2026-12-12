import type { Study } from "../../study";

/** Language to remember: t2-opinion-05 to t2-opinion-07. */
export const STUDY_T2_C: Record<string, Study> = {
  "t2-opinion-05#1": {
    grammar: [
      ["'While I agree that …, I do not believe …'", "While I agree that this change would benefit many workers, I do not believe it could be applied to all employees.", "A partly-agree thesis in one sentence."],
      ["'the word … is where the proposal breaks down'", "However, the word 'all' is where the proposal breaks down.", "Attacks the exact weak word in the question."],
      ["'could pay for itself through'", "the change could therefore pay for itself through higher productivity", "Shows a self-funding benefit."],
    ],
    vocab: [
      ["productivity", "how much work is done in a time"],
      ["retention", "keeping staff"],
      ["output", "the amount produced"],
      ["imposed", "forced on"],
      ["compulsory", "required by law"],
    ],
    phrases: ["without any reduction in salary", "pay for itself", "staff retention", "around the clock", "close altogether"],
    sentences: ["A rule that suits a software company could therefore be damaging when imposed on a restaurant or a hospital."],
  },
  "t2-opinion-05#2": {
    grammar: [
      ["'The most persuasive argument is that'", "The most persuasive argument is that working longer does not mean achieving more.", "Introduces your strongest point first."],
      ["Gerund subjects for contrast", "working longer does not mean achieving more", "Elegant parallel structure."],
      ["'A society in which …'", "A society in which people are less exhausted is likely to be both healthier and happier.", "Formal relative clause in a conclusion line."],
    ],
    vocab: [
      ["engaged", "fully involved and focused"],
      ["resign", "leave a job"],
      ["recruiting", "finding new staff"],
      ["rotas", "lists showing when people work"],
      ["errands", "small jobs like shopping"],
    ],
    phrases: ["no loss of pay", "add little value", "fully engaged", "catching up on housework and errands", "In the long run"],
    sentences: ["The most persuasive argument is that working longer does not mean achieving more."],
  },
  "t2-opinion-06#1": {
    grammar: [
      ["'Unless' for a negative condition", "Unless people work for longer, governments will be forced either to raise taxes on younger workers or to reduce pensions", "Shows the consequence of no change."],
      ["'both of which would'", "both of which would cause hardship", "Relative clause about two items."],
      ["'take account of'", "the policy must take account of the different demands that different jobs place on the human body", "Formal 'consider'."],
    ],
    vocab: [
      ["life expectancy", "how long people are expected to live"],
      ["pension", "money paid after retirement"],
      ["hardship", "difficult conditions"],
      ["worn out", "very tired, damaged by use"],
      ["strain", "pressure, stress"],
    ],
    phrases: ["introduced gradually and with flexibility", "physically demanding", "draw a pension", "share the cost", "keep pensions affordable"],
    sentences: ["Asking healthy older people to work a few more years is, in my view, the fairer way to share the cost."],
  },
  "t2-opinion-06#2": {
    grammar: [
      ["'Average figures hide large differences'", "Average figures hide large differences between social groups", "A sharp critical point about statistics."],
      ["'In effect,'", "In effect, the policy would ask the poorest workers to pay the highest price", "Means 'in reality'."],
      ["'a choice rather than an obligation'", "their decision would be a choice rather than an obligation", "A clear contrast to end a paragraph."],
    ],
    vocab: [
      ["manual work", "physical work with hands"],
      ["delayed", "made later"],
      ["obligation", "something you must do"],
      ["voluntary", "done by choice"],
      ["secure", "stable, safe"],
    ],
    phrases: ["the financial pressures behind this idea", "pay the highest price", "deeply unfair", "senior positions", "a choice rather than an obligation"],
    sentences: ["In effect, the policy would ask the poorest workers to pay the highest price for a problem they did not create, which seems deeply unfair."],
  },
  "t2-opinion-07#1": {
    grammar: [
      ["Subjunctive 'demand that they be'", "many people's first reaction is to demand that they be locked up", "Formal subjunctive after 'demand'."],
      ["'Faced with …' participle", "Faced with few legal ways to earn a living, many return to crime", "Gives the reason at the start."],
      ["'should be reserved for'", "which should be reserved for the most serious crimes", "Limits a punishment to certain cases."],
    ],
    vocab: [
      ["offenders", "people who commit crimes"],
      ["custody", "being kept in prison"],
      ["reluctant", "not willing"],
      ["reoffending", "committing crime again"],
      ["vandalised", "damaged on purpose"],
    ],
    phrases: ["locked up", "teaches crime rather than preventing it", "a criminal record", "a career criminal", "That said"],
    sentences: ["In other words, prison can turn a minor offender into a career criminal."],
  },
  "t2-opinion-07#2": {
    grammar: [
      ["'When it comes to'", "When it comes to young offenders, however, I completely agree", "Narrows the topic."],
      ["'in the first place'", "why many young people offend in the first place", "Means 'originally'."],
      ["'only by … can society …' (inversion)", "since only by changing their circumstances can society stop them from offending again", "Formal emphatic inversion."],
    ],
    vocab: [
      ["deter", "stop by making people afraid"],
      ["detention centre", "a prison for young people"],
      ["rehabilitation", "helping someone return to normal life"],
      ["counselling", "professional advice for problems"],
      ["apprenticeship", "training in a job"],
    ],
    phrases: ["deter crime", "difficult backgrounds", "an interrupted education", "face to face with their victims", "a way out of their old lifestyle"],
    sentences: ["Unsurprisingly, punishment that ignores the causes of crime rarely prevents it."],
  },
};
