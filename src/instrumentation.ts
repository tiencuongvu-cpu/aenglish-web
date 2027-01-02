import type { Instrumentation } from "next";

export async function register() {
  // Once per server start: re-check the AI examiner against the calibration set when its version is
  // new (see src/lib/calibration/run.ts). Runs in the background; never during a build.
  if (process.env.NEXT_RUNTIME === "nodejs" && process.env.NEXT_PHASE !== "phase-production-build") {
    const { warmPages } = await import("./lib/ops/warm");
    void warmPages();
    const { calibrateOnBoot, probeFeedbackOnBoot } = await import("./lib/calibration/run");
    void calibrateOnBoot();
    void probeFeedbackOnBoot();
    // Essays that got the quick estimate are marked again by the AI examiners by themselves.
    const { startRemarkSweep } = await import("./lib/writing/remark");
    startRemarkSweep();
    // Daily database backup to a private folder on the server (src/lib/ops/backup.ts).
    const { startBackupSchedule } = await import("./lib/ops/backup");
    startBackupSchedule();
    // Automatic email notices (late homework, fees, new reports), only when the admin switched them on.
    const { startNoticeSchedule } = await import("./lib/notices");
    startNoticeSchedule();
    // Daily reminder digest for the Admin Growth plan (Research & Scholarship, Marketing).
    const { startGrowthReminders } = await import("./lib/growth/reminders");
    startGrowthReminders();
  }
}

/** Every server error on a page, route or action: email the owner (see src/lib/ops/error-alert.ts). */
export const onRequestError: Instrumentation.onRequestError = async (err, request, context) => {
  // The import sits inside this check so the edge build leaves the mail code out (it needs Node.js).
  if (process.env.NEXT_RUNTIME === "nodejs") {
    try {
      const e = err as Error & { digest?: string };
      const { sendErrorAlert } = await import("./lib/ops/error-alert");
      await sendErrorAlert({
        message: e?.message ?? String(err),
        stack: e?.stack,
        digest: e?.digest,
        // Hide long ids and private tokens (e.g. parent links) that can sit in the address.
        path: request.path.split("?")[0].replace(/[A-Za-z0-9_-]{20,}/g, "…"),
        method: request.method,
        routePath: context.routePath,
        routeType: context.routeType,
      });
    } catch {
      // An alert must never break the page.
    }
  }
};
