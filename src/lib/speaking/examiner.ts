/** The examiner's set words in the Speaking room, kept here so the natural voice files match them exactly. */
export const START_LONG_TURN = "All right. Remember you have one to two minutes for this. Please start speaking now.";

/** How the real test opens: the examiner greets you and moves into Part 1. */
export const OPENING = "Good morning. My name is Emma, and I'll be your examiner today. In this first part, I'd like to ask you some questions about yourself.";

/** How the examiner moves from Part 2 into the discussion. */
export const PART3_LEAD = "Thank you. We've been talking about this topic, and now I'd like to discuss with you some more general questions related to it.";

/** The examiner's closing words. */
export const CLOSING = "Thank you. That is the end of the Speaking test.";

export function part2Intro(cue: string) {
  return `Now I'm going to give you a topic, and I'd like you to talk about it for one to two minutes. ${cue}`;
}

/** "Let's talk about …" before each Part 1 topic, as the examiner says it. */
export function topicLead(title: string, first = false) {
  const t = title.trim();
  const what = /^work or stud/i.test(t) ? "what you do" : /^(your|the) /i.test(t) ? t.charAt(0).toLowerCase() + t.slice(1) : t.toLowerCase();
  return first ? `Let's talk about ${what}.` : `Now, let's talk about ${what}.`;
}

export const EXAMINER_LINES = [START_LONG_TURN, OPENING, PART3_LEAD, CLOSING];
