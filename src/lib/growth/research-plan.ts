/**
 * Research & Scholarship programme for cô An (master plan "Kế hoạch tổng thể Aenglish 2027–2028", 18 Dec 2026).
 * The words on the Admin pages and the tasks loaded by "Load the plan" both come from here, so the plan,
 * the dashboard and the guide always say the same thing. Dates for scholarship rounds are estimates from
 * past rounds; check each official page when the round opens.
 */
import type { CheckItem, TaskKind } from "./types";

export const PROGRAMME = {
  vision:
    "A master's abroad, then a PhD, is the long road for a teaching career at a higher level: teaching at university, training teachers, and leading Aenglish's academic programme with expertise the world recognises.",
  purpose:
    "Scholarship panels choose people who have done real work and have a clear plan to give back to Vietnam. You already have what many applicants lack: classes, an online platform, a team of teachers and real students. This section turns that daily work into evidence: measured impact, research with your name on it, and letters from university lecturers.",
  oneJobThreeResults: ["Students learn better", "Aenglish grows", "Your profile gets stronger every month"],
  question: "Can AI marking and feedback on IELTS Writing be trusted, and does it help Vietnamese learners improve?",
  team: [
    ["You", "choose the direction, lead the research, and write your own scholarship essays in your own voice"],
    ["Adviser", "a university lecturer who guides research methods and handles ethics approval at their university"],
    ["Claude", "drafts, reminds, collects the numbers and builds the tools on this site"],
    ["Vu", "supports the running of Aenglish"],
  ] as [string, string][],
};

export type Stage = { key: string; name: string; months: string; start: string; end: string; goal: string; doneWhen: string };

export const STAGES: Stage[] = [
  { key: "S1", name: "Prepare", months: "Jan–Mar 2027", start: "2027-01-01", end: "2027-03-31", goal: "Know which scholarships you qualify for, find an adviser, get ethics approval and start collecting consented Writing.", doneWhen: "A scholarship shortlist, an adviser, and 100 consented scripts" },
  { key: "S2", name: "First study", months: "Apr–Jun 2027", start: "2027-04-01", end: "2027-06-30", goal: "Finish Study 1 on AI marking reliability, submit the AsiaCALL abstract, open the teacher survey and take IELTS.", doneWhen: "Abstract submitted and IELTS 7.5 or higher" },
  { key: "S3", name: "Publish and apply", months: "Jul–Dec 2027", start: "2027-07-01", end: "2027-12-31", goal: "Write the essays, present at AsiaCALL, submit the journal paper and the first scholarship applications.", doneWhen: "Talk given, paper submitted, at least 2 applications in" },
  { key: "S4", name: "Finish and go", months: "Jan–Sep 2028", start: "2028-01-01", end: "2028-09-30", goal: "Submit Fulbright and Australia Awards, prepare interviews, hand over the running of Aenglish, start the master's.", doneWhen: "Scholarship results in, and the handover tried for a month" },
];

export const STUDIES = [
  { key: "study1", name: "Study 1 · AI marking reliability", months: "Jan–May 2027", target: 200, unit: "scripts double-rated", aim: "How closely do AI bands for Writing Task 2 match trained human raters, by criterion and band level? Exact and within-0.5 agreement, weighted kappa, mean error.", output: "AsiaCALL 2027 abstract (by 30 May 2027), Language Testing in Asia paper (by 15 Dec 2027)" },
  { key: "study2", name: "Study 2 · Does AI feedback help?", months: "Jun–Dec 2027", target: 80, unit: "students finished", aim: "8–10 week quasi-experiment: AI plus teacher feedback against teacher feedback only, with blind-rated pre and post Task 2.", output: "Paper to Assessing Writing, ReCALL or Computers and Education: AI (Q2 2028)" },
  { key: "study3", name: "Study 3 · How teachers see AI marking", months: "Apr–Sep 2027", target: 100, unit: "teacher responses", aim: "Survey of Vietnamese IELTS teachers on trust, use of AI marking and band descriptor literacy, plus 10–15 interviews.", output: "VietTESOL or CamTESOL talk (2027–2028)" },
] as const;

