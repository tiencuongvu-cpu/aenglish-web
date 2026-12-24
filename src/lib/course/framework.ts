/**
 * The course map, A1 to C2: what every level and every unit teaches.
 * 12 units per level (C2 has 14), a review unit after Unit 6 and after the last unit, and an end-of-level test.
 * One unit = two weeks = four 90-minute classes + about 2 hours of online practice a week.
 */
import type { Level } from "./types";
import { IELTS_FRAMEWORK } from "./framework-ielts";
import { EXAM10_FRAMEWORK } from "./framework-exam10";

export type UnitPlan = {
  no: number;
  title: string;
  theme: string;
  grammar: string;
  vocab: string;
  skills: string; // reading / listening / speaking / writing focus
  pron: string;
  ielts?: string; // the exam focus: Core = the Cambridge exam parts for the level (A1 practises A2 Key); IELTS courses = the IELTS task type
};

export type LevelPlan = {
  code: Level;
  name: string;
  ielts: string; // approximate IELTS band at the END of the level
  hours: string; // guided learning hours (class + online)
  newWords: string; // productive vocabulary target for the level
  readingWords: string; // length of the main reading text
  listening: string; // how fast the recordings speak (see scripts/audio/render_course.py)
  exam?: string; // the Cambridge English exam at the same CEFR level (Core English only)
  writing: string; // writing length target
  speaking: string;
  aim: string;
  /** Academic IELTS only: week 1, the Starter unit (no 0), which teaches the whole grammar map and how to use the Grammar and Vocabulary books. */
  starter?: UnitPlan;
  units: UnitPlan[];
};

