/** "Language to remember" for the original 100 Writing prompts, keyed "<prompt id>#<sample number>". */
import type { Study } from "../../study";
import { STUDY_T2_A } from "./t2-a";
import { STUDY_T1_LINE_A } from "./t1-line-a";
import { STUDY_T1_LINE_B } from "./t1-line-b";
import { STUDY_T1_BAR_A } from "./t1-bar-a";
import { STUDY_T1_BAR_B } from "./t1-bar-b";
import { STUDY_T1_PIE_A } from "./t1-pie-a";
import { STUDY_T1_TABLE_A } from "./t1-table-a";
import { STUDY_T1_MIXED_A } from "./t1-mixed-a";
import { STUDY_T1_PROCESS_A } from "./t1-process-a";
import { STUDY_T1_MAP_A } from "./t1-map-a";
import { STUDY_T2_B } from "./t2-b";
import { STUDY_T2_C } from "./t2-c";
import { STUDY_T2_D } from "./t2-d";
import { STUDY_T2_E } from "./t2-e";
import { STUDY_T2_F } from "./t2-f";
import { STUDY_T2_G } from "./t2-g";
import { STUDY_T2_H } from "./t2-h";
import { STUDY_T2_I } from "./t2-i";
import { STUDY_T2_J } from "./t2-j";
import { STUDY_T2_K } from "./t2-k";
import { STUDY_T2_L } from "./t2-l";
import { STUDY_T2_M } from "./t2-m";
import { STUDY_T2_N } from "./t2-n";
import { STUDY_T2_O } from "./t2-o";
import { STUDY_T2_P } from "./t2-p";

export const WRITING_STUDY: Record<string, Study> = { ...STUDY_T2_A, ...STUDY_T1_LINE_A, ...STUDY_T1_LINE_B, ...STUDY_T1_BAR_A, ...STUDY_T1_BAR_B, ...STUDY_T1_PIE_A, ...STUDY_T1_TABLE_A, ...STUDY_T1_MIXED_A, ...STUDY_T1_PROCESS_A, ...STUDY_T1_MAP_A, ...STUDY_T2_B, ...STUDY_T2_C, ...STUDY_T2_D, ...STUDY_T2_E, ...STUDY_T2_F, ...STUDY_T2_G, ...STUDY_T2_H, ...STUDY_T2_I, ...STUDY_T2_J, ...STUDY_T2_K, ...STUDY_T2_L, ...STUDY_T2_M, ...STUDY_T2_N, ...STUDY_T2_O, ...STUDY_T2_P };
