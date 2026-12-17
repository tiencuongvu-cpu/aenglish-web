/**
 * The weekly story email as students receive it (no server imports: the admin page's live preview
 * uses exactly the same code as the email that is sent).
 *
 * The body is plain text the admin edits. "{name}" becomes each student's first name; lines that
 * start with "- " become a list; web addresses become links. The unsubscribe line is always added
 * at the end and cannot be edited away.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://aenglish.online").replace(/\/$/, "");
export const SETTINGS_URL = `${SITE_URL}/student?tab=work#weekly-email`;

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Escaped text with **bold** and web addresses turned into links. */
function rich(line: string) {
  return esc(line)
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
    .replace(/https?:\/\/[^\s<]+[^\s<.,!?;:)]/g, (u) => `<a href="${u}" style="color:#4f46e5;font-weight:bold">${u.replace(/^https?:\/\//, "")}</a>`);
}

export const fillName = (text: string, name: string) => text.replace(/\{name\}/gi, name || "there");

export function unsubscribeLine() {
  return `You get this email because you turned on the weekly story email on Aenglish. To stop it, switch it off on your dashboard: ${SETTINGS_URL}`;
}

/** Plain-text version (for email apps that don't show HTML). */
export function storyEmailText(body: string, name: string) {
  return `${fillName(body, name).trim()}\n\n--\n${unsubscribeLine()}`;
}

/** HTML version, the same layout as the site's other emails. */
export function storyEmailHtml(subject: string, body: string, name: string, lessonUrl?: string) {
  const parts = fillName(body, name)
    .replace(/\r\n/g, "\n")
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean)
    .map((block) => {
      // Runs of "- " lines become a list; other lines stay a paragraph (with line breaks).
      const html: string[] = [];
      let run: { list: boolean; lines: string[] } | null = null;
      const flush = () => {
        if (!run) return;
        html.push(
          run.list
            ? `<ul style="margin:0 0 12px;padding-left:20px">${run.lines.map((l) => `<li style="margin:0 0 4px">${rich(l.replace(/^\s*[-•]\s+/, ""))}</li>`).join("")}</ul>`
            : `<p style="margin:0 0 12px;line-height:1.55">${run.lines.map(rich).join("<br>")}</p>`,
        );
        run = null;
      };
      for (const line of block.split("\n")) {
        const list = /^\s*[-•]\s+/.test(line);
        if (run && run.list !== list) flush();
        if (!run) run = { list, lines: [] };
        run.lines.push(line);
      }
      flush();
      return html.join("");
    })
    .join("");
  const button = lessonUrl
    ? `<p style="margin:20px 0"><a href="${esc(lessonUrl)}" style="background:#4f46e5;color:#fff;padding:12px 20px;border-radius:999px;text-decoration:none;font-weight:bold">Read this week's story</a></p>`
    : "";
  return `<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px;background:#fbf7ee;border:2px solid #1b1a2e;border-radius:16px;color:#1b1a2e">
<p style="font-weight:bold;font-size:18px;margin:0 0 12px">Aenglish</p>
<h1 style="font-size:22px;margin:0 0 14px">${esc(subject)}</h1>
${parts}${button}
<p style="font-size:12px;color:#6b6880;margin-top:24px;border-top:1px solid #e5e0d4;padding-top:12px">${rich(unsubscribeLine())}</p></div>`;
}
