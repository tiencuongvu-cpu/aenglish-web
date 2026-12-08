"use client";

import dynamic from "next/dynamic";

/** The game runs only in the browser (microphone, speech, local pig for guests). */
const PigGame = dynamic(() => import("./PigGame"), {
  ssr: false,
  loading: () => <p className="p-10 text-center text-mute">Opening the pig pen…</p>,
});

export default function PigGameLoader() {
  return <PigGame variant="page" />;
}
