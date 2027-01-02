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

/* ADSAT Basic 1450 (class code S15): twelve weeks through all 30 skills. mock: a class task the teacher can set that week ("full:1"). */
/* The free stage before Basic 1450, for a score under about 1000: self-study, needs only an account. lm = level of the Math sets (few Easy forms a skill, so Medium is mixed in). */
const COURSE10 = {
 intro: 'Chặng tự học miễn phí cho bạn đang dưới khoảng 1000 điểm, hoặc còn vướng ngữ pháp, từ vựng và tiếng Anh trong đề Toán. Bốn tuần, mỗi ngày khoảng 45 phút, để vào khóa Basic 1450 không bị hụt.',
 gate: ['Điểm SAT hoặc PSAT dưới khoảng 1000, hoặc bài chẩn đoán sai quá nửa', 'Đọc một câu tiếng Anh dài còn phải dịch từng chữ', 'Có tài khoản ADSAT, không cần vào lớp'],
 method: [
  ['1. Ít mà chắc', 'Mỗi bộ chỉ 10 câu, phần đọc viết bắt đầu từ mức dễ. Làm chậm, hiểu từng câu rồi mới sang câu sau.'],
  ['2. Đọc to câu tiếng Anh', 'Tìm chủ ngữ và động từ chính trước, rồi đọc to cả câu. Chưa cần dịch.'],
  ['3. Từ vựng mỗi ngày', 'Mỗi ngày một bài 25 từ. Hôm sau che nghĩa, tự nhớ lại trước khi học bài mới.'],
  ['4. Chữa ngay', 'Câu nào sai thì đọc lời chữa, rồi nói lại bằng lời của mình vì sao sai.']],
 weeks: [
  { t: 'Tuần 1: Lõi của câu', goal: 'Tìm được chủ ngữ và động từ chính; giải phương trình một ẩn không sai dấu', rw: ['BOU'], m: ['LE1'], think: 'Mỗi câu tiếng Anh, dù dài đến đâu, cũng có một chủ ngữ và một động từ chính. Tìm được hai thứ đó là hiểu được nửa câu.', task: 'Gạch chân chủ ngữ và động từ chính của 10 câu trong các đoạn đã làm', rd: 'np:1,2,3 rw:1', md: 'math:1,4', voc: [1, 5], lv: 'E', lm: 'EM' },
  { t: 'Tuần 2: Tiếng Anh trong đề Toán', goal: 'Dịch được lời văn thành phép tính; nối hai câu đúng dấu', rw: ['BOU', 'WIC'], m: ['LE1', 'RAT'], think: 'Nhiều câu Toán sai vì chưa hiểu đề, không phải vì chưa biết tính. Viết từng cụm từ thành ký hiệu, theo đúng thứ tự trong câu.', task: 'Chép 20 cụm từ Toán tiếng Anh hay quên nhất ra một trang', rd: 'np:4 rw:4', md: 'math:2,12', voc: [6, 10], lv: 'E', lm: 'EM' },
  { t: 'Tuần 3: Hòa hợp và phần trăm', goal: 'Chọn đúng động từ số ít hay số nhiều; biết phần trăm tính trên số nào', rw: ['FSS', 'CID'], m: ['PCT', 'LF'], think: 'Câu ngữ pháp hỏi động từ thì đi tìm chủ ngữ. Câu phần trăm thì hỏi: phần trăm của cái gì?', task: 'Tóm ý chính của năm đoạn đã làm, mỗi đoạn một câu tiếng Anh ngắn', rd: 'np:9,10 rw:7', md: 'math:13,6', voc: [11, 15], rev: ['LE1'], lv: 'E', lm: 'EM' },
  { t: 'Tuần 4: Câu dài và đường thẳng', goal: 'Đọc câu dài không bị lạc; vẽ và đọc được đường thẳng trên Desmos', rw: ['TRA', 'CID'], m: ['LE2', 'LF'], think: 'Gặp câu dài thì gấp phần nằm giữa hai dấu phẩy lại, đọc phần lõi trước. Hiểu lõi rồi mới mở phần gấp ra.', task: 'Làm lại bài chẩn đoán và so với lần đầu', rd: 'np:18 rw:2,12', md: 'math:3,5', voc: [16, 20], rev: ['RAT', 'PCT'], lv: 'EM', lm: 'EM' }]
};
/* One week: rw and m = skills taught; rev = Math skills met again, so that the four areas come close to their share of the real test; lv = level of the sets
   (letters of E M H X, or MIX); rd and md = book chapters to read, "book:chapter,chapter"; voc = first and last vocabulary unit; mock closes the week in place of the end-of-week check.
   Drawn by js/program.js; the class task "one week of the course" uses the same sets. Keep scripts/andsat/teacher-lessons.js in step. */
