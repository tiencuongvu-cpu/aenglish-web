/**
 * Which tests students can take now. A Listening test is listed only once its recordings are in
 * public/listening/<id>/, and a mock test only once its Listening test is ready, so new scripts can be
 * merged before their audio without showing a test that cannot be played. Server only (reads files).
 */
import { audioFor } from "./audio";
import { LISTENING_TESTS, READING_TESTS } from "./index";
import { MOCK_TESTS } from "./mock";

export const readyListening = () => LISTENING_TESTS.filter((t) => audioFor(t));

export function readyMocks() {
  const ok = new Set(readyListening().map((t) => t.id));
  return MOCK_TESTS.filter((m) => ok.has(m.listening));
}

export const testCounts = () => ({ reading: READING_TESTS.length, listening: readyListening().length, mock: readyMocks().length });
