/* ADSAT lessons, strategy guides, 1600 course, vocabulary and official test list.
   Text may use $TeX$ and **bold**. */
(function (root) {
'use strict';
const SKILLS = {
  WIC: ['R', 'Craft and Structure', 'Words in Context', 'Từ vựng trong ngữ cảnh'],
  TSP: ['R', 'Craft and Structure', 'Text Structure and Purpose', 'Cấu trúc và mục đích đoạn văn'],
  CTC: ['R', 'Craft and Structure', 'Cross-Text Connections', 'So sánh hai đoạn văn'],
  CID: ['R', 'Information and Ideas', 'Central Ideas and Details', 'Ý chính và chi tiết'],
  COT: ['R', 'Information and Ideas', 'Command of Evidence: Textual', 'Bằng chứng bằng lời'],
  COQ: ['R', 'Information and Ideas', 'Command of Evidence: Quantitative', 'Bằng chứng số liệu'],
  INF: ['R', 'Information and Ideas', 'Inferences', 'Suy luận'],
  BOU: ['R', 'Standard English Conventions', 'Boundaries', 'Ranh giới câu và dấu câu'],
  FSS: ['R', 'Standard English Conventions', 'Form, Structure, and Sense', 'Hình thái và cấu trúc câu'],
  TRA: ['R', 'Expression of Ideas', 'Transitions', 'Từ nối'],
  SYN: ['R', 'Expression of Ideas', 'Rhetorical Synthesis', 'Tổng hợp ghi chú'],
  LE1: ['M', 'Algebra', 'Linear equations in one variable', 'Phương trình bậc nhất một ẩn'],
  LE2: ['M', 'Algebra', 'Linear equations in two variables', 'Phương trình bậc nhất hai ẩn'],
  LF: ['M', 'Algebra', 'Linear functions', 'Hàm số bậc nhất'],
  SYS: ['M', 'Algebra', 'Systems of two linear equations', 'Hệ hai phương trình bậc nhất'],
  INQ: ['M', 'Algebra', 'Linear inequalities', 'Bất phương trình bậc nhất'],
  EQV: ['M', 'Advanced Math', 'Equivalent expressions', 'Biểu thức tương đương'],
  NLE: ['M', 'Advanced Math', 'Nonlinear equations and systems', 'Phương trình phi tuyến và hệ'],
  NLF: ['M', 'Advanced Math', 'Nonlinear functions', 'Hàm số phi tuyến'],
  RAT: ['M', 'Problem-Solving and Data Analysis', 'Ratios, rates, and units', 'Tỉ lệ, tốc độ, đơn vị'],
  PCT: ['M', 'Problem-Solving and Data Analysis', 'Percentages', 'Phần trăm'],
  DAT1: ['M', 'Problem-Solving and Data Analysis', 'One-variable data', 'Dữ liệu một biến'],
  DAT2: ['M', 'Problem-Solving and Data Analysis', 'Two-variable data', 'Dữ liệu hai biến'],
  PRB: ['M', 'Problem-Solving and Data Analysis', 'Probability', 'Xác suất'],
  INFS: ['M', 'Problem-Solving and Data Analysis', 'Inference and margin of error', 'Suy rộng từ mẫu, biên sai số'],
  CLM: ['M', 'Problem-Solving and Data Analysis', 'Evaluating statistical claims', 'Đánh giá kết luận thống kê'],
  ARV: ['M', 'Geometry and Trigonometry', 'Area and volume', 'Diện tích và thể tích'],
  ANG: ['M', 'Geometry and Trigonometry', 'Lines, angles, and triangles', 'Đường thẳng, góc, tam giác'],
  TRI: ['M', 'Geometry and Trigonometry', 'Right triangles and trigonometry', 'Tam giác vuông và lượng giác'],
  CIR: ['M', 'Geometry and Trigonometry', 'Circles', 'Đường tròn']
};
/* what = the question in one line; steps = how to think; keys = must know; traps; vn = common slips of Vietnamese learners; ex = worked example ids */
const LESSONS = {
WIC: { what: 'Đoạn văn ngắn có một chỗ trống. Chọn từ hợp nghĩa và hợp logic nhất.', steps: ['Che bốn đáp án. Đọc cả đoạn, kể cả phần sau chỗ trống.', 'Tìm manh mối: dấu hai chấm, chấm phẩy, although, rather than, instead, because.', 'Tự điền một từ đơn giản bằng tiếng Việt hoặc tiếng Anh.', 'Mở đáp án, chọn từ gần với từ mình vừa điền nhất. Kiểm tra lại chiều nghĩa (khen hay chê, tăng hay giảm).'], keys: ['**Manh mối cùng chiều**: dấu hai chấm, chấm phẩy, because, for, and.', '**Manh mối ngược chiều**: but, yet, although, rather than, far from, instead, once... now.', 'Từ khó không có nghĩa là từ đúng. Cả bốn từ đều có thể lạ; logic đoạn văn quyết định.'], traps: ['Từ hợp chủ đề nhưng không hợp logic (đoạn về khoa học, chọn một từ nghe "khoa học").', 'Từ gần đúng nghĩa nhưng quá mạnh: prove so với suggest.'], vn: 'Học từ theo cặp Anh-Việt một nghĩa. SAT hay dùng nghĩa thứ hai: **confined to** (giới hạn ở), **qualified** (có điều kiện, dè dặt), **arrest** (chặn lại). Học từ kèm câu.', ex: ['r.t1a.3', 'r.t1h.3'] },
TSP: { what: 'Hỏi đoạn văn được viết để làm gì, được sắp xếp thế nào, hoặc một câu đóng vai trò gì.', steps: ['Đọc và ghi vai trò từng câu bằng một động từ: nêu, phản bác, ví dụ, giải thích, kết luận.', 'Với câu hỏi "function", đọc câu TRƯỚC và câu SAU câu được hỏi.', 'Ghép vai trò thành một câu tóm tắt rồi mới xem đáp án.', 'Kiểm tra từng nửa của đáp án: nửa đầu đúng mà nửa sau sai thì vẫn sai.'], keys: ['Hỏi "function" là hỏi **làm gì**, không phải **nói gì**.', 'Cấu trúc hay gặp: quan niệm phổ biến → phản bác; hiện tượng → giải thích; quy luật → ngoại lệ → kết luận.'], traps: ['Đáp án nói đúng một chi tiết trong bài nhưng không phải mục đích.', 'Động từ quá mạnh: refute, prove, criticize trong khi bài chỉ describe.'], vn: 'Dịch từng câu sang tiếng Việt rồi hỏi "câu này nói gì". Hãy đổi câu hỏi thành "nếu bỏ câu này đi thì đoạn mất gì?".', ex: ['r.t1h.6', 'r.t1a.7'] },
CTC: { what: 'Hai đoạn văn ngắn về cùng một đề tài. Hỏi tác giả này sẽ phản ứng thế nào với ý của tác giả kia.', steps: ['Tóm Text 1 thành một câu: "Vì A nên B".', 'Tóm Text 2 thành một câu.', 'Tìm điểm cả hai cùng chấp nhận, rồi điểm rẽ.', 'Chọn đáp án bám đúng điểm rẽ, không rộng hơn.'], keys: ['Phần lớn câu là **bất đồng một phần**: Text 2 thêm điều kiện, thêm dữ liệu, hoặc nêu nguyên nhân khác.', 'Mỗi nửa của đáp án phải có chỗ dựa trong đúng bài của nó.'], traps: ['Đáp án phản đối toàn bộ trong khi Text 2 chỉ phản đối một mắt xích.', 'Lấy ý của Text 1 gán cho Text 2.'], vn: 'Đọc kỹ cả hai bài rồi mới xem câu hỏi. Hãy đọc câu hỏi trước để biết cần phản ứng của ai đối với ý nào.', ex: ['r.t1h.8', 'r.t2h.8'] },
CID: { what: 'Hỏi ý chính của đoạn, hoặc một chi tiết cụ thể.', steps: ['Đọc câu hỏi trước: ý chính hay chi tiết?', 'Ý chính: tìm câu mà mọi câu khác đang phục vụ. Thường đứng sau but, however, hoặc ở cuối.', 'Chi tiết: tìm đúng câu trong bài, gạch chân, rồi tìm đáp án diễn đạt lại câu đó.'], keys: ['Đáp án ý chính phải bao được **cả đoạn**, không chỉ một câu.', 'Đáp án đúng thường **diễn đạt lại** bằng từ khác; đáp án bẫy hay chép nguyên từ trong bài.'], traps: ['Đúng nhưng quá hẹp (chỉ một chi tiết).', 'Quá rộng hoặc tuyệt đối: all, never, only, proves.'], vn: 'Thấy đáp án có nhiều từ giống trong bài là chọn. Trùng từ thường là dấu hiệu của bẫy.', ex: ['r.t1h.10', 'r.t2a.10'] },
COT: { what: 'Cho một giả thuyết. Chọn phát hiện ủng hộ (hoặc làm yếu) nó mạnh nhất, hoặc câu trích minh họa đúng luận điểm.', steps: ['Viết lại giả thuyết thành "X gây ra Y vì Z". Khoanh từng phần.', 'Tự hỏi: nếu đúng, ta sẽ quan sát được gì? Nếu sai thì sao?', 'Chọn đáp án chạm vào **đúng mắt xích** X → Y, và loại được cách giải thích khác.', 'Câu trích dẫn: đếm số ý trong luận điểm; câu trích phải có đủ từng ý.'], keys: ['Bằng chứng mạnh = so sánh **chỉ khác một yếu tố**.', 'Weaken: tìm đáp án cho thấy có X mà không có Y.'], traps: ['Đúng chủ đề nhưng không chạm vào mối liên hệ.', 'Ủng hộ cho giả thuyết đối lập.'], vn: 'Chọn đáp án "nghe hợp lý ngoài đời". Câu này chỉ hỏi đáp án có tác động tới giả thuyết hay không, không hỏi có hợp lý hay không.', ex: ['r.t2h.11', 'r.t1h.12'] },
COQ: { what: 'Có bảng hoặc biểu đồ. Chọn số liệu hoàn thành hoặc chứng minh đúng luận điểm.', steps: ['Đọc luận điểm TRƯỚC, chưa cần nhìn bảng. Khoanh từ then chốt: opposite, exception, smaller and smaller.', 'Đoán xem cần so sánh hàng nào, cột nào.', 'Loại đáp án sai số liệu.', 'Trong các đáp án đúng số liệu, chọn cái **trả lời luận điểm**.'], keys: ['Thường ba trong bốn đáp án có số liệu ĐÚNG. Đúng số chưa đủ.', 'Luận điểm có hai phần thì số liệu cũng phải có hai phần.'], traps: ['Số lớn nhất trong bảng nhưng không liên quan tới luận điểm.', 'Nhầm phần trăm với số lượng.'], vn: 'Lao vào đọc bảng trước, mất 40 giây. Bảng chỉ là kho; luận điểm mới cho biết cần lấy gì.', ex: ['r.t1h.13', 'r.t2h.13'] },
INF: { what: 'Đoạn văn là một chuỗi lập luận bị cắt mất kết luận. Chọn kết luận hợp logic nhất.', steps: ['Đánh số từng dữ kiện trong đoạn.', 'Tìm dữ kiện "lạ": câu bắt đầu bằng yet, however, but. Kết luận phải giải thích được nó.', 'Tự viết kết luận trong đầu.', 'Chọn đáp án **khiêm tốn nhất** mà vẫn dùng hết các dữ kiện.'], keys: ['Kết luận phải **buộc phải đúng** hoặc gần như vậy, không cần thêm giả định.', 'Mọi câu trong đoạn đều có mặt vì một lý do. Đáp án bỏ qua một câu thường sai.'], traps: ['Suy ra xa hơn bài.', 'Lặp lại một câu đã có trong đoạn thay vì kết luận.'], vn: 'Dùng kiến thức nền để chọn. Nếu phải nói "ngoài đời thì..." là đang đi sai.', ex: ['r.t1h.14', 'r.t2h.15'] },
BOU: { what: 'Bốn đáp án giống nhau, chỉ khác dấu câu. Hỏi ranh giới giữa các mệnh đề.', steps: ['Nhìn đáp án: nếu chỉ khác dấu câu thì đây là câu Boundaries.', 'Kiểm tra phần TRƯỚC chỗ trống: có phải câu hoàn chỉnh không?', 'Kiểm tra phần SAU chỗ trống: có phải câu hoàn chỉnh không?', 'Tra bảng quy tắc bên dưới.'], keys: ['Câu + câu: **.** hoặc **;** hoặc **, + FANBOYS** (for, and, nor, but, or, yet, so). Không bao giờ chỉ có dấu phẩy.', 'Câu + phần giải thích hoặc danh sách: **:** hoặc **—**. Trước dấu hai chấm phải là câu hoàn chỉnh.', 'Phần chen vào giữa câu: hai dấu **cùng loại** ở hai đầu (phẩy-phẩy, gạch-gạch).', 'Không có dấu giữa chủ ngữ và động từ, giữa động từ và tân ngữ.', 'Danh sách có dấu phẩy bên trong: ngăn bằng chấm phẩy.'], traps: ['however, therefore, then KHÔNG phải FANBOYS, không nối hai câu bằng dấu phẩy được.', 'Chủ ngữ rất dài làm ta muốn đặt dấu phẩy trước động từ.'], vn: 'Tiếng Việt cho phép nối nhiều câu bằng dấu phẩy ("Trời mưa, tôi ở nhà, tôi đọc sách"). Tiếng Anh thì không: đó là comma splice, lỗi số một.', ex: ['r.t1a.17', 'r.t1h.18'] },
FSS: { what: 'Chia động từ, hòa hợp chủ ngữ, đại từ, bổ ngữ, sở hữu cách.', steps: ['Nhìn đáp án để biết đang hỏi gì: động từ, đại từ, dấu sở hữu, hay cả mệnh đề.', 'Động từ: tìm chủ ngữ thật. Gạch bỏ mọi cụm giới từ và phần chen.', 'Thì: tìm mốc thời gian và các động từ xung quanh.', 'Đầu câu có cụm V-ing hoặc V-ed + phẩy: danh từ ngay sau dấu phẩy phải là người hoặc vật làm việc đó.'], keys: ['**each, every, neither, either, one of** → số ít.', '**the number of** → số ít; **a number of** → số nhiều.', 'along with, as well as, together with không làm chủ ngữ thành số nhiều.', 'its (của nó) và it\'s (it is); their, there, they\'re.', 'recommend, suggest, insist, require + that + S + động từ nguyên thể.'], traps: ['Danh từ đứng sát động từ không phải chủ ngữ.', 'Đáp án có -ing làm câu mất động từ chính.'], vn: 'Tiếng Việt không chia động từ nên dễ bỏ qua -s và thì. Tập thói quen: thấy chỗ trống là động từ thì hỏi ngay "ai làm?" và "khi nào?".', ex: ['r.t1h.21', 'r.t2h.21'] },
TRA: { what: 'Chọn từ nối đúng quan hệ giữa hai câu.', steps: ['Che đáp án. Tóm mỗi câu thành vài chữ.', 'Đặt tên quan hệ: ngược chiều, kết quả, ví dụ, bổ sung, trình tự, nhấn mạnh.', 'Chọn từ thuộc nhóm đó.', 'Nếu hai đáp án cùng nhóm, cả hai thường đều sai; xem lại quan hệ.'], keys: ['**Ngược**: however, nevertheless, still, by contrast, instead, even so.', '**Kết quả**: therefore, thus, consequently, as a result, accordingly.', '**Ví dụ, cụ thể**: for example, for instance, specifically, namely.', '**Bổ sung**: moreover, furthermore, in addition, likewise, similarly.', '**Nhấn mạnh**: indeed, in fact. **Mục đích**: to that end.'], traps: ['Hai câu cùng chủ đề không có nghĩa là bổ sung.', 'for example cần câu sau cụ thể hơn câu trước.'], vn: 'Dịch "in fact" là "thực tế" nên dùng tràn lan. In fact chỉ dùng để **nhấn mạnh hoặc đính chính** điều vừa nói.', ex: ['r.t1h.23', 'r.t2h.25'] },
SYN: { what: 'Có các ghi chú và một MỤC TIÊU của người viết. Chọn câu đạt đúng mục tiêu.', steps: ['Đọc MỤC TIÊU trước, khoanh từng điều kiện: similarity, contrast, introduce, unfamiliar audience...', 'Không cần đọc kỹ ghi chú. Đọc thẳng bốn đáp án.', 'Loại đáp án thiếu bất kỳ điều kiện nào.', 'Nếu còn hai, kiểm tra thông tin có đúng ghi chú không.'], keys: ['Thường cả bốn đáp án đều đúng thông tin và đúng ngữ pháp. Chỉ có một đáp án **đạt mục tiêu**.', 'similarity: cần cả hai đối tượng + điểm chung. contrast: cần cả hai + khác biệt.', 'audience unfamiliar: phải giới thiệu là ai, là gì. audience familiar: không giới thiệu lại.'], traps: ['Đáp án hay, nhiều thông tin nhưng lạc mục tiêu.'], vn: 'Đọc hết ghi chú rồi mới đọc câu hỏi. Đây là câu ăn điểm nhanh nhất phần R&W: 30 đến 40 giây nếu đọc mục tiêu trước.', ex: ['r.t1a.27', 'r.t2h.26'] },
LE1: { what: 'Giải phương trình bậc nhất, đếm số nghiệm, lập phương trình từ lời văn.', steps: ['Đọc xem đề hỏi $x$ hay hỏi một biểu thức chứa $x$.', 'Phá ngoặc, gom $x$ về một vế.', 'Nếu có tham số và hỏi số nghiệm: so hệ số của $x$, rồi so hằng số.'], keys: ['$ax + b = cx + d$: $a \\ne c$ → 1 nghiệm; $a = c, b \\ne d$ → 0 nghiệm; $a = c, b = d$ → vô số nghiệm.', 'Hỏi biểu thức: tìm bội số, khỏi giải $x$.'], traps: ['Quên nhân số ngoài ngoặc vào mọi số hạng.', 'Trả lời $x$ khi đề hỏi $3x + 2$.'], vn: 'Học sinh Việt giải tay rất nhanh nên hay bỏ qua câu hỏi cuối. Gạch chân thứ đề hỏi trước khi tính.', ex: ['m.le1b.3', 'm.le1d.5'] },
LE2: { what: 'Đường thẳng trong mặt phẳng tọa độ: hệ số góc, giao điểm với trục, song song, vuông góc.', steps: ['Đưa về $y = mx + b$, hoặc dùng thẳng $m = -A/B$ với $Ax + By = C$.', 'Song song: cùng $m$. Vuông góc: tích hai hệ số góc bằng $-1$.', 'Giao trục $x$: cho $y = 0$. Giao trục $y$: cho $x = 0$.'], keys: ['$m = \\frac{y_2 - y_1}{x_2 - x_1}$', 'Đi qua $(x_1, y_1)$: $y - y_1 = m(x - x_1)$'], traps: ['Quên đổi dấu hệ số góc khi chuyển vế.', 'Nhầm $x$-intercept với $y$-intercept.'], vn: 'Từ mới cần nhớ: slope (hệ số góc), intercept (giao điểm với trục), perpendicular (vuông góc).', ex: ['m.le2b.4', 'm.le2d.7'] },
LF: { what: 'Hàm bậc nhất: tính giá trị, đọc bảng, giải thích ý nghĩa hệ số trong tình huống.', steps: ['Xác định tốc độ thay đổi (hệ số góc) và giá trị ban đầu.', 'Câu "best interpretation": gắn đơn vị cho từng số rồi đọc thành câu.', 'Bảng số: tính hệ số góc từ hai cột bất kỳ.'], keys: ['$f(x) = mx + b$: $m$ = thay đổi trên mỗi đơn vị, $b = f(0)$.', '$f(x - h) + k$: dịch phải $h$, dịch lên $k$.'], traps: ['Nhầm giá trị ban đầu với tốc độ.', 'Dịch ngang sai chiều.'], vn: 'Câu diễn giải bằng lời là chỗ mất điểm oan. Đọc to đáp án kèm đơn vị: "mỗi phút", "ban đầu".', ex: ['m.lfc.2', 'm.lfd.6'] },
SYS: { what: 'Hệ hai phương trình: giải, đếm nghiệm, bài toán hai ẩn.', steps: ['Nhìn đề hỏi gì: $x$, $y$, hay $x + y$. Có thể cộng thẳng hai phương trình.', 'Có số cụ thể: vẽ trên máy tính đồ thị, bấm giao điểm.', 'Có tham số: so tỉ lệ các hệ số.'], keys: ['0 nghiệm: song song, tỉ lệ hệ số bằng nhau nhưng khác tỉ lệ hằng số.', 'Vô số nghiệm: mọi tỉ lệ bằng nhau.', '1 nghiệm: tỉ lệ hệ số khác nhau.'], traps: ['Trả lời $x$ khi đề hỏi $y$.', 'Lập hệ mà trộn số lượng với số tiền.'], vn: 'Giải tay đúng nhưng chậm. Câu có số cụ thể nên vẽ đồ thị: khoảng 15 giây.', ex: ['m.syb.3', 'm.syd.4'] },
INQ: { what: 'Bất phương trình và hệ bất phương trình, bài toán "nhiều nhất, ít nhất".', steps: ['Dịch từ khóa: at most ≤, at least ≥, fewer than <, more than >.', 'Nhân hoặc chia số âm: đổi chiều.', 'Bài toán đếm: làm tròn theo ngữ cảnh, không theo quy tắc toán.'], keys: ['Nghiệm của hệ: vùng chồng nhau.', 'Dấu $<$, $>$: không lấy biên.'], traps: ['Quên đổi chiều.', 'Làm tròn lên khi ngân sách không cho phép.'], vn: '"No less than" nghĩa là ≥, không phải <. Đọc lại câu chữ trước khi chọn dấu.', ex: ['m.inc.3', 'm.ind.5'] },
EQV: { what: 'Viết lại biểu thức: phân tích, lũy thừa, căn, phân thức.', steps: ['Nhìn đáp án để biết cần dạng nào.', 'Biến đổi, hoặc thay một số cụ thể ($x = 2$) vào đề và đáp án.', 'Hoặc vẽ đề và từng đáp án: trùng đồ thị là đúng.'], keys: ['$(a + b)^2 = a^2 + 2ab + b^2$; $a^2 - b^2 = (a - b)(a + b)$', '$x^{m/n} = \\sqrt[n]{x^m}$; $x^a x^b = x^{a+b}$; $(x^a)^b = x^{ab}$'], traps: ['$(a + b)^2 \\ne a^2 + b^2$.', 'Quên phân phối dấu trừ.'], vn: 'Dạng mạnh của học sinh Việt. Lỗi còn lại thường là dấu: kiểm tra bằng cách thay số.', ex: ['m.eqc.4', 'm.eqf.3'] },
NLE: { what: 'Phương trình bậc hai, căn, trị tuyệt đối, phân thức; hệ gồm đường thẳng và parabol.', steps: ['Đưa về một vế bằng 0.', 'Hỏi số nghiệm: tính biệt thức. Hỏi tổng nghiệm: $-b/a$. Hỏi tích: $c/a$.', 'Có căn hoặc mẫu: thử lại nghiệm.'], keys: ['$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$', '$\\Delta > 0$: 2 nghiệm; $= 0$: 1; $< 0$: 0.', 'Tổng $= -\\frac{b}{a}$, tích $= \\frac{c}{a}$.'], traps: ['Nghiệm ngoại lai sau khi bình phương.', 'Quên chuyển hết về một vế trước khi tính biệt thức.'], vn: 'Đã học Viète từ lớp 9: tận dụng. Câu hỏi tổng nghiệm không cần giải.', ex: ['m.nec.4', 'm.xa.6'] },
NLF: { what: 'Parabol, hàm mũ, đa thức: đỉnh, nghiệm, tăng trưởng, dịch chuyển.', steps: ['Parabol: hỏi đỉnh thì dùng $x = -\\frac{b}{2a}$ hoặc trung điểm hai nghiệm.', 'Hàm mũ: xác định giá trị ban đầu và hệ số nhân mỗi chu kỳ.', 'Đọc đề hỏi hoành độ hay tung độ.'], keys: ['$y = a(x - h)^2 + k$: đỉnh $(h, k)$.', '$P(t) = P_0(1 \\pm r)^{t}$; $P_0 \\cdot b^{t/n}$: nhân $b$ sau mỗi $n$ đơn vị.', '$f(c) = 0$ ⇔ $(x - c)$ là nhân tử.'], traps: ['Trả lời $x$ khi đề hỏi giá trị nhỏ nhất.', 'Nhầm $0.05$ với $1.05$.'], vn: 'Từ khóa: increases by 5% (nhân 1.05), increases by 5 (cộng 5).', ex: ['m.nfb.3', 'm.xd.3'] },
RAT: { what: 'Tỉ lệ, tốc độ, đổi đơn vị.', steps: ['Viết đơn vị vào phép tính và triệt tiêu.', 'Đổi diện tích: bình phương hệ số. Thể tích: lập phương.'], keys: ['$\\frac{a}{b} = \\frac{c}{d} \\Leftrightarrow ad = bc$', 'Khối lượng = khối lượng riêng × thể tích.'], traps: ['Chỉ nhân hệ số một lần khi đổi đơn vị diện tích.'], vn: 'Đơn vị Anh-Mỹ (feet, yards, pounds) đề sẽ cho hệ số đổi. Không cần thuộc, cần đọc kỹ.', ex: ['m.rab.3', 'm.rac.4'] },
PCT: { what: 'Phần trăm của một số, tăng giảm, tìm giá trị gốc.', steps: ['Đổi mọi phần trăm thành hệ số nhân: tăng 20% là ×1.2, giảm 20% là ×0.8.', 'Nhiều lần thay đổi: nhân các hệ số.', 'Tìm gốc: chia.'], keys: ['Phần trăm thay đổi $= \\frac{\\text{mới} - \\text{cũ}}{\\text{cũ}} \\cdot 100$'], traps: ['Cộng trừ phần trăm có gốc khác nhau.', 'Chia cho giá trị mới.'], vn: '"a is 30% greater than b" là $a = 1.3b$. "a is 30% of b" là $a = 0.3b$.', ex: ['m.pcb.3', 'm.xe.4'] },
DAT1: { what: 'Trung bình, trung vị, khoảng biến thiên, độ lệch chuẩn.', steps: ['Có trung bình: đổi ra tổng.', 'Trung vị: sắp xếp trước.', 'Độ lệch chuẩn: so độ trải rộng bằng mắt.'], keys: ['Tổng = trung bình × số phần tử.', 'Ngoại lai kéo mean, hầu như không đổi median.'], traps: ['Quên sắp xếp.', 'Tưởng phải tính độ lệch chuẩn.'], vn: 'mean = trung bình, median = trung vị, mode = giá trị xuất hiện nhiều nhất, range = lớn nhất trừ nhỏ nhất.', ex: ['m.d1b.3', 'm.d1c.2'] },
DAT2: { what: 'Biểu đồ phân tán, đường hồi quy, chọn mô hình tuyến tính hay mũ.', steps: ['Đọc nhãn hai trục.', 'Dự đoán = trên đường thẳng. Thực tế = điểm dữ liệu.', 'Bảng số: hiệu không đổi → tuyến tính, tỉ số không đổi → mũ.'], keys: ['Điểm nằm trên đường: thực tế lớn hơn dự đoán.'], traps: ['Đọc điểm thay vì đọc đường.'], vn: 'Bấm hồi quy trên máy: nhập bảng, gõ $y_1 \\sim mx_1 + b$.', ex: ['m.d2b.3', 'm.d2c.2'] },
PRB: { what: 'Xác suất và xác suất có điều kiện từ bảng hai chiều.', steps: ['Tìm nhóm được chọn: đó là mẫu số.', 'Trong nhóm đó, đếm số thỏa yêu cầu: tử số.'], keys: ['P(A, biết B) = số vừa A vừa B / số B.'], traps: ['Lấy tổng toàn bảng làm mẫu trong khi đề đã giới hạn nhóm.'], vn: 'Tìm cụm "of the...", "given that", "if a student who ... is selected": đó là mẫu số.', ex: ['m.prb.3', 'm.xp.3'] },
INFS: { what: 'Dùng mẫu để ước lượng tổng thể, đọc biên sai số.', steps: ['Khoảng hợp lý = ước lượng ± biên sai số.', 'Xem mẫu lấy từ đâu để biết được suy rộng ra ai.'], keys: ['Mẫu lớn hơn → biên sai số nhỏ hơn.', 'Kết luận dùng "plausible", "estimate", không dùng "exactly".'], traps: ['Tưởng biên sai số nói về mẫu; nó nói về tổng thể.'], vn: 'margin of error = biên sai số. Chỉ cần hiểu, không cần công thức.', ex: ['m.isa.3', 'm.isc.2'] },
CLM: { what: 'Kết luận nào được phép rút ra từ một nghiên cứu.', steps: ['Có phân nhóm ngẫu nhiên không? Có thì được nói nhân quả.', 'Có chọn mẫu ngẫu nhiên không? Có thì được suy rộng ra tổng thể đó.'], keys: ['Random assignment → causation. Random selection → generalization.'], traps: ['Suy rộng ra nhóm chưa hề được lấy mẫu.'], vn: 'Hai chữ random khác nhau. Lập bảng 2×2 và học thuộc một lần.', ex: ['m.cla.3', 'm.clb.2'] },
ARV: { what: 'Diện tích, chu vi, thể tích, hình đồng dạng.', steps: ['Mở bảng công thức (có sẵn trong phòng thi).', 'Vẽ hình, ghi số.', 'Phóng to k lần: diện tích ×k², thể tích ×k³.'], keys: ['Trụ $V = \\pi r^2 h$; nón $V = \\frac{1}{3}\\pi r^2 h$; cầu $V = \\frac{4}{3}\\pi r^3$'], traps: ['Nhầm đường kính với bán kính.', 'Dùng đường sinh thay chiều cao.'], vn: 'right prism, cylinder, cone, pyramid, sphere: học năm từ này là đủ.', ex: ['m.avc.3', 'm.xm.2'] },
ANG: { what: 'Góc với đường song song, tổng góc tam giác, tam giác cân, đồng dạng.', steps: ['Đánh dấu mọi góc bằng nhau.', 'Tìm tam giác đồng dạng (hai góc bằng nhau là đủ).', 'Lập tỉ số các cạnh tương ứng.'], keys: ['Tổng góc tam giác 180°. Góc ngoài = tổng hai góc trong không kề.'], traps: ['Tin vào hình vẽ khi có dòng "not drawn to scale".', 'Ghép sai cạnh tương ứng.'], vn: 'Thứ tự chữ cái cho biết cạnh tương ứng: $ABC \\sim DEF$ thì $AB$ ứng với $DE$.', ex: ['m.anc.3', 'm.xn.2'] },
TRI: { what: 'Pythagore, tam giác đặc biệt, sin cos tan.', steps: ['Xác định góc đang xét, rồi mới gọi tên cạnh đối, cạnh kề.', 'Nhận ra bộ ba 3-4-5, 5-12-13, 8-15-17, 7-24-25.', 'sin của góc này = cos của góc phụ.'], keys: ['30-60-90: $x, x\\sqrt3, 2x$. 45-45-90: $x, x, x\\sqrt2$.', '$\\sin x^\\circ = \\cos(90^\\circ - x^\\circ)$'], traps: ['Nhầm cạnh đối với cạnh kề khi đổi góc.', 'Máy tính đang để radian.'], vn: 'Bảng công thức trong phòng thi có tam giác đặc biệt, nhưng không có sin cos tan: phải thuộc.', ex: ['m.trb.3', 'm.xh.4'] },
CIR: { what: 'Phương trình đường tròn, cung, quạt, radian, tiếp tuyến.', steps: ['Chưa ở dạng chuẩn: hoàn thành bình phương, hoặc vẽ thẳng trên máy.', 'Cung và quạt: lấy phần của cả đường tròn.', 'Có tiếp tuyến: vẽ bán kính tới tiếp điểm, góc vuông.'], keys: ['$(x - h)^2 + (y - k)^2 = r^2$', 'Cung $= r\\theta$, quạt $= \\frac{1}{2}r^2\\theta$ ($\\theta$ radian). $\\pi$ rad $= 180^\\circ$.'], traps: ['Lấy $r^2$ làm $r$.', 'Sai dấu tọa độ tâm.'], vn: 'Chương trình Việt Nam ít dùng radian cho cung và quạt trước lớp 11: luyện riêng phần này.', ex: ['m.cib.3', 'm.xu.4'] }
};

const TIPS = [
{ id: 'adaptive', t: 'Hiểu đề thích ứng: Module 1 quyết định trần điểm', min: 4, b: [
['p', 'Mỗi phần thi có hai module. Module 1 trộn câu dễ, vừa, khó. Làm tốt Module 1 thì Module 2 khó hơn và mở ra mức điểm cao; làm chưa tốt thì Module 2 dễ hơn và điểm tối đa bị chặn lại.'],
['h', 'Việc cần làm'],
['l', ['**Module 1 ưu tiên chính xác.** Dùng gần hết giờ, soát lại mọi câu đã đánh dấu.', '**Module 2 khó là tin tốt.** Thấy khó hẳn lên thì đừng hoảng: bạn đang ở nhánh điểm cao.', '**Không bỏ trống.** College Board không trừ điểm câu sai, và khuyên nên đoán thay vì bỏ trống.', '**Đừng đoán xem mình ở nhánh nào.** Mỗi module còn có 2 câu thử nghiệm không tính điểm, trộn lẫn, không ai nhận ra được.']],
['n', 'College Board không công bố ngưỡng chuyển nhánh. Con số "được sai mấy câu" trên mạng đều là phỏng đoán. Phòng thi của ADSAT dùng ngưỡng riêng và ghi rõ đó là ước lượng.']] },
{ id: 'pacing-rw', t: 'Nhịp làm bài Reading & Writing: 27 câu trong 32 phút', min: 4, b: [
['p', 'Trung bình 71 giây một câu, nhưng không nên chia đều. Câu hỏi được xếp theo nhóm kỹ năng, nên có thể lập kế hoạch trước.'],
['t', [['Nhóm câu', 'Vị trí thường gặp', 'Nhịp gợi ý'], ['Words in Context', 'Đầu module', '30 đến 45 giây'], ['Structure, Cross-Text', 'Kế tiếp', '75 đến 100 giây'], ['Ý chính, bằng chứng, suy luận', 'Giữa module', '75 đến 100 giây'], ['Ngữ pháp', 'Nửa sau', '25 đến 40 giây'], ['Transitions, Synthesis', 'Cuối module', '30 đến 50 giây']]],
['h', 'Ba cách đi, thử cả ba trong mock test'],
['l', ['**Tuần tự**: hợp với người đọc đều tay.', '**Ngữ pháp trước**: nhảy tới nhóm ngữ pháp, từ nối, tổng hợp, rồi quay lại đọc hiểu. TestDaily (Trung Quốc) khuyên cách này vì các câu ngữ pháp chắc điểm.', '**Hai lượt**: lượt một làm mọi câu dưới 60 giây, đánh dấu câu còn lại, lượt hai mới đào sâu.']],
['n', 'Chọn một cách sau 2 đề và giữ nguyên tới ngày thi.']] },
{ id: 'pacing-math', t: 'Nhịp làm bài Math: 22 câu trong 35 phút', min: 3, b: [
['p', 'Trung bình 95 giây một câu. Câu trong module đi từ dễ tới khó, nên mười câu đầu phải nhanh để dành giờ cho năm câu cuối.'],
['l', ['Câu 1 đến 10: xong trong 10 đến 12 phút.', 'Câu 11 đến 17: thêm 12 phút.', 'Câu 18 đến 22: 8 phút.', 'Còn 3 đến 5 phút soát câu tự điền và câu đã đánh dấu.']],
['h', 'Quy tắc 30 giây'], ['p', 'Đọc xong mà sau 30 giây chưa biết bước đầu tiên: đánh dấu, chọn tạm một đáp án, đi tiếp. Không câu nào đáng giá 5 phút.']] },
{ id: 'error-log', t: 'Sổ lỗi: thói quen chung của Trung Quốc và Hàn Quốc', min: 6, b: [
['p', 'Học sinh Trung Quốc gọi là 错题本, học sinh Hàn gọi là 오답노트. Hai nơi luyện thi mạnh nhất châu Á cùng dựa vào một việc: không để một lỗi xảy ra hai lần.'],
['h', 'Mỗi lỗi ghi bốn thứ'],
['l', ['**Mình đã nghĩ gì** khi chọn sai, viết một câu.', '**Nguyên nhân**: thiếu kiến thức, đọc sai đề, tính sai, dính bẫy, hết giờ, hoặc đoán.', '**Quy tắc mới** cho lần sau, bắt đầu bằng "Khi thấy... thì...".', '**Dấu hiệu nhận ra** dạng này.']],
['h', 'Lịch ôn'], ['p', 'ADSAT tự đưa câu sai vào sổ và nhắc làm lại sau 2, 7 và 21 ngày. Đúng ba lần liên tiếp thì câu được nghỉ hưu; sai một lần thì quay về đầu.'],
['h', 'Ghi cả câu đúng'], ['p', 'Câu đoán trúng và câu đúng nhưng quá chậm cũng là lỗi. Ghi lại như câu sai.'],
['n', 'Nghiên cứu tổng hợp của Dunlosky và cộng sự (2013) xếp hai cách học hiệu quả nhất là tự kiểm tra và ôn giãn cách. Đọc lại và tô màu bị xếp nhóm kém hiệu quả.']] },
{ id: 'desmos', t: 'Máy tính đồ thị: 10 chiêu tiết kiệm thời gian', min: 6, b: [
['p', 'Phòng thi thật có sẵn máy tính đồ thị Desmos trong ứng dụng Bluebook, dùng được suốt phần Math. ADSAT có máy tính đồ thị riêng để bạn tập thao tác; hãy tập thêm trên Desmos trước ngày thi.'],
['l', ['**Giải phương trình**: gõ mỗi vế thành một đồ thị, bấm giao điểm.', '**Giải hệ**: gõ nguyên hai phương trình.', '**Nghiệm bậc hai**: vẽ, bấm điểm cắt trục $x$.', '**Đỉnh parabol**: bấm vào đỉnh.', '**Biểu thức tương đương**: vẽ đề và đáp án, đồ thị trùng nhau là đúng.', '**Tham số**: gõ $k$ hoặc $c$, tạo thanh trượt, kéo tới khi tiếp xúc hoặc song song.', '**Đường tròn**: gõ nguyên phương trình khai triển, đọc tâm và bán kính.', '**Thống kê**: mean(…), median(…).', '**Hồi quy**: nhập bảng, gõ $y_1 \\sim mx_1 + b$.', '**Hệ bất phương trình**: gõ cả hai, nhìn vùng chồng nhau.']],
['h', 'Khi nào KHÔNG nên dùng'], ['p', 'Câu một bước, câu hỏi khái niệm, câu toàn chữ. Gõ máy mất 15 giây; nhẩm được trong 5 giây thì nhẩm.'],
['n', 'Máy tính cầm tay có CAS (tự giải đại số) bị cấm. Kiểm tra quy định của College Board trước khi mang máy riêng.']] },
{ id: 'spr', t: 'Câu tự điền đáp án (SPR): luật nhập và lỗi oan', min: 3, b: [
['p', 'Khoảng một phần tư câu Math không có lựa chọn. Đúng cách giải mà nhập sai vẫn mất điểm.'],
['l', ['Tối đa 5 ký tự cho số dương, 6 ký tự cho số âm (tính cả dấu trừ).', 'Phân số nhập bằng dấu /: 3/4. Không nhập hỗn số: 3 1/2 phải thành 7/2 hoặc 3.5.', 'Số thập phân dài: điền kín chỗ, cắt hoặc làm tròn ở chữ số cuối. 2/3 nhập .6666 hoặc .6667, không nhập .67.', 'Không nhập ký hiệu ¤, %, dấu phẩy hàng nghìn.', 'Có nhiều đáp án đúng thì chỉ nhập một.']]] },
{ id: 'traps', t: 'Bảy loại bẫy của người ra đề', min: 5, b: [
['l', ['**Đúng nhưng không trả lời câu hỏi.** Hay gặp ở câu số liệu và tổng hợp ghi chú.', '**Trùng từ.** Chép từ trong bài nhưng đổi ý.', '**Quá mạnh.** always, only, prove, impossible.', '**Đúng một nửa.** Nửa đầu chính xác để ru ngủ.', '**Đảo chiều.** Nhầm nguyên nhân với kết quả, tăng với giảm.', '**Bước giữa chừng.** Ở Toán, giá trị của $x$ nằm sẵn trong đáp án khi đề hỏi $2x + 1$.', '**Hợp lý ngoài đời.** Đúng theo hiểu biết chung nhưng bài không nói.']],
['p', 'Mỗi lời chữa trên ADSAT đều ghi rõ từng đáp án sai dính loại bẫy nào. Hãy đọc cả ba đáp án sai, kể cả khi bạn làm đúng.']] },
{ id: 'vietnam', t: 'Chín lỗi riêng của học sinh Việt Nam', min: 5, b: [
['p', 'Danh sách này dựa trên khác biệt giữa tiếng Việt và tiếng Anh và trên chương trình phổ thông Việt Nam.'],
['l', ['Nối hai câu bằng dấu phẩy, vì tiếng Việt cho phép.', 'Bỏ sót -s, -ed, vì tiếng Việt không chia động từ.', 'Hòa hợp động từ với danh từ đứng gần nhất.', 'Dịch từng từ, mất logic cả câu.', 'Học một từ một nghĩa.', 'Đọc hết bài rồi mới đọc câu hỏi.', 'Giải tay mọi câu Toán, không dùng đồ thị.', 'Mất điểm Toán vì từ vựng: at most, no less than, twice as many as, per.', 'Luyện nhiều đề nhưng chữa ít.']]] },
{ id: 'asia', t: 'Trung Quốc, Hàn Quốc, Việt Nam luyện SAT khác nhau thế nào', min: 6, b: [
['t', [['', 'Mạnh ở đâu', 'Rủi ro', 'ADSAT lấy gì'], ['Trung Quốc', 'Sổ lỗi phân loại nguyên nhân, làm lại lần hai và ba, báo cáo thời gian từng câu', 'Khối lượng rất lớn, nhiều nơi dùng đề rò rỉ', 'Phân loại lỗi, làm lại theo lịch, đo thời gian từng câu'], ['Hàn Quốc', 'Sổ lỗi, quản lý học tập chặt, phân lớp theo trình độ', 'Dễ kiệt sức với lịch trại dày', 'Kế hoạch ngày, ôn sau 2, 7, 21 ngày'], ['Việt Nam', 'Nền Toán tốt, lớp nhỏ, giáo viên kèm sát', 'Thiếu từ vựng học thuật, ít luyện trên máy', 'Chữa bằng tiếng Việt, luyện trong phòng thi mô phỏng']]],
['n', 'ADSAT không dùng đề rò rỉ. Ai dùng tài liệu thi bị lộ có thể bị hủy điểm, và đề đó cũng không lặp lại nguyên vẹn. Mọi câu ở đây do ADSAT tự viết.']] },
{ id: 'test-day', t: 'Tuần cuối và ngày thi', min: 4, b: [
['h', 'Bảy ngày trước'], ['l', ['Một mock test cuối trước ngày thi 5 đến 7 ngày, đúng giờ thi thật.', 'Sau đó chỉ ôn sổ lỗi và công thức, 45 đến 60 phút mỗi ngày.', 'Cài Bluebook, đăng nhập thử, tạo admission ticket (mở khoảng 5 ngày trước ngày thi).']],
['h', 'Đêm trước'], ['l', ['Sạc đầy máy, chuẩn bị sạc, giấy tờ tùy thân còn hạn, bút.', 'Ngủ đủ. Không học thêm.']],
['h', 'Trong phòng thi'], ['l', ['Tính giờ 64 phút R&W, nghỉ 10 phút, 70 phút Math.', 'Giờ nghỉ: ăn nhẹ, uống nước, không bàn đáp án.', 'Module 2 khó: hít sâu, đó là nhánh điểm cao.']],
['n', 'Luôn kiểm tra quy định mới nhất trên trang của College Board.']] },
{ id: 'when', t: 'Thi mấy lần, thi khi nào', min: 3, b: [
['p', 'Lịch 2027 College Board đã công bố: 6 tháng 3, 1 tháng 5, 5 tháng 6. Dự kiến: 28 tháng 8, 18 tháng 9, 9 tháng 10, 6 tháng 11, 4 tháng 12.'],
['l', ['Lần một: khi mock test đã ổn định gần mục tiêu, thường giữa lớp 11.', 'Lần hai: 2 đến 3 tháng sau, đủ thời gian sửa lỗi.', 'Chừa lại ít nhất một ngày thi dự phòng trước hạn nộp hồ sơ.']],
['p', 'Hạn đăng ký: 19 tháng 2 cho kỳ tháng 3, 16 tháng 4 cho kỳ tháng 5, 21 tháng 5 cho kỳ tháng 6. Phòng thi ở Việt Nam hay hết chỗ sớm nên đăng ký càng sớm càng tốt.']] },
{ id: 'review', t: 'Chữa một mock test trong 2 giờ 14 phút', min: 5, b: [
['p', 'Thời gian chữa nên bằng thời gian làm. Mock test không chữa kỹ gần như vô ích.'],
['l', ['**15 phút**: xem báo cáo, ghi ba kỹ năng yếu nhất.', '**45 phút**: làm lại mọi câu sai mà KHÔNG xem đáp án. Làm được: lỗi thời gian hoặc cẩu thả. Không làm được: lỗi kiến thức.', '**40 phút**: đọc lời chữa, viết quy tắc "khi thấy... thì...".', '**20 phút**: câu đúng nhưng chậm hoặc đoán.', '**14 phút**: chọn bài luyện cho tuần tới.']]] }
];

/* ADSAT 1500: twelve weeks through all 30 skills. mock: a class task the teacher can set that week ("full:1"). */
const COURSE15 = {
 intro: 'Khóa nền tảng đầy đủ cho người đang ở khoảng 1000 tới 1350. Mười hai tuần đi hết 30 kỹ năng, mỗi tuần hai mảng Reading and Writing và Math, bốn mock test, và sổ lỗi được ôn đều mỗi ngày.',
 gate: ['Đã làm bài chẩn đoán trên ADSAT', 'Học được khoảng 60 phút mỗi ngày, năm ngày một tuần', 'Chấp nhận làm lại câu sai trước khi làm câu mới'],
 method: [
  ['1. Học', 'Đọc bài học của kỹ năng, tự làm hai câu mẫu trước khi mở lời chữa.'],
  ['2. Luyện', 'Làm bộ câu của tuần, chữa ngay từng câu. Sai thì ghi nguyên nhân và một quy tắc "khi thấy… thì…".'],
  ['3. Ôn lỗi', 'Mỗi ngày mở sổ lỗi, làm lại các câu tới hạn. Mười phút là đủ.'],
  ['4. Thi thử', 'Cứ ba tuần một đề đúng giờ, chữa trong hai buổi rồi mới học tiếp.']],
 weeks: [
  { t: 'Tuần 1: Khởi động', goal: 'Quen cách đọc câu hỏi và quen máy tính đồ thị', rw: ['WIC', 'BOU'], m: ['LE1', 'LF'], think: 'Reading and Writing: đọc câu hỏi trước, đoạn văn sau. Math: gạch chân thứ đề hỏi, vì nhiều câu hỏi 2x + 1 chứ không hỏi x.', task: 'Làm bài chẩn đoán, chọn ba kỹ năng yếu nhất để để ý' },
  { t: 'Tuần 2: Câu và đường thẳng', goal: 'Phân biệt câu đủ và mảnh câu; đọc được hệ số góc trong bài toán có lời', rw: ['BOU', 'CID'], m: ['LE2', 'LF'], think: 'Mỗi dấu câu có một nhiệm vụ. Trước khi chọn, hỏi: hai bên dấu câu, bên nào là câu đủ?', task: 'Viết lại năm câu sai trong tuần bằng quy tắc của mình' },
  { t: 'Tuần 3: Từ nối và hệ phương trình', goal: 'Gọi tên quan hệ giữa hai câu trước khi nhìn đáp án', rw: ['TRA', 'WIC'], m: ['SYS', 'INQ'], think: 'Che bốn từ nối lại, tự nói quan hệ: thêm ý, trái ý, kết quả hay ví dụ. Rồi mới mở ra chọn.', task: 'Mock test 1 đúng giờ, chữa trong hai buổi', mock: 'full:1' },
  { t: 'Tuần 4: Hòa hợp và biểu thức', goal: 'Tìm đúng chủ ngữ dù câu dài; tách nhân tử thành thạo', rw: ['FSS', 'TSP'], m: ['EQV', 'PCT'], think: 'Chủ ngữ không bao giờ nằm sau giới từ. Gạch bỏ phần chen giữa rồi nối chủ ngữ với động từ.', task: 'Học thuộc các hằng đẳng thức và luyện 10 câu EQV mỗi ngày' },
  { t: 'Tuần 5: Tổng hợp ghi chú và tỉ lệ', goal: 'Chọn đáp án theo mục tiêu đề nêu, không theo câu hay nhất', rw: ['SYN', 'FSS'], m: ['RAT', 'PCT'], think: 'Câu Rhetorical Synthesis luôn nêu mục tiêu. Đáp án đúng là đáp án làm đúng mục tiêu đó, kể cả khi ba câu kia đều đúng sự thật.', task: 'Mỗi câu sai ghi rõ mình bỏ qua chữ nào trong đề' },
  { t: 'Tuần 6: Bằng chứng và phương trình bậc hai', goal: 'Đọc bảng số liệu không vội; giải bậc hai bằng ba cách', rw: ['COQ', 'COT'], m: ['NLE', 'DAT1'], think: 'Câu số liệu: đọc nhận định trước, rồi tìm đúng hàng và cột. Số đúng mà không chứng minh nhận định thì vẫn là đáp án sai.', task: 'Đề Reading and Writing 2 đúng giờ', mock: 'rw:2' },
  { t: 'Tuần 7: Suy luận và hàm số', goal: 'Kết luận vừa đủ, không nói quá', rw: ['INF', 'CID'], m: ['NLF', 'DAT2'], think: 'Đáp án suy luận đúng thường nhạt và dè dặt. Thấy always, only, prove thì đòi bằng chứng ngay.', task: 'Vẽ lại năm parabol từ phương trình, ghi đỉnh và nghiệm' },
  { t: 'Tuần 8: Hai đoạn văn và hình học', goal: 'Tóm mỗi tác giả bằng một câu', rw: ['CTC', 'TSP'], m: ['ARV', 'ANG'], think: 'Viết cạnh mỗi đoạn một câu "tác giả tin rằng…". Câu hỏi so sánh chỉ là hỏi hai câu đó gặp nhau ở đâu.', task: 'Đề Toán 1 đúng giờ', mock: 'math:1' },
  { t: 'Tuần 9: Tam giác, đường tròn', goal: 'Thấy tam giác vuông trong mọi hình', rw: ['WIC', 'TRA'], m: ['TRI', 'CIR'], think: 'Kẻ thêm bán kính hoặc đường cao trước khi tính. Hình trong đề không phải lúc nào cũng đúng tỉ lệ.', task: 'Mock test 3 đúng giờ, chữa trong hai buổi', mock: 'full:3' },
  { t: 'Tuần 10: Xác suất, thống kê', goal: 'Không nhầm mẫu số', rw: ['COT', 'INF'], m: ['PRB', 'INFS', 'CLM'], think: 'Chữ "given that" hoặc "of those who" đổi mẫu số. Khoanh nhóm được nói tới trước khi chia.', task: 'Ôn toàn bộ câu trong sổ lỗi của nguyên nhân hay gặp nhất' },
  { t: 'Tuần 11: Trộn đề, tăng tốc', goal: 'Module 1 gần như không sai', rw: ['BOU', 'FSS', 'SYN'], m: ['NLE', 'NLF', 'SYS'], think: 'Vào được Module 2 khó mới có điểm cao. Ở Module 1, chắc chắn quan trọng hơn nhanh.', task: 'Hai đề Toán đúng giờ, mỗi module còn dư 3 phút để soát', mock: 'math:2' },
  { t: 'Tuần 12: Tổng duyệt', goal: 'Giữ phong độ, không học kiến thức mới', rw: ['WIC', 'COQ', 'TRA'], m: ['EQV', 'PCT', 'TRI'], think: 'Tuần này chỉ ôn sổ lỗi và ngủ đủ. Làm một đề đúng giờ thi thật, đúng thứ tự làm bài của mình.', task: 'Mock test 4 đúng giờ, sau đó một đề chính thức trên Bluebook', mock: 'full:4' }]
};
const COURSE = {
 intro: 'Khóa dành cho người đã ổn định từ khoảng 1400. Từ 1500 lên 1600 không còn là học thêm kiến thức, mà là không để mất câu nào vì đọc vội, chọn cách dài, hoặc dính bẫy tinh vi.',
 gate: ['Mock test gần nhất từ 1400 trở lên', 'Mọi kỹ năng Toán đạt mức Khá trên bản đồ kỹ năng', 'Có sổ lỗi và đã ôn ít nhất hai tuần'],
 method: [
  ['1. Dừng', 'Đọc câu hỏi trước. Nói lại bằng lời mình: đề hỏi gì, có mấy điều kiện.'],
  ['2. Dạng', 'Đặt tên dạng câu và cái bẫy quen thuộc của dạng đó.'],
  ['3. Dự đoán', 'Tự nghĩ ra đáp án hoặc bước đầu tiên trước khi nhìn bốn lựa chọn.'],
  ['4. Đối chứng', 'Chọn xong, nói được vì sao BA đáp án kia sai. Chưa nói được là chưa xong.']],
 weeks: [
  { t: 'Tuần 1: Định vị', goal: 'Biết chính xác mình mất điểm ở đâu', rw: ['WIC', 'INF'], m: ['NLE', 'EQV'], think: 'Ở mức 1500, phần lớn câu sai không phải vì không biết. Tuần này chỉ quan sát: mỗi câu sai thuộc loại nào trong sáu nguyên nhân?', task: 'Mock test 1 đúng giờ, chữa trong hai buổi', mock: 'full:1' },
  { t: 'Tuần 2: Tham số', goal: 'Không còn sợ câu có k, a, b, c', rw: ['TSP'], m: ['SYS', 'LE1', 'NLE'], think: 'Câu tham số không hỏi "x bằng mấy" mà hỏi "khi nào". Dịch ngay điều kiện: vô nghiệm, một nghiệm, vô số nghiệm thành phương trình của tham số.', task: 'Luyện 20 câu cực khó nhóm Algebra và Advanced Math' },
  { t: 'Tuần 3: Chuỗi lập luận', goal: 'Suy luận và bằng chứng không sai câu nào', rw: ['COT', 'INF', 'COQ'], m: ['DAT1', 'PRB'], think: 'Viết giả thuyết thành mũi tên X → Y. Bằng chứng mạnh nhất vừa ủng hộ mũi tên, vừa chặn mũi tên khác.', task: 'Với mỗi câu, viết một câu giải thích vì sao đáp án á quân thua' },
  { t: 'Tuần 4: Dấu câu tầng sâu', goal: 'Ngữ pháp đạt 100%', rw: ['BOU', 'FSS'], m: ['NLF', 'LF'], think: 'Câu dài chỉ là câu ngắn có vật cản. Gạch phần chen, tìm chủ ngữ và động từ chính, rồi mới nhìn dấu câu.', task: 'Mock test 2 đúng giờ, chữa trong hai buổi', mock: 'full:2' },
  { t: 'Tuần 5: Hình học ghép tầng', goal: 'Nhìn ra tam giác vuông ẩn', rw: ['CTC'], m: ['ARV', 'ANG', 'TRI', 'CIR'], think: 'Câu hình khó là hai câu dễ ghép lại. Tìm đại lượng trung gian: chiều cao, bán kính, cạnh chung.', task: 'Mỗi câu thử hai cách giải, ghi cách ngắn hơn' },
  { t: 'Tuần 6: Giọng văn và văn chương', goal: 'Đọc được mỉa mai, ẩn dụ, nói giảm', rw: ['TSP', 'CID', 'WIC'], m: ['PCT', 'RAT'], think: 'Khi chữ nói một đằng mà chi tiết nói một nẻo, tin vào chi tiết. Hỏi: ai được khen, vào lúc nào, vì cái gì?', task: 'Đọc một truyện ngắn tiếng Anh, viết ba câu tóm giọng văn' },
  { t: 'Tuần 7: Tốc độ có kiểm soát', goal: 'Còn dư 15% thời gian để soát', rw: ['TRA', 'SYN', 'WIC'], m: ['LE2', 'INQ', 'NLF'], think: 'Nhanh hơn nhờ bỏ bước thừa, không nhờ đọc vội. Xem báo cáo thời gian, chọn ba dạng chậm nhất để rút gọn.', task: 'Hai đề Toán liên tiếp, mỗi module kết thúc trước 5 phút', mock: 'math:10' },
  { t: 'Tuần 8: Tổng duyệt', goal: 'Lặp lại được phong độ', rw: ['COT', 'CTC', 'BOU'], m: ['NLE', 'CIR', 'EQV'], think: 'Điểm 1600 là một ngày không mắc lỗi. Dựng lại đúng giờ thi, đúng chỗ ngồi, đúng thứ tự làm bài.', task: 'Một mock test chính thức trên Bluebook, sau đó chỉ ôn sổ lỗi' }],
 patterns: [
  ['Tiếp xúc', 'đường thẳng và parabol có đúng một điểm chung', 'Gộp thành một phương trình bậc hai, cho biệt thức bằng 0', 'xa'],
  ['Vô nghiệm thực', '"no real solution", hỏi số nguyên lớn nhất hoặc nhỏ nhất', 'Biệt thức âm, giải bất phương trình rồi lấy số nguyên', 'xb'],
  ['Tổng nghiệm có chữ', 'phương trình toàn a, b, k; đề hỏi sum hoặc product', 'Dùng Viète, không giải', 'xf'],
  ['Đổi chu kỳ mũ', 'phần trăm tăng theo quý, theo tháng', 'Lấy căn của hệ số nhân, không chia phần trăm', 'xd'],
  ['Hai điểm cùng độ cao', 'f(p) = f(q) trên parabol', 'Trục đối xứng ở giữa p và q', 'xg'],
  ['Đường cao trong tam giác vuông', 'chân đường cao xuống cạnh huyền', 'Tính diện tích hai cách', 'xn'],
  ['Phần bù của xác suất', 'ẩn nằm cả tử và mẫu', 'Tính nhóm còn lại trước', 'xp'],
  ['Hằng số s trong bảng', 'x là s, s + 3; y là số', 'Hiệu làm s biến mất', 'xk'],
  ['Trùng nhau với mọi x', '"is true for all x"', 'So từng hệ số', 'xi'],
  ['Tiếp tuyến', '"tangent to the circle at the point"', 'Vuông góc với bán kính', 'xc']]
};

/* word | nghĩa | example with the word */
const VOCAB = `abate|giảm bớt|The storm finally abated before dawn.
aberration|sự khác thường|One low score was an aberration in a strong year.
abstract|trừu tượng|The idea stayed abstract until she drew it.
accessible|dễ hiểu, dễ tiếp cận|His book makes physics accessible to beginners.
acclaim|ca ngợi|The film was acclaimed by critics everywhere.
adhere|tuân theo, bám vào|The team adhered strictly to the plan.
advocate|ủng hộ, người ủng hộ|She advocates for longer library hours.
affirm|khẳng định|The new data affirm the earlier result.
allude|nhắc khéo|The poem alludes to an ancient war.
ambiguous|mơ hồ, nhiều nghĩa|The ambiguous rule was read in two ways.
ambivalent|vừa thích vừa không|He felt ambivalent about leaving home.
ameliorate|cải thiện|New drains ameliorated the flooding.
anachronism|sự lệch thời đại|A clock in ancient Rome would be an anachronism.
analogous|tương tự|The heart is analogous to a pump.
anomaly|điều bất thường|Researchers checked the anomaly twice.
anticipate|đoán trước|Few people anticipated the result.
apathy|sự thờ ơ|Voter apathy kept turnout low.
arbitrary|tùy tiện|The limit of ten seemed arbitrary.
articulate|diễn đạt rõ|She articulated the problem in one sentence.
ascertain|xác định chắc|Divers ascertained the ship's age.
assert|khẳng định|He asserts that the map is genuine.
assuage|làm dịu|The doctor's words assuaged her fears.
attribute|quy cho; thuộc tính|Many attribute the change to climate.
augment|tăng thêm|Volunteers augmented the small staff.
austere|giản dị, khắc khổ|The austere room held only a bed.
authentic|thật|Tests showed that the letter was authentic.
bolster|củng cố|Fresh evidence bolstered the theory.
candid|thẳng thắn|Her candid memoir surprised the family.
capricious|thất thường|Mountain weather is capricious.
circumspect|thận trọng|Be circumspect about unsigned sources.
circumvent|lách, đi vòng|A new route circumvents the city.
coalesce|hợp lại|Small groups coalesced into a movement.
coherent|mạch lạc|The notes became a coherent essay.
coincide|trùng khớp|The festival coincides with the harvest.
compelling|thuyết phục, lôi cuốn|They made a compelling case for change.
complacent|tự mãn|Success made the team complacent.
complement|bổ sung cho|The sauce complements the fish.
concede|thừa nhận|She conceded that the data were limited.
concise|ngắn gọn|A concise answer saves time.
concur|đồng tình|Two other experts concurred.
confine|giới hạn|The disease is confined to one island.
conflate|gộp lẫn|The article conflates cost with value.
conform|tuân theo|The roof must conform to the new code.
conjecture|phỏng đoán|Without records, this is only conjecture.
consensus|sự đồng thuận|A consensus formed among biologists.
conspicuous|dễ thấy|The tower is conspicuous from the sea.
constrain|hạn chế|A small budget constrained the design.
contend|cho rằng|Some historians contend that he never went.
contentious|gây tranh cãi|The contentious law was repealed.
contingent|phụ thuộc vào|The trip is contingent on good weather.
convey|truyền đạt|The colors convey a sense of calm.
corroborate|xác nhận thêm|A second witness corroborated the story.
credible|đáng tin|The report came from a credible source.
culminate|lên tới đỉnh điểm|The protest culminated in a march.
cumulative|tích lũy|The damage is cumulative over years.
curtail|cắt giảm|Rain curtailed the ceremony.
debunk|vạch trần|The study debunked a popular myth.
deference|sự tôn trọng, nhường|He spoke with deference to his elders.
delineate|vạch rõ|The map delineates each district.
denounce|lên án|Writers denounced the new tax.
depict|mô tả|The mural depicts a fishing village.
derive|bắt nguồn|The word derives from Latin.
detrimental|có hại|Too much water is detrimental to cacti.
deviate|lệch khỏi|The results deviate from the model.
didactic|mang tính dạy dỗ|The story is lively, never didactic.
discern|nhận ra|You can discern a face in the rock.
discrepancy|sự chênh lệch|Auditors found a discrepancy of ten dollars.
disparate|khác hẳn nhau|She joined disparate styles in one song.
dispel|xua tan|The tour dispelled their doubts.
disseminate|phổ biến|The press disseminated new ideas.
distort|bóp méo|The lens distorts the edges.
diverge|rẽ ra, khác đi|The two accounts diverge at this point.
dubious|đáng ngờ|The claim rests on dubious evidence.
eclectic|đa dạng, chọn lọc|The museum has an eclectic collection.
elicit|khơi ra|The question elicited a long silence.
elucidate|làm sáng tỏ|Diagrams elucidate the process.
elusive|khó nắm bắt|The elusive cat was filmed at last.
embellish|thêm thắt|He embellished the story each time.
emulate|noi theo|Young players emulate her style.
endorse|tán thành|The council endorsed the plan.
engender|gây ra|The rule engendered resentment.
enigmatic|bí ẩn|Her enigmatic smile gave nothing away.
ephemeral|chóng tàn|Desert flowers are ephemeral.
equivocal|nước đôi|The test gave equivocal results.
eradicate|xóa bỏ hẳn|Vaccines eradicated smallpox.
erroneous|sai|The date on the sign is erroneous.
evoke|gợi lên|The scent evokes childhood summers.
exacerbate|làm tệ hơn|Drought exacerbated the shortage.
exemplify|là ví dụ điển hình|This bridge exemplifies modern design.
exhaustive|đầy đủ mọi mặt|They made an exhaustive list of species.
explicit|rõ ràng|The rules are explicit on this point.
exploit|khai thác|Vines exploit gaps in the canopy.
facilitate|tạo thuận lợi|Bridges facilitate trade.
feasible|khả thi|The plan is feasible but costly.
fluctuate|dao động|Prices fluctuate with the season.
foster|nuôi dưỡng|Clubs foster friendship.
futile|vô ích|Efforts to save the ship were futile.
galvanize|thúc đẩy hành động|The speech galvanized the crowd.
hackneyed|sáo mòn|Avoid hackneyed phrases.
hinder|cản trở|Heavy boots hinder climbers.
hypothetical|giả định|Consider a hypothetical town.
idiosyncratic|riêng biệt, khác người|Her idiosyncratic spelling delights fans.
illuminate|làm rõ|Letters illuminate his early years.
immutable|bất biến|Few customs are immutable.
impartial|công bằng|A judge must be impartial.
impede|cản trở|Fallen trees impeded the search.
implausible|khó tin|The excuse was implausible.
implicit|ngầm|There was an implicit warning in her tone.
impulsive|bốc đồng|An impulsive purchase is often regretted.
inadvertent|vô ý|An inadvertent error changed the total.
incongruous|không ăn khớp|A palm tree looked incongruous in the snow.
indifferent|thờ ơ|He seemed indifferent to praise.
indigenous|bản địa|The plant is indigenous to Vietnam.
inevitable|không tránh được|Some delay is inevitable.
infer|suy ra|We can infer the date from the ink.
ingenious|tài tình|It was an ingenious use of bamboo.
inherent|vốn có|Risk is inherent in exploration.
innate|bẩm sinh|Birds have an innate sense of direction.
innocuous|vô hại|The snake looks deadly but is innocuous.
intricate|phức tạp, tinh xảo|The lace has an intricate pattern.
intrinsic|thuộc bản chất|Gold has little intrinsic use to farmers.
invoke|viện dẫn|Both sides invoked the treaty.
irrefutable|không thể bác bỏ|The fossil was irrefutable proof.
lament|than tiếc|The poet laments the lost forest.
latent|tiềm ẩn|The virus can remain latent for years.
lucid|sáng sủa, dễ hiểu|His lucid prose suits a hard topic.
malleable|dễ uốn|Copper is soft and malleable.
meager|ít ỏi|They lived on a meager income.
meticulous|tỉ mỉ|She kept meticulous notes.
mitigate|giảm nhẹ|Trees mitigate summer heat.
mundane|tầm thường, hằng ngày|He finds beauty in mundane objects.
negligible|không đáng kể|The difference in cost is negligible.
nostalgic|hoài niệm|The song made them nostalgic.
notorious|khét tiếng|The road is notorious for accidents.
novel|mới lạ|They tried a novel approach.
nuance|sắc thái|Translation loses some nuance.
obscure|ít người biết; che khuất|The source is an obscure pamphlet.
obsolete|lỗi thời|Phones made the device obsolete.
ominous|báo điềm xấu|Ominous clouds gathered.
opaque|đục, khó hiểu|The contract was opaque even to lawyers.
paradox|nghịch lý|It is a paradox that ice can keep plants warm.
partial|một phần; thiên vị|The judge was partial to local players.
perfunctory|chiếu lệ|She gave a perfunctory nod.
peripheral|bên lề|Cost was a peripheral concern.
persist|kéo dài, kiên trì|The myth persists despite the evidence.
pervasive|lan khắp|Plastic is pervasive in the ocean.
plausible|hợp lý|It is a plausible explanation.
postulate|đặt giả thiết|He postulated a ninth planet.
pragmatic|thực tế|A pragmatic plan beats a perfect one.
precarious|bấp bênh|The house stood in a precarious position.
precede|đi trước|A drought preceded the famine.
preclude|ngăn không cho xảy ra|Fog precluded landing.
predominant|chiếm ưu thế|Red is the predominant color.
prevalent|phổ biến|The habit is prevalent among teenagers.
prolific|sáng tác nhiều|A prolific writer, she published 60 books.
prosaic|bình thường, khô khan|The truth was more prosaic than the legend.
provisional|tạm thời|This is a provisional estimate.
prudent|khôn ngoan, cẩn trọng|It is prudent to book early.
qualify|thêm điều kiện, làm nhẹ đi|She qualified her claim with two exceptions.
reconcile|hòa giải, dung hòa|The theory reconciles both findings.
redundant|thừa|The second lock is redundant.
refute|bác bỏ|New dates refute the old story.
reiterate|nhắc lại|He reiterated his main point.
relinquish|từ bỏ|She relinquished her seat.
reluctant|miễn cưỡng|He was reluctant to speak.
repudiate|phủ nhận, từ bỏ|The author repudiated her early work.
resilient|bền bỉ, phục hồi nhanh|Bamboo is light and resilient.
restrained|tiết chế|The acting is quiet and restrained.
reticent|kín tiếng|He was reticent about his past.
rigorous|nghiêm ngặt|The drug passed rigorous tests.
robust|vững chắc|The result is robust across samples.
rudimentary|sơ khai|They used rudimentary tools.
scarce|khan hiếm|Water is scarce in summer.
scrutinize|xem xét kỹ|Experts scrutinized the signature.
skeptical|hoài nghi|Reviewers were skeptical at first.
solitary|đơn độc|Tigers are solitary hunters.
speculate|suy đoán|Scholars speculate about its use.
sporadic|lác đác|Sporadic rain fell all day.
stagnant|trì trệ|Wages remained stagnant.
static|tĩnh, không đổi|Language is never static.
subsequent|tiếp sau|Subsequent studies found no effect.
substantiate|chứng minh|He could not substantiate the claim.
subtle|tinh tế|There is a subtle change in tone.
subvert|lật đổ, đảo ngược|The novel subverts the usual ending.
succinct|súc tích|Her summary was succinct.
superficial|hời hợt, bề mặt|The likeness is only superficial.
supplant|thay thế|Streaming supplanted discs.
suppress|kìm nén|He suppressed a laugh.
surmise|phỏng đoán|From the ash, they surmised a fire.
susceptible|dễ bị ảnh hưởng|Young plants are susceptible to frost.
tacit|ngầm hiểu|They had a tacit agreement.
tangible|cụ thể, sờ được|The program produced tangible gains.
tedious|tẻ nhạt|Copying the data was tedious.
tenacious|kiên trì, bám chặt|A tenacious reporter found the file.
tentative|chưa chắc chắn|These are tentative conclusions.
tenuous|mong manh|The link between the two is tenuous.
transient|thoáng qua|The pain was transient.
trivial|không quan trọng|The error was not trivial.
ubiquitous|có mặt khắp nơi|Coffee shops are ubiquitous here.
undermine|làm suy yếu|Rumors undermined trust.
underscore|nhấn mạnh|The case underscores the need for care.
unequivocal|dứt khoát|The answer was an unequivocal no.
unprecedented|chưa từng có|The flood was unprecedented.
validate|xác nhận|Later tests validated the method.
versatile|đa năng|Rice is a versatile grain.
viable|khả thi, sống được|Only two seeds were viable.
vindicate|minh oan, chứng minh là đúng|Time vindicated her prediction.
volatile|dễ biến động|The market is volatile.
warrant|đáng được|The finding warrants further study.
yield|cho ra; nhường|The field yields two crops a year.`.split('\n').map(l => { const [w, m, x] = l.split('|'); return { w, m, x }; });

const CB = 'https://satsuite.collegeboard.org/media/pdf/';
const OFFICIAL = [4, 5, 6, 7, 8, 9, 10, 11].map(n => ({ n, test: `${CB}sat-practice-test-${n}-digital.pdf`, ans: `${CB}sat-practice-test-${n}-answers-digital.pdf`, score: `${CB}scoring-sat-practice-test-${n}-digital.pdf` }));
const DATES = [['2027-03-06', '2027-02-19'], ['2027-05-01', '2027-04-16'], ['2027-06-05', '2027-05-21'], ['2027-08-28'], ['2027-09-18'], ['2027-10-09'], ['2027-11-06'], ['2027-12-04']];
const CAUSES = ['Thiếu kiến thức', 'Đọc sai đề', 'Tính sai, cẩu thả', 'Dính bẫy', 'Hết giờ', 'Đoán'];
const SOURCES = [
 ['College Board: cấu trúc và cách chấm Digital SAT', 'https://satsuite.collegeboard.org/sat/scores/understanding-scores/how-scores-are-calculated'],
 ['College Board: Assessment Framework for the Digital SAT Suite', 'https://satsuite.collegeboard.org/media/pdf/assessment-framework-for-digital-sat-suite.pdf'],
 ['College Board: ngày thi và hạn đăng ký', 'https://satsuite.collegeboard.org/sat/dates-deadlines'],
 ['College Board: quy định máy tính', 'https://satsuite.collegeboard.org/sat/what-to-bring-do/calculator-policy'],
 ['Tổng hợp hiệu quả của 10 cách học (Dunlosky và cộng sự)', 'https://www.unb.ca/fredericton/cetl/services/teaching-tips/instructional-methods/effective-learning-techniques.html'],
 ['TestDaily (Trung Quốc): chiến lược câu sai trên đề máy tính', 'https://www.testdaily.cn/103844/'],
 ['Tân Đông Phương (Trung Quốc): chiến lược cho đề thích ứng', 'https://liuxue.xdf.cn/blog/blog_7772233.shtml'],
 ['Korea Daily (Hàn Quốc): chiến lược nâng điểm SAT', 'https://www.koreadaily.com/article/20260907200055827']];
const api = { SKILLS, LESSONS, TIPS, COURSE, COURSE15, VOCAB, OFFICIAL, DATES, CAUSES, SOURCES };
if (typeof module !== 'undefined') module.exports = api; else root.Content = api;
})(typeof window !== 'undefined' ? window : globalThis);
