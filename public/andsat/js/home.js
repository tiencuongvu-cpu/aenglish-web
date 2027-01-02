/* ADSAT's front page: who we are, the offer, the two courses, how it works, questions (Vu, 2 Jan 2027: a front page like Aenglish's,
   never the day's work; that lives at #hom-nay). Prices and the offer come from /andsat/admin/uu-dai through SITE.price: never type one here. */
(function (root) {
'use strict';
const C = root.Content, { esc } = root.Exam, CLOSED = 'andsat.offer.closed';
const vnd = n => n.toLocaleString('vi-VN') + 'đ', day = s => s.split('-').reverse().map(Number).join('/');
const LIST = [['1450', 'S15', 'Basic 1450', C.COURSE15, 'Mới bắt đầu, hoặc đang dưới 1450', ['Đủ 30 kỹ năng Reading and Writing và Math', 'Ba mock test đầy đủ và một đề trên Bluebook', 'Sổ lỗi được ôn đều mỗi ngày']],
  ['1600', 'S16', 'Intensive 1600', C.COURSE, 'Đã ổn định từ khoảng 1450', ['Câu khó và cực khó mỗi tuần', 'Cách nghĩ cho từng dạng bẫy tinh vi', 'Mười dấu hiệu nhận dạng câu Toán cực khó']]];
/* the running offer, or null: {pct, offer, until, rows: [[name, price]]} */
const offerOf = S => { const rows = LIST.map(x => [x, S.price && S.price[x[1]]]).filter(x => x[1] && x[1].pct); return rows.length ? { pct: Math.max(...rows.map(x => x[1].pct)), offer: rows[0][1].offer, until: rows[0][1].until, rows } : null; };
const until = o => o.until ? ` tới hết ${day(o.until)}` : '';

const promo = o => !o ? '' : `<section class="promo" id="uu-dai" aria-label="Ưu đãi học phí"><div class="wrap"><div>
  <p class="pbadge">${esc(o.offer || 'Ưu đãi đăng ký sớm')}${until(o)}</p>
  <h2>Giảm <mark>${o.pct}%</mark> ${o.rows.length > 1 ? 'mọi khóa ADSAT' : `khóa ${o.rows[0][0][2]}`}</h2>
  <p class="lead">Đăng ký${until(o) || ' trong thời gian ưu đãi'} để giữ mức giá này cho cả khóa học.</p>
  <div class="row"><a class="btn k" href="dang-ky">Đăng ký giữ giá</a><a class="btn" href="#khoa-hoc">Xem hai khóa</a></div></div>
  <div class="pcs">${o.rows.map(([x, p]) => `<a class="pc" href="#khoa-${x[0]}"><span class="pcn">${x[2]}<small>${x[3].weeks.length} tuần</small></span><s>${vnd(p.list)}</s><b>${vnd(p.now)}</b><span class="pcs2">Bớt ${vnd(p.list - p.now)}</span></a>`).join('')}</div></div></section>`;

const courseCard = (S, x) => { const p = S.price && S.price[x[1]]; return `<article class="card cc"><p class="mu">${x[4]}</p><h3>${x[2]}</h3>${p ? `<p class="ccp"><b>${vnd(p.now)}</b>${p.pct ? ` <s>${vnd(p.list)}</s> <span class="tag H">Giảm ${p.pct}%</span>` : ''}<span class="mu">cả khóa, ${x[3].weeks.length} tuần</span></p>` : `<p class="mu">${x[3].weeks.length} tuần</p>`}<ul class="ck">${x[5].map(t => `<li>${t}</li>`).join('')}</ul><p class="row"><a class="btn y" href="dang-ky?khoa=${x[0]}">Đăng ký</a><a class="btn" href="#khoa-${x[0]}">Xem từng tuần</a></p></article>`; };

const faq = (S, o) => { const P = LIST.map(x => [x, S.price && S.price[x[1]]]).filter(x => x[1]); return [
  ['Học phí bao nhiêu?', P.length ? `${P.map(([x, p]) => `${x[2]}: ${vnd(p.now)} cả khóa${p.pct ? ` (giá gốc ${vnd(p.list)})` : ''}`).join('. ')}.${o ? ` Ưu đãi giảm ${o.pct}%${until(o)}.` : ''}` : 'Bạn để lại số điện thoại ở đơn đăng ký, ADSAT gọi lại báo học phí.'],
  ['Không học lớp thì dùng được gì?', 'Bạn tạo tài khoản miễn phí. ADSAT duyệt xong là mở hết phần tự học: 30 bài học, video, bài chẩn đoán, luyện theo chủ đề, phòng thi thử, bộ sách, sổ lỗi và báo cáo tiến bộ. Không giới hạn số bài.'],
  ['Học lớp có gì hơn tự học?', 'Có thầy cô giao bài từng tuần, chữa và nhận xét bài của bạn. Bộ bài theo tuần của khóa chỉ mở cho học sinh trong lớp, và phụ huynh có trang riêng để theo dõi.'],
  ['Nên chọn Basic 1450 hay Intensive 1600?', 'Đang dưới 1450 hoặc chưa thi lần nào thì bắt đầu với Basic 1450. Dưới khoảng 1000 thì học chặng nền tảng 4 tuần trước, tự học và miễn phí, mở ở trang Khóa học. Mock test đã ổn định từ khoảng 1450 thì vào Intensive 1600. Chưa chắc thì làm bài chẩn đoán trước rồi ghi kết quả vào đơn đăng ký.'],
  ['Điểm thi thử ở đây có phải điểm SAT thật không?', 'Không. Đó là điểm ước lượng theo số câu đúng và độ khó từng câu, có thể lệch vài chục điểm. Trước ngày thi, hãy làm thêm đề trong ứng dụng Bluebook của College Board.']]; };

const USE = [['hoc', 'Bài học và video', 'Mỗi kỹ năng một bài ngắn bằng tiếng Việt: cách làm từng bước, bẫy hay gặp, câu mẫu giải kỹ.', 'Tài khoản miễn phí'], ['luyen', 'Luyện theo chủ đề', 'Chọn kỹ năng, độ khó, số câu. Mỗi đáp án sai đều được giải thích vì sao sai.', 'Tài khoản miễn phí'], ['thi-thu', 'Phòng thi thử', 'Hai module thích ứng, đồng hồ và máy tính đồ thị như trong phòng thi.', 'Tài khoản miễn phí'], ['so-loi', 'Sổ lỗi', 'Câu sai tự vào sổ và hẹn bạn làm lại sau 2, 7 và 21 ngày.', 'Tài khoản miễn phí'], ['sach', 'Bộ sách ADSAT', 'Ngữ pháp, 1.000 từ vựng, Reading & Writing, Math và sách bài tập. Đọc trên web hoặc tải PDF.', 'Tài khoản miễn phí'], ['de-chinh-thuc', 'Đề chính thức', 'Đường dẫn tới các đề College Board đã công bố, kèm chỗ ghi điểm của bạn.', 'Mở cho mọi người']];

/* x = { S: the admin's words and prices, back: has studied here before, hq: the try-it question, n: numbers, app: already installed } */
root.Home = { offerOf, page: x => { const S = x.S, o = offerOf(S), h = S.home || {}; return `${promo(o)}
  <section class="hero"><div class="wrap"><div><h1>${esc(h.title || 'Học Digital SAT để chạm 1450, rồi 1600')}</h1><p class="lead">${esc(h.lead || 'Bài học bằng tiếng Việt, phòng thi thích ứng hai module như thi thật, và mỗi câu đều chỉ rõ vì sao từng đáp án sai.')}</p><div class="row">${root.Access.member() ? '<a class="btn y" href="#chan-doan">Làm bài chẩn đoán</a>' : root.Access.level === 'waiting' ? '<a class="btn y" href="dang-ky">Đăng ký học cùng lớp</a>' : '<a class="btn y" href="join">Tạo tài khoản miễn phí</a>'}${x.back ? '<a class="btn" href="#hom-nay">Học tiếp phần của tôi</a>' : '<a class="btn" href="#khoa-hoc">Xem hai khóa học</a>'}</div></div>
  <div class="hq" id="hq">${x.hq}</div></div></section>
  <div class="wrap facts">${x.n.map(f => `<div><b>${f[0]}</b><span>${f[1]}</span></div>`).join('')}</div>
  <section class="sec"><div class="wrap two gt"><div><h2>ADSAT là nơi chỉ dạy và luyện Digital SAT</h2><p class="lead" style="margin-top:14px">Dành cho học sinh Việt Nam: lời giảng bằng tiếng Việt, đề bằng tiếng Anh như thi thật. Bạn tự học trên trang này, hoặc học cùng lớp có thầy cô.</p></div><div class="ab"><p><b>Biết mình yếu ở đâu</b>Bản đồ 30 kỹ năng theo khung của College Board, cập nhật sau mỗi câu bạn làm.</p><p><b>Hiểu vì sao sai</b>Lời chữa nói rõ từng đáp án sai ở chỗ nào, và lỗi nào học sinh Việt Nam hay vấp.</p><p><b>Quen phòng thi trước ngày thi</b>Module 2 khó hay dễ tùy kết quả Module 1, đúng nhịp thời gian của đề thật.</p></div></div></section>
  <section class="sec t" id="khoa"><div class="wrap"><h2>Hai khóa học cùng lớp</h2><p class="lead">Chọn theo điểm hiện tại. Mỗi tuần thầy cô giao bài, chữa bài và theo dõi sổ lỗi của bạn.</p><div class="grid" style="--m:320px">${LIST.map(c => courseCard(S, c)).join('')}</div></div></section>
  <section class="sec"><div class="wrap"><h2>Trên ADSAT có gì</h2><div class="use">${USE.map(u => `<a href="#${u[0]}"><h3>${u[1]}</h3><span>${u[2]}</span><small>${u[3]}</small></a>`).join('')}</div></div></section>
  <section class="sec t"><div class="wrap"><h2>Lộ trình tự học, bốn bước lặp lại</h2><div class="path"><a href="#chan-doan"><i>1</i><h3>Chẩn đoán</h3><span class="mu">22 câu, biết ngay kỹ năng nào yếu</span></a><a href="#hoc"><i>2</i><h3>Học đúng chỗ yếu</h3><span class="mu">Mỗi kỹ năng một bài ngắn, có câu mẫu giải kỹ</span></a><a href="#luyen"><i>3</i><h3>Luyện và chữa</h3><span class="mu">Câu sai tự vào sổ, hẹn làm lại sau 2, 7, 21 ngày</span></a><a href="#thi-thu"><i>4</i><h3>Thi thử</h3><span class="mu">Module 2 khó hay dễ tùy kết quả Module 1</span></a></div></div></section>
  ${x.app ? '' : `<section class="sec"><div class="wrap two"><div><h2>Đưa ADSAT vào điện thoại và máy tính</h2><p class="lead" style="margin:14px 0 20px">Cài app miễn phí: mở là vào thẳng trang của bạn, làm 10 câu lúc chờ xe buýt, sổ lỗi luôn trong túi.</p><a class="btn y" href="cai-app">Cài app ADSAT</a></div><img src="icons/512.png" alt="" width="150" height="150" style="justify-self:center"></div></section>`}
  <section class="sec${x.app ? '' : ' t'}"><div class="wrap two gt"><div><h2>Câu hỏi thường gặp</h2><p class="lead" style="margin-top:12px">Chưa thấy câu trả lời? <a href="lien-he">Nhắn cho ADSAT</a>.</p></div><div>${faq(S, o).map(f => `<details class="fq"><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')}</div></div></section>
  <section class="sec band"><div class="wrap two gt"><div><h2>Học cùng lớp</h2><p class="lead" style="margin:12px 0 20px">Điền vài dòng, ADSAT gọi lại để xếp lớp phù hợp.</p><a class="btn y" href="dang-ky">Đăng ký học</a></div><div><h2>Bạn là thầy cô?</h2><p class="lead" style="margin:12px 0 20px">Ra đề theo kỹ năng, giao cho cả lớp bằng một đường dẫn và xem ngay câu nào lớp sai nhiều nhất.</p><a class="btn" href="dang-ky-giao-vien">Đăng ký dạy</a></div></div></section>`; },
  /* the offer stays in a small corner card once its banner has scrolled away; closing it lasts until the browser is closed */
  corner: (S, on) => {
    const old = document.getElementById('offer'); if (old) { old.seen.disconnect(); old.remove(); } const o = on && offerOf(S), top = document.getElementById('uu-dai'); let shut = false; try { shut = sessionStorage.getItem(CLOSED) === '1'; } catch (e) { /* storage blocked */ }
    if (!o || !top || shut || !window.IntersectionObserver) return;
    const d = document.createElement('aside'); d.id = 'offer'; d.hidden = true; d.setAttribute('aria-label', 'Ưu đãi học phí');
    d.innerHTML = `<button type="button" aria-label="Đóng ưu đãi">×</button><b>Giảm ${o.pct}% học phí</b><span>${o.rows.map(([x, p]) => `${x[2]}: ${vnd(p.now)}`).join('<br>')}</span><a class="btn k s" href="dang-ky">Đăng ký${until(o)}</a>`;
    d.querySelector('button').onclick = () => { d.seen.disconnect(); d.remove(); try { sessionStorage.setItem(CLOSED, '1'); } catch (e) { /* storage blocked */ } };
    d.seen = new IntersectionObserver(e => { d.hidden = e[e.length - 1].isIntersecting; }); d.seen.observe(top); document.body.append(d);
  } };
})(window);
