import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { DEMO, DEMO_COOKIE } from "@/lib/demo/mode";
import { missingLesson } from "@/lib/lesson-404";
import { sessionCookie } from "@/lib/school-accounts";
import { SCHOOL_HEADER, schoolOfPath } from "@/lib/school-path";

const PRIVATE = ["/teacher", "/student", "/admin", "/andsat/teacher", "/andsat/student", "/andsat/admin", "/andsat/buoi-hoc", "/andsat/lop", "/andsat/bai-nop", "/andsat/bai-da-lam", "/andsat/tai-khoan"];

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  if (path === "/start") return NextResponse.next(); // the apps' opening screen: a fixed page, nothing to check
  // Which school this page belongs to (src/lib/school.ts). Always written here, so a visitor can't choose it.
  request.headers.set(SCHOOL_HEADER, schoolOfPath(path));
  // The book's print view only exists while scripts/build-ielts-book.mjs runs (BOOK_PRINT=1).
  if (path.startsWith("/book-print") && process.env.BOOK_PRINT !== "1") return new NextResponse("Not found", { status: 404 });
  const login = path.startsWith("/andsat") ? "/andsat/login" : "/login";
  const isPrivate = PRIVATE.some((p) => path.startsWith(p));
  if (DEMO) {
    if (isPrivate && !request.cookies.get(DEMO_COOKIE)) return NextResponse.redirect(new URL(login, request.url));
    return NextResponse.next({ request });
  }
  // Visitors who never signed in have no Supabase cookie: nothing to refresh, so don't call Supabase at all.
  const hasSession = request.cookies.getAll().some((c) => c.name.startsWith("sb-") && c.name.includes("auth-token"));
  if (!hasSession) {
    if (isPrivate) return NextResponse.redirect(new URL(login, request.url));
    // Signed-in authors and the admin may still open a draft or scheduled lesson (its preview).
    return (await missingLesson(request, path)) ?? NextResponse.next({ request });
  }
  let response = NextResponse.next({ request });
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookieOptions: { name: sessionCookie(request.cookies.getAll().map((c) => c.name), schoolOfPath(path)) },
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // Refreshes the session cookie only when the login token is about to expire. getSession() reads the
  // cookie and calls Supabase only to refresh, so most clicks (and the many link prefetches each page
  // makes) no longer wait for Supabase Auth. Pages still verify the login themselves (getSessionProfile).
  const { data } = await supabase.auth.getSession();
  const user = data.session?.access_token ? true : null;

  if (!user && isPrivate) {
    const url = request.nextUrl.clone();
    url.pathname = login;
    return NextResponse.redirect(url);
  }
  return response;
}

export const config = {
  // Static files (pictures, audio, fonts, data files, PDFs in public/) never need the login check.
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|mp3|m4a|wav|ogg|mp4|webm|vtt|json|pdf|woff|woff2|ttf|otf|css|js|map|txt|xml|webmanifest|apk)$).*)",
  ],
};
