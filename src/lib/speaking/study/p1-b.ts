import type { Study } from "../../study";

/** Language to remember: original Part 1 topics 6–10 (both answers to each question). */
export const STUDY_P1_B: Record<string, Study> = {
  "p1-weather": {
    grammar: [
      ["'while' for contrast", "Summers are hot and humid, often over thirty-five degrees, while winters can be surprisingly chilly and damp", "Compares two seasons in one sentence."],
      ["Present perfect continuous with 'When it's been'", "When it's been grey and drizzly for a week in February, I find it much harder to motivate myself", "Shows the effect of a long period."],
      ["'It seems to have' (short answer)", "It seems to have.", "A careful short answer avoiding a strong claim."],
    ],
    vocab: [
      ["humid", "hot and wet in the air"],
      ["chilly", "quite cold"],
      ["damp", "slightly wet"],
      ["drizzly", "with light rain"],
      ["downpour", "very heavy rain"],
      ["irritable", "easily annoyed"],
    ],
    phrases: ["four fairly distinct seasons", "without a doubt", "puts me in a better mood", "less predictable than when I was a child", "at my most productive"],
    idioms: [["not much fun to be around", "unpleasant company"]],
    sentences: ["I'm not an expert, but it definitely feels less predictable than when I was a child."],
  },
  "p1-music": {
    grammar: [
      ["Relative clause with 'where'", "I like songs where you can actually hear the lyrics", "Describes a type of thing."],
      ["'keep me going when I feel like stopping'", "upbeat songs that keep me going when I feel like stopping", "Explains why something helps."],
      ["'only … if' for a condition", "you only get better if you keep going every day", "Stresses the necessary condition."],
    ],
    vocab: [
      ["acoustic", "played without electric instruments"],
      ["lyrics", "the words of a song"],
      ["bearable", "possible to accept"],
      ["upbeat", "cheerful"],
      ["chords", "groups of notes played together"],
    ],
    phrases: ["My taste is quite varied", "put something calm on", "far more bearable", "in the background", "builds confidence"],
    idioms: [
      ["really into", "very interested in"],
      ["now and then", "sometimes"],
    ],
    sentences: ["Learning songs helps young children with language and memory, and playing in a group teaches them to listen to each other, which is a useful skill far beyond music."],
  },
  "p1-reading": {
    grammar: [
      ["Contrast 'fewer … but …'", "People probably read fewer books, but they actually read a lot every day", "Makes a careful distinction."],
      ["'differently rather than less'", "So people may read differently rather than less.", "Corrects a simple idea with a precise one."],
      ["'would' for past habits", "I'd read under the desk during boring lessons", "Describes repeated past actions."],
    ],
    vocab: [
      ["margins", "the empty space at the edge of a page"],
      ["handy", "useful and convenient"],
      ["skimming", "reading quickly for the main idea"],
      ["accessible", "easy to get or use"],
      ["obsessed", "thinking about something all the time"],
    ],
    phrases: ["halfway through", "don't take up any space", "word for word", "reading in depth", "more accessible than ever"],
    idioms: [
      ["can't put down", "a book so good you can't stop reading"],
      ["go through phases", "have periods of doing something more or less"],
    ],
    sentences: ["The problem is that it's mostly skimming rather than reading in depth."],
  },
  "p1-sport": {
    grammar: [
      ["'Now that' + present", "Now that I'm busier, I have to make a conscious effort to stay active", "Gives a reason based on a new situation."],
      ["'I'd much rather' + base verb", "I'd much rather be out there myself, even if I'm losing", "Strong preference."],
      ["Gerund phrase as subject", "Watching a match with friends, with everyone shouting at the screen, is a great social event", "Uses an activity as the subject."],
    ],
    vocab: [
      ["racket", "the bat used in badminton or tennis"],
      ["restless", "unable to keep still"],
      ["conscious", "deliberate; done on purpose"],
      ["workout", "a session of exercise"],
      ["tournaments", "big competitions"],
    ],
    phrases: ["a great way to get some exercise", "by far the most popular", "make a conscious effort to stay active", "whenever I can", "a great social event"],
    idioms: [
      ["have a laugh", "have fun"],
      ["goes a bit crazy", "becomes very excited"],
    ],
    sentences: ["We're not particularly good, but it's a great way to get some exercise and have a laugh at the same time."],
  },
  "p1-shopping": {
    grammar: [
      ["'It depends what …'", "It depends what I'm buying.", "A natural short opening for 'it depends'."],
      ["'since' for reason", "since sizes vary so much and I like to try things on", "Gives a reason formally."],
      ["'because …, not because …'", "because they're trending, not because they need them", "Contrasts a real and a fake reason."],
    ],
    vocab: [
      ["browsing", "looking at things in a shop without a plan to buy"],
      ["convenient", "easy and saving time"],
      ["flash sales", "very short sales with big discounts"],
      ["influencers", "popular people online who promote products"],
      ["trending", "very popular at the moment"],
    ],
    phrases: ["isn't really my thing", "arrives at my door", "try things on", "couldn't really manage without them", "with your own eyes"],
    idioms: [["get it over with", "do an unpleasant task quickly to finish it"]],
    sentences: ["It's very easy to buy things you don't need just because they seem cheap at the time."],
  },
};
