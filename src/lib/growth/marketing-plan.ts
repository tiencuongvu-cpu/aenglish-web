/**
 * Admin > Marketing: the plan in one place (Vu, 18 Dec 2026). Same numbers as the Marketing Agent on Claude and
 * the Aenglish master plan: start at the 0đ budget level (no ad spend, about one hour a day of cô An's time),
 * shared funnel (level check → trial → paid), cost caps, channel targets, and five conditions for moving up to
 * 5 million đ a month. Change a number here and every Marketing page follows.
 */
import type { TaskDef } from "@/lib/growth/repeat-tasks";

export const MARKETING_INTRO = {
  eyebrow: "Marketing · Aenglish",
  title: "Grow Aenglish one good class at a time",
  vision:
    "Aenglish becomes a school people recommend for real results. Every class taught well builds the teaching record that leads our teachers to study abroad and to a long teaching career.",
  purpose:
    "Bring the most new students and teachers for every đồng and every hour: help people find the free level check, try a class, join a course, and tell their friends.",
  path: [
    {
      label: "Useful content",
      text: "Short videos, posts and news lessons people want to save.",
    },
    {
      label: "Free level check",
      text: "Everyone starts here and gets a course suggestion.",
    },
    { label: "Free trial", text: "A real lesson with a real teacher." },
    { label: "Course", text: "Registration, a class and a fee notice." },
    {
      label: "Results and friends",
      text: "Progress, points, Hall of Fame, a friend invited.",
    },
    {
      label: "Teaching record",
      text: "Classes and results that open the study-abroad path.",
    },
  ],
};

/** Budget levels. Aenglish starts at 0đ (Vu's choice, 18 Dec 2026). */
export const BUDGET_LEVELS = [
  {
    key: "0",
    label: "0đ",
    month: 0,
    split:
      "Time only: about 1 hour a day of cô An's time; the Claude agent drafts everything.",
    students: "1–2 in the first months, 4–7 by March",
  },
  {
    key: "5m",
    label: "5 million đ",
    month: 5_000_000,
    split: "Meta 3m, TikTok 1m, teacher job ads 0.5m, tests 0.5m",
    students: "2–6 a month",
  },
  {
    key: "15m",
    label: "15 million đ",
    month: 15_000_000,
    split:
      "Meta 7m, TikTok 3m, Google Search 2.5m, teacher ads 1m, video editing 1.5m",
    students: "5–12 a month",
  },
  {
    key: "30m",
    label: "30 million đ",
    month: 30_000_000,
    split:
      "Meta 12m, TikTok 6m, Google 4m, YouTube 2m, small creators 3m, teacher ads 1.5m, editing 1.5m",
    students: "8–20 a month",
  },
] as const;
export const CURRENT_BUDGET = BUDGET_LEVELS[0];

/** Funnel rates shared with the master plan. */
export const RATES = {
  checkToTrial: [
    { by: "2027-03", rate: 0.3 },
    { by: "2027-06", rate: 0.35 },
    { by: "2027-12", rate: 0.4 },
  ],
  trialToPaid: [0.2, 0.25] as const,
};

/** Cost caps (agreed 18 Dec 2026). Only meaningful once money is spent. */
export const COST_CAPS = {
  perLead: 60_000,
  perCheck: 150_000,
  perCoreStudent: 1_500_000,
  perIeltsStudent: 3_000_000,
  perTeacher: 300_000,
};

export type Stage = {
  key: string;
  name: string;
  start: string;
  end: string;
  goal: string;
  /** Cumulative level checks by the end of the stage (master plan). */
  checksBy?: number;
  checkToTrial?: number;
  focus: string[];
};

/** The day the marketing plan started; tasks due before it are not shown as late. */
export const PLAN_START = "2026-12-18";

