import type { Instrumentation } from "next";

export function register() {}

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
