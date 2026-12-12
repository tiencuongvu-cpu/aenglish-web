/** "Language to remember" for the original 100 Writing prompts, keyed "<prompt id>#<sample number>". */
import type { Study } from "../../study";
import { STUDY_T2_A } from "./t2-a";

export const WRITING_STUDY: Record<string, Study> = { ...STUDY_T2_A };