export const COURSE_FRAMEWORK: LevelPlan[] = [
  {
    code: "A1",
    name: "Beginner",
    ielts: "below 3.0 (foundation)",
    hours: "about 80 class hours + 50 hours online",
    newWords: "about 600 words and phrases",
    readingWords: "80–150 words",
    listening: "slow and very clear, about 105 words a minute with long pauses",
    exam: "CEFR A1, the level below Cambridge English A2 Key; tasks in the A2 Key formats at A1 level",
    writing: "20–40 words: forms, a profile, short messages in the style of A2 Key Part 6",
    speaking: "A2 Key style at A1 level: interview questions about yourself, then a discussion with a partner about pictures",
    aim: "Understand and use everyday words and very simple sentences about yourself, your family and your day.",
    units: [
      { no: 1, title: "Hello!", theme: "Meeting people", grammar: "be (I am, you are), subject pronouns, my / your", vocab: "greetings, the alphabet, numbers 1–20, countries", ielts: "Foundation for A2 Key: Reading Part 3 and Listening Parts 2–3 at A1 level; Speaking: an interview and a short discussion; Writing: a short message", skills: "spell your name; a form; a first conversation", pron: "the alphabet; spelling names aloud" },
      { no: 2, title: "My family", theme: "Family", grammar: "be (he / she / they), possessive 's, his / her / their", vocab: "family members, ages, numbers 20–100", ielts: "Foundation for A2 Key: Reading Part 3 and Listening Parts 2–3 at A1 level; Speaking: an interview and a short discussion; Writing: a short message", skills: "a family photo text; describe your family", pron: "/ð/ in this, that, mother" },
      { no: 3, title: "Things around me", theme: "Everyday objects", grammar: "a / an, plural nouns, this / that / these / those", vocab: "classroom and personal objects, colours", ielts: "Foundation for A2 Key: Reading Part 3 and Listening Parts 2–3 at A1 level; Speaking: an interview and a short discussion; Writing: a short message", skills: "ask about objects; label pictures", pron: "plural -s: /s/, /z/, /ɪz/" },
      { no: 4, title: "My home", theme: "Home", grammar: "there is / there are, prepositions of place", vocab: "rooms, furniture, in / on / under / next to", ielts: "Foundation for A2 Key: Reading Part 3 and Listening Parts 2–3 at A1 level; Speaking: an interview and a short discussion; Writing: a short message", skills: "describe a room; read a flat advert", pron: "final consonants /t/, /d/, /k/" },
      { no: 5, title: "My day", theme: "Daily routines", grammar: "present simple (I / you / we / they), time phrases", vocab: "daily routines, telling the time", ielts: "Foundation for A2 Key: Reading Part 3 and Listening Parts 2–3 at A1 level; Speaking: an interview and a short discussion; Writing: a short message", skills: "a day in the life; write your timetable", pron: "thirteen / thirty: word stress in numbers" },
      { no: 6, title: "Food I like", theme: "Food and drink", grammar: "present simple (he / she, -s), like + noun / -ing", vocab: "food, drinks, meals", ielts: "Foundation for A2 Key: Reading Part 3 and Listening Parts 2–3 at A1 level; Speaking: an interview and a short discussion; Writing: a short message", skills: "a menu; order at a café", pron: "third person -s" },
      { no: 7, title: "Free time", theme: "Hobbies", grammar: "can / can't for ability; adverbs of frequency", vocab: "free-time activities, sports", ielts: "Foundation for A2 Key: Reading Part 3 and Listening Parts 2–3 at A1 level; Speaking: an interview and a short discussion; Writing: a short message", skills: "a club notice; talk about hobbies", pron: "can /kən/ and can't /kɑːnt/" },
      { no: 8, title: "In town", theme: "Places and directions", grammar: "imperatives; prepositions of place (revision)", vocab: "places in town, directions", ielts: "Foundation for A2 Key: Reading Part 3 and Listening Parts 2–3 at A1 level; Speaking: an interview and a short discussion; Writing: a short message", skills: "follow directions on a map", pron: "final consonant clusters: -st, -ts" },
      { no: 9, title: "Shopping", theme: "Clothes and money", grammar: "How much / How many; I'd like…", vocab: "clothes, prices, shop language", ielts: "Foundation for A2 Key: Reading Part 3 and Listening Parts 2–3 at A1 level; Speaking: an interview and a short discussion; Writing: a short message", skills: "buy something in a shop", pron: "rising intonation in questions" },
      { no: 10, title: "Weather and seasons", theme: "Weather", grammar: "present continuous (now)", vocab: "weather, months, seasons", ielts: "Foundation for A2 Key: Reading Part 3 and Listening Parts 2–3 at A1 level; Speaking: an interview and a short discussion; Writing: a short message", skills: "a weather report; a holiday postcard", pron: "-ing /ɪŋ/" },
      { no: 11, title: "Last weekend", theme: "The past", grammar: "past simple: was / were, regular verbs", vocab: "weekend activities, past time phrases", ielts: "Foundation for A2 Key: Reading Part 3 and Listening Parts 2–3 at A1 level; Speaking: an interview and a short discussion; Writing: a short message", skills: "a diary page; tell your weekend", pron: "-ed endings /t/, /d/, /ɪd/" },
      { no: 12, title: "Celebrations", theme: "Festivals and plans", grammar: "be going to (plans); would like to", vocab: "Christmas and festivals, dates and ordinal numbers", ielts: "Foundation for A2 Key: Reading Part 3 and Listening Parts 2–3 at A1 level; Speaking: an interview and a short discussion; Writing: a short message", skills: "an invitation; plan a party", pron: "ordinal numbers and /θ/" },
    ],
  },
  {
    code: "A2",
    name: "Elementary",
    ielts: "about 3.0–3.5",
    hours: "about 80 class hours + 60 hours online",
    newWords: "about 900 more (1,500 in total)",
    readingWords: "230–260 words",
    listening: "slow but natural, about 120 words a minute, as in Cambridge A2 Key",
    exam: "CEFR A2, the same level as Cambridge English A2 Key",
    writing: "A2 Key Writing: a Part 6 message (25 words or more) and a Part 7 picture story (35 words or more), plus longer emails and descriptions for practice",
    speaking: "A2 Key Speaking: interview, then a discussion with a partner about pictures and the examiner's questions",
    aim: "Talk and write about familiar topics, past events and plans in simple connected sentences.",
    units: [
      { no: 1, title: "People I know", theme: "Personality", grammar: "present simple vs present continuous", vocab: "personality and appearance adjectives", skills: "describe a friend; a profile page", pron: "word stress in adjectives", ielts: "A2 Key Reading Part 3 and Listening Parts 2–3; Speaking: interview and a discussion; Writing: a Part 6 message and a Part 7 story" },
      { no: 2, title: "Life stories", theme: "Life events", grammar: "past simple: irregular verbs, questions", vocab: "life events (be born, move, graduate)", ielts: "A2 Key Reading Part 3 and Listening Parts 2–3; Speaking: interview and a discussion; Writing: a Part 6 message and a Part 7 story", skills: "a short biography; interview a classmate", pron: "weak forms of was / were" },
      { no: 3, title: "Eating well", theme: "Food and health", grammar: "countable / uncountable; some, any, much, many, a lot of", vocab: "healthy habits, quantities", skills: "a health tips article; a food diary", pron: "/ʃ/ and /s/ (fish, sea)", ielts: "A2 Key Reading Part 3 and Listening Parts 2–3; Speaking: interview and a discussion; Writing: a Part 6 message and a Part 7 story" },
      { no: 4, title: "City or country?", theme: "Places to live", grammar: "comparative adjectives", vocab: "city and countryside", skills: "compare two places", pron: "weak /ə/ in than", ielts: "A2 Key Reading Part 3 and Listening Parts 2–3; Speaking: interview and a discussion; Writing: a Part 6 message and a Part 7 story" },
      { no: 5, title: "Journeys", theme: "Travel", grammar: "past continuous and past simple", vocab: "transport, travel problems", ielts: "A2 Key Reading Part 3 and Listening Parts 2–3; Speaking: interview and a discussion; Writing: a Part 6 message and a Part 7 story", skills: "a travel story", pron: "sentence stress" },
      { no: 6, title: "At work", theme: "Jobs", grammar: "have to, don't have to, must, mustn't", vocab: "jobs and workplaces", ielts: "A2 Key Reading Part 3 and Listening Parts 2–3; Speaking: interview and a discussion; Writing: a Part 6 message and a Part 7 story", skills: "a job advert; ask about a job", pron: "have to /hæftə/" },
      { no: 7, title: "My gadgets", theme: "Technology", grammar: "present perfect with ever / never", vocab: "devices, apps, online activities", ielts: "A2 Key Reading Part 3 and Listening Parts 2–3; Speaking: interview and a discussion; Writing: a Part 6 message and a Part 7 story", skills: "a survey; talk about experiences", pron: "contractions I've, she's" },
      { no: 8, title: "Plans and dreams", theme: "The future", grammar: "be going to, present continuous for arrangements, will for quick decisions", vocab: "plans, events, invitations", ielts: "A2 Key Reading Part 3 and Listening Parts 2–3; Speaking: interview and a discussion; Writing: a Part 6 message and a Part 7 story", skills: "make arrangements by message", pron: "'ll contraction" },
      { no: 9, title: "Get active", theme: "Sport", grammar: "superlatives; adverbs of manner", vocab: "sports, places to do sport", ielts: "A2 Key Reading Part 3 and Listening Parts 2–3; Speaking: interview and a discussion; Writing: a Part 6 message and a Part 7 story", skills: "a sports record article", pron: "consonant clusters: str-, spl-, -sts" },
      { no: 10, title: "Wild world", theme: "Animals and nature", grammar: "should / shouldn't; too and enough", vocab: "animals, nature, the countryside", skills: "a nature park leaflet", pron: "/l/ and /n/ at the end of words", ielts: "A2 Key Reading Part 3 and Listening Parts 2–3; Speaking: interview and a discussion; Writing: a Part 6 message and a Part 7 story" },
      { no: 11, title: "Reduce, reuse", theme: "The environment", grammar: "first conditional", vocab: "recycling, waste, shopping", ielts: "A2 Key Reading Part 3 and Listening Parts 2–3; Speaking: interview and a discussion; Writing: a Part 6 message and a Part 7 story", skills: "a school notice; give advice", pron: "linking consonant to vowel" },
      { no: 12, title: "Friends and feelings", theme: "Relationships", grammar: "-ed / -ing adjectives; verb + -ing / to", vocab: "feelings, friendship", skills: "a problem page; write a reply", pron: "intonation to show feeling", ielts: "A2 Key Reading Part 3 and Listening Parts 2–3; Speaking: interview and a discussion; Writing: a Part 6 message and a Part 7 story" },
    ],
  },
  {
    code: "B1",
    name: "Intermediate",
    ielts: "about 4.0–5.0",
    hours: "about 80 class hours + 80 hours online",
    newWords: "about 1,000 more (2,500 in total), with collocations",
    readingWords: "350–500 words",
    listening: "natural and clear, about 140 words a minute, as in Cambridge B1 Preliminary",
    exam: "CEFR B1, the same level as Cambridge English B1 Preliminary",
    writing: "B1 Preliminary Writing: a Part 1 email and a Part 2 article or story (about 100 words each)",
    speaking: "B1 Preliminary Speaking: interview, a photograph to describe, collaborative task and discussion",
    aim: "Deal with most everyday situations, describe experiences and give reasons for opinions, in the formats of Cambridge B1 Preliminary.",
    units: [
      { no: 1, title: "Learning for life", theme: "Education", grammar: "present tenses review; stative verbs", vocab: "school and study collocations", skills: "an article on learning; an informal email", pron: "word stress in -tion words", ielts: "B1 Preliminary Reading Part 3 and Listening Parts 3–4; Speaking: interview and a photograph; Writing: a Part 1 email and a Part 2 article" },
      { no: 2, title: "Food and memory", theme: "Food and culture", grammar: "used to and would for past habits", vocab: "food, cooking, traditions", skills: "describe a tradition", pron: "used to /ˈjuːstə/", ielts: "B1 Preliminary Reading Part 3 and Listening Parts 3–4; Speaking: interview and a photograph; Writing: a Part 1 email and a Part 2 story" },
      { no: 3, title: "Same street, new life", theme: "Cities and change", grammar: "present perfect vs past simple; for and since", vocab: "urban life, change", skills: "a neighbourhood article; a radio interview; email about changes", pron: "contractions; -ed endings", ielts: "B1 Preliminary Reading Part 3 and Listening Parts 3–4; Speaking: interview and a photograph; Writing: a Part 1 email and a Part 2 article" },
      { no: 4, title: "Healthy habits", theme: "Health", grammar: "should, ought to, have to, need to", vocab: "health, lifestyle, advice", skills: "a health podcast; an advice letter", pron: "sentence stress on content words", ielts: "B1 Preliminary Reading Part 3 and Listening Parts 3–4; Speaking: interview and a photograph; Writing: a Part 1 email and a Part 2 story" },
      { no: 5, title: "Work and careers", theme: "Work", grammar: "future forms: will, going to, present continuous", vocab: "jobs, skills, career collocations", skills: "a careers fair talk; compare two jobs", pron: "contracted will ('ll)", ielts: "B1 Preliminary Reading Part 3 and Listening Parts 3–4; Speaking: interview and a photograph; Writing: a Part 1 email and a Part 2 article" },
      { no: 6, title: "Life online", theme: "Technology", grammar: "first and second conditional", vocab: "technology, social media", skills: "an opinion article; a discussion", pron: "chunking long sentences", ielts: "B1 Preliminary Reading Part 3 and Listening Parts 3–4; Speaking: interview and a photograph; Writing: a Part 1 email and a Part 2 story" },
      { no: 7, title: "Our planet", theme: "Environment", grammar: "passive: present and past simple", vocab: "environment, materials, processes", skills: "a report on recycling", pron: "stress in long words (environmental)", ielts: "B1 Preliminary Reading Part 3 and Listening Parts 3–4; Speaking: interview and a photograph; Writing: a Part 1 email and a Part 2 article" },
      { no: 8, title: "Places to visit", theme: "Travel and tourism", grammar: "defining relative clauses", vocab: "tourism, sights, describing places", skills: "a travel blog; plan a trip", pron: "linking in fast speech", ielts: "B1 Preliminary Reading Part 3 and Listening Parts 3–4; Speaking: interview and a photograph; Writing: a Part 1 email and a Part 2 story" },
      { no: 9, title: "News and media", theme: "Media", grammar: "reported speech (statements and questions)", vocab: "news, headlines, media", skills: "news reports; report what people said", pron: "/ɜː/ in word, world, heard", ielts: "B1 Preliminary Reading Part 3 and Listening Parts 3–4; Speaking: interview and a photograph; Writing: a Part 1 email and a Part 2 article" },
      { no: 10, title: "Spend or save?", theme: "Money and shopping", grammar: "verb + -ing or to-infinitive", vocab: "money, shopping habits", skills: "a survey report; a discussion", pron: "saying large numbers and percentages", ielts: "B1 Preliminary Reading Part 3 and Listening Parts 3–4; Speaking: interview and a photograph; Writing: a Part 1 email and a Part 2 story" },
      { no: 11, title: "Arts and entertainment", theme: "Culture", grammar: "present perfect continuous", vocab: "film, music, art, opinion adjectives", skills: "a review", pron: "intonation in lists", ielts: "B1 Preliminary Reading Part 3 and Listening Parts 3–4; Speaking: interview and a photograph; Writing: a Part 1 email and a Part 2 article" },
      { no: 12, title: "Trends and changes", theme: "Society", grammar: "language of change (rise, fall, slightly, sharply); contrast linkers", vocab: "describing data and trends", skills: "a line graph report", pron: "stress shift: an increase / to increase", ielts: "B1 Preliminary Reading Part 3 and Listening Parts 3–4; Speaking: interview and a photograph; Writing: a Part 1 email and a Part 2 story" },
    ],
  },
  {
    code: "B2",
    name: "Upper-Intermediate",
    ielts: "about 5.5–6.5",
    hours: "about 90 class hours + 100 hours online",
    newWords: "about 1,500 more (4,000 in total), with academic collocations",
    readingWords: "600–800 words",
    listening: "natural pace, about 150 words a minute, as in Cambridge B2 First and IELTS",
    exam: "CEFR B2, the same level as Cambridge English B2 First",
    writing: "B2 First Writing: a Part 1 essay and a Part 2 article, email, letter, report or review (140–190 words)",
    speaking: "B2 First Speaking: interview, long turn with pictures, collaborative task and discussion",
    aim: "Understand the main ideas of complex texts, argue a point clearly and write organised essays and reports.",
    units: [
      { no: 1, title: "Who are you?", theme: "Identity", grammar: "narrative tenses (past perfect, past continuous)", vocab: "personality, identity, upbringing", skills: "a personal story; a podcast; an article about someone who changed you", pron: "weak forms of had", ielts: "B2 First Writing: essay and article; B2 First Speaking: long turn and collaborative task" },
      { no: 2, title: "Schools of thought", theme: "Education systems", grammar: "comparison: the more… the more, far / much / slightly", vocab: "education systems", skills: "an article comparing two schools; an email of advice", pron: "contrastive stress", ielts: "B2 First Writing: essay and email; B2 First Speaking: long turn and collaborative task" },
      { no: 3, title: "Global health", theme: "Health", grammar: "passives in all tenses; It is said that…", vocab: "medicine, public health", skills: "an academic-style article", pron: "stress in medical words", ielts: "B2 First Writing: essay and report; B2 First Speaking: long turn and collaborative task; IELTS Reading: matching headings" },
      { no: 4, title: "The future of work", theme: "Work", grammar: "future continuous and future perfect", vocab: "automation, careers", skills: "a podcast; a letter of application", pron: "weak will have /wɪləv/", ielts: "B2 First Writing: essay and letter of application; B2 First Speaking: long turn and collaborative task" },
      { no: 5, title: "Changing landscapes", theme: "Environment", grammar: "second, third and mixed conditionals", vocab: "land use, climate", skills: "a coastline article; a guided talk with a map; an article about a changed place", pron: "contracted would have", ielts: "B2 First Writing: essay and article; B2 First Speaking: long turn and collaborative task" },
      { no: 6, title: "Bright ideas", theme: "Science and innovation", grammar: "non-defining and reduced relative clauses", vocab: "inventions, research", skills: "a science lecture", pron: "pausing in non-defining clauses", ielts: "B2 First Writing: essay and review; B2 First Speaking: long turn and collaborative task; IELTS Listening Part 4: note completion in an academic lecture" },
      { no: 7, title: "Crime and justice", theme: "Society", grammar: "modals of deduction: present and past", vocab: "crime, law, punishment", skills: "a news story; speculation", pron: "must have /mʌstəv/", ielts: "B2 First Writing: essay and report; B2 First Speaking: long turn and collaborative task" },
      { no: 8, title: "A smaller world", theme: "Globalisation and culture", grammar: "wish and if only", vocab: "culture, globalisation", skills: "a debate; an article about a tradition", pron: "intonation for regret", ielts: "B2 First Writing: essay and article; B2 First Speaking: long turn and collaborative task" },
      { no: 9, title: "Selling dreams", theme: "Media and advertising", grammar: "reporting verbs (claim, deny, suggest)", vocab: "advertising, persuasion", skills: "analyse adverts", pron: "persuasive stress", ielts: "B2 First Writing: essay and review; B2 First Speaking: long turn and collaborative task; IELTS Reading: Yes / No / Not Given with an opinion article" },
      { no: 10, title: "Moving cities", theme: "Transport and urban planning", grammar: "cohesion: reference words, substitution", vocab: "transport, planning", skills: "a transport article; a talk about a new bus line; a report", pron: "linking and catenation", ielts: "B2 First Writing: essay and report; B2 First Speaking: long turn and collaborative task" },
      { no: 11, title: "Generations", theme: "Family and ageing", grammar: "gerund and infinitive with a change in meaning", vocab: "family, ageing, generations", skills: "a long turn with fluency", pron: "fillers and natural pausing", ielts: "B2 First Writing: essay and article; B2 First Speaking: long turn and collaborative task; IELTS Reading: matching information" },
      { no: 12, title: "Money matters", theme: "Economy", grammar: "noun phrases and nominalisation (intro); hedging", vocab: "economics, consumers", skills: "an economics article; an email of advice", pron: "stress in word families (economy, economic)", ielts: "B2 First Writing: essay and email; B2 First Speaking: long turn and collaborative task" },
    ],
  },
  {
    code: "C1",
    name: "Advanced",
    ielts: "about 7.0–8.0",
    hours: "about 90 class hours + 120 hours online",
    newWords: "about 2,000 more, with academic and less common vocabulary",
    readingWords: "800–1,000 words",
    listening: "natural pace, about 155 words a minute, as in Cambridge C1 Advanced",
    exam: "CEFR C1, the same level as Cambridge English C1 Advanced",
    writing: "C1 Advanced Writing: a Part 1 essay and a Part 2 email, letter, proposal, report or review (220–260 words)",
    speaking: "C1 Advanced Speaking: interview, long turn with pictures, collaborative task and discussion",
    aim: "Understand long, demanding texts and implied meaning; use language flexibly and precisely for study and work.",
    units: [
      { no: 1, title: "Language and thought", theme: "Language and the mind", grammar: "tense and aspect for stance and distance", vocab: "cognition, communication", skills: "an academic article", pron: "nuclear stress", ielts: "C1 Advanced Writing: essay and review; C1 Advanced Speaking: long turn and collaborative task; IELTS Reading: Yes / No / Not Given (writer's views)" },
      { no: 2, title: "Megacities", theme: "Urbanisation", grammar: "nominalisation for academic style", vocab: "urban growth, infrastructure", skills: "a report on urban growth; a lecture; a proposal", pron: "stress in compound nouns", ielts: "C1 Advanced Writing: essay and proposal; C1 Advanced Speaking: long turn and collaborative task" },
      { no: 3, title: "Science and ethics", theme: "Science", grammar: "inversion for emphasis (Not only…, Rarely…)", vocab: "ethics, research", skills: "a lecture; an opinion essay with nuance", pron: "emphatic stress", ielts: "C1 Advanced Writing: essay and report; C1 Advanced Speaking: long turn and collaborative task" },
      { no: 4, title: "The global economy", theme: "Economics", grammar: "hedging and boosting (tend to, arguably, undoubtedly)", vocab: "academic word list: economy", skills: "a long article; summary", pron: "intonation for tentative claims", ielts: "C1 Advanced Writing: essay and letter; C1 Advanced Speaking: long turn and collaborative task; IELTS Reading: summary completion" },
      { no: 5, title: "Health systems", theme: "Health", grammar: "participle clauses", vocab: "healthcare, policy", skills: "a health systems article; a process talk; a proposal", pron: "word stress in academic word families", ielts: "C1 Advanced Writing: essay and proposal; C1 Advanced Speaking: long turn and collaborative task" },
      { no: 6, title: "Learning machines", theme: "Education and AI", grammar: "conditionals without if (Should…, Were it not for…)", vocab: "artificial intelligence, education", skills: "a seminar discussion", pron: "chunking and pausing in long turns", ielts: "C1 Advanced Writing: essay and review; C1 Advanced Speaking: long turn and collaborative task" },
      { no: 7, title: "Saving species", theme: "Conservation", grammar: "collocation and register (formal vs informal)", vocab: "biodiversity, conservation", skills: "a documentary; a report for future volunteers", pron: "connected speech", ielts: "C1 Advanced Writing: essay and report; C1 Advanced Speaking: long turn and collaborative task" },
      { no: 8, title: "Who pays for art?", theme: "Arts and funding", grammar: "concession and contrast (albeit, whereas, even though)", vocab: "the arts, public money", skills: "a debate", pron: "contrastive intonation", ielts: "C1 Advanced Writing: essay and review; C1 Advanced Speaking: long turn and collaborative task" },
      { no: 9, title: "Work and wellbeing", theme: "Work", grammar: "modals for criticism and regret (should have, needn't have)", vocab: "wellbeing, workplace", skills: "a case study", pron: "weak forms in past modals", ielts: "C1 Advanced Writing: essay and proposal; C1 Advanced Speaking: long turn and collaborative task; IELTS Listening Part 3: an academic discussion between a tutor and two students" },
      { no: 10, title: "People on the move", theme: "Migration", grammar: "complex noun phrases; prepositional phrases", vocab: "migration, identity", skills: "a research summary", pron: "stress and rhythm in long noun phrases", ielts: "C1 Advanced Writing: essay and email; C1 Advanced Speaking: long turn and collaborative task; IELTS Reading: matching features and matching information" },
      { no: 11, title: "Truth and trust", theme: "Media", grammar: "reporting and evaluating sources (claim, contend, allegedly)", vocab: "media, evidence, bias", skills: "critical reading", pron: "attitude through intonation", ielts: "C1 Advanced Writing: essay and report; C1 Advanced Speaking: long turn and collaborative task; IELTS Reading: the writer's purpose and opinion (Yes / No / Not Given and multiple choice)" },
      { no: 12, title: "Taking risks", theme: "Innovation", grammar: "cohesion across paragraphs; ellipsis", vocab: "risk, innovation", skills: "full mock test", pron: "fluency review", ielts: "Mock test: C1 Advanced Writing (essay and letter, timed) and Speaking (all parts), with IELTS-style Reading and Listening" },
    ],
  },
  {
    code: "C2",
    name: "Proficiency",
    ielts: "about 8.0–9.0",
    hours: "about 115 class hours + 170 hours online",
    newWords: "precise, idiomatic and specialised vocabulary",
    readingWords: "900–1,050 words, dense academic texts",
    listening: "natural, fluent pace, about 160 words a minute, as in Cambridge C2 Proficiency",
    exam: "CEFR C2, the same level as Cambridge English C2 Proficiency",
    writing: "C2 Proficiency Writing: a Part 1 essay on two texts (240–280 words) and a Part 2 article, letter, report or review (280–320 words); editing your own writing",
    speaking: "C2 Proficiency Speaking: interview, collaborative task with pictures, and a long turn with discussion",
    aim: "Understand virtually everything; express fine shades of meaning precisely, naturally and persuasively.",
    units: [
      { no: 1, title: "What do we know?", theme: "Knowledge", grammar: "precise modality and stance", vocab: "epistemology, evidence", skills: "a dense academic text", pron: "subtle stress for meaning", ielts: "C2 Proficiency Writing: essay and article; C2 Proficiency Speaking: long turn and collaborative task; IELTS Reading at Band 8–9: recognising distractors in multiple choice and Yes / No / Not Given" },
      { no: 2, title: "Cities of tomorrow", theme: "Urban futures", grammar: "information structure: fronting, end-weight", vocab: "planning, sustainability", skills: "a policy paper", pron: "rhythm in formal speech", ielts: "C2 Proficiency Writing: essay and report; C2 Proficiency Speaking: long turn and collaborative task" },
      { no: 3, title: "Living language", theme: "Language change", grammar: "idiomatic and figurative language", vocab: "language, register", skills: "an essay on language change", pron: "idioms in connected speech", ielts: "C2 Proficiency Writing: essay and letter; C2 Proficiency Speaking: long turn and collaborative task" },
      { no: 4, title: "Bioethics", theme: "Science and ethics", grammar: "the subjunctive; complex conditionals", vocab: "medicine, ethics", skills: "a formal argument", pron: "measured, persuasive delivery", ielts: "C2 Proficiency Writing: essay and review; C2 Proficiency Speaking: long turn and collaborative task" },
      { no: 5, title: "Measuring happiness", theme: "Economics and wellbeing", grammar: "approximation and precise quantifiers", vocab: "data, wellbeing", skills: "a talk on survey data; an article on what matters", pron: "numbers in fluent speech", ielts: "C2 Proficiency Writing: essay and article; C2 Proficiency Speaking: long turn and collaborative task" },
      { no: 6, title: "Heritage and memory", theme: "History and culture", grammar: "narrative and descriptive style; rhetorical devices", vocab: "heritage, memory", skills: "a feature article", pron: "storytelling intonation", ielts: "C2 Proficiency Writing: essay and review; C2 Proficiency Speaking: long turn and collaborative task" },
      { no: 7, title: "Who governs?", theme: "Global governance", grammar: "argument: refutation and counter-argument", vocab: "politics, institutions", skills: "a debate", pron: "emphasis and contrast", ielts: "C2 Proficiency Writing: essay and letter; C2 Proficiency Speaking: long turn and collaborative task" },
      { no: 8, title: "Explaining science", theme: "Science communication", grammar: "paraphrase and summary at precision", vocab: "science, public understanding", skills: "summarise a lecture", pron: "clarity in technical speech", ielts: "C2 Proficiency Writing: essay and review; C2 Proficiency Speaking: long turn and collaborative task; IELTS Listening Part 4 at Band 8–9: following and summarising an academic lecture" },
      { no: 9, title: "Privacy", theme: "Technology and rights", grammar: "lexical precision; near-synonyms", vocab: "data, rights, surveillance", skills: "a position paper", pron: "word stress in near-synonyms", ielts: "C2 Proficiency Writing: essay and report; C2 Proficiency Speaking: long turn and collaborative task; IELTS Reading: Yes / No / Not Given, headings and summary completion" },
      { no: 10, title: "The creative mind", theme: "Creativity", grammar: "discourse markers in speech", vocab: "creativity, psychology", skills: "a seminar", pron: "natural fluency devices", ielts: "C2 Proficiency Writing: essay and article; C2 Proficiency Speaking: long turn and collaborative task; IELTS Reading: matching headings, True / False / Not Given and sentence completion" },
      { no: 11, title: "Fair shares", theme: "Environment and justice", grammar: "evaluation and hedging at expert level", vocab: "justice, climate policy", skills: "an extended essay", pron: "tone and attitude", ielts: "C2 Proficiency Writing: essay and letter; C2 Proficiency Speaking: long turn and collaborative task; IELTS Reading: writer's views (Yes / No / Not Given), multiple choice and summary completion" },
      { no: 12, title: "Getting it wrong", theme: "Science and error", grammar: "deduction and distance: perfect infinitives (appears to have been, is thought to have)", vocab: "research, evidence, error", skills: "an essay on how science corrects itself; a radio interview", pron: "chunking long sentences into tone units", ielts: "C2 Proficiency Writing: essay and article; C2 Proficiency Speaking: long turn and collaborative task; C2 Proficiency Reading Parts 5 and 7: writer's views; C2 Proficiency Listening Parts 2 and 3" },
      { no: 13, title: "Wild again", theme: "Environment and biodiversity", grammar: "the future for prediction and probability (be set to, be bound to, will have done)", vocab: "ecology, land, conservation", skills: "a feature article on rewilding; a guided walk", pron: "weak forms and linking in fast speech", ielts: "C2 Proficiency Writing: essay and report; C2 Proficiency Speaking: long turn and collaborative task; C2 Proficiency Reading Parts 5 and 7: writer's views; C2 Proficiency Listening Parts 2 and 3" },
      { no: 14, title: "Leading well", theme: "Leadership", grammar: "editing for accuracy and style", vocab: "leadership, power", skills: "full mock test and self-editing", pron: "final fluency check", ielts: "Mock test: C2 Proficiency Writing (essay and article, timed) and Speaking (all parts), with IELTS-style Reading and Listening" },
    ],
  },
];