const COURSE15 = {
 intro: 'Khóa đầy đủ 30 kỹ năng cho người mới bắt đầu hoặc đang dưới 1450, đích là 1450. Mười hai tuần, mỗi tuần hai mảng Reading and Writing và Math, ba mock test đầy đủ cùng một đề chính thức trên Bluebook, và sổ lỗi được ôn đều mỗi ngày.',
 gate: ['Đã làm bài chẩn đoán trên ADSAT', 'Học được khoảng 60 phút mỗi ngày, năm ngày một tuần', 'Chấp nhận làm lại câu sai trước khi làm câu mới'],
 method: [
  ['1. Học', 'Đọc bài học của kỹ năng, tự làm hai câu mẫu trước khi mở lời chữa.'],
  ['2. Luyện', 'Làm bộ câu của tuần, chữa ngay từng câu. Sai thì ghi nguyên nhân và một quy tắc "khi thấy… thì…".'],
  ['3. Ôn lỗi', 'Mỗi ngày mở sổ lỗi, làm lại các câu tới hạn. Mười phút là đủ.'],
  ['4. Thi thử', 'Cứ ba tuần một đề đúng giờ, chữa trong hai buổi rồi mới học tiếp.']],
 weeks: [
  { t: 'Tuần 1: Khởi động', goal: 'Quen cách đọc câu hỏi và quen máy tính đồ thị', rw: ['WIC', 'BOU'], m: ['LE1', 'LF'], think: 'Reading and Writing: đọc câu hỏi trước, đoạn văn sau. Math: gạch chân thứ đề hỏi, vì nhiều câu hỏi 2x + 1 chứ không hỏi x.', task: 'Viết ra ba kỹ năng yếu nhất theo bài chẩn đoán, dán ở bàn học', rd: 'np:1,2,3 rw:1,2,4', md: 'math:1,4,6', voc: [1,5], lv: 'EM' },
  { t: 'Tuần 2: Câu và đường thẳng', goal: 'Phân biệt câu đủ và mảnh câu; đọc được hệ số góc trong bài toán có lời', rw: ['BOU', 'CID'], m: ['LE2', 'LF'], think: 'Mỗi dấu câu có một nhiệm vụ. Trước khi chọn, hỏi: hai bên dấu câu, bên nào là câu đủ?', task: 'Viết lại năm câu sai trong tuần bằng quy tắc của mình', rd: 'np:4,5,6 rw:7', md: 'math:2,3,5', voc: [6,10], lv: 'EM' },
  { t: 'Tuần 3: Từ nối và hệ phương trình', goal: 'Gọi tên quan hệ giữa hai câu trước khi nhìn đáp án', rw: ['TRA', 'WIC'], m: ['SYS', 'INQ'], think: 'Che bốn từ nối lại, tự nói quan hệ: thêm ý, trái ý, kết quả hay ví dụ. Rồi mới mở ra chọn.', task: 'Mock test 1 đúng giờ, chữa trong hai buổi', mock: 'full:1', rd: 'np:7,8 rw:12', md: 'math:7,8', voc: [11,15], rev: ['LE1'], lv: 'EM' },
  { t: 'Tuần 4: Hòa hợp và biểu thức', goal: 'Tìm đúng chủ ngữ dù câu dài; tách nhân tử thành thạo', rw: ['FSS', 'TSP'], m: ['EQV', 'PCT'], think: 'Chủ ngữ không bao giờ nằm sau giới từ. Gạch bỏ phần chen giữa rồi nối chủ ngữ với động từ.', task: 'Học thuộc các hằng đẳng thức, mỗi sáng viết lại một lần', rd: 'np:9,10,11 rw:3,5', md: 'math:9,13', voc: [16,20], rev: ['LF'], lv: 'EM' },
  { t: 'Tuần 5: Tổng hợp ghi chú và tỉ lệ', goal: 'Chọn đáp án theo mục tiêu đề nêu, không theo câu hay nhất', rw: ['SYN', 'FSS'], m: ['RAT', 'PCT'], think: 'Câu Rhetorical Synthesis luôn nêu mục tiêu. Đáp án đúng là đáp án làm đúng mục tiêu đó, kể cả khi ba câu kia đều đúng sự thật.', task: 'Mỗi câu sai ghi rõ mình bỏ qua chữ nào trong đề', rd: 'np:12,13,14,15 rw:13', md: 'math:12', voc: [21,25], rev: ['EQV','LE2'], lv: 'MIX' },
  { t: 'Tuần 6: Bằng chứng và phương trình bậc hai', goal: 'Đọc bảng số liệu không vội; giải bậc hai bằng ba cách', rw: ['COQ', 'COT'], m: ['NLE', 'DAT1'], think: 'Câu số liệu: đọc nhận định trước, rồi tìm đúng hàng và cột. Số đúng mà không chứng minh nhận định thì vẫn là đáp án sai.', task: 'Đề Reading and Writing 2 đúng giờ', mock: 'rw:2', rd: 'np:16,18 rw:8,9,19', md: 'math:10,14', voc: [26,30], rev: ['EQV','SYS'], lv: 'MIX' },
  { t: 'Tuần 7: Suy luận và hàm số', goal: 'Kết luận vừa đủ, không nói quá', rw: ['INF', 'CID'], m: ['NLF', 'DAT2'], think: 'Đáp án suy luận đúng thường nhạt và dè dặt. Thấy always, only, prove thì đòi bằng chứng ngay.', task: 'Vẽ lại năm parabol từ phương trình, ghi đỉnh và nghiệm', rd: 'rw:10,18', md: 'math:11,15', voc: [31,35], rev: ['NLE'], lv: 'MIX' },
  { t: 'Tuần 8: Hai đoạn văn và hình học', goal: 'Tóm mỗi tác giả bằng một câu', rw: ['CTC', 'TSP'], m: ['ARV', 'ANG'], think: 'Viết cạnh mỗi đoạn một câu "tác giả tin rằng…". Câu hỏi so sánh chỉ là hỏi hai câu đó gặp nhau ở đâu.', task: 'Đề Toán 1 đúng giờ', mock: 'math:1', rd: 'rw:6', md: 'math:19,20', voc: [36,40], rev: ['NLE','LF'], lv: 'MIX' },
  { t: 'Tuần 9: Tam giác, đường tròn', goal: 'Thấy tam giác vuông trong mọi hình', rw: ['WIC', 'TRA'], m: ['TRI', 'CIR'], think: 'Kẻ thêm bán kính hoặc đường cao trước khi tính. Hình trong đề không phải lúc nào cũng đúng tỉ lệ.', task: 'Mock test 3 đúng giờ, chữa trong hai buổi', mock: 'full:3', rd: 'rw:4,12 tv:42,43,44,45', md: 'math:21,22,25', rev: ['NLF','EQV'], lv: 'MIX' },
  { t: 'Tuần 10: Xác suất, thống kê', goal: 'Không nhầm mẫu số', rw: ['COT', 'INF'], m: ['PRB', 'INFS', 'CLM'], think: 'Chữ "given that" hoặc "of those who" đổi mẫu số. Khoanh nhóm được nói tới trước khi chia.', task: 'Ôn toàn bộ câu trong sổ lỗi của nguyên nhân hay gặp nhất', rd: 'rw:17 tv:46,47,48,49,50', md: 'math:16,17,18', rev: ['NLE','NLF','SYS'], lv: 'MH' },
  { t: 'Tuần 11: Trộn đề, tăng tốc', goal: 'Module 1 gần như không sai', rw: ['BOU', 'FSS', 'SYN'], m: ['NLE', 'NLF', 'SYS'], think: 'Vào được Module 2 khó mới có điểm cao. Ở Module 1, chắc chắn quan trọng hơn nhanh.', task: 'Đề Toán 2 đúng giờ, mỗi module còn dư 3 phút để soát', mock: 'math:2', rd: 'np:17 rw:11,14 bt:13,14', md: 'math:26 bm:21,22', rev: ['LE2'], lv: 'MH' },
  { t: 'Tuần 12: Tổng duyệt', goal: 'Giữ phong độ, không học kiến thức mới', rw: ['WIC', 'COQ', 'TRA'], m: ['EQV', 'PCT', 'TRI'], think: 'Tuần này chỉ ôn sổ lỗi và ngủ đủ. Làm một đề đúng giờ thi thật, đúng thứ tự làm bài của mình.', task: 'Mock test 4 đúng giờ, sau đó một đề chính thức trên Bluebook', mock: 'full:4', rd: 'rw:16', md: 'math:23,24', rev: ['NLF'], lv: 'MH' }]
};
const COURSE = {
 intro: 'Khóa dành cho người đã ổn định từ khoảng 1450. Từ 1450 lên 1600 ngày càng ít là học thêm kiến thức, và ngày càng nhiều là không để mất câu nào vì đọc vội, chọn cách dài, hoặc dính bẫy tinh vi.',
 gate: ['Mock test gần nhất từ 1450 trở lên', 'Mọi kỹ năng Toán đạt mức Khá trên bản đồ kỹ năng', 'Có sổ lỗi và đã ôn ít nhất hai tuần'],
 method: [
  ['1. Dừng', 'Đọc câu hỏi trước. Nói lại bằng lời mình: đề hỏi gì, có mấy điều kiện.'],
  ['2. Dạng', 'Đặt tên dạng câu và cái bẫy quen thuộc của dạng đó.'],
  ['3. Dự đoán', 'Tự nghĩ ra đáp án hoặc bước đầu tiên trước khi nhìn bốn lựa chọn.'],
  ['4. Đối chứng', 'Chọn xong, nói được vì sao BA đáp án kia sai. Chưa nói được là chưa xong.']],
 weeks: [
  { t: 'Tuần 1: Định vị', goal: 'Biết chính xác mình mất điểm ở đâu', rw: ['WIC', 'INF'], m: ['NLE', 'EQV'], think: 'Ở mức 1450 trở lên, phần lớn câu sai không phải vì không biết. Tuần này chỉ quan sát: mỗi câu sai thuộc loại nào trong sáu nguyên nhân?', task: 'Mock test 5 đúng giờ, chữa trong hai buổi', mock: 'full:5', rd: 'x:1,2,3,9', md: 'x:12', voc: [30,40], rev: ['LF'], lv: 'HX' },
  { t: 'Tuần 2: Tham số', goal: 'Không còn sợ câu có k, a, b, c', rw: ['TSP'], m: ['SYS', 'LE1', 'NLE'], think: 'Câu tham số không hỏi "x bằng mấy" mà hỏi "khi nào". Dịch ngay điều kiện: vô nghiệm, một nghiệm, vô số nghiệm thành phương trình của tham số.', task: 'Luyện 20 câu cực khó nhóm Algebra và Advanced Math', rd: 'x:4', md: 'x:13', rev: ['EQV'], lv: 'HX' },
  { t: 'Tuần 3: Chuỗi lập luận', goal: 'Suy luận và bằng chứng không sai câu nào', rw: ['COT', 'INF', 'COQ'], m: ['DAT1', 'PRB'], think: 'Viết giả thuyết thành mũi tên X → Y. Bằng chứng mạnh nhất vừa ủng hộ mũi tên, vừa chặn mũi tên khác.', task: 'Với mỗi câu, viết một câu giải thích vì sao đáp án á quân thua', rd: 'x:7,8', md: 'x:15', rev: ['DAT2','LE2'], lv: 'HX' },
  { t: 'Tuần 4: Dấu câu tầng sâu', goal: 'Ngữ pháp đạt 100%', rw: ['BOU', 'FSS'], m: ['NLF', 'LF'], think: 'Câu dài chỉ là câu ngắn có vật cản. Gạch phần chen, tìm chủ ngữ và động từ chính, rồi mới nhìn dấu câu.', task: 'Mock test 7 đúng giờ, chữa trong hai buổi', mock: 'full:7', rd: 'x:10', md: 'x:14', rev: ['NLE','SYS'], lv: 'HX' },
  { t: 'Tuần 5: Hình học ghép tầng', goal: 'Nhìn ra tam giác vuông ẩn', rw: ['CTC'], m: ['ARV', 'ANG', 'TRI', 'CIR'], think: 'Câu hình khó là hai câu dễ ghép lại. Tìm đại lượng trung gian: chiều cao, bán kính, cạnh chung.', task: 'Mỗi câu thử hai cách giải, ghi cách ngắn hơn', rd: 'x:5,18', md: 'x:15', rev: ['EQV','LE1'], lv: 'HX' },
  { t: 'Tuần 6: Giọng văn và văn chương', goal: 'Đọc được mỉa mai, ẩn dụ, nói giảm', rw: ['TSP', 'CID', 'WIC'], m: ['PCT', 'RAT'], think: 'Khi chữ nói một đằng mà chi tiết nói một nẻo, tin vào chi tiết. Hỏi: ai được khen, vào lúc nào, vì cái gì?', task: 'Đọc một truyện ngắn tiếng Anh, viết ba câu tóm giọng văn', rd: 'x:6 rw:18 bt:17', md: 'x:15', rev: ['INFS','CLM','NLF'], lv: 'HX' },
  { t: 'Tuần 7: Tốc độ có kiểm soát', goal: 'Còn dư 15% thời gian để soát', rw: ['TRA', 'SYN', 'WIC'], m: ['LE2', 'INQ', 'NLF'], think: 'Nhanh hơn nhờ bỏ bước thừa, không nhờ đọc vội. Xem báo cáo thời gian, chọn ba dạng chậm nhất để rút gọn.', task: 'Đề Toán 10 đúng giờ, mỗi module kết thúc trước 5 phút', mock: 'math:10', rd: 'x:11 bt:15,16', md: 'x:16 bm:23,24,25', rev: ['SYS'], lv: 'HX' },
  { t: 'Tuần 8: Tổng duyệt', goal: 'Lặp lại được phong độ', rw: ['COT', 'CTC', 'BOU'], m: ['NLE', 'CIR', 'EQV'], think: 'Điểm 1600 là một ngày không mắc lỗi. Dựng lại đúng giờ thi, đúng chỗ ngồi, đúng thứ tự làm bài.', task: 'Một mock test chính thức trên Bluebook, sau đó chỉ ôn sổ lỗi', rd: 'rw:17', md: 'x:17', rev: ['LF','INQ'], lv: 'HX' }],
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

/* word | nghĩa | example | near synonyms, collocations. "#Vietnamese unit name|English unit name" starts a unit. GENERATED by scripts/andsat/build-vocab.js */
const UNITS = [], VOCAB = [];
`#Bằng chứng và chứng minh|Evidence and proof
corroborate|(v) xác nhận thêm|A second witness corroborated the story.|confirm; corroborate a claim
substantiate|(v) chứng minh|He could not substantiate the claim.|support, prove; substantiate an accusation
validate|(v) xác nhận|Later tests validated the method.|confirm; validate a method
irrefutable|(adj) không thể bác bỏ|The fossil was irrefutable proof.|undeniable; irrefutable evidence
refute|(v) bác bỏ|New dates refute the old story.|disprove, rebut; refute a theory
debunk|(v) vạch trần|The study debunked a popular myth.|discredit; debunk a myth
bolster|(v) củng cố|Fresh evidence bolstered the theory.|strengthen; bolster an argument
undermine|(v) làm suy yếu|Rumors undermined trust.|weaken; undermine confidence
credible|(adj) đáng tin|The report came from a credible source.|believable; a credible witness
dubious|(adj) đáng ngờ|The claim rests on dubious evidence.|doubtful; dubious claims
plausible|(adj) hợp lý|It is a plausible explanation.|reasonable; a plausible theory
implausible|(adj) khó tin|The excuse was implausible.|unlikely; an implausible excuse
erroneous|(adj) sai|The date on the sign is erroneous.|mistaken; an erroneous belief
discrepancy|(n) sự chênh lệch|Auditors found a discrepancy of ten dollars.|inconsistency; a discrepancy between A and B
authenticate|(v) xác thực là thật|Experts authenticated the signature with a microscope.|verify; authenticate a painting
bear out|(v) chứng minh là đúng|The later data bear out her first guess.|confirm; borne out by evidence
buttress|(v) chống đỡ, củng cố|He buttressed the claim with new measurements.|support, reinforce
compile|(v) biên soạn, tập hợp|She compiled a list of every eclipse since 1600.|gather; compile data
conclusive|(adj) có tính quyết định, dứt khoát|The test was not conclusive.|decisive; conclusive proof
contradict|(v) mâu thuẫn với|The two witnesses contradict each other.|conflict with; contradict a finding
disprove|(v) bác bỏ, chứng minh sai|One black swan disproved the rule.|refute; disprove a hypothesis
empirical|(adj) dựa trên quan sát, thực nghiệm|The theory lacks empirical support.|observed; empirical evidence
falsify|(v) làm giả; chứng minh sai|A single result can falsify a theory.|disprove; falsify records
scant|(adj) ít ỏi, không đủ|There is scant evidence of a second voyage.|meager; scant attention
testify|(v) làm chứng, chứng tỏ|The worn steps testify to centuries of use.|attest; testify to
#Suy đoán và kết luận|Reasoning
infer|(v) suy ra|We can infer the date from the ink.|deduce; infer from
surmise|(v) phỏng đoán|From the ash, they surmised a fire.|guess; surmise that
speculate|(v) suy đoán|Scholars speculate about its use.|theorize; speculate about
conjecture|(n) phỏng đoán|Without records, this is only conjecture.|guess; mere conjecture
postulate|(v) đặt giả thiết|He postulated a ninth planet.|propose, assume; postulate that
hypothetical|(adj) giả định|Consider a hypothetical town.|imagined; a hypothetical case
ascertain|(v) xác định chắc|Divers ascertained the ship's age.|determine; ascertain the cause
discern|(v) nhận ra|You can discern a face in the rock.|detect, perceive; discern a pattern
tentative|(adj) chưa chắc chắn|These are tentative conclusions.|provisional; a tentative conclusion
provisional|(adj) tạm thời|This is a provisional estimate.|temporary; provisional results
unequivocal|(adj) dứt khoát|The answer was an unequivocal no.|clear, definite; unequivocal support
equivocal|(adj) nước đôi|The test gave equivocal results.|ambiguous; equivocal results
warrant|(v) đáng được|The finding warrants further study.|justify; warrant further study
deduce|(v) suy ra bằng lập luận|From the ash she deduced the date of the fire.|infer; deduce from
extrapolate|(v) ngoại suy|It is risky to extrapolate from three cases.|project; extrapolate from data
assumption|(n) giả định|The model rests on one bold assumption.|premise; challenge an assumption
premise|(n) tiền đề|The argument begins with a false premise.|assumption; a basic premise
rationale|(n) lý do, cơ sở|The rationale for the rule was safety.|reason; the rationale behind
inference|(n) sự suy ra|That inference goes beyond the text.|conclusion; draw an inference
attributable|(adj) có thể quy cho|The drop is attributable to a mild winter.|due; attributable to
presume|(v) cho là, coi như|Scientists presumed the species was extinct.|assume; presumed lost
gauge|(v) đo lường, ước định|It is hard to gauge public opinion.|assess; gauge interest
construe|(v) hiểu là, diễn giải|His silence was construed as consent.|interpret; construe as
misconception|(n) quan niệm sai|It is a common misconception that bats are blind.|fallacy; dispel a misconception
fallacy|(n) lập luận sai, ngụy biện|The fallacy lies in the first step.|error; a logical fallacy
#Đồng tình, ủng hộ|Agreement and support
advocate|(v) ủng hộ, người ủng hộ|She advocates for longer library hours.|champion, support; advocate for change
endorse|(v) tán thành|The council endorsed the plan.|approve; endorse a plan
concur|(v) đồng tình|Two other experts concurred.|agree; concur with
consensus|(n) sự đồng thuận|A consensus formed among biologists.|general agreement; reach a consensus
affirm|(v) khẳng định|The new data affirm the earlier result.|confirm, assert; affirm a right
acclaim|(v) ca ngợi|The film was acclaimed by critics everywhere.|praise; widely acclaimed
concede|(v) thừa nhận|She conceded that the data were limited.|admit, grant; concede that
adhere|(v) tuân theo, bám vào|The team adhered strictly to the plan.|stick, follow; adhere to
conform|(v) tuân theo|The roof must conform to the new code.|comply; conform to
reconcile|(v) hòa giải, dung hòa|The theory reconciles both findings.|harmonize; reconcile A with B
vindicate|(v) minh oan, chứng minh là đúng|Time vindicated her prediction.|justify, clear; be vindicated by
assent|(n) sự tán thành|She nodded her assent.|agreement; give assent
champion|(v) đấu tranh cho, bênh vực|He championed the rights of tenants.|advocate; champion a cause
commend|(v) khen ngợi|The jury commended her restraint.|praise; commend for
extol|(v) ca tụng|Travel writers extol the island's beaches.|praise; extol the virtues of
laud|(v) tán dương|The bridge was lauded as a triumph.|praise; laud for
proponent|(n) người đề xướng, ủng hộ|Proponents of the tax point to cleaner air.|advocate; a proponent of
sanction|(v) cho phép; trừng phạt|The council sanctioned the new market.|authorize; official sanction
subscribe to|(v) tin theo, tán thành một quan điểm|Few historians subscribe to that view today.|believe in; subscribe to a theory
sympathetic|(adj) đồng cảm, ủng hộ|The editor was sympathetic to young poets.|supportive; sympathetic to
uphold|(v) giữ vững, ủng hộ|Judges uphold most of the rulings they review.|maintain; uphold a decision
unanimous|(adj) nhất trí hoàn toàn|The vote was unanimous.|united; a unanimous decision
accord|(n) sự hòa hợp, thỏa thuận|The two reports are in accord.|agreement; in accord with
compatible|(adj) tương thích, hợp nhau|The new part is compatible with older machines.|consistent; compatible with
rapport|(n) quan hệ hòa hợp|She built a rapport with the villagers.|connection; establish rapport
#Phản đối, chỉ trích|Opposition and criticism
denounce|(v) lên án|Writers denounced the new tax.|condemn; denounce a policy
repudiate|(v) phủ nhận, từ bỏ|The author repudiated her early work.|reject, disown; repudiate a claim
contentious|(adj) gây tranh cãi|The contentious law was repealed.|controversial; a contentious issue
contend|(v) cho rằng|Some historians contend that he never went.|argue, claim; contend that
skeptical|(adj) hoài nghi|Reviewers were skeptical at first.|doubtful; skeptical of
subvert|(v) lật đổ, đảo ngược|The novel subverts the usual ending.|undermine, overturn; subvert expectations
lament|(v) than tiếc|The poet laments the lost forest.|mourn; lament the loss of
castigate|(v) chỉ trích gay gắt|The report castigated the company for its delays.|criticize; castigate for
censure|(v) khiển trách chính thức|The senator was censured by her peers.|reprimand; censure for
condemn|(v) lên án|Doctors condemned the practice as unsafe.|denounce; condemn as
contest|(v) phản bác, tranh chấp|Several scholars contest the date.|dispute; contest a claim
decry|(v) chê bai công khai|Critics decried the building as ugly.|denounce; decry as
deride|(v) chế nhạo|His first poems were derided as childish.|mock; deride as
detractor|(n) người chê bai|Even her detractors admired her energy.|critic; silence detractors
disparage|(v) coi rẻ, chê bai|Do not disparage a tool you have never used.|belittle; disparaging remarks
dissent|(n) sự bất đồng chính kiến|The judge wrote a famous dissent.|disagreement; voice dissent
object|(v) phản đối|Neighbors objected to the noise.|protest; object to
oppose|(v) chống lại|Farmers opposed the new dam.|resist; oppose a plan
reproach|(v) trách móc|She reproached herself for the error.|blame; beyond reproach
scathing|(adj) gay gắt (lời phê)|The play received scathing reviews.|harsh; a scathing critique
rebuke|(v) quở trách|The coach rebuked the players for arriving late.|scold; a sharp rebuke
rebut|(v) phản bác bằng lý lẽ|He rebutted each charge in turn.|refute; rebut an argument
antagonize|(v) gây thù ghét|The new rule antagonized longtime members.|anger; antagonize voters
vilify|(v) bôi nhọ|The press vilified the reformer.|slander; vilified as
objection|(n) lời phản đối|The main objection was the cost.|protest; raise an objection
#Tăng lên, phát triển|Growth and increase
augment|(v) tăng thêm|Volunteers augmented the small staff.|increase; augment income
galvanize|(v) thúc đẩy hành động|The speech galvanized the crowd.|spur; galvanize support
foster|(v) nuôi dưỡng|Clubs foster friendship.|encourage; foster growth
facilitate|(v) tạo thuận lợi|Bridges facilitate trade.|ease, enable; facilitate trade
culminate|(v) lên tới đỉnh điểm|The protest culminated in a march.|peak; culminate in
cumulative|(adj) tích lũy|The damage is cumulative over years.|accumulated; a cumulative effect
prolific|(adj) sáng tác nhiều|A prolific writer, she published 60 books.|productive; a prolific writer
yield|(v) cho ra; nhường|The field yields two crops a year.|produce; surrender; yield results
exacerbate|(v) làm tệ hơn|Drought exacerbated the shortage.|worsen; exacerbate a problem
accelerate|(v) tăng tốc|Warm water accelerated the melting.|speed up; accelerate growth
accumulate|(v) tích tụ|Dust accumulated on the shelves.|gather; accumulate wealth
amplify|(v) khuếch đại|The dome amplifies the faintest whisper.|intensify; amplify a signal
burgeon|(v) nở rộ, phát triển nhanh|Trade burgeoned after the canal opened.|flourish; a burgeoning industry
catalyst|(n) chất xúc tác|The strike was a catalyst for reform.|trigger; a catalyst for change
cultivate|(v) trồng trọt; vun đắp|He cultivated friendships with sailors.|nurture; cultivate a skill
enhance|(v) nâng cao|Salt enhances the taste of fruit.|improve; enhance quality
escalate|(v) leo thang|The dispute escalated into a lawsuit.|intensify; escalating costs
flourish|(v) phát triển rực rỡ|Orchids flourish in humid air.|thrive; flourish under
germinate|(v) nảy mầm; hình thành|The idea germinated during a long train ride.|sprout; seeds germinate
multiply|(v) sinh sôi, nhân lên|Bacteria multiply quickly in warm milk.|increase; multiply rapidly
proliferate|(v) tăng nhanh về số lượng|Small theaters proliferated in the 1920s.|multiply; proliferate across
propagate|(v) nhân giống; truyền bá|Gardeners propagate roses from cuttings.|spread; propagate an idea
prosper|(v) thịnh vượng|The port prospered for two centuries.|thrive; prosper from
stimulate|(v) kích thích|Light stimulates the growth of leaves.|encourage; stimulate demand
surge|(n) sự tăng vọt|A surge in demand emptied the shelves.|jump; a surge in
#Giảm đi, hạn chế|Decline and limits
abate|(v) giảm bớt|The storm finally abated before dawn.|subside; the storm abated
curtail|(v) cắt giảm|Rain curtailed the ceremony.|reduce; curtail spending
constrain|(v) hạn chế|A small budget constrained the design.|restrict; constrained by
confine|(v) giới hạn|The disease is confined to one island.|limit; confined to
impede|(v) cản trở|Fallen trees impeded the search.|hinder; impede progress
hinder|(v) cản trở|Heavy boots hinder climbers.|obstruct; hinder development
preclude|(v) ngăn không cho xảy ra|Fog precluded landing.|prevent; preclude the possibility
mitigate|(v) giảm nhẹ|Trees mitigate summer heat.|lessen; mitigate the effects
suppress|(v) kìm nén|He suppressed a laugh.|restrain; suppress a yawn
meager|(adj) ít ỏi|They lived on a meager income.|scanty; meager resources
scarce|(adj) khan hiếm|Water is scarce in summer.|rare; scarce resources
stagnant|(adj) trì trệ|Wages remained stagnant.|still, unmoving; stagnant wages
negligible|(adj) không đáng kể|The difference in cost is negligible.|insignificant; a negligible effect
attenuate|(v) làm suy yếu, làm mỏng|Thick walls attenuate the sound.|weaken; attenuate a signal
deplete|(v) làm cạn kiệt|Overfishing depleted the stock of cod.|exhaust; deplete reserves
deter|(v) ngăn cản, làm nản lòng|Bright lights deter the moths.|discourage; deter from
diminish|(v) giảm bớt|Her influence never diminished.|decrease; diminishing returns
dwindle|(v) teo dần|The crowd dwindled as rain fell.|shrink; dwindling supplies
erode|(v) xói mòn|Waves eroded the base of the cliff.|wear away; erode trust
inhibit|(v) kìm hãm, ức chế|Cold inhibits the growth of mold.|restrain; inhibit growth
obstruct|(v) gây cản trở|A fallen tree obstructed the road.|block; obstruct the view
recede|(v) lùi xa, rút đi|The flood receded within a week.|withdraw; receding waters
subside|(v) lắng xuống|The pain subsided after an hour.|abate; subside gradually
thwart|(v) cản phá|Fog thwarted the rescue attempt.|foil; thwart an effort
wane|(v) suy yếu dần|Interest in the game waned by spring.|decline; wax and wane
#Thay đổi|Change
fluctuate|(v) dao động|Prices fluctuate with the season.|vary; fluctuate between
deviate|(v) lệch khỏi|The results deviate from the model.|stray; deviate from
diverge|(v) rẽ ra, khác đi|The two accounts diverge at this point.|differ, separate; diverge from
supplant|(v) thay thế|Streaming supplanted discs.|replace; supplanted by
volatile|(adj) dễ biến động|The market is volatile.|unstable; a volatile market
transient|(adj) thoáng qua|The pain was transient.|fleeting; a transient effect
ephemeral|(adj) chóng tàn|Desert flowers are ephemeral.|short-lived; ephemeral fame
malleable|(adj) dễ uốn|Copper is soft and malleable.|flexible; malleable minds
adapt|(v) thích nghi; chuyển thể|The fox adapted quickly to city life.|adjust; adapt to
alter|(v) thay đổi|The dam altered the course of the river.|change; alter the balance
convert|(v) chuyển đổi|The plant converts sunlight into sugar.|transform; convert into
evolve|(v) tiến hóa, phát triển dần|The sport evolved from a harvest ritual.|develop; evolve into
flux|(n) sự biến động liên tục|The border was in constant flux.|change; in a state of flux
fickle|(adj) hay thay đổi|Fame is fickle.|changeable; fickle weather
metamorphosis|(n) sự biến đổi hình thái|The old mill's metamorphosis into a library took a year.|transformation; undergo a metamorphosis
mutable|(adj) có thể thay đổi|Language is more mutable than law.|changeable; mutable forms
revise|(v) sửa đổi|She revised the ending six times.|amend; revise an estimate
revert|(v) trở lại trạng thái cũ|The field soon reverted to forest.|return; revert to
revolutionize|(v) cách mạng hóa|The telegraph revolutionized news.|transform; revolutionize medicine
shift|(n) sự dịch chuyển|There was a shift in public taste.|change; a shift toward
transform|(v) biến đổi hẳn|Paint transformed the dull hallway.|convert; transform into
transition|(n) sự chuyển tiếp|The transition from steam to diesel was slow.|change; a transition from A to B
unstable|(adj) không ổn định|The slope became unstable after the rain.|shaky; chemically unstable
vary|(v) thay đổi, khác nhau|Prices vary from town to town.|differ; vary widely
modify|(v) điều chỉnh|He modified the engine to burn less fuel.|adjust; genetically modified
#Giữ nguyên, bền vững|Stability and endurance
static|(adj) tĩnh, không đổi|Language is never static.|unchanging; remain static
immutable|(adj) bất biến|Few customs are immutable.|unchangeable; immutable laws
persist|(v) kéo dài, kiên trì|The myth persists despite the evidence.|continue; persist in
resilient|(adj) bền bỉ, phục hồi nhanh|Bamboo is light and resilient.|hardy; a resilient economy
robust|(adj) vững chắc|The result is robust across samples.|strong; a robust system
tenacious|(adj) kiên trì, bám chặt|A tenacious reporter found the file.|persistent; a tenacious grip
inherent|(adj) vốn có|Risk is inherent in exploration.|built-in; inherent in
intrinsic|(adj) thuộc bản chất|Gold has little intrinsic use to farmers.|essential; intrinsic value
innate|(adj) bẩm sinh|Birds have an innate sense of direction.|inborn; an innate ability
abiding|(adj) lâu dài, bền vững|She had an abiding love of maps.|lasting; an abiding interest
conserve|(v) bảo tồn, tiết kiệm|Cacti conserve water in thick stems.|preserve; conserve energy
constant|(adj) không đổi, liên tục|The cave stays at a constant temperature.|steady; constant speed
durable|(adj) bền|Bronze is more durable than clay.|long-lasting; durable goods
endure|(v) chịu đựng, tồn tại lâu|The custom endured for centuries.|last; endure hardship
enduring|(adj) trường tồn|The novel has enduring appeal.|lasting; an enduring legacy
entrenched|(adj) ăn sâu, khó thay đổi|The habit was too entrenched to break.|established; deeply entrenched
equilibrium|(n) trạng thái cân bằng|The pond returned to equilibrium.|balance; reach equilibrium
inert|(adj) trơ, không hoạt động|The gas is chemically inert.|inactive; an inert substance
perennial|(adj) lâu năm, lặp lại mãi|Flooding is a perennial problem here.|recurring; a perennial favorite
perpetual|(adj) vĩnh viễn, không ngừng|The peak lies under perpetual snow.|endless; perpetual motion
perpetuate|(v) làm kéo dài mãi|The film perpetuates an old stereotype.|prolong; perpetuate a myth
rigid|(adj) cứng nhắc|The rules were rigid and rarely questioned.|inflexible; a rigid structure
steadfast|(adj) kiên định|He remained steadfast in his refusal.|loyal; steadfast support
sustain|(v) duy trì, chống đỡ|The small garden sustained the family.|maintain; sustain growth
uniform|(adj) đồng đều|The bricks are uniform in size.|consistent; uniform in
#Giống nhau và khác nhau|Similarity and difference
analogous|(adj) tương tự|The heart is analogous to a pump.|comparable; analogous to
disparate|(adj) khác hẳn nhau|She joined disparate styles in one song.|dissimilar; disparate groups
conflate|(v) gộp lẫn|The article conflates cost with value.|confuse, merge; conflate A with B
coincide|(v) trùng khớp|The festival coincides with the harvest.|overlap; coincide with
complement|(v) bổ sung cho|The sauce complements the fish.|complete; complement each other
incongruous|(adj) không ăn khớp|A palm tree looked incongruous in the snow.|out of place; incongruous with
eclectic|(adj) đa dạng, chọn lọc|The museum has an eclectic collection.|varied; eclectic tastes
idiosyncratic|(adj) riêng biệt, khác người|Her idiosyncratic spelling delights fans.|peculiar; an idiosyncratic style
akin|(adj) giống, có họ với|His method is akin to cooking.|similar; akin to
comparable|(adj) tương đương|The two cities are comparable in size.|similar; comparable to
contrast|(n) sự tương phản|In contrast, the second group improved.|difference; in stark contrast
converge|(v) hội tụ|Three rivers converge below the town.|meet; converge on
correspond|(v) tương ứng|Each color corresponds to a season.|match; correspond to
differentiate|(v) phân biệt|Few people can differentiate the two calls.|distinguish; differentiate between
discrete|(adj) rời rạc, riêng biệt|The process has four discrete stages.|separate; discrete units
dissimilar|(adj) khác nhau|Twins can have dissimilar tastes.|unlike; dissimilar to
distinct|(adj) khác biệt, rõ rệt|The island has two distinct seasons.|separate; distinct from
distinguish|(v) phân biệt|A thin stripe distinguishes the male.|differentiate; distinguish A from B
diverse|(adj) đa dạng|The reef supports a diverse community of fish.|varied; a diverse range
equivalent|(adj) tương đương|One cup is equivalent to eight ounces.|equal; equivalent to
heterogeneous|(adj) không đồng nhất|The class was heterogeneous in age.|mixed; a heterogeneous group
homogeneous|(adj) đồng nhất|Factory milk is remarkably homogeneous.|uniform; a homogeneous mixture
juxtapose|(v) đặt cạnh nhau để so sánh|The exhibit juxtaposes old and new maps.|place side by side; juxtapose A with B
parallel|(v) tương tự, song hành với|Her career parallels that of her teacher.|resemble; draw a parallel
resemble|(v) giống với|The seed resembles a tiny umbrella.|look like; closely resemble
#Rõ ràng và mơ hồ|Clear and unclear
lucid|(adj) sáng sủa, dễ hiểu|His lucid prose suits a hard topic.|clear; lucid prose
elucidate|(v) làm sáng tỏ|Diagrams elucidate the process.|clarify; elucidate a concept
illuminate|(v) làm rõ|Letters illuminate his early years.|clarify; illuminate a problem
explicit|(adj) rõ ràng|The rules are explicit on this point.|clearly stated; explicit instructions
implicit|(adj) ngầm|There was an implicit warning in her tone.|implied; implicit bias
tacit|(adj) ngầm hiểu|They had a tacit agreement.|unspoken; tacit approval
ambiguous|(adj) mơ hồ, nhiều nghĩa|The ambiguous rule was read in two ways.|unclear; an ambiguous phrase
obscure|(adj) ít người biết; che khuất|The source is an obscure pamphlet.|unknown, hidden; an obscure poet
opaque|(adj) đục, khó hiểu|The contract was opaque even to lawyers.|cloudy, unclear; opaque language
enigmatic|(adj) bí ẩn|Her enigmatic smile gave nothing away.|mysterious; an enigmatic smile
elusive|(adj) khó nắm bắt|The elusive cat was filmed at last.|hard to find; an elusive goal
conspicuous|(adj) dễ thấy|The tower is conspicuous from the sea.|noticeable; conspicuous by its absence
subtle|(adj) tinh tế|There is a subtle change in tone.|slight, delicate; a subtle difference
apparent|(adj) rõ ràng; có vẻ như|The reason soon became apparent.|obvious; for no apparent reason
cryptic|(adj) khó hiểu, bí ẩn|He left a cryptic note on the door.|puzzling; a cryptic message
evident|(adj) hiển nhiên|Her talent was evident from the first scene.|obvious; evident in
imperceptible|(adj) không thể nhận thấy|The clock's hand moves at an imperceptible rate.|undetectable; almost imperceptible
inconspicuous|(adj) kín đáo, khó thấy|The entrance is inconspicuous.|unnoticeable; remain inconspicuous
intelligible|(adj) có thể hiểu được|The recording was barely intelligible.|understandable; intelligible to
manifest|(v) biểu lộ|Stress often manifests as tiredness.|show; manifest itself in
nebulous|(adj) mơ hồ|The plan was still nebulous.|vague; a nebulous idea
overt|(adj) công khai, lộ rõ|There was no overt sign of anger.|open; overt hostility
covert|(adj) bí mật|The letters describe a covert meeting.|secret; covert operations
salient|(adj) nổi bật, đáng chú ý nhất|She listed the salient points in one minute.|prominent; salient features
vague|(adj) mập mờ|His directions were too vague to follow.|unclear; a vague memory
#Nói và viết|Speaking and writing
articulate|(v) diễn đạt rõ|She articulated the problem in one sentence.|express; articulate a vision
convey|(v) truyền đạt|The colors convey a sense of calm.|communicate; convey meaning
assert|(v) khẳng định|He asserts that the map is genuine.|claim; assert that
allude|(v) nhắc khéo|The poem alludes to an ancient war.|refer indirectly; allude to
reiterate|(v) nhắc lại|He reiterated his main point.|repeat; reiterate a point
underscore|(v) nhấn mạnh|The case underscores the need for care.|emphasize; underscore the importance
delineate|(v) vạch rõ|The map delineates each district.|outline; delineate a boundary
depict|(v) mô tả|The mural depicts a fishing village.|portray; depict as
evoke|(v) gợi lên|The scent evokes childhood summers.|call up; evoke a feeling
elicit|(v) khơi ra|The question elicited a long silence.|draw out; elicit a response
invoke|(v) viện dẫn|Both sides invoked the treaty.|call upon; invoke a law
qualify|(v) thêm điều kiện, làm nhẹ đi|She qualified her claim with two exceptions.|limit, moderate; qualify a statement
succinct|(adj) súc tích|Her summary was succinct.|brief; a succinct summary
concise|(adj) ngắn gọn|A concise answer saves time.|brief; a concise account
candid|(adj) thẳng thắn|Her candid memoir surprised the family.|frank; a candid interview
reticent|(adj) kín tiếng|He was reticent about his past.|reserved; reticent about
eloquent|(adj) hùng hồn, giàu sức biểu cảm|She gave an eloquent speech on patience.|expressive; an eloquent plea
emphasize|(v) nhấn mạnh|The guide emphasized safety.|stress; emphasize the need
enumerate|(v) liệt kê|The letter enumerates his debts.|list; enumerate the reasons
garrulous|(adj) nói nhiều|A garrulous barber knows all the news.|talkative; a garrulous neighbor
paraphrase|(v) diễn đạt lại|Paraphrase the claim before you judge it.|restate; paraphrase a passage
recount|(v) kể lại|The diary recounts a winter at sea.|narrate; recount a story
terse|(adj) ngắn gọn, cộc lốc|His reply was terse: "No."|brief; a terse reply
verbose|(adj) dài dòng|The contract is verbose and confusing.|wordy; verbose prose
laconic|(adj) kiệm lời|The laconic farmer answered with a shrug.|brief; a laconic style
#Thái độ|Attitudes
ambivalent|(adj) vừa thích vừa không|He felt ambivalent about leaving home.|undecided; ambivalent about
apathy|(n) sự thờ ơ|Voter apathy kept turnout low.|indifference; public apathy
indifferent|(adj) thờ ơ|He seemed indifferent to praise.|unconcerned; indifferent to
complacent|(adj) tự mãn|Success made the team complacent.|self-satisfied; grow complacent
reluctant|(adj) miễn cưỡng|He was reluctant to speak.|unwilling; reluctant to
nostalgic|(adj) hoài niệm|The song made them nostalgic.|longing for the past; nostalgic for
deference|(n) sự tôn trọng, nhường|He spoke with deference to his elders.|respect; in deference to
impartial|(adj) công bằng|A judge must be impartial.|unbiased; an impartial judge
partial|(adj) một phần; thiên vị|The judge was partial to local players.|biased; incomplete; partial to
perfunctory|(adj) chiếu lệ|She gave a perfunctory nod.|routine, careless; a perfunctory apology
capricious|(adj) thất thường|Mountain weather is capricious.|unpredictable; capricious decisions
impulsive|(adj) bốc đồng|An impulsive purchase is often regretted.|rash; an impulsive decision
circumspect|(adj) thận trọng|Be circumspect about unsigned sources.|cautious; circumspect about
prudent|(adj) khôn ngoan, cẩn trọng|It is prudent to book early.|wise; a prudent investment
pragmatic|(adj) thực tế|A pragmatic plan beats a perfect one.|practical; a pragmatic approach
adamant|(adj) kiên quyết không đổi ý|She was adamant that the date was wrong.|firm; adamant about
aloof|(adj) xa cách, lạnh nhạt|He seemed aloof at first.|distant; remain aloof
cynical|(adj) hoài nghi lòng tốt của người khác|Voters grew cynical about promises.|distrustful; a cynical view
diffident|(adj) rụt rè, thiếu tự tin|The diffident student rarely raised a hand.|shy; a diffident manner
disdain|(n) sự khinh thường|She looked at the menu with disdain.|contempt; disdain for
earnest|(adj) nghiêm túc, chân thành|He made an earnest attempt to help.|sincere; in earnest
empathy|(n) sự thấu cảm|Good nurses combine skill with empathy.|understanding; show empathy
receptive|(adj) sẵn sàng tiếp nhận|The audience was receptive to new music.|open; receptive to
reverence|(n) sự tôn kính|They spoke of the old teacher with reverence.|respect; reverence for
wary|(adj) cảnh giác|Deer are wary of open ground.|cautious; wary of
#Cảm xúc|Emotions
assuage|(v) làm dịu|The doctor's words assuaged her fears.|soothe; assuage guilt
dispel|(v) xua tan|The tour dispelled their doubts.|drive away; dispel doubts
engender|(v) gây ra|The rule engendered resentment.|cause; engender trust
alleviate|(v) làm nhẹ bớt|Cold cloths alleviate the itch.|relieve; alleviate pain
anguish|(n) nỗi thống khổ|The letters reveal his anguish.|suffering; mental anguish
apprehension|(n) sự lo sợ|She opened the envelope with apprehension.|anxiety; apprehension about
bewilder|(v) làm bối rối|The maze of streets bewildered visitors.|confuse; bewildered by
content|(adj) hài lòng|He was content to watch from the shore.|satisfied; content with
dejected|(adj) chán nản|The team walked home dejected.|sad; look dejected
despondent|(adj) tuyệt vọng, ủ rũ|He grew despondent after the third rejection.|hopeless; despondent over
elated|(adj) vui sướng tột độ|They were elated by the news.|overjoyed; elated at
enthrall|(v) mê hoặc|The storyteller enthralled the children.|captivate; enthralled by
exasperate|(v) làm bực tức|The endless delays exasperated passengers.|irritate; exasperated by
exhilarating|(adj) gây phấn khích|The descent was short but exhilarating.|thrilling; an exhilarating ride
fervent|(adj) nồng nhiệt|She was a fervent supporter of free schools.|passionate; a fervent believer
forlorn|(adj) bơ vơ, đáng thương|A forlorn dog waited at the station.|abandoned; a forlorn hope
melancholy|(n) nỗi buồn man mác|A gentle melancholy runs through the song.|sadness; a sense of melancholy
placate|(v) xoa dịu, làm nguôi giận|A refund did not placate the customer.|appease; placate critics
poignant|(adj) xúc động, chua xót|The final letter is brief and poignant.|moving; a poignant scene
remorse|(n) sự hối hận|He showed no remorse for the lie.|regret; feel remorse
resentment|(n) sự oán giận|The unequal pay caused resentment.|bitterness; harbor resentment
serene|(adj) thanh thản, yên bình|The lake was serene at dawn.|calm; a serene expression
trepidation|(n) sự run sợ|They entered the cave with trepidation.|fear; with some trepidation
wistful|(adj) bâng khuâng, nuối tiếc|She gave the old house a wistful look.|longing; a wistful smile
zeal|(n) lòng nhiệt thành|He collected beetles with great zeal.|enthusiasm; zeal for
#Tính cách|Character
meticulous|(adj) tỉ mỉ|She kept meticulous notes.|careful, thorough; meticulous records
ingenious|(adj) tài tình|It was an ingenious use of bamboo.|clever; an ingenious solution
austere|(adj) giản dị, khắc khổ|The austere room held only a bed.|plain, strict; an austere life
altruistic|(adj) vị tha|Her motives were not purely altruistic.|unselfish; an altruistic act
ambitious|(adj) tham vọng|The plan was ambitious but clear.|determined; an ambitious goal
amiable|(adj) dễ mến|The amiable captain knew every passenger.|friendly; an amiable host
arrogant|(adj) kiêu ngạo|His arrogant tone lost him friends.|conceited; an arrogant assumption
astute|(adj) tinh tường, sắc sảo|She was an astute judge of horses.|shrewd; an astute observation
audacious|(adj) táo bạo|It was an audacious plan to cross alone.|bold; an audacious claim
benevolent|(adj) nhân từ|A benevolent uncle paid for his schooling.|kind; a benevolent ruler
conscientious|(adj) tận tâm, chu đáo|A conscientious worker checks twice.|careful; a conscientious student
diligent|(adj) siêng năng|Years of diligent practice paid off.|hardworking; a diligent search
docile|(adj) ngoan ngoãn, dễ bảo|The breed is docile and patient.|obedient; a docile animal
eccentric|(adj) lập dị|The eccentric owner kept bees indoors.|odd; an eccentric habit
frugal|(adj) tiết kiệm, đạm bạc|They lived on frugal meals of rice and greens.|thrifty; a frugal life
gregarious|(adj) thích giao du, sống bầy đàn|Starlings are gregarious birds.|sociable; a gregarious host
gullible|(adj) cả tin|The trick fooled only gullible tourists.|naive; a gullible audience
industrious|(adj) cần cù|Industrious ants rebuilt the nest overnight.|hardworking; an industrious people
insular|(adj) khép kín, thiển cận|The village was proud and insular.|narrow; an insular community
intrepid|(adj) gan dạ|The intrepid climber set out at midnight.|fearless; an intrepid explorer
magnanimous|(adj) hào hiệp|She was magnanimous in victory.|generous; a magnanimous gesture
obstinate|(adj) cố chấp|The obstinate mule would not move.|stubborn; an obstinate refusal
pretentious|(adj) khoa trương|The menu was pretentious, but the soup was good.|showy; pretentious language
shrewd|(adj) khôn ngoan, tính toán giỏi|A shrewd trader never shows surprise.|clever; a shrewd investor
unassuming|(adj) khiêm nhường|The unassuming clerk had written three novels.|modest; an unassuming manner
#Nguyên nhân và kết quả|Cause and effect
derive|(v) bắt nguồn|The word derives from Latin.|come from; derive from
attribute|(v) quy cho; thuộc tính|Many attribute the change to climate.|credit; attribute to
contingent|(adj) phụ thuộc vào|The trip is contingent on good weather.|dependent; contingent on
inevitable|(adj) không tránh được|Some delay is inevitable.|unavoidable; an inevitable result
inadvertent|(adj) vô ý|An inadvertent error changed the total.|unintentional; an inadvertent error
arise|(v) nảy sinh|New questions arise from every answer.|emerge; arise from
consequence|(n) hệ quả|The drought had serious consequences.|result; as a consequence
determinant|(n) yếu tố quyết định|Rainfall is the main determinant of yield.|factor; a key determinant
evade|(v) né tránh|The spider evades wasps by dropping on a thread.|avoid; evade capture
factor|(n) yếu tố|Cost was one factor among many.|element; a contributing factor
hinge on|(v) phụ thuộc hoàn toàn vào|The case hinges on one witness.|depend on; hinge on whether
impetus|(n) động lực thúc đẩy|The fire gave impetus to stricter codes.|stimulus; provide impetus for
implicate|(v) cho thấy có liên quan (điều xấu)|The study implicates diet in the disease.|involve; implicated in
incentive|(n) sự khuyến khích|Lower fees gave students an incentive to apply.|motivation; a financial incentive
induce|(v) gây ra, xui khiến|Warm milk may induce sleep.|cause; induce a reaction
motive|(n) động cơ|The motive for the theft was never found.|reason; an ulterior motive
outcome|(n) kết cục|No one could predict the outcome.|result; a positive outcome
precipitate|(v) làm xảy ra đột ngột|A bank failure precipitated the crisis.|trigger; precipitate a crisis
prompt|(v) thúc đẩy, khiến|The letter prompted an inquiry.|cause; prompt a response
provoke|(v) khiêu khích; gây ra|The cartoon provoked laughter and anger.|arouse; provoke debate
ramification|(n) hệ lụy|The ruling had ramifications far beyond the town.|consequence; legal ramifications
repercussion|(n) hậu quả lan rộng|The strike had repercussions for years.|effect; serious repercussions
spur|(v) thúc đẩy|The prize spurred a decade of research.|encourage; spur growth
stem from|(v) bắt nguồn từ|His fear stems from an early accident.|arise from; stem from
trigger|(v) kích hoạt|Dust can trigger an attack.|set off; trigger an event
#Thí nghiệm khoa học|Scientific experiments
anomaly|(n) điều bất thường|Researchers checked the anomaly twice.|irregularity; detect an anomaly
aberration|(n) sự khác thường|One low score was an aberration in a strong year.|deviation; a mere aberration
rigorous|(adj) nghiêm ngặt|The drug passed rigorous tests.|strict, thorough; rigorous testing
exhaustive|(adj) đầy đủ mọi mặt|They made an exhaustive list of species.|complete; an exhaustive search
calibrate|(v) hiệu chỉnh|The scale was calibrated each morning.|adjust; calibrate an instrument
catalog|(v) lập danh mục|She cataloged more than 900 mosses.|record; catalog specimens
component|(n) thành phần|Salt is a key component of the mixture.|part; an essential component
composition|(n) thành phần cấu tạo; tác phẩm|The composition of the soil varies.|makeup; chemical composition
control|(n) nhóm đối chứng|The plants in the control group got no light.|comparison; a control group
correlation|(n) mối tương quan|There is a correlation between height and age.|link; a strong correlation
detect|(v) phát hiện|Dogs can detect faint odors.|discover; detect a change
fluid|(n) chất lỏng, chất lưu|The fluid turned blue when heated.|liquid; fluid dynamics
magnitude|(n) độ lớn|They misjudged the magnitude of the task.|size; order of magnitude
mechanism|(n) cơ chế|The mechanism behind the glow is unknown.|process; a defense mechanism
molecule|(n) phân tử|A water molecule has three atoms.|particle; organic molecules
observe|(v) quan sát, nhận thấy|They observed the nest for a month.|watch; observe that
phenomenon|(n) hiện tượng|The phenomenon occurs only at high altitude.|occurrence; a natural phenomenon
precise|(adj) chính xác|The cut must be precise.|exact; precise measurements
procedure|(n) quy trình|The procedure takes four hours.|method; follow a procedure
proportional|(adj) tỉ lệ với|The cost is proportional to the distance.|relative; proportional to
replicate|(v) lặp lại (thí nghiệm); sao chép|Two teams failed to replicate the result.|repeat; replicate a study
specimen|(n) mẫu vật|The specimen is kept in alcohol.|sample; a rare specimen
synthesize|(v) tổng hợp|Chemists synthesized the dye in 1868.|combine; synthesize information
variable|(n) biến số|Temperature was the only variable they changed.|factor; control for a variable
yielding|(adj) mềm, dễ uốn; nhượng bộ|The moss is soft and yielding.|soft; a yielding surface
#Sinh vật và hệ sinh thái|Living things and ecosystems
indigenous|(adj) bản địa|The plant is indigenous to Vietnam.|native; indigenous to
susceptible|(adj) dễ bị ảnh hưởng|Young plants are susceptible to frost.|vulnerable; susceptible to
viable|(adj) khả thi, sống được|Only two seeds were viable.|workable; a viable option
latent|(adj) tiềm ẩn|The virus can remain latent for years.|hidden, dormant; latent talent
abundant|(adj) dồi dào|Fish are abundant near the reef.|plentiful; abundant rainfall
adverse|(adj) bất lợi|The drug had few adverse effects.|harmful; adverse conditions
aquatic|(adj) sống dưới nước|The pond is full of aquatic plants.|water-based; aquatic life
biodiversity|(n) đa dạng sinh học|Hedges increase biodiversity on farms.|variety of life; protect biodiversity
camouflage|(n) sự ngụy trang|Its spots serve as camouflage.|disguise; natural camouflage
dormant|(adj) ngủ yên, tạm ngừng hoạt động|The seeds lay dormant for a century.|inactive; lie dormant
extinct|(adj) tuyệt chủng|The bird has been extinct since 1844.|vanished; become extinct
fauna|(n) hệ động vật|The island's fauna includes a tiny deer.|animals; flora and fauna
forage|(v) kiếm ăn|Bees forage within a few miles of the hive.|search for food; forage for
habitat|(n) môi trường sống|The marsh is a habitat for cranes.|home; habitat loss
hibernate|(v) ngủ đông|Bears hibernate through the coldest months.|sleep; hibernate until
hybrid|(n) giống lai; vật kết hợp|The rose is a hybrid of two wild kinds.|cross; a hybrid of
invasive|(adj) xâm lấn|An invasive vine covers the fence.|spreading; an invasive species
lush|(adj) xanh tươi, um tùm|Lush grass grows by the spring.|thick; lush vegetation
nocturnal|(adj) hoạt động về đêm|Owls are mostly nocturnal.|night-active; nocturnal animals
omnivorous|(adj) ăn tạp|Crows are omnivorous and clever.|eating everything; an omnivorous diet
organism|(n) sinh vật|A single drop holds thousands of organisms.|living thing; a living organism
predator|(n) động vật săn mồi|The snail has few predators.|hunter; a natural predator
prey|(n) con mồi|The owl hears its prey under the snow.|victim; prey on
symbiotic|(adj) cộng sinh|The ant and the tree have a symbiotic bond.|mutually helpful; a symbiotic relationship
thrive|(v) phát triển mạnh|Ferns thrive in shade.|flourish; thrive on
#Trái đất và khí hậu|Earth and climate
arid|(adj) khô cằn|Few crops grow in this arid valley.|dry; an arid climate
barren|(adj) cằn cỗi|The slope is barren above the tree line.|infertile; a barren landscape
canopy|(n) tán rừng|Monkeys rarely leave the canopy.|leaf cover; the forest canopy
climatic|(adj) thuộc khí hậu|Tree rings record climatic changes.|of climate; climatic conditions
crater|(n) miệng núi lửa, hố|Rain filled the crater long ago.|hole; an impact crater
desolate|(adj) hoang vắng|The road crosses a desolate plain.|empty; a desolate landscape
drought|(n) hạn hán|The drought lasted three years.|dry spell; severe drought
emission|(n) khí thải, sự phát ra|Emissions fell after the plant closed.|release; carbon emissions
fertile|(adj) màu mỡ|Ash made the soil fertile.|productive; fertile ground for
fossil|(n) hóa thạch|The fossil shows a feathered tail.|remains; the fossil record
glacial|(adj) thuộc băng hà; rất chậm|Talks moved at a glacial pace.|icy; glacial melt
immense|(adj) mênh mông|An immense sheet of ice covered the land.|huge; immense pressure
inundate|(v) làm ngập; dồn dập|Spring floods inundate the lower fields.|flood; inundated with
irrigate|(v) tưới tiêu|Farmers irrigate with water from the canal.|water; irrigate crops
mineral|(n) khoáng chất|The spring water is rich in minerals.|inorganic matter; mineral deposits
permeate|(v) thấm qua, lan khắp|Smoke permeated every room.|penetrate; permeate through
porous|(adj) xốp, có lỗ|Water drains through the porous rock.|absorbent; porous material
precipitation|(n) lượng mưa, tuyết|Annual precipitation is under ten inches.|rain, snow; heavy precipitation
sediment|(n) trầm tích|Sediment settled on the lake floor.|deposit; layers of sediment
seismic|(adj) thuộc địa chấn; rất lớn|The device records seismic waves.|of earthquakes; a seismic shift
temperate|(adj) ôn hòa|The coast has a temperate climate.|mild; temperate regions
terrain|(n) địa hình|The terrain is too steep for carts.|ground; rough terrain
torrential|(adj) như trút (mưa)|Torrential rain closed the pass.|heavy; torrential downpour
verdant|(adj) xanh mướt|Verdant hills surround the town.|green; a verdant valley
vast|(adj) rộng lớn|The vast desert has only two wells.|enormous; a vast majority
#Lịch sử và khảo cổ|History and archaeology
anachronism|(n) sự lệch thời đại|A clock in ancient Rome would be an anachronism.|misplaced in time; an obvious anachronism
authentic|(adj) thật|Tests showed that the letter was authentic.|genuine; an authentic document
notorious|(adj) khét tiếng|The road is notorious for accidents.|infamous; notorious for
antiquity|(n) thời cổ đại|The road dates from antiquity.|ancient times; in antiquity
archaic|(adj) cổ xưa|The law uses archaic language.|old-fashioned; an archaic term
artifact|(n) hiện vật|The artifact was found near the hearth.|object; ancient artifacts
chronicle|(v) ghi chép theo thời gian|The book chronicles a failed expedition.|record; chronicle the rise of
commemorate|(v) tưởng niệm|A plaque commemorates the rescue.|honor; commemorate an event
conquest|(n) cuộc chinh phục|The conquest lasted twenty years.|victory; military conquest
decipher|(v) giải mã|She deciphered the faded letters.|decode; decipher a code
descendant|(n) hậu duệ|His descendants still own the mill.|offspring; a descendant of
dynasty|(n) triều đại|The dynasty ruled for three centuries.|ruling family; the Ming dynasty
excavate|(v) khai quật|They excavated the well by hand.|dig; excavate a site
exile|(n) sự lưu đày|He wrote his best work in exile.|banishment; live in exile
heritage|(n) di sản|The songs are part of the town's heritage.|legacy; cultural heritage
inscription|(n) chữ khắc|The inscription names the builder.|engraving; a stone inscription
legacy|(n) di sản để lại|Her legacy is a network of free clinics.|inheritance; leave a legacy
monumental|(adj) đồ sộ, to lớn|The wall was a monumental effort.|massive; a monumental task
nomadic|(adj) du mục|Nomadic herders cross the plain each spring.|wandering; a nomadic people
pioneer|(n) người tiên phong|She was a pioneer of underwater film.|innovator; a pioneer in
relic|(n) di vật|The bell is a relic of the old chapel.|remnant; a relic of the past
remnant|(n) tàn dư|Only a remnant of the forest survives.|remainder; remnants of
revolt|(n) cuộc nổi dậy|A tax on salt caused the revolt.|uprising; a peasant revolt
settlement|(n) khu định cư; sự dàn xếp|The settlement grew around a ford.|colony; reach a settlement
unearth|(v) đào lên, khám phá|Builders unearthed a Roman floor.|dig up; unearth evidence
#Luật pháp và chính quyền|Law and government
relinquish|(v) từ bỏ|She relinquished her seat.|give up; relinquish control
arbitrary|(adj) tùy tiện|The limit of ten seemed arbitrary.|random; an arbitrary decision
abolish|(v) bãi bỏ|The state abolished the tax in 1910.|end; abolish a law
amend|(v) sửa đổi (luật)|The council amended the charter.|revise; amend the constitution
authority|(n) quyền lực; chuyên gia|He is an authority on medieval law.|power; an authority on
autonomy|(n) quyền tự trị|The region gained autonomy.|independence; have autonomy
coerce|(v) ép buộc|No one coerced her to sign.|force; coerce into
comply|(v) tuân thủ|Factories must comply with the new rules.|obey; comply with
constituent|(n) cử tri; thành phần|The senator wrote to every constituent.|voter; a constituent part
enact|(v) ban hành|The city enacted a ban on loud engines.|pass; enact legislation
enforce|(v) thực thi|The rule was rarely enforced.|impose; enforce a law
exempt|(adj) được miễn|Small farms are exempt from the tax.|excused; exempt from
impose|(v) áp đặt|The king imposed a tax on windows.|force; impose restrictions
jurisdiction|(n) quyền tài phán|The island lies outside their jurisdiction.|authority; within the jurisdiction of
legislation|(n) pháp luật, việc lập pháp|The legislation passed by one vote.|law; propose legislation
legitimate|(adj) hợp pháp, chính đáng|She had a legitimate complaint.|lawful; a legitimate concern
mandate|(n) sự ủy nhiệm, mệnh lệnh|The mayor claimed a mandate for reform.|order; a clear mandate
oversight|(n) sự giám sát; sơ suất|Because of an oversight, no one was paid.|error; supervision; under the oversight of
petition|(n) đơn kiến nghị|The petition carried two thousand names.|appeal; sign a petition
prohibit|(v) cấm|Signs prohibit fishing here.|ban; prohibit from
ratify|(v) phê chuẩn|Nine states ratified the treaty.|approve; ratify an agreement
regime|(n) chế độ|The old regime fell without a shot.|government; a strict regime
repeal|(v) hủy bỏ (luật)|The unpopular law was repealed.|cancel; repeal a law
sovereignty|(n) chủ quyền|The treaty recognized the island's sovereignty.|independence; national sovereignty
unilateral|(adj) đơn phương|It was a unilateral decision.|one-sided; unilateral action
#Kinh tế và công việc|Economy and work
feasible|(adj) khả thi|The plan is feasible but costly.|possible; economically feasible
affluent|(adj) giàu có|The canal passes an affluent suburb.|wealthy; an affluent family
allocate|(v) phân bổ|The city allocated funds for parks.|assign; allocate resources
commerce|(n) thương mại|The river carried most of the region's commerce.|trade; international commerce
commodity|(n) hàng hóa|Salt was once a precious commodity.|good; a valuable commodity
compensate|(v) bù đắp, đền bù|Longer days compensate for the short season.|make up; compensate for
competent|(adj) có năng lực|She was a competent rather than a brilliant pilot.|capable; a competent worker
consume|(v) tiêu thụ|The furnace consumes a ton of coal a day.|use up; time-consuming
deficit|(n) sự thâm hụt|The museum ran a small deficit.|shortage; a budget deficit
endeavor|(n) nỗ lực, công cuộc|Mapping the cave was a joint endeavor.|effort; a scientific endeavor
enterprise|(n) doanh nghiệp; sự nghiệp|The bakery was a family enterprise.|venture; private enterprise
expenditure|(n) chi tiêu|Expenditure on roads doubled.|spending; public expenditure
finite|(adj) hữu hạn|Coal is a finite resource.|limited; a finite number
impoverished|(adj) nghèo khó|He grew up in an impoverished district.|poor; an impoverished region
inflate|(v) thổi phồng; làm tăng giá|Dealers inflated the price.|swell; inflate a claim
lucrative|(adj) sinh lời nhiều|The trade in dyes was lucrative.|profitable; a lucrative career
merchant|(n) thương nhân|A silk merchant paid for the chapel.|trader; a wealthy merchant
obligation|(n) nghĩa vụ|The loan came with no obligation.|duty; a moral obligation
optimal|(adj) tối ưu|Seventy degrees is the optimal temperature.|best; optimal conditions
prosperity|(n) sự thịnh vượng|The harbor brought prosperity.|wealth; economic prosperity
revenue|(n) doanh thu|Ticket revenue covered half the cost.|income; generate revenue
stringent|(adj) nghiêm ngặt|The factory follows stringent rules.|strict; stringent standards
subsidize|(v) trợ cấp|The state subsidizes the ferry.|fund; heavily subsidized
surplus|(n) phần dư|They sold the surplus grain.|excess; a trade surplus
vocation|(n) nghề nghiệp, thiên hướng|Teaching was her true vocation.|calling; find one's vocation
#Xã hội và văn hóa|Society and culture
assimilate|(v) đồng hóa, hòa nhập|New words assimilate quickly into a language.|absorb; assimilate into
communal|(adj) chung, cộng đồng|They cook in a communal kitchen.|shared; communal land
convention|(n) quy ước, tập quán|She ignored the conventions of the sonnet.|custom; by convention
cosmopolitan|(adj) đa văn hóa, thế giới|The port was noisy and cosmopolitan.|worldly; a cosmopolitan city
demographic|(adj) thuộc nhân khẩu học|A demographic change emptied the schools.|of population; demographic data
diaspora|(n) cộng đồng xa xứ|Recipes traveled with the diaspora.|scattered people; the Vietnamese diaspora
disparity|(n) sự chênh lệch|The disparity in pay is shrinking.|inequality; a disparity between
egalitarian|(adj) bình đẳng|The crew was unusually egalitarian.|equal; an egalitarian society
elite|(n) tầng lớp tinh hoa|Only the elite could afford sugar.|upper class; the ruling elite
ethnic|(adj) thuộc dân tộc|The valley is home to five ethnic groups.|cultural; ethnic minorities
folklore|(n) văn học dân gian|Foxes are clever in local folklore.|legends; local folklore
hierarchy|(n) hệ thống thứ bậc|Wolves live in a strict hierarchy.|ranking; a social hierarchy
hospitable|(adj) hiếu khách; dễ sống|Few planets are hospitable to life.|welcoming; hospitable to
integrate|(v) hội nhập, kết hợp|The course integrates music and math.|combine; integrate into
kinship|(n) quan hệ họ hàng|Kinship decided who could farm the land.|family ties; a sense of kinship
marginalize|(v) gạt ra bên lề|The new law marginalized small tenants.|exclude; marginalized groups
norm|(n) chuẩn mực|Early marriage was the norm.|standard; social norms
ostracize|(v) tẩy chay|The village ostracized the informer.|exclude; ostracized by
prejudice|(n) định kiến|The jury set aside its prejudice.|bias; overcome prejudice
rite|(n) nghi lễ|The dance is part of a harvest rite.|ceremony; a rite of passage
secular|(adj) thế tục|He wrote both sacred and secular music.|nonreligious; a secular state
stereotype|(n) khuôn mẫu rập khuôn|The film breaks an old stereotype.|cliché; a common stereotype
stigma|(n) sự kỳ thị, vết nhơ|There is less stigma attached to debt now.|shame; a social stigma
urban|(adj) thuộc đô thị|Urban foxes have shorter snouts.|city; urban planning
vernacular|(n) tiếng nói bản địa, thường ngày|He chose to write in the vernacular.|everyday language; in the vernacular
#Nghệ thuật|The arts
aesthetic|(adj) thuộc thẩm mỹ|The choice was aesthetic, not practical.|artistic; aesthetic appeal
abstract|(adj) trừu tượng|The idea stayed abstract until she drew it.|theoretical; abstract art
emulate|(v) noi theo|Young players emulate her style.|imitate; emulate a hero
hackneyed|(adj) sáo mòn|Avoid hackneyed phrases.|overused; a hackneyed plot
restrained|(adj) tiết chế|The acting is quiet and restrained.|controlled; a restrained performance
nuance|(n) sắc thái|Translation loses some nuance.|subtlety; nuances of meaning
acoustic|(adj) thuộc âm thanh|The hall has fine acoustic qualities.|of sound; acoustic design
avant-garde|(adj) tiên phong, thể nghiệm|The avant-garde troupe performed in the dark.|experimental; avant-garde art
choreograph|(v) biên đạo múa|She choreographed the dance in silence.|arrange; choreograph a ballet
connoisseur|(n) người sành sỏi|A connoisseur can date a vase by touch.|expert; a connoisseur of
contemporary|(adj) đương đại; cùng thời|The museum shows contemporary glass.|modern; a contemporary of
derivative|(adj) bắt chước, thiếu sáng tạo|Critics called the design derivative.|unoriginal; a derivative work
discordant|(adj) chói tai, không hòa hợp|The piece ends on a discordant note.|clashing; discordant voices
ensemble|(n) nhóm biểu diễn; tổng thể|The ensemble has no conductor.|group; a string ensemble
flamboyant|(adj) phô trương, rực rỡ|His costumes were flamboyant.|showy; a flamboyant style
genre|(n) thể loại|She invented a new genre of comic.|type; a literary genre
improvise|(v) ứng biến|The pianist improvised for an hour.|make up; improvise a solution
innovative|(adj) sáng tạo, đổi mới|The innovative stage could turn in seconds.|original; an innovative approach
masterpiece|(n) kiệt tác|The altar is a masterpiece of carving.|great work; a masterpiece of
medium|(n) chất liệu, phương tiện|Clay was her favorite medium.|material; the medium of film
mural|(n) tranh tường|The mural covers the whole station.|wall painting; paint a mural
ornate|(adj) trang trí cầu kỳ|The gate is ornate and heavy.|decorated; an ornate frame
repertoire|(n) vốn tiết mục, vốn kỹ năng|The bird has a repertoire of forty songs.|collection; a wide repertoire
vibrant|(adj) sống động|The market is loud and vibrant.|lively; vibrant colors
virtuoso|(n) bậc thầy biểu diễn|The violin virtuoso practiced scales daily.|master; a piano virtuoso
#Văn chương|Literature
didactic|(adj) mang tính dạy dỗ|The story is lively, never didactic.|instructive; a didactic tone
embellish|(v) thêm thắt|He embellished the story each time.|decorate, exaggerate; embellish a story
prosaic|(adj) bình thường, khô khan|The truth was more prosaic than the legend.|ordinary; a prosaic explanation
allegory|(n) truyện ngụ ý|The tale is an allegory about greed.|symbolic story; an allegory of
anecdote|(n) giai thoại|He opened with an anecdote about a goat.|short story; a personal anecdote
connotation|(n) nghĩa hàm ẩn|The word has a negative connotation.|implication; a positive connotation
critique|(n) bài phê bình|Her critique of the novel was fair.|review; a critique of
epic|(adj) hoành tráng, mang tính sử thi|It was an epic journey across the ice.|grand; an epic poem
excerpt|(n) đoạn trích|He read an excerpt from the diary.|passage; an excerpt from
figurative|(adj) theo nghĩa bóng|She meant "drowning" in a figurative sense.|metaphorical; figurative language
genius|(n) thiên tài|Her genius lay in making hard things plain.|brilliance; a stroke of genius
irony|(n) sự trớ trêu, mỉa mai|The irony is that the lock had no key.|opposite of expected; a touch of irony
literal|(adj) theo nghĩa đen|A literal translation loses the joke.|exact; in the literal sense
memoir|(n) hồi ký|The memoir covers only one summer.|life story; publish a memoir
motif|(n) họa tiết, mô-típ lặp lại|Birds are a motif in his poems.|theme; a recurring motif
narrative|(n) câu chuyện, lối kể|The narrative moves backward in time.|story; a first-person narrative
parody|(n) sự nhại|The sketch is a parody of a news show.|spoof; a parody of
prose|(n) văn xuôi|His prose is plain and quick.|ordinary writing; prose style
protagonist|(n) nhân vật chính|The protagonist never gives her name.|main character; the novel's protagonist
rhetoric|(n) thuật hùng biện; lời hoa mỹ|Behind the rhetoric there was no plan.|persuasive language; political rhetoric
satire|(n) văn trào phúng|The play is a satire on polite manners.|mockery; political satire
sentimental|(adj) ủy mị, nặng tình cảm|The ending is sentimental.|emotional; sentimental value
stanza|(n) khổ thơ|The last stanza has only two lines.|verse; the opening stanza
transcend|(v) vượt lên trên|The song transcends its simple words.|go beyond; transcend boundaries
whimsical|(adj) ngộ nghĩnh, bay bổng|The chairs have whimsical bird feet.|playful; a whimsical tale
#Phổ biến và hiếm gặp|Common and rare
ubiquitous|(adj) có mặt khắp nơi|Coffee shops are ubiquitous here.|everywhere; ubiquitous in
pervasive|(adj) lan khắp|Plastic is pervasive in the ocean.|widespread; a pervasive problem
prevalent|(adj) phổ biến|The habit is prevalent among teenagers.|widespread; prevalent among
predominant|(adj) chiếm ưu thế|Red is the predominant color.|main; the predominant view
unprecedented|(adj) chưa từng có|The flood was unprecedented.|new, unmatched; unprecedented growth
sporadic|(adj) lác đác|Sporadic rain fell all day.|occasional; sporadic rain
solitary|(adj) đơn độc|Tigers are solitary hunters.|alone; a solitary figure
novel|(adj) mới lạ|They tried a novel approach.|new, original; a novel idea
mundane|(adj) tầm thường, hằng ngày|He finds beauty in mundane objects.|ordinary; mundane tasks
atypical|(adj) không điển hình|The case was atypical of the disease.|unusual; atypical behavior
commonplace|(adj) thường thấy|Glass was not yet commonplace.|ordinary; become commonplace
conventional|(adj) theo thông lệ|She rejected the conventional layout.|traditional; conventional wisdom
customary|(adj) theo lệ|It is customary to remove one's shoes.|usual; as is customary
endemic|(adj) đặc hữu|The lemur is endemic to Madagascar.|native; endemic to
exotic|(adj) ngoại lai, lạ|Exotic fruit filled the stall.|foreign; an exotic plant
extraordinary|(adj) phi thường|The child had an extraordinary memory.|remarkable; an extraordinary feat
infrequent|(adj) không thường xuyên|Trains here are infrequent.|rare; infrequent visits
intermittent|(adj) ngắt quãng|The signal was weak and intermittent.|periodic; intermittent noise
peculiar|(adj) kỳ lạ; riêng có của|The custom is peculiar to one valley.|odd; peculiar to
rampant|(adj) lan tràn không kiểm soát|Rumors were rampant that week.|unchecked; run rampant
singular|(adj) độc nhất, phi thường|It was a night of singular beauty.|unique; a singular achievement
sparse|(adj) thưa thớt|Trees are sparse on the plateau.|thin; sparse vegetation
unconventional|(adj) phá lệ|Her unconventional grip won matches.|unusual; an unconventional method
uncanny|(adj) kỳ lạ đến khó tin|He has an uncanny sense of time.|eerie; an uncanny ability
widespread|(adj) lan rộng|The damage was widespread.|extensive; widespread support
#Quan trọng và không quan trọng|Important and unimportant
trivial|(adj) không quan trọng|The error was not trivial.|unimportant; a trivial matter
peripheral|(adj) bên lề|Cost was a peripheral concern.|secondary; peripheral to
superficial|(adj) hời hợt, bề mặt|The likeness is only superficial.|shallow; a superficial resemblance
redundant|(adj) thừa|The second lock is redundant.|unnecessary; redundant information
central|(adj) trung tâm, cốt yếu|Water is central to the story.|key; central to
crucial|(adj) cực kỳ quan trọng|Timing is crucial in the final act.|vital; a crucial step
dispensable|(adj) có thể bỏ đi|The second chapter is dispensable.|unnecessary; easily dispensable
eminent|(adj) lỗi lạc|An eminent surgeon examined the bones.|distinguished; an eminent scholar
extraneous|(adj) không liên quan, thừa|She cut every extraneous word.|irrelevant; extraneous details
fundamental|(adj) căn bản|There is a fundamental flaw in the design.|basic; fundamental to
imperative|(adj) bắt buộc, cấp thiết|It is imperative that the valve stay shut.|essential; an imperative need
inconsequential|(adj) không đáng kể|The delay was inconsequential.|minor; an inconsequential detail
indispensable|(adj) không thể thiếu|The dog was indispensable to the shepherd.|essential; indispensable to
integral|(adj) không thể tách rời|Music is integral to the festival.|essential; an integral part
irrelevant|(adj) không liên quan|His age is irrelevant to the question.|unrelated; irrelevant to
momentous|(adj) trọng đại|It was a momentous day for the town.|historic; a momentous decision
paramount|(adj) tối quan trọng|Safety is paramount at this height.|supreme; of paramount importance
pivotal|(adj) then chốt, bản lề|She played a pivotal role in the talks.|key; a pivotal moment
primary|(adj) chính, đầu tiên|The primary goal was speed.|main; the primary source
prominent|(adj) nổi bật|A prominent scar crossed his chin.|noticeable; a prominent figure
renowned|(adj) nổi tiếng|The town is renowned for its bells.|famous; renowned for
significant|(adj) đáng kể; có ý nghĩa|There was a significant drop in noise.|important; a significant difference
subordinate|(adj) phụ, cấp dưới|Cost was subordinate to beauty.|secondary; subordinate to
trifling|(adj) vặt vãnh|They quarreled over a trifling sum.|trivial; a trifling matter
vital|(adj) sống còn|Bees play a vital role in farming.|essential; vital to
#Mức độ và số lượng|Degree and quantity
ample|(adj) dư dả|There was ample time to repair the net.|plenty of; ample evidence
approximate|(adj) xấp xỉ|The dates are approximate.|rough; an approximate figure
aggregate|(n) tổng gộp|In aggregate, the small gifts paid for a school.|total; in aggregate
colossal|(adj) khổng lồ|A colossal statue guards the harbor.|huge; a colossal mistake
comprehensive|(adj) toàn diện|It is the most comprehensive guide to mosses.|complete; a comprehensive review
considerable|(adj) đáng kể|The move took considerable effort.|large; considerable influence
copious|(adj) dồi dào|He took copious notes in tiny script.|abundant; copious amounts
disproportionate|(adj) không cân xứng|A few cars cause a disproportionate share of the smoke.|unequal; disproportionate to
dearth|(n) sự khan hiếm|There is a dearth of records from that decade.|scarcity; a dearth of
excessive|(adj) quá mức|Excessive heat warps the wood.|too much; excessive force
exponential|(adj) theo cấp số nhân|The colony showed exponential growth.|very rapid; exponential growth
extensive|(adj) rộng, bao quát|Fire caused extensive damage.|wide; extensive research
incremental|(adj) tăng dần từng chút|The gains were small and incremental.|gradual; incremental progress
infinite|(adj) vô hạn|She has infinite patience with beginners.|endless; an infinite number
marginal|(adj) rất nhỏ; bên lề|The new engine brought only a marginal gain.|slight; a marginal improvement
minuscule|(adj) nhỏ xíu|The text is minuscule but legible.|tiny; a minuscule amount
minute|(adj) cực nhỏ, chi tiết|The jar held minute traces of oil.|tiny; in minute detail
multitude|(n) vô số|A multitude of insects circled the lamp.|crowd; a multitude of
myriad|(adj) vô vàn|The reef shelters myriad small fish.|countless; myriad ways
nominal|(adj) trên danh nghĩa; không đáng kể|Visitors pay a nominal fee.|token; a nominal charge
paucity|(n) sự ít ỏi|The paucity of trees surprised the settlers.|shortage; a paucity of
plethora|(n) sự thừa thãi|A plethora of signs confused drivers.|excess; a plethora of
profuse|(adj) nhiều, tuôn tràn|He offered profuse apologies.|abundant; profuse thanks
sufficient|(adj) đủ|One lamp was sufficient for the room.|enough; sufficient to
substantial|(adj) lớn, đáng kể|They paid a substantial fine.|large; a substantial increase
#Thời gian và thứ tự|Time and order
precede|(v) đi trước|A drought preceded the famine.|come before; precede a noun
subsequent|(adj) tiếp sau|Subsequent studies found no effect.|following; subsequent to
anticipate|(v) đoán trước|Few people anticipated the result.|expect, foresee; anticipate a problem
obsolete|(adj) lỗi thời|Phones made the device obsolete.|outdated; render obsolete
antecedent|(n) điều có trước, tiền thân|The dance has antecedents in older rituals.|forerunner; historical antecedents
antiquated|(adj) cổ lỗ|The office used an antiquated switchboard.|outdated; antiquated equipment
belated|(adj) muộn màng|She received belated praise.|late; a belated apology
brevity|(n) sự ngắn ngủi, ngắn gọn|The brevity of summer makes it precious.|shortness; for brevity
chronological|(adj) theo trình tự thời gian|The letters are in chronological order.|time-ordered; chronological order
concurrent|(adj) đồng thời|She held two concurrent posts.|simultaneous; concurrent with
decade|(n) thập kỷ|The repairs took a decade.|ten years; over the past decade
era|(n) thời đại|The invention opened a new era.|period; the postwar era
imminent|(adj) sắp xảy ra|The sailors knew a storm was imminent.|approaching; imminent danger
inception|(n) sự khởi đầu|The club has had one rule since its inception.|beginning; since its inception
incipient|(adj) mới chớm|He noticed an incipient crack in the beam.|beginning; an incipient crisis
initiate|(v) khởi xướng|The nurses initiated the reform.|start; initiate a project
interim|(adj) tạm thời, lâm thời|An interim director ran the zoo.|temporary; in the interim
interval|(n) khoảng cách, quãng nghỉ|Bells rang at intervals of an hour.|gap; at regular intervals
nascent|(adj) mới hình thành|The nascent film industry needed light.|emerging; a nascent movement
postpone|(v) hoãn|They postponed the launch twice.|delay; postpone until
predecessor|(n) người tiền nhiệm, vật có trước|The new bridge is lighter than its predecessor.|forerunner; its immediate predecessor
premature|(adj) quá sớm|It would be premature to celebrate.|too early; a premature conclusion
prolong|(v) kéo dài|Cool air prolongs the life of cut flowers.|extend; prolong the debate
simultaneous|(adj) đồng thời|The two flashes were nearly simultaneous.|concurrent; simultaneous with
successive|(adj) liên tiếp|Rain fell on six successive days.|consecutive; successive generations
#Khó khăn và nguy hiểm|Difficulty and danger
precarious|(adj) bấp bênh|The house stood in a precarious position.|risky, unstable; a precarious balance
tedious|(adj) tẻ nhạt|Copying the data was tedious.|boring; a tedious task
futile|(adj) vô ích|Efforts to save the ship were futile.|pointless; a futile attempt
ominous|(adj) báo điềm xấu|Ominous clouds gathered.|threatening; an ominous silence
detrimental|(adj) có hại|Too much water is detrimental to cacti.|harmful; detrimental to
adversity|(n) nghịch cảnh|The crew showed calm in adversity.|hardship; overcome adversity
arduous|(adj) gian khổ|The arduous climb took nine days.|difficult; an arduous journey
burdensome|(adj) nặng nề|The paperwork became burdensome.|heavy; a burdensome duty
catastrophe|(n) thảm họa|A single spark could cause a catastrophe.|disaster; avert a catastrophe
cumbersome|(adj) cồng kềnh|The old camera was cumbersome.|bulky; a cumbersome process
daunting|(adj) làm nản lòng|The list of tasks was daunting.|intimidating; a daunting challenge
dilemma|(n) tình thế tiến thoái lưỡng nan|He faced a dilemma: leave or lie.|hard choice; a moral dilemma
dire|(adj) thảm khốc, cấp bách|The warning was dire but accurate.|terrible; dire consequences
exacting|(adj) đòi hỏi khắt khe|She was an exacting teacher.|demanding; exacting standards
formidable|(adj) đáng gờm|The wall was a formidable barrier.|impressive; a formidable opponent
grueling|(adj) kiệt sức|The race is a grueling test.|exhausting; a grueling schedule
hazardous|(adj) nguy hiểm|Ice made the steps hazardous.|dangerous; hazardous waste
jeopardize|(v) gây nguy hiểm cho|One error could jeopardize the mission.|endanger; jeopardize a career
lethal|(adj) gây chết người|The berries are lethal to dogs.|deadly; a lethal dose
onerous|(adj) nặng nhọc, phiền hà|The lease had onerous terms.|burdensome; an onerous task
peril|(n) hiểm họa|They ignored the peril of thin ice.|danger; in peril
plight|(n) cảnh ngộ khốn khó|The film drew attention to the miners' plight.|hardship; the plight of
predicament|(n) tình thế khó xử|She laughed at her own predicament.|difficulty; a financial predicament
treacherous|(adj) nguy hiểm khôn lường; phản trắc|The path is treacherous after dark.|dangerous; treacherous waters
vulnerable|(adj) dễ bị tổn thương|Young trees are vulnerable to wind.|exposed; vulnerable to
#Hiệu quả và thành công|Effectiveness and success
compelling|(adj) thuyết phục, lôi cuốn|They made a compelling case for change.|convincing; compelling evidence
versatile|(adj) đa năng|Rice is a versatile grain.|adaptable; a versatile tool
tangible|(adj) cụ thể, sờ được|The program produced tangible gains.|concrete; tangible benefits
ameliorate|(v) cải thiện|New drains ameliorated the flooding.|improve; ameliorate conditions
accomplish|(v) hoàn thành|She accomplished in a day what took others a week.|achieve; accomplish a goal
adept|(adj) thành thạo|He is adept at reading old maps.|skilled; adept at
advantageous|(adj) có lợi|The timing was advantageous.|beneficial; advantageous to
beneficial|(adj) có ích|Shade is beneficial to young coffee plants.|helpful; beneficial to
capitalize on|(v) tận dụng|The town capitalized on its hot springs.|exploit; capitalize on
effective|(adj) có hiệu quả|The simplest trap was the most effective.|successful; effective against
efficacy|(n) hiệu lực|Doctors tested the drug's efficacy.|effectiveness; the efficacy of
efficient|(adj) năng suất, ít hao phí|Birds are efficient gliders.|economical; an efficient system
expedite|(v) đẩy nhanh|A second crew expedited the repairs.|speed up; expedite the process
fruitful|(adj) có kết quả tốt|The meeting was brief but fruitful.|productive; a fruitful discussion
instrumental|(adj) đóng vai trò quan trọng|She was instrumental in saving the hall.|crucial; instrumental in
overcome|(v) vượt qua|They overcame the lack of wood by using bone.|conquer; overcome an obstacle
potent|(adj) mạnh, có hiệu lực|The spice is potent in tiny amounts.|powerful; a potent symbol
practical|(adj) thực tiễn|The design is elegant but not practical.|useful; practical advice
proficient|(adj) thông thạo|He became proficient in three dialects.|skilled; proficient in
remedy|(n) phương thuốc, cách khắc phục|Honey is an old remedy for coughs.|cure; a remedy for
resourceful|(adj) tháo vát|A resourceful cook wastes nothing.|inventive; a resourceful leader
streamline|(v) tinh gọn|The new form streamlined the process.|simplify; streamline production
surpass|(v) vượt trội hơn|The copy surpassed the original.|exceed; surpass expectations
surmount|(v) vượt qua (trở ngại)|She surmounted every obstacle but one.|overcome; surmount a difficulty
utilize|(v) sử dụng|The mill utilizes the force of the tide.|use; utilize resources
#Thật và giả|True and false
distort|(v) bóp méo|The lens distorts the edges.|misrepresent; distort the truth
paradox|(n) nghịch lý|It is a paradox that ice can keep plants warm.|contradiction; an apparent paradox
artificial|(adj) nhân tạo, giả tạo|The lake is artificial.|man-made; artificial light
bias|(n) thiên kiến|The survey had a bias toward city dwellers.|prejudice; without bias
bogus|(adj) giả mạo|The certificate turned out to be bogus.|fake; a bogus claim
counterfeit|(adj) giả (tiền, hàng)|The coin was counterfeit.|forged; counterfeit money
deceptive|(adj) đánh lừa|The calm surface is deceptive.|misleading; deceptively simple
delusion|(n) ảo tưởng|He was under the delusion that he could sing.|false belief; under the delusion
disguise|(v) cải trang, che giấu|Paint disguised the cracks.|hide; disguise as
exaggerate|(v) phóng đại|The poster exaggerates the mountain's height.|overstate; exaggerate the importance
fabricate|(v) bịa đặt; chế tạo|He fabricated the entire interview.|invent; fabricate evidence
feign|(v) giả vờ|She feigned surprise at the party.|pretend; feign interest
forge|(v) làm giả; tạo dựng|He forged the signature of a dead king.|fake; build; forge an alliance
genuine|(adj) thật, chân thành|The laughter was genuine.|real; genuine concern
hoax|(n) trò lừa|The famous photograph was a hoax.|trick; an elaborate hoax
hypocrisy|(n) đạo đức giả|The novel mocks the hypocrisy of the rich.|insincerity; accuse of hypocrisy
illusory|(adj) ảo, không thật|The sense of safety was illusory.|unreal; an illusory benefit
legitimize|(v) hợp thức hóa|The award legitimized the new sport.|justify; legitimize a practice
misleading|(adj) gây hiểu lầm|The title is misleading.|deceptive; a misleading label
objective|(adj) khách quan|A good referee must be objective.|unbiased; objective criteria
ostensible|(adj) bề ngoài là, trên danh nghĩa|The ostensible purpose of the trip was trade.|apparent; the ostensible reason
purported|(adj) được cho là|The purported author denied writing it.|alleged; the purported cause
sham|(n) trò giả dối|The election was a sham.|fraud; a sham trial
spurious|(adj) giả, không xác đáng|The link between the two is spurious.|false; a spurious correlation
veracity|(n) tính xác thực|Few doubted the veracity of her account.|truthfulness; the veracity of
#Tạo ra và phá bỏ|Making and breaking
eradicate|(v) xóa bỏ hẳn|Vaccines eradicated smallpox.|eliminate; eradicate a disease
accessible|(adj) dễ hiểu, dễ tiếp cận|His book makes physics accessible to beginners.|reachable; clear; accessible to
abandon|(v) từ bỏ|They abandoned the mine in 1930.|leave; abandon a plan
assemble|(v) lắp ráp, tập hợp|The crew assembled the crane overnight.|build; assemble a team
construct|(v) xây dựng|Wasps construct nests from chewed wood.|build; construct a model
demolish|(v) phá hủy|The old station was demolished.|destroy; demolish a building
devise|(v) nghĩ ra|She devised a test for fresh eggs.|invent; devise a method
devoid|(adj) hoàn toàn không có|The room was devoid of furniture.|lacking; devoid of
discard|(v) vứt bỏ|He discarded the first draft.|throw away; discard an idea
dismantle|(v) tháo dỡ|Workers dismantled the stage by dawn.|take apart; dismantle a system
eliminate|(v) loại bỏ|The filter eliminates most of the dust.|remove; eliminate the need
embed|(v) gắn vào, khảm|Shells were embedded in the clay.|fix; embedded in
embody|(v) là hiện thân của|The building embodies the spirit of its age.|represent; embody a principle
establish|(v) thành lập; chứng minh|The study established that the paint was newer.|found; establish that
exterminate|(v) tiêu diệt|Cats nearly exterminated the island's birds.|wipe out; exterminate pests
fashion|(v) tạo hình, làm ra|They fashioned hooks from bone.|make; fashion from
formulate|(v) xây dựng, phát biểu có hệ thống|He formulated the law in one line.|develop; formulate a theory
generate|(v) tạo ra|The falls generate enough power for the town.|produce; generate interest
implement|(v) triển khai|The school implemented the plan in May.|carry out; implement a policy
nullify|(v) vô hiệu hóa|The rain nullified a week of work.|cancel; nullify an agreement
obliterate|(v) xóa sạch dấu vết|Sand obliterated the footprints.|wipe out; obliterate all trace
originate|(v) bắt nguồn|The game originated in a prison yard.|begin; originate in
restore|(v) phục hồi|Volunteers restored the clock.|repair; restore order
shatter|(v) đập tan|The discovery shattered an old belief.|smash; shatter an illusion
underlie|(v) nằm dưới, là nền tảng của|A simple idea underlies the design.|support; the principle underlying
#Nghiên cứu và xem xét|Study and analysis
scrutinize|(v) xem xét kỹ|Experts scrutinized the signature.|examine closely; scrutinize the data
exploit|(v) khai thác|Vines exploit gaps in the canopy.|use; exploit a weakness
exemplify|(v) là ví dụ điển hình|This bridge exemplifies modern design.|illustrate; exemplify a trend
disseminate|(v) phổ biến|The press disseminated new ideas.|spread; disseminate information
acknowledge|(v) thừa nhận|The author acknowledges the gap in her data.|admit; acknowledge that
analyze|(v) phân tích|They analyzed soil from ten farms.|study; analyze data
appraise|(v) định giá, đánh giá|An expert appraised the violin.|evaluate; appraise the value
assess|(v) đánh giá|Engineers assessed the damage.|evaluate; assess the impact
criterion|(n) tiêu chí (số nhiều: criteria)|Weight was the only criterion.|standard; meet a criterion
derivation|(n) nguồn gốc|The derivation of the word is uncertain.|origin; the derivation of
encompass|(v) bao gồm|The park encompasses three lakes.|include; encompass a range of
evaluate|(v) đánh giá|The panel evaluates each entry twice.|judge; evaluate a claim
examine|(v) kiểm tra, xem xét|She examined the thread under a lens.|inspect; examine closely
explicate|(v) giải thích cặn kẽ|The final chapter explicates the symbol.|explain; explicate a text
hypothesis|(n) giả thuyết|The hypothesis explains only half the data.|theory; test a hypothesis
inquiry|(n) sự điều tra, tìm hiểu|The inquiry lasted two years.|investigation; scientific inquiry
interpret|(v) diễn giải|Scholars interpret the mark as a signature.|explain; interpret as
methodology|(n) phương pháp luận|Critics questioned the study's methodology.|method; research methodology
peruse|(v) đọc kỹ|He perused the contract over breakfast.|read; peruse a document
probe|(v) thăm dò|The interviewer probed for details.|investigate; probe into
rubric|(n) bảng tiêu chí|The essays are marked with a rubric.|guide; a scoring rubric
statistic|(n) số liệu thống kê|One statistic surprised everyone.|figure; a striking statistic
survey|(v) khảo sát|They surveyed two hundred farmers.|poll; survey the land
theoretical|(adj) thuộc lý thuyết|The danger is real, not theoretical.|abstract; a theoretical framework
verify|(v) xác minh|Two clerks verified the count.|confirm; verify a result
#Kết hợp và tách rời|Joining and separating
coalesce|(v) hợp lại|Small groups coalesced into a movement.|unite, merge; coalesce into
coherent|(adj) mạch lạc|The notes became a coherent essay.|logical, unified; a coherent argument
adjacent|(adj) liền kề|The two gardens are adjacent.|next to; adjacent to
affiliate|(v) liên kết|The clinic is affiliated with a university.|associate; affiliated with
alienate|(v) làm xa lánh|His jokes alienated the audience.|estrange; alienate voters
amalgam|(n) hỗn hợp|The style is an amalgam of three traditions.|blend; an amalgam of
cohesive|(adj) gắn kết|The team was small and cohesive.|united; a cohesive group
collaborate|(v) hợp tác|The two poets collaborated by mail.|work together; collaborate on
comprise|(v) bao gồm|The set comprises twelve cups.|consist of; be comprised of
consolidate|(v) hợp nhất, củng cố|The town consolidated its three schools.|combine; consolidate power
detach|(v) tách rời|The lizard can detach its tail.|separate; detach from
disband|(v) giải tán|The orchestra disbanded after the war.|break up; disband a group
disperse|(v) phân tán|Wind disperses the seeds.|scatter; the crowd dispersed
fragment|(n) mảnh vỡ|A fragment of the jar bore a name.|piece; a fragment of
fusion|(n) sự hợp nhất|The music is a fusion of jazz and folk.|blend; a fusion of
incorporate|(v) kết hợp, đưa vào|She incorporated old photographs into the quilt.|include; incorporate into
interact|(v) tương tác|The two drugs interact badly.|affect each other; interact with
intermingle|(v) trộn lẫn|Two languages intermingle at the border.|mix; intermingle with
isolate|(v) cô lập, tách ra|Snow isolated the farm for a month.|separate; isolate a variable
merge|(v) sáp nhập|The two streams merge below the mill.|combine; merge with
partition|(v) chia cắt|The hall was partitioned into offices.|divide; partition into
reciprocal|(adj) qua lại, có đi có lại|Their respect was reciprocal.|mutual; a reciprocal agreement
sever|(v) cắt đứt|The storm severed the cable.|cut; sever ties
solidarity|(n) tình đoàn kết|Shops closed in solidarity with the strikers.|unity; in solidarity with
unify|(v) thống nhất|A common song unified the crowd.|join; unify a country
#Đơn giản và phức tạp|Simple and complex
intricate|(adj) phức tạp, tinh xảo|The lace has an intricate pattern.|complex, detailed; an intricate design
rudimentary|(adj) sơ khai|They used rudimentary tools.|basic; a rudimentary knowledge
circumvent|(v) lách, đi vòng|A new route circumvents the city.|bypass, avoid; circumvent a rule
tenuous|(adj) mong manh|The link between the two is tenuous.|weak, thin; a tenuous connection
innocuous|(adj) vô hại|The snake looks deadly but is innocuous.|harmless; an innocuous remark
complexity|(n) sự phức tạp|The complexity of the knot is astonishing.|intricacy; the complexity of
complicate|(v) làm phức tạp thêm|New dates complicate the story.|make harder; complicate matters
convoluted|(adj) rối rắm|The plot is too convoluted to retell.|tangled; a convoluted explanation
crude|(adj) thô sơ|The first map was crude but useful.|rough; a crude estimate
elaborate|(adj) công phu|The dance has elaborate footwork.|detailed; elaborate on
elegant|(adj) thanh nhã; gọn mà hay|She found an elegant proof.|graceful; an elegant solution
elementary|(adj) sơ cấp|The mistake was elementary.|basic; elementary principles
entangle|(v) làm vướng, rối|Nets entangle turtles.|trap; entangled in
facile|(adj) dễ dãi, hời hợt|That is a facile answer to a hard question.|simplistic; a facile comparison
nuanced|(adj) tinh tế, nhiều sắc thái|He offers a nuanced view of the war.|subtle; a nuanced argument
painstaking|(adj) cần mẫn, kỳ công|Painstaking work revealed the lower image.|careful; painstaking research
perplex|(v) làm khó hiểu|The second clue perplexed the police.|puzzle; perplexed by
rigor|(n) sự nghiêm ngặt, chặt chẽ|The proof lacks rigor.|strictness; academic rigor
simplistic|(adj) quá đơn giản hóa|The model is simplistic but popular.|oversimplified; a simplistic view
sophisticated|(adj) tinh vi|Octopuses have sophisticated eyes.|advanced; a sophisticated system
straightforward|(adj) đơn giản, thẳng thắn|The recipe is straightforward.|simple; a straightforward answer
subtlety|(n) sự tinh tế|The subtlety of the joke escaped him.|delicacy; with subtlety
transparent|(adj) trong suốt; minh bạch|The process was slow but transparent.|clear; a transparent system
unadorned|(adj) không trang trí|The church is white and unadorned.|plain; unadorned prose
unravel|(v) gỡ rối, làm sáng tỏ|It took years to unravel the mystery.|solve; unravel a mystery
#Chuyển động và không gian|Movement and space
ascend|(v) đi lên|The balloon ascended without a sound.|climb; ascend to
adjoin|(v) tiếp giáp|The kitchen adjoins the garden.|border; adjoining rooms
approach|(n) cách tiếp cận; sự đến gần|Her approach to teaching was playful.|method; an approach to
boundary|(n) ranh giới|A hedge marks the boundary.|border; push the boundaries
channel|(v) dẫn, hướng vào|He channeled his anger into work.|direct; channel into
confluence|(n) nơi hợp lưu|The fort stands at the confluence of two rivers.|meeting point; the confluence of
descend|(v) đi xuống|Fog descended on the harbor.|go down; descended from
displace|(v) chiếm chỗ, buộc rời đi|The dam displaced four villages.|move; displaced by
emanate|(v) tỏa ra|A sweet smell emanated from the shed.|come from; emanate from
emerge|(v) nổi lên, xuất hiện|The turtles emerge at night.|appear; emerge from
encroach|(v) lấn chiếm|The desert encroaches on the farms.|intrude; encroach on
enclose|(v) bao quanh|A stone wall encloses the yard.|surround; enclosed by
expanse|(n) dải rộng lớn|Beyond lay a white expanse of salt.|area; a vast expanse of
infiltrate|(v) thâm nhập|Water infiltrated the old walls.|penetrate; infiltrate a group
intersect|(v) giao nhau|The roads intersect at the well.|cross; intersect with
migrate|(v) di cư|Cranes migrate in long lines.|move; migrate to
navigate|(v) định hướng, điều hướng|Beetles navigate by the stars.|steer; navigate a system
oscillate|(v) dao động|The needle oscillated between two marks.|swing; oscillate between
penetrate|(v) xuyên qua|Little light penetrates the deep water.|pass through; penetrate into
remote|(adj) xa xôi|The remote station gets mail twice a year.|distant; a remote possibility
retreat|(v) rút lui|The glacier has retreated a mile.|withdraw; retreat from
saturate|(v) làm bão hòa|Days of rain saturated the ground.|soak; saturated with
stationary|(adj) đứng yên|The stars seem stationary.|still; remain stationary
traverse|(v) băng qua|The path traverses a swamp.|cross; traverse a distance
vicinity|(n) vùng lân cận|No other house stood in the vicinity.|area; in the vicinity of
#Nghĩa thứ hai của từ quen|Familiar words, second meanings
arrest|(v) chặn lại (không chỉ là bắt giữ)|The new drug arrested the disease.|stop; arrest the decline
appreciate|(v) nhận thức rõ; tăng giá|Few appreciate how cold space is.|understand; appreciate in value
bear|(v) mang, chịu|The letter bears no date.|carry; bear a resemblance to
check|(v) kìm hãm|Wolves check the growth of the herd.|restrain; keep in check
column|(n) cột; cột báo; đoàn|She wrote a weekly column on birds.|article; a newspaper column
command|(v) chiếm được, xứng đáng có|The rare stamp commands a high price.|receive; command respect
conduct|(v) dẫn (điện, nhiệt); tiến hành|Copper conducts heat well.|carry; conduct a study
discriminating|(adj) sành, tinh tường|He has a discriminating palate.|refined; a discriminating reader
entertain|(v) cân nhắc (một ý)|She would not entertain the idea.|consider; entertain a possibility
exercise|(v) sử dụng, vận dụng|Exercise caution on the stairs.|use; exercise control
exhaust|(v) dùng cạn|We exhausted every other option.|use up; exhaust a supply
grave|(adj) nghiêm trọng|It was a grave mistake.|serious; grave concern
grounds|(n) căn cứ, lý do|He was refused on the grounds of age.|basis; on the grounds that
harbor|(v) ôm ấp; chứa chấp|She harbored a doubt about the map.|hold; harbor a grudge
intimate|(v) nói bóng gió|He intimated that he would soon retire.|hint; intimate that
moderate|(v) làm dịu bớt|The sea moderates the climate.|lessen; moderate one's views
novelty|(n) sự mới lạ|The novelty of the phone soon faded.|newness; wear off
occupy|(v) chiếm; làm bận rộn|One question occupied her for years.|fill; be occupied with
plastic|(adj) dễ uốn nắn|A child's brain is highly plastic.|flexible; plastic material
pronounced|(adj) rõ rệt|He walked with a pronounced limp.|noticeable; a pronounced effect
reflect|(v) phản ánh; suy ngẫm|Prices reflect the cost of transport.|show; reflect on
reservation|(n) sự dè dặt|I support the plan without reservation.|doubt; have reservations about
sound|(adj) vững, hợp lý|Her advice was sound.|valid; sound reasoning
temper|(v) làm dịu, tiết chế|Humor tempers the sadness of the play.|soften; tempered by
want|(n) sự thiếu thốn|The plan failed for want of money.|lack; for want of
#Nghĩa thứ hai của từ quen (2)|Familiar words, second meanings, set 2
acute|(adj) gay gắt; nhạy bén|The shortage of teachers is acute.|severe; an acute sense of smell
address|(v) giải quyết, bàn tới|The report fails to address the cost.|deal with; address a problem
afford|(v) mang lại, tạo cho|The tower affords a view of the bay.|provide; afford an opportunity
alien|(adj) xa lạ|The idea of private land was alien to them.|foreign; alien to
assume|(v) đảm nhận; mang (vẻ)|She assumed control of the paper in 1905.|take on; assume responsibility
cast|(v) đặt vào một ánh nhìn; phủ (bóng)|The letters cast doubt on the official story.|throw; cast doubt on
consequential|(adj) có hệ quả lớn|It was the most consequential vote of the decade.|important; a consequential decision
deliberate|(adj) cố ý; thong thả, cân nhắc|The silence was deliberate.|intentional; a deliberate choice
economy|(n) sự tiết kiệm, kiệm lời|He writes with great economy.|efficiency; economy of language
engage|(v) thu hút; tham gia|The puzzle engaged them for hours.|involve; engage with
explore|(v) khảo sát một ý|The essay explores the meaning of home.|examine; explore an idea
fix|(v) cố định; ấn định|Salt fixes the dye in the cloth.|set; fix a date
liberal|(adj) rộng rãi, hào phóng|Add a liberal amount of pepper.|generous; a liberal interpretation
objectionable|(adj) gây khó chịu, đáng phản đối (khác objective)|The smell was strong but not objectionable.|unpleasant; find something objectionable
patent|(adj) rành rành|It was a patent lie.|obvious; patently false
pedestrian|(adj) tầm thường, thiếu sáng tạo|The dialogue is pedestrian.|dull; pedestrian prose
project|(v) dự đoán; chiếu|Officials project a small rise in rent.|forecast; projected growth
qualified|(adj) có điều kiện, dè dặt|The plan won qualified approval.|limited; qualified praise
render|(v) làm cho trở thành; thể hiện|Rust rendered the lock useless.|make; render obsolete
resolve|(n) sự quyết tâm|The defeat strengthened her resolve.|determination; test one's resolve
sensible|(adj) hợp lý, biết điều|Boots were the sensible choice.|reasonable; a sensible plan
spare|(adj) thanh đạm, gọn|The room is spare and bright.|simple; a spare style
table|(v) gác lại (Anh Mỹ)|The board tabled the motion until June.|postpone; table a proposal
tax|(v) bắt gánh nặng, thử thách|The climb taxed even the guides.|strain; tax one's patience
volume|(n) khối lượng; tập sách|The volume of mail doubled in a month.|amount; a slim volume
#Từ khó mức 1600 (1)|Harder words, set 1
abstruse|(adj) khó hiểu, thâm sâu|The abstruse lecture lost most of the room.|obscure; abstruse theory
accretion|(n) sự bồi đắp dần|The hill grew by slow accretion.|gradual growth; an accretion of
acumen|(n) sự nhạy bén|Her business acumen saved the paper.|insight; political acumen
adumbrate|(v) phác họa, báo trước|The first scene adumbrates the ending.|foreshadow; adumbrate a theory
anodyne|(adj) vô thưởng vô phạt|He gave an anodyne answer to avoid a quarrel.|bland; an anodyne statement
apocryphal|(adj) không có thật dù được kể nhiều|The story of the apple may be apocryphal.|doubtful; an apocryphal tale
assiduous|(adj) chuyên cần|She was an assiduous collector of proverbs.|diligent; assiduous research
axiomatic|(adj) hiển nhiên, khỏi chứng minh|It was axiomatic that heavier things fell faster.|self-evident; it is axiomatic that
belie|(v) cho thấy là sai, che giấu|His calm voice belied his fear.|contradict; belie the fact
circumscribe|(v) giới hạn phạm vi|The charter circumscribes the mayor's power.|limit; circumscribed by
cogent|(adj) chặt chẽ, thuyết phục|She made a cogent case in five minutes.|convincing; a cogent argument
commensurate|(adj) tương xứng|The pay was not commensurate with the risk.|proportionate; commensurate with
contrived|(adj) gượng gạo|The happy ending feels contrived.|artificial; a contrived plot
corollary|(n) hệ quả tất yếu|A corollary of cheap paper was cheap news.|consequence; a corollary of
deleterious|(adj) có hại|Salt has a deleterious effect on the stone.|harmful; deleterious to
desultory|(adj) rời rạc, không mục đích|After a desultory search, they gave up.|aimless; a desultory conversation
dogmatic|(adj) giáo điều|He was dogmatic about grammar.|rigid; dogmatic in
esoteric|(adj) chỉ ít người hiểu|The club debates esoteric points of chess.|specialized; esoteric knowledge
exculpate|(v) giải tội|The letter exculpated the clerk.|clear; exculpate from
expedient|(adj) tiện lợi trước mắt|It was expedient to blame the weather.|convenient; politically expedient
fastidious|(adj) kỹ tính|He was fastidious about his tools.|fussy; fastidious about
fortuitous|(adj) tình cờ (may mắn)|A fortuitous storm hid the ship.|accidental; a fortuitous meeting
gratuitous|(adj) không cần thiết, vô cớ|The insult was gratuitous.|unnecessary; gratuitous violence
hegemony|(n) sự bá quyền|The city's hegemony lasted a century.|dominance; cultural hegemony
iconoclast|(n) người phá bỏ lề lối|The iconoclast painted on doors.|rebel; an artistic iconoclast
#Từ khó mức 1600 (2)|Harder words, set 2
incontrovertible|(adj) không thể chối cãi|The photograph was incontrovertible.|undeniable; incontrovertible proof
ineffable|(adj) không tả nổi bằng lời|The view filled him with ineffable joy.|inexpressible; an ineffable quality
inexorable|(adj) không lay chuyển được|The inexorable tide filled the trench.|unstoppable; inexorable progress
insidious|(adj) âm thầm gây hại|Rust is slow and insidious.|sneaky; an insidious disease
intractable|(adj) nan giải, khó trị|The dispute proved intractable.|stubborn; an intractable problem
inveterate|(adj) thâm căn, thành tật|She is an inveterate reader of labels.|habitual; an inveterate liar
myopic|(adj) thiển cận|It was a myopic decision to sell the land.|shortsighted; a myopic view
obfuscate|(v) làm rối, làm mờ nghĩa|Long words obfuscate a simple point.|confuse; obfuscate the issue
obviate|(v) làm cho không còn cần thiết|The new valve obviates the need for a pump.|remove; obviate the need for
palliate|(v) làm giảm nhẹ (không chữa gốc)|The loan palliated the crisis but did not end it.|ease; palliate symptoms
paragon|(n) hình mẫu|He was held up as a paragon of patience.|model; a paragon of virtue
parsimonious|(adj) hà tiện; tối giản|Scientists prefer the most parsimonious explanation.|frugal; a parsimonious theory
partisan|(adj) thiên về một phe|The paper was openly partisan.|biased; partisan politics
pedantic|(adj) câu nệ tiểu tiết|His pedantic notes outnumber the poems.|fussy; pedantic about
prescient|(adj) nhìn xa thấy trước|Her warning now seems prescient.|farsighted; a prescient remark
propitious|(adj) thuận lợi|They waited for a propitious wind.|favorable; a propitious time
quixotic|(adj) viển vông mà cao thượng|It was a quixotic plan to save every tree.|idealistic; a quixotic quest
recalcitrant|(adj) ngang bướng|A recalcitrant goat blocked the road.|disobedient; a recalcitrant child
recondite|(adj) uyên áo, ít người biết|The book cites recondite sources.|obscure; recondite knowledge
sanguine|(adj) lạc quan|Investors were sanguine about the harvest.|optimistic; sanguine about
specious|(adj) nghe hay nhưng sai|The argument is neat but specious.|misleading; specious reasoning
supersede|(v) thay thế hẳn|The second edition supersedes the first.|replace; superseded by
trenchant|(adj) sắc bén|Her trenchant essay ended the debate.|incisive; trenchant criticism
vacillate|(v) lưỡng lự|He vacillated between the two offers.|waver; vacillate between
vestige|(n) dấu tích còn lại|The tail is a vestige of an earlier form.|trace; the last vestiges of`.split('\n').forEach(l => { if (l[0] === '#') { const [t, en] = l.slice(1).split('|'); UNITS.push({ n: UNITS.length + 1, t, en }); } else { const [w, m, x, s] = l.split('|'); VOCAB.push({ w, m, x, s, u: UNITS.length }); } });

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
/* Where to go after a result, in one place for the result page, "Hôm nay" and the student's dashboard. R = { kind, ok, n, total }.
   The diagnostic is 22 Medium questions: it tells "not ready" from "ready", but not 1400 from 1500. */
const CLASS = 'Học cùng lớp thì có thầy cô dạy, giao bài, chấm và theo sát từng tuần.';
const advise = R => {
  const N = { to: 'n', href: '#nen-tang', b: 'Mở chặng nền tảng' }, A = { to: 'a', href: '#khoa-1450', b: 'Xem khóa Basic 1450' };
  if (R.total) return R.total < 1000 ? { ...N, t: 'Nên học chặng nền tảng trước', d: 'Điểm ước lượng của bạn dưới 1000. Bốn tuần tự học miễn phí sẽ giúp phần ngữ pháp, từ vựng và tiếng Anh Toán chắc hơn trước khi vào khóa.' }
    : R.total < 1450 ? { ...A, t: 'Điểm này hợp với khóa Basic 1450', d: `Khóa đi hết 30 kỹ năng trong 12 tuần. ${CLASS}` }
    : { to: 'x', t: 'Bạn đã sẵn sàng cho khóa Intensive 1600', d: `Từ mức này, điểm tăng nhờ không mất câu nào ở nhóm khó và cực khó. ${CLASS}`, href: '#khoa-1600', b: 'Xem khóa Intensive 1600' };
  const x = R.ok / R.n;
  return x < .5 ? { ...N, t: 'Bắt đầu từ chặng nền tảng', d: 'Bạn đúng chưa tới một nửa số câu mức vừa. Bốn tuần tự học miễn phí sẽ giúp phần ngữ pháp, từ vựng và tiếng Anh Toán chắc trước khi vào khóa.' }
    : x < .9 ? { ...A, t: 'Bạn hợp với khóa Basic 1450', d: 'Bạn đã có nền. Khóa này đi hết 30 kỹ năng trong 12 tuần. Các kỹ năng làm sai là chỗ cần chú ý nhất.' }
    : { to: 'mock', t: 'Làm một mock test để chọn khóa', d: 'Bạn làm rất tốt các câu mức vừa. Bài này chưa đủ khó để biết bạn đã tới 1450 chưa. Mock test từ 1450 trở lên thì vào Intensive 1600, dưới mức đó thì học Basic 1450.', href: '#thi-thu', b: 'Mở phòng thi thử' };
};
const api = { advise, SKILLS, LESSONS, TIPS, COURSE, COURSE10, COURSE15, VOCAB, UNITS, OFFICIAL, DATES, CAUSES, SOURCES };
if (typeof module !== 'undefined') module.exports = api; else root.Content = api;
})(typeof window !== 'undefined' ? window : globalThis);
