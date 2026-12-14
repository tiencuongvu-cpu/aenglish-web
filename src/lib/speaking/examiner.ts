/** The examiner's set words in the Speaking room, kept here so the natural voice files match them exactly. */
export const START_LONG_TURN = "All right. Remember you have one to two minutes for this. Please start speaking now.";

export function part2Intro(cue: string) {
  return `Now I'm going to give you a topic, and I'd like you to talk about it for one to two minutes. ${cue}`;
}

export const EXAMINER_LINES = [START_LONG_TURN];