export const STAGES: Stage[] = [
  {
    key: "s1",
    name: "Launch the offer",
    start: "2026-12-18",
    end: "2026-12-31",
    goal: "15–30 level checks and the first 1–2 students, using the Spring offer (30% off until 31 March 2027).",
    focus: [
      "One short video a day about the free level check and the offer",
      "Remind everyone who took a check or asked about a course",
      "Ask past students to invite a friend",
    ],
  },
  {
    key: "s2",
    name: "Build the habit",
    start: "2027-01-01",
    end: "2027-03-31",
    goal: "300 level checks in total, 30% of them to a trial, at 0đ unless the five move-up conditions are met.",
    checksBy: 300,
    checkToTrial: 0.3,
    focus: [
      "5 short videos, 3 Facebook posts and 2 group posts every week",
      "Follow up every enquiry on day 0, 1, 3, 7 and 14",
      "One club or school contact a week",
    ],
  },
  {
    key: "s3",
    name: "Grow what works",
    start: "2027-04-01",
    end: "2027-06-30",
    goal: "1,500 level checks in total and 35% to a trial; paid ads only on content that already works.",
    checksBy: 1500,
    checkToTrial: 0.35,
    focus: [
      "Put money behind the best organic videos",
      "Recruit teachers before classes fill up",
      "Monthly review of cost per student",
    ],
  },
  {
    key: "s4",
    name: "Scale",
    start: "2027-07-01",
    end: "2027-12-31",
    goal: "6,000 level checks in total and 40% to a trial, with a steady flow of new teachers.",
    checksBy: 6000,
    checkToTrial: 0.4,
    focus: [
      "Google Search and YouTube from the 15 million level",
      "Referral points and school partnerships",
      "A teaching record ready for scholarship applications",
    ],
  },
];

/** Monthly targets as [low, high]. December–March are the 0đ estimates; later months follow the master plan. */
export type MonthTarget = {
  checks: [number, number];
  trials: [number, number];
  students: [number, number];
  teachers: [number, number];
};
const T = (
  c: [number, number],
  t: [number, number],
  s: [number, number],
  te: [number, number] = [1, 2],
): MonthTarget => ({ checks: c, trials: t, students: s, teachers: te });
export const MONTH_TARGETS: Record<string, MonthTarget> = {
  "2026-12": T([15, 30], [5, 9], [1, 2], [0, 1]),
  "2027-01": T([30, 60], [9, 18], [2, 4]),
  "2027-02": T([50, 90], [15, 27], [3, 5]),
  "2027-03": T([70, 120], [21, 36], [4, 7]),
  "2027-04": T([350, 400], [120, 140], [24, 35], [2, 3]),
  "2027-05": T([350, 400], [120, 140], [24, 35], [2, 3]),
  "2027-06": T([350, 400], [120, 140], [24, 35], [2, 3]),
};
for (const m of ["07", "08", "09", "10", "11", "12"])
  MONTH_TARGETS[`2027-${m}`] = T([700, 750], [280, 300], [56, 75], [3, 5]);

/** Followers and members by the end of March, June and December 2027 (master plan). */
export const CHANNEL_TARGETS: {
  channel: string;
  label: string;
  by: [string, number][];
}[] = [
  {
    channel: "youtube",
    label: "YouTube subscribers",
    by: [
      ["2027-03", 1000],
      ["2027-06", 5000],
      ["2027-12", 20000],
    ],
  },
  {
    channel: "tiktok",
    label: "TikTok followers",
    by: [
      ["2027-03", 3000],
      ["2027-06", 15000],
      ["2027-12", 50000],
    ],
  },
  {
    channel: "fb_group",
    label: "Facebook group members",
    by: [
      ["2027-03", 1000],
      ["2027-06", 4000],
      ["2027-12", 12000],
    ],
  },
];