export const SOURCES: [string, string][] = [
  ["AsiaCALL 2027", "https://asiacall.info/?p=3186"],
  ["IELTS joint-funded research", "https://ielts.org/researchers/funding-and-awards/research-funding"],
  ["Australia Awards Vietnam", "https://australiaawardsvietnam.org/news/australia-awards-scholarships-2027-applications-open/"],
  ["Chevening eligibility", "https://www.chevening.org/scholarships/who-can-apply/eligibility/"],
  ["Fulbright Master's", "https://en.vietmy.net.vn/announcement-of-the-fulbright-masters-scholarship-program-for-academic-year-20272028-7fb6922f0.html"],
  ["Erasmus Mundus Joint Masters", "https://erasmus-plus.ec.europa.eu/opportunities/individuals/students/erasmus-mundus-joint-masters"],
  ["MEXT research students", "https://www.studyinjapan.go.jp/en/smap-stopj-applications-research.html"],
  ["Vietnam personal data law (EY)", "https://www.ey.com/en_vn/technical/tax/tax-and-law-updates/legal-alert-july-2025-personal-data-protection-law"],
];

export type SeedTask = { key: string; stage: string; kind: TaskKind; title: string; owner: string; due: string; priority?: number; detail?: string; checklist?: string[]; link?: string };

const c = (items: string[]): CheckItem[] => items.map((text) => ({ text, done: false }));

