/**
 * How one course works, for the students in it (Vu, 17 Dec 2026): what is in the course, the weekly routine,
 * homework, reviews and the final test, the certificate. English with Vietnamese underneath.
 * Facts come from the course catalogue, so they stay right when a course changes.
 */
import { lastUnitOf, unitCountOf } from "@/lib/course/framework";
import Link from "next/link";
import { courseOfLevel } from "@/lib/course/catalogue";

type Step = { title: string; text: string; viTitle: string; vi: string; href?: string; link?: string };

export default function CourseGuide({ code }: { code: string }) {
  const c = courseOfLevel(code);
  if (!c) return null;
  const ielts = c.series === "ielts";
  const exam = c.series === "exam10";
  const hours = (c.classes * c.classMinutes) / 60;
  const unitParts = exam
    ? "reading, listening, words, grammar, pronunciation, speaking, writing and the exam question types of the Hà Nội paper"
    : ielts ? "Reading, Listening, Writing and Speaking with Academic IELTS question types" : "the nine parts of each unit: reading, listening, words, grammar, speaking and writing";
  const unitPartsVi = exam
    ? "đọc, nghe, từ vựng, ngữ pháp, phát âm, nói, viết và các dạng câu hỏi của đề thi vào lớp 10 Hà Nội"
    : ielts ? "Đọc, Nghe, Viết và Nói với các dạng câu hỏi Academic IELTS" : "chín phần của mỗi bài: đọc, nghe, từ vựng, ngữ pháp, nói và viết";
  const lv = c.level.toLowerCase();

  const steps: Step[] = [
    {
      title: "What is in the course",
      text: `${ielts || exam ? `A Starter unit in week 1 ${exam ? "(the exam paper and how to study for it)" : "(the grammar map and how to use the Grammar and Vocabulary books)"}, then 12 units` : `${unitCountOf(c.level)} units`}, two reviews${exam ? ", 20 full mock exams" : ""} and an end-of-course test: ${c.classes} live classes of ${c.classMinutes} minutes (${hours} hours) over ${c.weeks} weeks, plus ${c.onlineHours} online.`,
      viTitle: "Khóa học gồm những gì",
      vi: `${exam ? "Bài khởi động (Starter unit) ở tuần 1 (cấu trúc đề thi và cách ôn), sau đó 12 bài (unit)" : ielts ? "Bài khởi động (Starter unit) ở tuần 1 (bản đồ ngữ pháp và cách dùng sách Grammar, Vocabulary), sau đó 12 bài (unit)" : `${unitCountOf(c.level)} bài (unit)`}, hai bài ôn tập${exam ? ", sáu đề thi thử trọn bộ" : ""} và một bài kiểm tra cuối khóa: ${c.classes} buổi học trực tiếp, mỗi buổi ${c.classMinutes} phút (${hours} giờ), trong ${c.weeks} tuần, cùng ${c.onlineHours.replace("about", "khoảng").replace("hours a week", "giờ mỗi tuần")} học trực tuyến.`,
      href: `/course/${lv}`,
      link: "Open the units",
    },
    {
      title: "Your week",
      text: `Come to your classes (for an online lesson, press Join class on this page). Between classes, do the unit online: ${unitParts}. Everything is marked at once and saved.`,
      viTitle: "Một tuần học của bạn",
      vi: `Đi học đầy đủ các buổi trên lớp (buổi học trực tuyến thì bấm Join class trên trang này). Giữa các buổi học, làm bài (unit) trực tuyến: ${unitPartsVi}. Mọi bài được chấm ngay và lưu lại.`,
    },
    {
      title: "Homework every day",
      text: "Today's homework appears at the top of your dashboard with its date. Do it on the day; it is handed in by itself when you finish, and late work is marked as late.",
      viTitle: "Bài tập về nhà mỗi ngày",
      vi: "Bài tập hôm nay hiện ở đầu trang của bạn, kèm ngày làm. Hãy làm đúng ngày; bài tự động được nộp khi bạn làm xong, bài nộp muộn sẽ được ghi là muộn.",
    },
    {
      title: "Reviews and the final test",
      text: exam
        ? "Review 1 comes after Unit 6 and Review 2 after Unit 12. There are 20 full mock exams (40 questions, 60 minutes, timed like the real paper), each with every answer explained: mocks 1 to 6 are set in weeks 8, 10, 12, 14, 15 and 16, and mocks 7 to 20 are for extra practice up to exam day. The end-of-course test is a full paper too."
        : `Review 1 comes after Unit 6 and Review 2 after Unit ${lastUnitOf(c.level)}. The end-of-course test comes last, with a written report on each skill.`,
      viTitle: exam ? "Ôn tập, đề thi thử và bài kiểm tra cuối khóa" : "Ôn tập và bài kiểm tra cuối khóa",
      vi: exam
        ? "Bài ôn tập 1 sau Unit 6 và bài ôn tập 2 sau Unit 12. Sáu đề thi thử trọn bộ (40 câu, 60 phút, bấm giờ như đề thật) ở các tuần 8, 10, 12, 14, 15 và 16, có đáp án và giải thích. Bài kiểm tra cuối khóa cũng là một đề trọn bộ."
        : `Bài ôn tập 1 sau Unit 6 và bài ôn tập 2 sau Unit ${lastUnitOf(c.level)}. Bài kiểm tra cuối khóa ở cuối cùng, kèm báo cáo chi tiết cho từng kỹ năng.`,
    },
    {
      title: "Your teacher's assessments",
      text: "After lessons and units your teacher rates what you can do against the course aims (Not yet, Developing, Met, Above) and adds a next step. They appear on this page.",
      viTitle: "Đánh giá của giáo viên",
      vi: "Sau các buổi học và mỗi bài lớn, giáo viên đánh giá những gì bạn làm được so với mục tiêu khóa học (Chưa đạt, Đang tiến bộ, Đạt, Vượt mục tiêu) và gợi ý bước tiếp theo. Các đánh giá hiện trên trang này.",
    },
    {
      title: "Books",
      text: `The ${ielts || exam ? "course book" : "level book"} and the homework book, to read online or download as a PDF.`,
      viTitle: "Sách",
      vi: `${ielts || exam ? "Sách của khóa học" : "Sách của trình độ"} và sách bài tập về nhà, đọc trên web hoặc tải về dạng PDF.`,
      href: `/course/${lv}/book`,
      link: "Read the book",
    },
    {
      title: "Your certificate",
      text: `Finish all ${unitCountOf(c.level)} units online and score 60% or more in the end-of-course test${exam ? " (6 points out of 10)" : ""}, and your Aenglish certificate is issued online at once.${exam ? " It is not an official exam result." : ""}`,
      viTitle: "Chứng chỉ của bạn",
      vi: `Hoàn thành ${unitCountOf(c.level)} bài trực tuyến và đạt từ 60% trở lên ở bài kiểm tra cuối khóa${exam ? " (6 điểm trên 10)" : ""}, chứng chỉ Aenglish của bạn được cấp trực tuyến ngay.${exam ? " Đây không phải kết quả thi chính thức." : ""}`,
    },
  ];

  return (
    <details className="rounded-3xl border border-line bg-white" data-course-guide={c.level}>
      <summary className="cursor-pointer p-4 font-bold">
        🧭 How {c.name} works
        <span lang="vi" className="block text-sm font-semibold text-mute">Khóa {c.name} diễn ra thế nào</span>
      </summary>
      <ol className="grid gap-3 px-4 pb-4 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((s, i) => (
          <li key={i} className="flex gap-3 rounded-2xl bg-paper-2 p-4">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-lime-300 text-sm font-extrabold text-ink">{i + 1}</span>
            <div className="min-w-0 text-[15px] leading-6">
              <p className="font-bold">{s.title}</p>
              <p className="mt-1 text-ink-2">{s.text}</p>
              <div lang="vi" className="mt-2 border-t border-line pt-2 text-sm leading-6 text-mute">
                <p className="font-semibold text-ink-2">{s.viTitle}</p>
                <p>{s.vi}</p>
              </div>
              {s.href && s.link && (
                <Link href={s.href} className="mt-1 inline-block font-semibold text-brand-600 hover:underline">
                  {s.link} →
                </Link>
              )}
            </div>
          </li>
        ))}
      </ol>
    </details>
  );
}
