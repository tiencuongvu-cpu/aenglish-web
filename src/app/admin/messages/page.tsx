import Link from "next/link";
import ConfirmButton from "@/components/ConfirmButton";
import ReplyComposer from "@/components/admin/ReplyComposer";
import { DEMO } from "@/lib/demo/mode";
import { mailReady } from "@/lib/mail";
import { requireRole } from "@/lib/auth";
import { MESSAGE_TOPICS } from "@/lib/content/site";
import { relTime } from "@/lib/format";
import { deleteMessage, setMessageHandled } from "../actions";
import ActionForm from "@/components/ActionForm";

export const metadata = { title: "Messages" };

type Message = { id: string; name: string; email: string; topic: string; body: string; handled: boolean; created_at: string; phone?: string | null };
const TOPIC_LABEL = { ...Object.fromEntries(MESSAGE_TOPICS), trial: "Free trial lesson" } as Record<string, string>;

export default async function Messages() {
  const { supabase } = await requireRole("admin");
  // "phone" comes with migration 013; until it is run, read the messages without it.
  const first = await supabase.from("messages").select("id, name, email, topic, body, handled, created_at, phone").order("created_at", { ascending: false }).limit(200);
  const data: unknown = first.error ? (await supabase.from("messages").select("id, name, email, topic, body, handled, created_at").order("created_at", { ascending: false }).limit(200)).data : first.data;
  const messages = (data ?? []) as Message[];
  const unread = messages.filter((m) => !m.handled).length;
  const mail = DEMO || mailReady();

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Messages</p>
          <h1 className="h1 mt-2">Contact and trial requests</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link href="/admin/registrations" className="btn-ghost">📝 Course registrations</Link>
          <span className="badge bg-rose-100 text-ink">{unread} new</span>
        </div>
      </div>
      <ul className="grid gap-3 lg:grid-cols-2">
        {messages.map((m) => (
          <li key={m.id} className={`rounded-2xl border-2 p-4 ${m.handled ? "border-line bg-paper text-mute" : "border-ink bg-white"}`}>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="font-bold text-ink">{m.name}</p>
                <a href={`mailto:${m.email}`} className="text-sm break-all text-brand-700 hover:underline">{m.email}</a>
                {m.phone && <a href={`tel:${m.phone.replace(/[^\d+]/g, "")}`} className="block text-sm text-brand-700 hover:underline">{m.phone}</a>}
              </div>
              <div className="text-right text-xs">
                <span className="badge bg-sky-100 text-ink">{TOPIC_LABEL[m.topic] ?? m.topic}</span>
                <p className="mt-1 text-mute">{relTime(m.created_at)}</p>
              </div>
            </div>
            <p className="mt-3 text-sm leading-6 whitespace-pre-wrap">{m.body}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <ReplyComposer messageId={m.id} email={m.email} mail={mail} />
              <a href={`mailto:${m.email}?subject=${encodeURIComponent("Re: your message to Aenglish")}`} className="btn-soft">Reply from my email app</a>
              <ActionForm action={setMessageHandled.bind(null, m.id, !m.handled)}><button className="btn-soft">{m.handled ? "Mark as new" : "Mark as done"}</button></ActionForm>
              <ActionForm action={deleteMessage.bind(null, m.id)}><ConfirmButton message="Delete this message?">Delete</ConfirmButton></ActionForm>
            </div>
          </li>
        ))}
        {!messages.length && <li className="card text-mute">No messages yet.</li>}
      </ul>
    </>
  );
}