export const SEED_TASKS: SeedTask[] = [
  // Stage 1 · Prepare
  { key: "s1-profile", stage: "S1", kind: "task", title: "Send Vu your degrees, years of work and IELTS score", owner: "An", due: "2027-01-15", priority: 1, detail: "Every scholarship has rules on work experience and English. With these Vu can check which ones you qualify for.", checklist: ["Degree certificate and transcript", "List of jobs with start and end months (full-time)", "Latest IELTS score report, or the date of the last test", "A first CV, any format"] },
  { key: "s1-shortlist", stage: "S1", kind: "milestone", title: "Agree the scholarship shortlist you qualify for", owner: "An & Vu", due: "2027-01-15", priority: 1 },
  { key: "s1-consent", stage: "S1", kind: "task", title: "Prepare the research consent form (student and parent versions)", owner: "An", due: "2027-01-31", priority: 1, detail: "Taking part is voluntary, never affects learning, and can be withdrawn at any time. Under 18: student and parent both agree.", checklist: ["Claude drafts the form in Vietnamese and English", "Version for students 18 and over", "Version for under-18s with parent agreement", "A lawyer checks it against the personal data law", "Upload the final form under Files"] },
  { key: "s1-live", stage: "S1", kind: "milestone", title: "Research & Scholarship section ready to use every week", owner: "Claude", due: "2027-01-31", detail: "Tasks, deadlines, scholarships, research consents and the anonymous export on this site." },
  { key: "s1-fields", stage: "S1", kind: "task", title: "Choose 3 study fields and 6 target universities", owner: "An", due: "2027-02-28", priority: 2, checklist: ["Compare Applied linguistics, TESOL and Educational technology", "List 6 programmes: entry rules, IELTS needed, fees", "Note lecturers whose research fits AI and assessment", "Talk the list through with Vu"] },
  { key: "s1-blind", stage: "S1", kind: "milestone", title: "Blind rating tool on the site", owner: "Claude", due: "2027-02-28", detail: "Raters mark 4 criteria without seeing names or AI bands; agreement and kappa appear under Reports." },
  { key: "s1-ethics", stage: "S1", kind: "deadline", title: "Ask the partner university's ethics committee for approval", owner: "An & Adviser", due: "2027-02-28", priority: 1, checklist: ["Study protocol (1–2 pages)", "Consent forms", "Data plan: anonymous codes, who sees what, how long it is kept", "Approval letter saved under Files"] },
  { key: "s1-adviser", stage: "S1", kind: "task", title: "Invite a university lecturer as co-author and adviser", owner: "An", due: "2027-03-15", priority: 1, checklist: ["List 3–5 lecturers in applied linguistics or assessment", "Claude drafts the invitation; you edit and send it", "First meeting held", "Roles and authorship agreed in writing"] },
  { key: "s1-osf", stage: "S1", kind: "task", title: "Pre-register the Study 1 analysis plan on OSF", owner: "An & Adviser", due: "2027-03-15", priority: 2 },
  { key: "s1-raters", stage: "S1", kind: "task", title: "Train two independent raters on the public band descriptors", owner: "An", due: "2027-03-31", priority: 2, checklist: ["Choose 2 raters (not yourself)", "Training session with the public band descriptors", "10 practice scripts marked and discussed", "Raters agree never to see AI bands"] },
  { key: "s1-collect", stage: "S1", kind: "milestone", title: "100 consented Writing Task 2 scripts collected", owner: "An", due: "2027-03-31", priority: 1, detail: "Counts automatically under Research data." },
  { key: "s1-review", stage: "S1", kind: "milestone", title: "Stage 1 review", owner: "An & Vu", due: "2027-03-31" },
  // Stage 2 · First study
  { key: "s2-survey", stage: "S2", kind: "task", title: "Open the teacher survey (Study 3)", owner: "An", due: "2027-04-30", priority: 2, checklist: ["Questionnaire drafted", "Adviser reviews it", "Pilot with 5 teachers", "Share the link in teacher groups (aim 100+ by September)"] },
  { key: "s2-study1", stage: "S2", kind: "task", title: "Finish Study 1: 150–200 scripts double-rated and written up", owner: "An & Claude", due: "2027-05-20", priority: 1, checklist: ["All scripts rated by both raters", "Agreement numbers under Reports checked with the adviser", "Results and limits written up in 2 pages", "Bad results reported too"] },
  { key: "s2-abstract", stage: "S2", kind: "deadline", title: "Submit the AsiaCALL 2027 abstract", owner: "An", due: "2027-05-30", priority: 1, link: "https://asiacall.info/?p=3186", checklist: ["Abstract draft (you write, Claude comments)", "Adviser reads it", "Conflict of interest stated", "Submitted and confirmation saved"] },
  { key: "s2-fund", stage: "S2", kind: "deadline", title: "IELTS joint-funded research proposal (if the 2027 round opens)", owner: "An & Adviser", due: "2027-06-30", priority: 3, link: "https://ielts.org/researchers/funding-and-awards/research-funding", detail: "Led by the partner lecturer; extends Study 2." },
  { key: "s2-ielts", stage: "S2", kind: "task", title: "Take the official IELTS Academic test (aim 7.5+)", owner: "An", due: "2027-06-30", priority: 1, checklist: ["Book a test date", "4 full mock tests on Aenglish", "Result received and saved under Files"] },
  { key: "s2-free", stage: "S2", kind: "task", title: "Start the 100 free online places for students in hard-to-reach areas", owner: "An & Vu", due: "2027-06-30", priority: 2 },
  { key: "s2-review", stage: "S2", kind: "milestone", title: "Stage 2 review", owner: "An & Vu", due: "2027-06-30" },
  // Stage 3 · Publish and apply
  { key: "s3-essays", stage: "S3", kind: "task", title: "Write the scholarship essays: leadership, networking, career and return plan", owner: "An", due: "2027-07-31", priority: 1, detail: "You write them yourself; Claude only comments. Panels want to hear your own voice.", checklist: ["Leadership", "Networking", "Career plan and return plan for Vietnam", "Study plan / statement of purpose", "Adviser or Vu reads them"] },
  { key: "s3-referees", stage: "S3", kind: "task", title: "Ask 2–3 referees for letters", owner: "An", due: "2027-08-31", priority: 1, checklist: ["Adviser (co-author)", "A second academic or employer", "Send each a short note on your work and the deadlines"] },
  { key: "s3-report", stage: "S3", kind: "task", title: "Public report: common Writing mistakes of Vietnamese learners", owner: "An & Claude", due: "2027-09-30", priority: 2, detail: "Same anonymous data, an easy version for parents and students. Shared with the Marketing section." },
  { key: "s3-asiacall", stage: "S3", kind: "milestone", title: "Present at AsiaCALL 2027, Hanoi (23–24 Oct)", owner: "An", due: "2027-10-23", priority: 1, link: "https://asiacall.info/?p=3186", checklist: ["Slides", "Practice talk with Vu", "Talk given"] },
  { key: "s3-chevening", stage: "S3", kind: "deadline", title: "Chevening 2028–2029 application", owner: "An", due: "2027-11-05", priority: 1, detail: "Round expected to open around August 2027 (estimate from past years); check the date when it opens.", link: "https://www.chevening.org/scholarships/who-can-apply/eligibility/" },
  { key: "s3-study2", stage: "S3", kind: "task", title: "Run Study 2 (8–10 week quasi-experiment, 60–80 students)", owner: "An & Teachers", due: "2027-12-15", priority: 2, checklist: ["Design agreed with the adviser", "Two groups set up with consent", "Pre-test Task 2, blind rated", "Post-test Task 2, blind rated", "Survey and interviews"] },
  { key: "s3-journal", stage: "S3", kind: "deadline", title: "Submit the Study 1 paper to Language Testing in Asia", owner: "An & Adviser", due: "2027-12-15", priority: 1 },
  { key: "s3-review", stage: "S3", kind: "milestone", title: "Year review: talk given, paper submitted, 2+ applications in", owner: "An & Vu", due: "2027-12-31" },
  { key: "s3-erasmus", stage: "S3", kind: "deadline", title: "Apply to 2–3 Erasmus Mundus programmes", owner: "An", due: "2028-01-15", priority: 2, detail: "Each programme sets its own deadline, usually October to January.", link: "https://erasmus-plus.ec.europa.eu/opportunities/individuals/students/erasmus-mundus-joint-masters" },
  // Stage 4 · Finish and go
  { key: "s4-fulbright", stage: "S4", kind: "deadline", title: "Fulbright Master's application", owner: "An", due: "2028-04-15", priority: 1, detail: "Last round closed 15 April; check the new date.", link: "https://en.vietmy.net.vn/announcement-of-the-fulbright-masters-scholarship-program-for-academic-year-20272028-7fb6922f0.html" },
  { key: "s4-australia", stage: "S4", kind: "deadline", title: "Australia Awards application", owner: "An", due: "2028-04-30", priority: 1, detail: "Last round ran 1 Feb to 30 Apr; check the new dates.", link: "https://australiaawardsvietnam.org/news/australia-awards-scholarships-2027-applications-open/" },
  { key: "s4-mext", stage: "S4", kind: "deadline", title: "MEXT research student (only if you choose Japan)", owner: "An", due: "2028-05-31", priority: 3, link: "https://www.studyinjapan.go.jp/en/smap-stopj-applications-research.html" },
  { key: "s4-interview", stage: "S4", kind: "task", title: "Prepare for scholarship interviews", owner: "An", due: "2028-05-31", priority: 2, checklist: ["Practice questions for each scholarship", "Two mock interviews with Vu", "Know your study and return plan by heart"] },
  { key: "s4-paper2", stage: "S4", kind: "deadline", title: "Submit the Study 2 paper", owner: "An & Adviser", due: "2028-06-30", priority: 2 },
  { key: "s4-handover", stage: "S4", kind: "task", title: "Hand over the day-to-day running of Aenglish", owner: "An & Vu", due: "2028-06-30", priority: 2, checklist: ["Choose the person who runs it", "Write the weekly routine in Admin", "They run it alone for a month"] },
  { key: "s4-start", stage: "S4", kind: "milestone", title: "Start the master's (if successful)", owner: "An", due: "2028-09-15", priority: 1 },
];

