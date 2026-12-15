import { notFound } from "next/navigation";
import { membersGate } from "@/components/MembersOnly";
import { WritingShell } from "@/components/writing/parts";
import { VolUnit } from "@/components/book-web/Readers";
import { BOOK_INFO } from "@/lib/book/files";
import { unitTitle } from "@/lib/book/build";
import { isVolBook, volUnit } from "@/lib/book/web";
import "../../../book-web.css";

export const dynamic = "force-dynamic";

type P = { params: Promise<{ book: string; chapter: string; unit: string }> };

export async function generateMetadata({ params }: P) {
  const { book, chapter, unit } = await params;
  const r = isVolBook(book) ? volUnit(book, Number(chapter), unit) : undefined;
  return { title: r && isVolBook(book) ? `${r.u.code} ${unitTitle(r.u)} · ${BOOK_INFO[book].title}` : "Book", robots: { index: false } };
}

/** One question of the Writing or Speaking book (a Task 1/Task 2 question, a Part 1 topic or a Part 2 card). */
export default async function BookUnitPage({ params }: P) {
  const gate = await membersGate("Books");
  if (gate) return gate;
  const { book, chapter, unit } = await params;
  if (!isVolBook(book) || !volUnit(book, Number(chapter), unit)) notFound();
  return (
    <WritingShell>
      <VolUnit v={book} no={Number(chapter)} code={unit} />
    </WritingShell>
  );
}
