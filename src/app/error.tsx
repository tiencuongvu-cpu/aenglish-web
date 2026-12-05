"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="paper-grid flex min-h-[70vh] items-center">
      <div className="container-x">
        <div className="card-pop mx-auto max-w-lg text-center">
          <p className="font-hand text-3xl text-tang-600">Sorry!</p>
          <h1 className="h1 mt-1">Something went wrong.</h1>
          <p className="mt-3 text-ink-2">Please try again. If it keeps happening, tell your teacher or contact us.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button className="btn" onClick={reset}>Try again</button>
            <Link href="/" className="btn-ghost">Home page</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