export const CHANNELS: { key: string; label: string; icon: string }[] = [
  { key: "tiktok", label: "TikTok / Reels / Shorts", icon: "🎬" },
  { key: "facebook", label: "Facebook Page", icon: "📘" },
  { key: "fb_group", label: "Facebook group", icon: "👥" },
  { key: "youtube", label: "YouTube", icon: "▶️" },
  { key: "zalo", label: "Zalo", icon: "💬" },
  { key: "google", label: "Google", icon: "🔎" },
  { key: "referral", label: "Friends invited", icon: "🤝" },
  { key: "school", label: "Schools and clubs", icon: "🏫" },
  { key: "other", label: "Other", icon: "✳️" },
];
export const CHANNEL_LABEL = Object.fromEntries(
  CHANNELS.map((c) => [c.key, c.label]),
);

/** The 0đ week, task by task (same as the agent's plan). Weekdays: 1 = Monday. */
export const MARKETING_TASKS: TaskDef[] = [
  // Every day (Monday–Saturday), about an hour in all.
  {
    key: "mkt.d.followup",
    kind: "daily",
    title: "Answer and follow up enquiries",
    detail:
      "Reply to new messages, trial requests and registrations within 2 hours. Follow up on day 0, 1, 3, 7 and 14. The Claude agent drafts each reply.",
    href: "/admin/messages",
    minutes: 20,
  },
  {
    key: "mkt.d.video",
    kind: "daily",
    days: [1, 2, 3, 4, 5],
    title: "Film and post today's short video",
    detail:
      "One video, posted to TikTok, Reels and Shorts. The agent writes the script each morning. Every link ends in the level check with a utm tag.",
    minutes: 30,
  },
  {
    key: "mkt.d.comments",
    kind: "daily",
    title: "Reply to comments",
    detail:
      "Answer questions under videos and posts; point people to the free level check.",
    minutes: 10,
  },
  {
    key: "mkt.d.registrations",
    kind: "daily",
    title: "Check new registrations",
    detail: "Place each new registration in a class and send the fee notice.",
    href: "/admin/registrations",
    minutes: 5,
  },
  // Every week.
  {
    key: "mkt.w.plan",
    kind: "weekly",
    days: [1],
    title: "Approve this week's plan",
    detail:
      "The agent sends the plan at 7:30: three target numbers and the first three days of content. Change anything you like.",
    minutes: 15,
  },
  {
    key: "mkt.w.fbpage",
    kind: "weekly",
    days: [2],
    title: "Post 3 times on the Facebook Page this week",
    detail:
      "Course news, a student story (only with consent) and a useful tip. The agent drafts all three.",
    minutes: 30,
  },
  {
    key: "mkt.w.group",
    kind: "weekly",
    days: [3],
    title: "Post 2 useful posts in IELTS and parent groups",
    detail: "Follow each group's rules. Give real help; no spam.",
    minutes: 20,
  },
  {
    key: "mkt.w.teachers",
    kind: "weekly",
    days: [3],
    title: "Teacher recruiting: one job post and new applications",
    detail:
      "Post the job ad, score new applications (the agent suggests a score out of 20) and invite the best to a 15-minute demo lesson.",
    href: "/admin/teachers",
    minutes: 20,
  },
  {
    key: "mkt.w.zalo",
    kind: "weekly",
    days: [4],
    title: "Send one Zalo message to past students and parents",
    detail:
      "Only to people who agreed to hear from Aenglish. News, a tip or an invitation.",
    minutes: 10,
  },
  {
    key: "mkt.w.referral",
    kind: "weekly",
    days: [4],
    title: "Ask for referrals; contact one club or school",
    detail:
      "Ask students who are doing well to invite a friend (points). Contact one English club or school with a QR code to the level check.",
    minutes: 20,
  },
  {
    key: "mkt.w.numbers",
    kind: "weekly",
    days: [5],
    title: "Enter this week's numbers",
    detail:
      "Money spent, posts, followers and enquiries for each channel. Two minutes; the reports use them.",
    href: "/admin/marketing/numbers",
    minutes: 5,
  },
  {
    key: "mkt.w.report",
    kind: "weekly",
    days: [5],
    title: "Read the weekly report and decide next week",
    detail:
      "The agent's Friday report: what worked, what to stop, up to 3 lessons learned.",
    href: "/admin/marketing/reports",
    minutes: 15,
  },
  // Every month.
  {
    key: "mkt.m.review",
    kind: "monthly",
    monthDay: 1,
    title: "Monthly review: keep or change the budget level",
    detail:
      "Check the five move-up conditions on the Overview page and decide with Vu.",
    href: "/admin/marketing/reports",
    minutes: 30,
  },
  {
    key: "mkt.m.youtube",
    kind: "monthly",
    monthDay: 10,
    title: "Publish a long YouTube video",
    detail:
      "One long lesson every two weeks: this one and another on the 24th.",
    minutes: 60,
  },
  {
    key: "mkt.m.youtube2",
    kind: "monthly",
    monthDay: 24,
    title: "Publish a long YouTube video",
    detail: "The second long lesson of the month.",
    minutes: 60,
  },
  {
    key: "mkt.m.calendar",
    kind: "monthly",
    monthDay: 25,
    title: "Plan next month's content calendar",
    detail:
      "Ask the agent for next month's calendar; add news lessons in the website calendar.",
    href: "/admin/calendar",
    minutes: 20,
  },
  // Stage milestones.
  {
    key: "mkt.o.setup",
    kind: "once",
    stage: "s1",
    due: "2026-12-19",
    title: "Set up the Claude Marketing Agent",
    detail:
      "Create the project 'Aenglish Marketing', paste the instructions, upload the facts file, the 6 skills and the trackers, and set the 6 schedules (see the Guide tab).",
    href: "/admin/marketing/guide",
    minutes: 45,
  },
  {
    key: "mkt.o.channels",
    kind: "once",
    stage: "s1",
    due: "2026-12-20",
    title: "Check every channel links to the level check",
    detail:
      "TikTok, Facebook Page, group, YouTube and Zalo profiles all point to aenglish.online/level-test.",
    href: "/level-test",
    minutes: 20,
  },
  {
    key: "mkt.o.offerpush",
    kind: "once",
    stage: "s1",
    due: "2026-12-28",
    title: "Start the last 4 days of the 30% offer",
    detail:
      "Post the 4-day series and remind everyone who took a level check. Never promise an extension.",
    href: "/admin/prices",
    minutes: 30,
  },
  {
    key: "mkt.o.nextoffer",
    kind: "once",
    stage: "s2",
    due: "2027-03-20",
    title: "Decide the offer after the Spring offer with Vu",
    detail:
      "The Spring offer (30% off) ends at 23:59 on 31 March 2027. Agree what replaces it and update Prices and offers.",
    href: "/admin/prices",
    minutes: 15,
  },
  {
    key: "mkt.o.firstreview",
    kind: "once",
    stage: "s2",
    due: "2027-01-01",
    title: "First monthly review",
    detail: "Compare December with the targets and adjust January.",
    href: "/admin/marketing/reports",
    minutes: 30,
  },
  {
    key: "mkt.o.midfeb",
    kind: "once",
    stage: "s2",
    due: "2027-02-15",
    title: "Mid-February check: 100 level checks so far?",
    detail:
      "If fewer than 100 in total, talk with Vu about moving to 5 million đ.",
    href: "/admin/marketing/reports",
    minutes: 15,
  },
  {
    key: "mkt.o.q1",
    kind: "once",
    stage: "s2",
    due: "2027-03-31",
    title: "End of stage 2: 300 level checks, 30% to trial",
    detail: "Review the stage and set the plan for April–June.",
    href: "/admin/marketing/reports",
    minutes: 45,
  },
  {
    key: "mkt.o.q2",
    kind: "once",
    stage: "s3",
    due: "2027-06-30",
    title: "End of stage 3: 1,500 level checks, 35% to trial",
    detail: "Review cost per student and the teacher pipeline.",
    href: "/admin/marketing/reports",
    minutes: 45,
  },
  {
    key: "mkt.o.q4",
    kind: "once",
    stage: "s4",
    due: "2027-12-31",
    title: "End of 2027: 6,000 level checks, 40% to trial",
    detail: "Year review and the teaching record for scholarship applications.",
    href: "/admin/marketing/reports",
    minutes: 60,
  },
];

