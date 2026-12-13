import Link from "next/link";

/** Shown to the admin on a question page while the question is still a draft. */
export default function DraftBanner({ id, published }: { id: string; published: boolean }) {
  if (published) return null;
  return (
    <div className="mb-4 flex flex-wrap items-center gap-3 rounded-2xl border-2 border-ink bg-butter-300 p-4">
      <p className="flex-1 text-sm">
        <b>Draft preview.</b> Only you can see this page. Students see it after you publish it. (Answers can be marked once it is published.)
      </p>
      <Link href={`/admin/ielts/${id}`} className="btn">Back to edit &amp; publish</Link>
    </div>
  );
}
