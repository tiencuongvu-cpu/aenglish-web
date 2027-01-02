/**
 * ADSAT's own emails. Students and teachers get Vietnamese; parents get Vietnamese and English in one email.
 * Everything links to ADSAT's pages and is signed ADSAT, never Aenglish (Vu, 31 Dec 2026).
 */
import { enPeriod, viPeriod } from "@/lib/bilingual";
import { approvalEmail, esc, sendMail, SITE } from "@/lib/mail";

export const BRAND = "ADSAT";
type Mail = { subject: string; text: string; html: string };
type Foot = { text: string; html: string };
const small = 'style="font-size:12px;line-height:1.5;color:#6b6880;margin:20px 0 0"';
const given = (name: string) => name.trim().split(/\s+/).pop() || "bạn";

export function adsatMail(o: { subject: string; title: string; lead: string[]; lines?: string[]; button?: [string, string]; en?: { title: string; lead: string[] }; foot?: Foot }): Mail {
  const lines = o.lines ?? [];
  const text = [...o.lead, ...(o.en ? ["", ...o.en.lead] : []), ...(lines.length ? ["", ...lines.map((x) => `- ${x}`)] : []), ...(o.button ? ["", `${o.button[0]}: ${o.button[1]}`] : [])].join("\n") + (o.foot?.text ?? "");
  const p = (x: string) => `<p style="margin:0 0 12px;line-height:1.6">${esc(x)}</p>`;
  const html = `<div lang="vi" style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px;background:#fbf7ee;border:2px solid #121117;border-radius:16px;color:#121117">
<p style="margin:0 0 18px;font-weight:800;font-size:19px"><span style="display:inline-block;background:#121117;color:#fbf7ee;border-radius:7px;padding:4px 9px;margin-right:5px">A</span>DSAT</p>
<h1 style="font-size:22px;line-height:1.3;margin:0 0 14px">${esc(o.title)}</h1>
${o.lead.map(p).join("")}${o.en ? `<div lang="en" style="border-top:1px solid #d6d3c4;margin-top:16px;padding-top:16px"><p style="font-weight:bold;font-size:17px;margin:0 0 8px">${esc(o.en.title)}</p>${o.en.lead.map(p).join("")}</div>` : ""}
${lines.length ? `<ul style="margin:0 0 12px;padding-left:20px;line-height:1.7">${lines.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
${o.button ? `<p style="margin:22px 0"><a href="${esc(o.button[1])}" style="display:inline-block;background:#121117;color:#fff;padding:12px 20px;border-radius:999px;text-decoration:none;font-weight:bold">${esc(o.button[0])}</a></p>` : ""}
${o.foot?.html ?? ""}</div>`;
  return { subject: o.subject, text, html };
}
export const sendAdsat = (to: string, m: Mail, replyTo?: string) => sendMail(to, m.subject, m.text, m.html, replyTo, BRAND);

const studentFoot = (): Foot => {
  const link = `${SITE}/andsat/tai-khoan#email-nhac`;
  return { text: `\n\nKhông muốn nhận email nhắc nữa? Tắt ở đây: ${link}`, html: `<p ${small}>Không muốn nhận email nhắc nữa? <a href="${link}">Tắt ở đây</a>.</p>` };
};
export const parentFoot = (token: string): Foot => {
  const link = `${SITE}/andsat/phu-huynh/${token}#email-nhac`;
  return {
    text: `\n\nPhụ huynh nhận email này vì ADSAT đã lưu địa chỉ của phụ huynh trong tài khoản của con. Muốn dừng, mở ${link}\nYou get this email because ADSAT saved your address in this student's account. To stop, open the same link.`,
    html: `<p ${small}>Phụ huynh nhận email này vì ADSAT đã lưu địa chỉ của phụ huynh trong tài khoản của con. <a href="${link}">Dừng nhận email</a>.<br><span lang="en">You get this email because ADSAT saved your address in this student's account. <a href="${link}">Stop these emails</a>.</span></p>`,
  };
};

export type NoticeWords = Record<string, string>;
const viMoney = (s: string) => s.replace(/,/g, ".").replace(/đ$/, " đ");
const viWhen = (s: string) => s.replace(/^today at /, "hôm nay lúc ").replace(/^tomorrow at /, "ngày mai lúc ");

/** The automatic notices (src/lib/notices.ts) for ADSAT classes. */
export function adsatNotice(kind: string, rc: "student" | "parent", name: string, d: NoticeWords, tok?: string): Mail {
  const f = given(name), parent = rc === "parent", foot = parent ? parentFoot(tok ?? "") : studentFoot();
  const page = `${SITE}/andsat/phu-huynh/${tok ?? ""}`, home = `${SITE}/andsat/student`;
  const both = (vi: string, en: string) => (parent ? `${vi} | ${en}` : vi);
  if (kind === "homework_late") {
    const title = parent ? `${f} chưa nộp bài: ${d.title}` : `Bài quá hạn: ${d.title}`, en = `Homework not handed in yet: ${d.title}`;
    return adsatMail({ subject: both(title, en), title, foot, lead: [parent ? `Kính gửi phụ huynh, bài của ${name} ở lớp ${d.cls} có hạn ngày ${d.due} và em chưa nộp.` : `Chào ${f}, bài này của lớp ${d.cls} có hạn ngày ${d.due}. Làm hôm nay vẫn được tính, và thầy cô vẫn chữa cho em.`], en: parent ? { title: en, lead: [`Hello, ${name}'s task for ${d.cls} was due on ${d.due} and has not been handed in yet.`] } : undefined, button: parent ? ["Xem báo cáo · See the report", page] : ["Mở bài", home] });
  }
  if (kind === "fee_soon" || kind === "fee_late") {
    const late = kind === "fee_late", left = viMoney(d.left), p = viPeriod(d.period);
    const title = late ? `Học phí quá hạn: ${p}` : `Học phí tới hạn ngày ${d.due}: ${p}`, en = late ? `Fee overdue: ${enPeriod(d.period)}` : `Fee due on ${d.due}: ${enPeriod(d.period)}`;
    return adsatMail({ subject: both(title, en), title, foot, lead: [`${parent ? `Kính gửi phụ huynh, học phí của ${name}` : `Chào ${f}, học phí`} (${p}) ${late ? "có hạn" : "tới hạn"} ngày ${d.due}, còn ${left}.${late ? " Nếu đã đóng, xin trả lời email này để ADSAT cập nhật." : ""}`], en: parent ? { title: en, lead: [`Hello, the fee for ${name} (${enPeriod(d.period)}) ${late ? "was" : "is"} due on ${d.due}, and ${d.left} is still to pay.${late ? " If you have already paid, please reply so we can update it." : ""}`] } : undefined, button: parent ? ["Xem học phí · See the fees", page] : ["Mở trang của em", home] });
  }
  if (kind === "class_soon") {
    const when = viWhen(d.when);
    return adsatMail({ subject: `Lớp ${d.cls} học ${when}`, title: `Lớp ${d.cls} học ${when}`, foot, lead: [`Chào ${f}, em mở trang buổi học trước vài phút. Nút vào lớp hiện trước giờ học 15 phút, bấm vào là được điểm danh.`], lines: d.topic ? [`Nội dung: ${d.topic}`] : [], button: ["Mở trang buổi học", d.link.replace("/lesson/", "/andsat/buoi-hoc/")] });
  }
  const title = `Báo cáo mới của ${name}`, en = `New report for ${name}`;
  return adsatMail({ subject: `${title} | ${en}`, title, foot, lead: [`Kính gửi phụ huynh, báo cáo ${viPeriod(d.period)} của ${name} đã có trên trang riêng của gia đình.`], en: { title: en, lead: [`Hello, ${name}'s report for ${d.period} is ready on your private page.`] }, button: ["Đọc báo cáo · Read the report", page] });
}

/** Several late tasks in one email. */
export function adsatLateList(rc: "student" | "parent", name: string, lines: string[], tok?: string): Mail {
  const f = given(name), n = lines.length, parent = rc === "parent";
  const title = parent ? `${f} còn ${n} bài chưa nộp` : `Em còn ${n} bài quá hạn`, en = `${n} homework tasks not handed in yet`;
  return adsatMail({ subject: parent ? `${title} | ${en}` : title, title, lines, foot: parent ? parentFoot(tok ?? "") : studentFoot(), lead: [parent ? `Kính gửi phụ huynh, ${name} còn ${n} bài đã tới hạn mà chưa nộp.` : `Chào ${f}, các bài này đã tới hạn. Làm từng bài một, nộp muộn vẫn được chữa.`], en: parent ? { title: en, lead: [`Hello, ${name} has ${n} tasks that were due and have not been handed in yet.`] } : undefined, button: parent ? ["Xem báo cáo · See the report", `${SITE}/andsat/phu-huynh/${tok ?? ""}`] : ["Mở bài của em", `${SITE}/andsat/student`] });
}

/** New work, or a teacher's reminder. */
export const adsatTask = (o: { student: string; teacher: string; className: string; titles: string[]; note: string; due: string | null; reminder: boolean }): Mail =>
  adsatMail({
    subject: o.reminder ? `Nhắc bài: ${o.titles[0]}` : `Bài mới của lớp ${o.className}`,
    title: o.reminder ? "Em còn bài chưa nộp" : `${o.teacher || "Thầy cô"} vừa giao ${o.titles.length} bài`,
    lead: [`Chào ${given(o.student)}, ${o.reminder ? `thầy cô nhắc em làm bài của lớp ${o.className}` : `đây là bài của lớp ${o.className}`}${o.due ? `. Hạn: ${o.due}` : ""}.`, ...(o.note ? o.note.split(/\n+/).filter(Boolean) : [])],
    lines: o.titles, button: ["Mở bài", `${SITE}/andsat/student`],
  });

export const adsatDecision = (s: { full_name: string; email: string }, role: "student" | "teacher", ok: boolean, className?: string) => {
  const f = given(s.full_name);
  if (!s.email || s.email.endsWith(`@${process.env.STUDENT_EMAIL_DOMAIN || "students.aenglish.online"}`)) return Promise.resolve({ sent: false as const });
  return sendAdsat(s.email, ok
    ? adsatMail({ subject: "Tài khoản ADSAT đã được duyệt", title: "Tài khoản đã sẵn sàng", lead: [`Chào ${f}, ADSAT đã duyệt tài khoản ${role === "teacher" ? "giáo viên của thầy cô" : "của bạn"}.`, role === "teacher" ? "Thầy cô đăng nhập để mở lớp, giao bài và xem sổ lỗi của học sinh." : className ? `Bạn đã ở trong lớp ${className}.` : "Bạn học, luyện và thi thử được ngay."], button: ["Đăng nhập", `${SITE}/andsat/login`] })
    : adsatMail({ subject: "Về đăng ký tài khoản ADSAT", title: "Đăng ký chưa được duyệt", lead: [`Chào ${f}, cảm ơn bạn đã đăng ký. Lần này ADSAT chưa duyệt được tài khoản. Nếu bạn nghĩ có nhầm lẫn, hãy trả lời email này.`] }), approvalEmail() || undefined);
};
export const adsatNewStudent = (s: { full_name: string; email: string }) =>
  sendAdsat(approvalEmail(), adsatMail({ subject: `Học sinh mới chờ duyệt: ${s.full_name}`, title: "Có học sinh mới chờ duyệt", lead: [`${s.full_name} (${s.email}) vừa đăng ký ADSAT. Em luyện bài được ngay, nhưng cần duyệt để vào lớp.`], button: ["Mở danh sách chờ duyệt", `${SITE}/andsat/admin/people`] }));
export const adsatNewTeacher = (t: { full_name: string; email: string; bio: string }) =>
  sendAdsat(approvalEmail(), adsatMail({ subject: `Giáo viên mới chờ duyệt: ${t.full_name}`, title: "Có giáo viên mới chờ duyệt", lead: [`${t.full_name} (${t.email}) muốn dạy ở ADSAT.`, ...t.bio.split(/\n+/).filter(Boolean)], button: ["Mở danh sách chờ duyệt", `${SITE}/andsat/admin/people`] }), t.email);
/** Confirms a new ADSAT account; `again`: they signed up before without opening the email, so they also choose the password. */
export const adsatConfirm = (name: string, url: string, again: boolean) =>
  adsatMail({ subject: "Xác nhận email để mở tài khoản ADSAT", title: "Xác nhận email của bạn", lead: [`Chào ${given(name)}, bấm nút bên dưới trong vòng một giờ để ${again ? "xác nhận email và đặt mật khẩu ADSAT" : "mở tài khoản ADSAT"}.`, "Tài khoản ADSAT tách riêng với Aenglish. Nếu bạn cũng học ở Aenglish bằng email này, tài khoản và mật khẩu bên đó giữ nguyên.", `Link hết hạn? Đăng ký lại ở ${SITE}/andsat/join, ADSAT gửi link mới.`, "Nếu không phải bạn đăng ký, cứ bỏ qua email này."], button: [again ? "Xác nhận và đặt mật khẩu" : "Xác nhận email", url] });
export const adsatInvite = (t: { full_name: string; email: string; link: string }) =>
  sendAdsat(t.email, adsatMail({ subject: "Tài khoản giáo viên ADSAT của thầy cô", title: "Tài khoản giáo viên đã sẵn sàng", lead: [`Chào ${given(t.full_name)}, ADSAT đã tạo tài khoản giáo viên cho thầy cô (${t.email}). Bấm nút trong vòng một giờ để đặt mật khẩu.`, `Nếu nút đã hết hạn, mở ${SITE}/andsat/quen-mat-khau và nhập email này để nhận link mới.`], button: ["Đặt mật khẩu", `${t.link}&site=andsat`] }));
export const adsatReset = (name: string, username: string | null, url: string) =>
  adsatMail({ subject: "Đặt lại mật khẩu ADSAT", title: "Đặt lại mật khẩu", lead: [`Chào ${given(name)}, có người vừa xin đặt lại mật khẩu cho tài khoản ADSAT${username ? ` (tên đăng nhập ${username})` : ""}. Bấm nút trong vòng một giờ để đặt mật khẩu mới.`, "Nếu không phải bạn, cứ bỏ qua email này. Mật khẩu cũ vẫn dùng được."], button: ["Đặt mật khẩu mới", url] });
