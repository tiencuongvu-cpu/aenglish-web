/**
 * IELTS Speaking marking rubric, written in our own words from the public IELTS Speaking band
 * descriptors and key assessment criteria. One source of truth: the Speaking guide shows it to
 * learners and the AI marker receives it in its prompt.
 */
import type { SpeakCriterion } from "./types";

export type BandRow = { band: number; text: string };

export const SPEAK_FOCUS: Record<SpeakCriterion, string> = {
  fc: "Can you keep talking at length without effort, and is what you say easy to follow? Examiners listen for speed and smoothness, how often you hesitate and WHY (searching for language vs. thinking about ideas), self-correction, and whether ideas are connected and developed with reasons, examples and explanations.",
  lr: "How wide and precise is your vocabulary? Can you talk about any topic, including less familiar ones, with natural collocations, idiomatic language used appropriately, and paraphrase when you don't know a word?",
  gra: "Do you use a range of sentence structures (complex sentences, conditionals, relative clauses, different tenses) flexibly, and how accurate are they? How many sentences are completely free of errors?",
  pr: "How easy are you to understand, and how well do you use the features of English pronunciation: individual sounds, word stress, sentence stress, linking, rhythm, chunking and intonation to show meaning? An accent is fine; effort for the listener is what matters.",
};

export const SPEAK_DESCRIPTORS: Record<SpeakCriterion, BandRow[]> = {
  fc: [
    { band: 9, text: "Speaks fluently with only very rare repetition or self-correction. Any hesitation is about ideas, not about finding words or grammar. Speech is fully coherent, with linking that feels completely natural, and topics are developed fully and appropriately." },
    { band: 8, text: "Speaks fluently with only occasional repetition or self-correction. Hesitation is usually to think about content, rarely to search for language. Develops topics coherently and appropriately." },
    { band: 7, text: "Speaks at length without noticeable effort or loss of coherence. May show some hesitation, repetition or self-correction that is language-related. Uses a range of connectives and discourse markers with some flexibility." },
    { band: 6, text: "Willing to speak at length, but may lose coherence at times because of repetition, self-correction or hesitation. Uses a range of connectives and discourse markers, but not always appropriately." },
    { band: 5, text: "Usually keeps going, but relies on repetition, self-correction or slow speech to do so. May over-use certain connectives. Simple speech is fluent, but more complex communication causes problems." },
    { band: 4, text: "Cannot respond without noticeable pauses and may speak slowly, with frequent repetition and self-correction. Links basic sentences with repetitive simple connectives; coherence often breaks down." },
    { band: 3, text: "Speaks with long pauses and can link only simple sentences; answers are very short and often fail to get the basic message across." },
    { band: 2, text: "Pauses for a long time before most words; almost no communication is possible." },
    { band: 1, text: "No communication is possible; there is no language that can be assessed." },
    { band: 0, text: "No answer was given." },
  ],
  lr: [
    { band: 9, text: "Uses vocabulary with full flexibility and precision on every topic. Uses idiomatic language naturally and accurately." },
    { band: 8, text: "Uses a wide range of vocabulary readily and flexibly to convey precise meaning. Uses less common and idiomatic vocabulary skilfully, with occasional inaccuracies. Paraphrases effectively as required." },
    { band: 7, text: "Uses vocabulary flexibly to discuss a variety of topics. Uses some less common and idiomatic vocabulary and shows awareness of style and collocation, with some inappropriate choices. Paraphrases effectively." },
    { band: 6, text: "Has a wide enough vocabulary to discuss topics at length and make meaning clear in spite of inappropriacies. Generally paraphrases successfully." },
    { band: 5, text: "Manages to talk about familiar and unfamiliar topics but uses vocabulary with limited flexibility. Attempts to paraphrase with mixed success." },
    { band: 4, text: "Can talk about familiar topics but can only convey basic meaning on unfamiliar topics; makes frequent errors in word choice. Rarely attempts paraphrase." },
    { band: 3, text: "Uses simple words to give personal information but does not have enough vocabulary for less familiar topics." },
    { band: 2, text: "Uses only isolated words or memorised phrases." },
    { band: 1, text: "No language that can be assessed." },
    { band: 0, text: "No answer was given." },
  ],
  gra: [
    { band: 9, text: "Uses a full range of structures naturally and appropriately. Produces consistently accurate structures, apart from 'slips' of the kind native speakers make." },
    { band: 8, text: "Uses a wide range of structures flexibly. Produces a majority of error-free sentences with only very occasional inappropriacies or basic, non-systematic errors." },
    { band: 7, text: "Uses a range of complex structures with some flexibility. Frequently produces error-free sentences, though some grammatical mistakes persist." },
    { band: 6, text: "Uses a mix of simple and complex structures, but with limited flexibility. May make frequent mistakes with complex structures, though these rarely cause comprehension problems." },
    { band: 5, text: "Produces basic sentence forms with reasonable accuracy. Uses a limited range of more complex structures, but these usually contain errors and may cause some comprehension problems." },
    { band: 4, text: "Produces basic sentence forms and some correct simple sentences, but subordinate structures are rare. Errors are frequent and may lead to misunderstanding." },
    { band: 3, text: "Tries basic sentence forms with little success, or relies on memorised phrases; errors are everywhere outside those phrases." },
    { band: 2, text: "Cannot produce basic sentence forms." },
    { band: 1, text: "No language that can be assessed." },
    { band: 0, text: "No answer was given." },
  ],
  pr: [
    { band: 9, text: "Uses a full range of pronunciation features with precision and subtlety. Sustains flexible use of features throughout. Is effortless to understand." },
    { band: 8, text: "Uses a wide range of pronunciation features. Sustains flexible use of features, with only occasional lapses. Is easy to understand throughout; first-language accent has minimal effect on intelligibility." },
    { band: 7, text: "Shows all the positive features of Band 6 and some, but not all, of the positive features of Band 8." },
    { band: 6, text: "Uses a range of pronunciation features with mixed control. Shows some effective use of features, but this is not sustained. Can generally be understood throughout, though mispronunciation of individual words or sounds reduces clarity at times." },
    { band: 5, text: "Shows all the positive features of Band 4 and some, but not all, of the positive features of Band 6." },
    { band: 4, text: "Uses a limited range of pronunciation features. Attempts to control features but lapses are frequent. Mispronunciations are frequent and cause some difficulty for the listener." },
    { band: 3, text: "Shows some of the features of Band 2 and some, but not all, of the features of Band 4; the listener often struggles to understand." },
    { band: 2, text: "Speech is often impossible to understand." },
    { band: 1, text: "Speech cannot be understood." },
    { band: 0, text: "No answer was given." },
  ],
};