export function seedTaskRows() {
  return SEED_TASKS.map((t, i) => ({
    module: "research" as const,
    ref_key: `research:${t.key}`,
    stage: t.stage,
    kind: t.kind,
    title: t.title,
    detail: t.detail ?? null,
    owner: t.owner,
    due_on: t.due,
    priority: t.priority ?? 2,
    checklist: c(t.checklist ?? []),
    link: t.link ?? null,
    status: "todo" as const,
    sort: i,
  }));
}

const COMMON_DOCS = ["Degree certificate and transcript in English", "IELTS Academic result", "CV", "Two reference letters", "Proof of work experience", "Passport"];

export const SEED_SCHOLARSHIPS = [
  { key: "chevening", name: "Chevening", country: "United Kingdom", degree: "master", intake: "Sep 2028 (1-year master's)", opens_on: "2027-08-01", closes_on: "2027-11-05", requirements: "At least 2 years (2,800 hours) of work experience; return to your country for 2 years after.", docs: [...COMMON_DOCS, "Four Chevening essays", "Three UK course choices"], link: "https://www.chevening.org/scholarships/who-can-apply/eligibility/" },
  { key: "erasmus", name: "Erasmus Mundus Joint Masters", country: "Europe", degree: "master", intake: "Sep 2028", opens_on: "2027-10-01", closes_on: "2028-01-15", requirements: "A bachelor's degree; apply to each programme directly; scholarships go to the top-ranked applicants.", docs: [...COMMON_DOCS, "Motivation letter for each programme"], link: "https://erasmus-plus.ec.europa.eu/opportunities/individuals/students/erasmus-mundus-joint-masters" },
  { key: "fulbright", name: "Fulbright Master's", country: "United States", degree: "master", intake: "Aug 2029 (round of 2028)", opens_on: "2028-01-15", closes_on: "2028-04-15", requirements: "At least 2 years of work after university; IELTS 6.5 or TOEFL iBT 80; all fields.", docs: [...COMMON_DOCS, "Study objectives", "Personal statement"], link: "https://en.vietmy.net.vn/announcement-of-the-fulbright-masters-scholarship-program-for-academic-year-20272028-7fb6922f0.html" },
  { key: "australia", name: "Australia Awards", country: "Australia", degree: "master", intake: "Feb 2029 (round of 2028)", opens_on: "2028-02-01", closes_on: "2028-04-30", requirements: "At least 24 months of full-time relevant work in Vietnam; private sector needs IELTS Academic 6.0 with no skill below 5.5; education is a priority field.", docs: [...COMMON_DOCS, "Employer statement", "Answers to the selection questions"], link: "https://australiaawardsvietnam.org/news/australia-awards-scholarships-2027-applications-open/" },
  { key: "mext", name: "MEXT research student (Japan)", country: "Japan", degree: "either", intake: "Apr or Oct 2029", opens_on: "2028-04-01", closes_on: "2028-05-31", requirements: "Apply through the Embassy of Japan; first selection in May to July. Only if you choose Japan.", docs: [...COMMON_DOCS, "Research plan", "Embassy written test"], link: "https://www.studyinjapan.go.jp/en/smap-stopj-applications-research.html" },
] as const;

export function seedScholarshipRows() {
  return SEED_SCHOLARSHIPS.map((s, i) => ({
    ref_key: `research:${s.key}`,
    name: s.name,
    country: s.country,
    degree: s.degree,
    intake: s.intake,
    opens_on: s.opens_on,
    closes_on: s.closes_on,
    requirements: s.requirements,
    checklist: c([...s.docs]),
    link: s.link,
    status: "watching" as const,
    notes: "Dates are estimates from past rounds. Check the official page when the round opens and correct them here.",
    sort: i,
  }));
}