/** Two move-up conditions only cô An can judge; she ticks them on the Overview page. */
export const FLAG_VIDEOS = "mkt.flag.videos";
export const FLAG_CAPACITY = "mkt.flag.capacity";

/** Dates that matter, for the calendar. */
export const KEY_DATES: { date: string; label: string }[] = [
  { date: "2026-12-28", label: "Last 4 days of the 30% offer" },
    { date: "2027-02-15", label: "Mid-February check" },
  { date: "2027-03-31", label: "Spring offer (30%) ends 23:59; stage 2 ends" },
  { date: "2027-06-30", label: "Stage 3 ends" },
  { date: "2027-12-31", label: "Stage 4 ends" },
];

/** The guide on the Guide tab: from the big picture to each task. */
export const MARKETING_GUIDE: {
  title: string;
  text: string;
  href?: string;
  link?: string;
}[] = [
  {
    title: "Why this matters",
    text: "More students means more fees and more classes taught well. Those classes and results are the teaching record that opens scholarships to study abroad and a long teaching career. Marketing is how that record grows.",
  },
  {
    title: "Start at 0đ",
    text: "No money on ads yet. About one hour a day: one short video, replies and follow-ups. The Claude agent writes the scripts, posts and replies; you film, post and talk to people.",
  },
  {
    title: "Every morning (about 1 hour)",
    text: "Open Overview: tick off today's reminders. Answer enquiries, film and post the video, reply to comments, place new registrations.",
    href: "/admin/marketing",
    link: "Overview",
  },
  {
    title: "Every week",
    text: "Monday: approve the plan. Wednesday: teacher recruiting. Friday: enter the week's numbers (2 minutes) and read the report.",
    href: "/admin/marketing/tasks",
    link: "Tasks",
  },
  {
    title: "Every month",
    text: "On the 1st: open Reports, see the month against its targets and the five move-up conditions, and decide the budget level with Vu.",
    href: "/admin/marketing/reports",
    link: "Reports",
  },
  {
    title: "Where the numbers come from",
    text: "Level checks, trials, registrations, new paying students, fees and teachers are read live from the website. Only money spent, posts, followers and enquiries per channel are typed in each Friday.",
    href: "/admin/marketing/numbers",
    link: "Weekly numbers",
  },
  {
    title: "Keep your working files in one list",
    text: "Templates, the week's scripts, posts ready to copy, the offer, the letter to schools and the teacher job post: keep each in Google Drive or a Claude Doc and add its link under Files, marked Draft, Being checked or Final.",
    href: "/admin/marketing/files",
    link: "Files",
  },
  {
    title: "Moving up to 5 million đ",
    text: "All five must hold: 3 organic videos at twice the channel average; 30+ level checks a month with 25%+ to a trial and a paying student; room for 10 more students; 4 weeks of numbers entered; and last month's new-student fees at 5 million đ or more, so ads are paid from fees.",
  },
  {
    title: "Rules that never change",
    text: "The agent only drafts; you post, send and pay. Ask consent before using a student's name, photo, voice or score (parents for under-18s). No fake reviews, no promised band scores, Academic IELTS only, no copyrighted Cambridge, IDP or British Council material.",
  },
  {
    title: "Set up the Claude agent",
    text: "In your Claude account: create the project 'Aenglish Marketing', paste the project instructions, upload the Aenglish facts file and the trackers, add the 6 skills and set the 6 schedules. Vu sends you the files. Test it with: 'Plan this week at 0đ'.",
  },
];