/** Rules that real examiners follow, adapted for a transcript-based practice marker. */
export const SPEAK_RULES = [
  "All four criteria count equally. The overall band is the average of the four, rounded down to the nearest half band in this practice tool.",
  "Answers that are very short (a few words), memorised-sounding or off-topic limit Fluency & Coherence and Lexical Resource: a Part 1 answer should normally be 2–4 sentences, a Part 2 talk 1–2 minutes (about 150–300 words), a Part 3 answer 3–6 sentences with a reason and an example.",
  "Fluency is not speed. Natural pauses to think about ideas are fine; long pauses to find words, restarting sentences and repeating words lower the band.",
  "Discourse markers should be natural ('Well, …', 'To be honest…', 'That said…'). Lists of 'Firstly, secondly, moreover' in conversation sound mechanical.",
  "Less common vocabulary only helps if it is used accurately and naturally. Forced 'big words' and memorised idioms used wrongly count against Lexical Resource.",
  "Grammatical range matters only if structures are controlled. Count roughly how many sentences are error-free: 'majority' = Band 8, 'frequent' = Band 7.",
  "Pronunciation is about how easy the speaker is to understand, not about having a British or American accent.",
];

/** What our practice marker can and cannot know (shown to learners and given to the AI). */
export const MEASURE_NOTES = [
  "The marker reads the text your browser wrote down while you spoke, plus your speaking time, words per minute and long pauses.",
  "Speech-to-text sometimes mishears words or drops small words like 'a' and 'the'. The marker is told to be careful before calling these grammar mistakes.",
  "Pronunciation is estimated from indirect signs: how confidently the browser understood you, words it could not recognise, and your speed and pausing. A real examiner hears your voice; treat the Pronunciation band as a rough guide only.",
  "If you typed an answer instead of speaking, Fluency and Pronunciation cannot be judged properly, so those bands are capped and clearly marked.",
  "Speaking time is measured too. Very slow speech (under about 60 words a minute) or many long pauses keeps Fluency at Band 3; slow speech (under about 80 words a minute) keeps it at Band 4 at most.",
];

/** How the website combines the AI examiners' marks (shown on the Speaking guide, not sent to the AI). */
export const HOW_COMBINED = [
  "Two AI examiners mark your performance separately. If they disagree by a band or more, a third marks it too and the middle mark is used.",
  "Both follow one written marking standard. We test them on performances recorded at every band; some AI models usually mark a little high, so their usual lean is taken off Fluency, Vocabulary and Grammar before the marks are combined, the way human examiners are standardised.",
  "If the examiners still disagree a lot, your teacher is asked to listen and check.",
];