/** Core English A1–C2 and the three Academic IELTS courses, for lookups by level code. */
export const ALL_PLANS = (): LevelPlan[] => [...COURSE_FRAMEWORK, ...IELTS_FRAMEWORK, ...EXAM10_FRAMEWORK];
export const planOf = (level: string): LevelPlan | undefined => ALL_PLANS().find((l) => l.code === level.toUpperCase());
export { IELTS_FRAMEWORK, EXAM10_FRAMEWORK };
/** The plan for one unit; unit 0 is the IELTS Starter unit (week 1). */
export const unitPlanOf = (level: string, no: number): UnitPlan | undefined => {
  const l = planOf(level);
  return no === 0 ? l?.starter : l?.units.find((u) => u.no === no);
};
/** The unit numbers of a course, in order, without the IELTS Starter unit: 1–12, or 1–14 for C2. */
export const unitNosOf = (level: string): number[] => {
  const nos = (planOf(level)?.units ?? []).map((u) => u.no).filter((n) => n > 0).sort((a, b) => a - b);
  return nos.length ? nos : Array.from({ length: 12 }, (_, i) => i + 1);
};
/** How many units a course has (the certificate needs all of them). */
export const unitCountOf = (level: string) => unitNosOf(level).length;
/** The last unit: Review 2 and the final test come after it. */
export const lastUnitOf = (level: string) => unitNosOf(level).at(-1)!;
/** The units of the second half (after Review 1): 7 to the last unit. */
export const secondHalfOf = (level: string) => unitNosOf(level).filter((n) => n > 6);

