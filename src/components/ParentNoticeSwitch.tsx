"use client";

import WeeklyEmailToggle from "@/components/student/WeeklyEmailToggle";
import { setParentNotices } from "@/app/parent/notice-actions";

/** On the private parent page: stop (or restart) the automatic notices about this student. */
export default function ParentNoticeSwitch({ token, initial }: { token: string; initial: boolean }) {
  return <WeeklyEmailToggle initial={initial} action={(on) => setParentNotices(token, on)} label="Email notices for parents · Email nhắc cho phụ huynh" bilingual />;
}
