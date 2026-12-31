import apk from "./mobile-app.json";

/** The website build this code belongs to (set once per build in next.config.ts). */
export const BUILD = process.env.NEXT_PUBLIC_BUILD ?? "";

/** The Android file in public/android, written by mobile/android/build.sh. */
export const ANDROID_APP = apk;

/** Pages where an update message would interrupt a test, a recording or a long answer. */
const BUSY = ["/tests/", "/writing/", "/speaking/", "/play", "/level-test", "/course/", "/admin/posts/", "/teacher/posts/"];
export const isBusyPage = (path: string) => BUSY.some((p) => path.startsWith(p));