/** The same nine parts in every unit, so students always know where they are (A1 to C2). */
export const UNIT_PARTS = [
  ["Warm-up and goals", "Start talking; see what you will be able to do"],
  ["Reading", "An original text, with questions in the format of the Cambridge exam for the level (A2 Key to C2 Proficiency) and extra skills practice"],
  ["Vocabulary", "Key words with meanings, examples and practice"],
  ["Grammar", "Notice the grammar in the text, the rules, the trap, practice"],
  ["Listening", "An original recording, with questions in the format of the Cambridge exam for the level"],
  ["Pronunciation", "One sound or feature Vietnamese learners find hard"],
  ["Speaking", "The parts of the Cambridge Speaking test for the level (A1 practises A2 Key), with a model answer"],
  ["Writing", "A task with a plan and a model answer"],
  ["Language to remember and review", "The unit's key language, a review test and a self-check"],
] as const;

/** The same nine parts in the Academic IELTS course books, with IELTS questions in place of the Cambridge exam parts. */
export const UNIT_PARTS_IELTS = [
  ["Warm-up and goals", "Start talking; see what you will be able to do"],
  ["Reading", "An original text with Academic IELTS questions"],
  ["Vocabulary", "Key words with meanings, examples and practice"],
  ["Grammar", "Notice the grammar in the text, the rules, the trap, practice"],
  ["Listening", "An original recording with IELTS questions"],
  ["Pronunciation", "One sound or feature Vietnamese learners find hard"],
  ["Speaking", "IELTS Speaking Parts 1, 2 and 3, with a model answer"],
  ["Writing", "An IELTS task with a plan and a model answer"],
  ["Language to remember and review", "The unit's key language, a review test and a self-check"],
] as const;