/** How a Band 9 speaker builds answers in each part (used on the guide and in coaching). */
export const ANSWER_METHODS = {
  1: {
    name: "Answer + reason + detail (2–4 sentences)",
    steps: [
      { step: "Answer", text: "Give a direct answer in the first few words. Don't repeat the question." },
      { step: "Reason", text: "Say why, with a natural linker: 'mainly because…', 'the thing is…'." },
      { step: "Detail", text: "Add one real example, a contrast (past vs now) or a small personal detail." },
    ],
  },
  2: {
    name: "Notes on the card points + a story + a reflective ending",
    steps: [
      { step: "Prepare (1 min)", text: "Write 6–10 key words, not sentences: one line per card point and two words for the 'explain' line." },
      { step: "Open", text: "One sentence that names your choice: 'I'd like to talk about…'." },
      { step: "Set the scene", text: "When, where, who: past tenses, specific details (names, places, numbers)." },
      { step: "Tell the key moment", text: "One scene in detail with feelings and senses. This is where vocabulary shines." },
      { step: "Explain", text: "Spend 30–40 seconds on the 'explain' line: two reasons, the deeper one last." },
      { step: "Close", text: "A reflective sentence: what it taught you or how you feel now. Keep going until the examiner stops you." },
    ],
  },
  3: {
    name: "Position + explanation + example + nuance",
    steps: [
      { step: "Position", text: "Answer the question directly: 'I'd say…', 'Generally, yes, but…'." },
      { step: "Explain", text: "Give the main reason and develop it: why does it happen, what does it lead to?" },
      { step: "Example", text: "Support it with a concrete example from Vietnam, the news or your experience." },
      { step: "Nuance", text: "Add a contrast or condition: 'That said…', 'It depends on…', 'In the long run…'." },
    ],
  },
} as const;

/** Practical techniques for each criterion (Band 9 habits). */
export const BAND9_HABITS: Record<SpeakCriterion, string[]> = {
  fc: [
    "Use thinking phrases instead of silence: 'That's an interesting question…', 'Let me think…', 'I've never really thought about that, but…'.",
    "Signpost the structure of a long answer: 'There are a couple of reasons…', 'The main one is…', 'On top of that…', 'So overall…'.",
    "Develop, don't list: after every idea, ask yourself 'why?' or 'for example?' and say it.",
    "If you make a mistake, correct it quickly and keep going. Don't stop to apologise.",
  ],
  lr: [
    "Learn vocabulary in chunks and collocations ('a long-standing tradition', 'make ends meet'), not single words.",
    "Use precise words instead of general ones: not 'good' but 'rewarding', 'reliable', 'well-organised'.",
    "Paraphrase smoothly when you don't know a word: 'the thing you use to… / a kind of…'.",
    "Use idioms only when you are sure of their meaning and tone; one natural idiom beats five forced ones.",
  ],
  gra: [
    "Mix tenses naturally: present perfect for experience, past perfect for background, conditionals for hypotheticals.",
    "Use relative clauses ('which…', 'who…'), concession ('although', 'even though'), and noun clauses ('What I like most is…').",
    "Check the basics in fast speech: -s on verbs after he/she/it, past tense endings, plural nouns, articles.",
    "Use comparatives and modals to discuss ideas in Part 3: 'far more likely to', 'might', 'would probably'.",
  ],
  pr: [
    "Pronounce word endings clearly, especially /s/, /z/, /t/, /d/ (works, played, asked).",
    "Stress the right syllable (deVELopment, PHOtograph, phoTOgraphy) and the important words in each sentence.",
    "Speak in chunks of 3–6 words with tiny pauses at natural places, like commas and before important ideas.",
    "Use intonation to show meaning: rising for lists and uncertainty, falling for statements and conclusions.",
  ],
};

/** Common problems for Vietnamese speakers (shown on the guide). */
export const VN_TIPS = [
  { title: "Final consonants", text: "Vietnamese words rarely end in clusters, so endings like -st, -ks, -ld get dropped. 'Last week I asked' needs /st/, /kt/. Practise saying the last sound slowly, then at speed." },
  { title: "Word stress", text: "Vietnamese gives each syllable equal weight. English makes one syllable strong and the others short: 'enVIRonment', 'eCOnomy', 'TECHnical'." },
  { title: "/θ/ and /ð/", text: "Put your tongue between your teeth for 'think' and 'this'. Saying 't' or 'z' instead is common and lowers clarity." },
  { title: "/ʃ/ vs /s/", text: "'Ship' and 'sip' are different words. Round your lips for /ʃ/." },
  { title: "Linking", text: "Join consonant to vowel: 'pick it up' sounds like 'pi-ki-tup'. Linking makes speech smoother and more fluent." },
  { title: "Flat intonation", text: "Because Vietnamese uses tones for meaning, learners sometimes speak English on one flat pitch. Let your voice rise and fall to show interest and finish ideas." },
];
