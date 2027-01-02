# Probability
% part: Phần 4: Data Analysis
% desc: Xác suất từ bảng: chọn đúng mẫu số là xong
> en Find the group you are choosing from. That group is the denominator. || Tìm nhóm mà bạn đang chọn từ đó. Nhóm ấy là mẫu số.
Xác suất = số trường hợp cần ÷ số trường hợp trong nhóm được chọn.
| | Grade 11 | Grade 12 | Total |
| Bus | 30 | 20 | 50 |
| Bicycle | 18 | 12 | 30 |
| Total | 48 | 32 | 80 |
| Câu hỏi | Mẫu số | Kết quả |
| If **a student** is selected, probability of riding a bus | 80 | $\frac{50}{80}$ |
| If **a student in grade 12** is selected, probability of riding a bus | 32 | $\frac{20}{32}$ |
| Probability of grade 12, **given that** the student rides a bus | 50 | $\frac{20}{50}$ |
> think Khoanh cụm danh từ sau *If a ...* hoặc sau *given that*. Đó là mẫu số. Rồi tìm trong nhóm ấy bao nhiêu người thỏa điều kiện.
## Khi bảng không cho số mà cho phần trăm
Tự đặt tổng là 100 hoặc 1000, điền bảng, rồi đọc.
## Phần bù
P(không A) $= 1 -$ P(A). Có $\frac{7}{20}$ là green thì $\frac{13}{20}$ là không green.
> vn Học sinh Việt quen xác suất với tổ hợp $C_n^k$. DSAT không hỏi tổ hợp. Thấy mình đang viết tổ hợp là đã đi lạc.
%deep
## Bốn dạng câu trong đề
:::type Dạng 1: Chọn từ toàn bộ
**Dấu hiệu**: *one of the ... is selected at random*, không kèm điều kiện.
" A box holds 14 red, 10 blue, and 16 green tiles. If one tile is selected at random, what is the probability that it is not green?
1. Tổng 40. Không green: 24.
2. $\frac{24}{40} = \frac{3}{5}$.
**Đáp án: 3/5.**
:::
:::type Dạng 2: Có điều kiện
**Dấu hiệu**: *given that*, *if a ... who ... is selected*.
| | Passed | Failed | Total |
| Morning | 45 | 15 | 60 |
| Evening | 27 | 13 | 40 |
| Total | 72 | 28 | 100 |
" If one of the students who passed is selected at random, what is the probability that the student was in the evening group?
1. Nhóm được chọn: những người **passed**, 72 người.
2. Trong đó evening: 27.
3. $\frac{27}{72} = \frac{3}{8}$.
**Đáp án: 3/8.** Bẫy: $\frac{27}{40}$ trả lời câu ngược lại, và $\frac{27}{100}$ dùng cả bảng.
:::
:::type Dạng 3: Tìm số chưa biết từ xác suất
**Dấu hiệu**: xác suất đã cho, thiếu một ô.
" A bag has 18 white marbles and some black marbles. The probability of selecting a white marble at random is $\frac{3}{7}$. How many black marbles are there?
1. $\frac{18}{T} = \frac{3}{7}$, nên $T = 42$.
2. $42 - 18 = 24$.
**Đáp án: 24.** Bẫy: 42, là tổng.
:::
:::type Dạng 4: Xác suất bằng diện tích
**Dấu hiệu**: một điểm được chọn ngẫu nhiên trong hình.
" A square garden with side length 10 meters contains a circular pond with radius 3 meters. A point in the garden is selected at random. What is the probability that it is in the pond?
1. $\frac{9\pi}{100}$.
**Đáp án: $\frac{9\pi}{100}$**, khoảng $0.283$.
:::
%end
@drill Dùng bảng ở trên
- Chọn một học sinh lớp 11. Xác suất đi xe đạp? => $\frac{18}{48} = \frac{3}{8}$ || Mẫu số là 48 học sinh lớp 11.
- Chọn một người đi xe đạp. Xác suất học lớp 11? => $\frac{18}{30} = \frac{3}{5}$ || Mẫu số là 30 người đi xe đạp. Cùng tử 18 với câu trên, khác mẫu.
- Chọn một học sinh. Xác suất vừa lớp 12 vừa đi xe đạp? => $\frac{12}{80} = \frac{3}{20}$ || *A student* là chọn từ cả 80 người.
- Chọn một học sinh. Xác suất lớp 12 **hoặc** đi xe đạp? => $\frac{50}{80} = \frac{5}{8}$ || $32 + 30 - 12$: người lớp 12 đi xe đạp bị đếm hai lần.
@ex r.ma.25
@ex r.ma.26
%deep
:::sum Nhớ sau chương này
- Mẫu số là **nhóm đang được chọn**.
- *Given that* thu hẹp nhóm về một hàng hoặc một cột.
- *Not A*: lấy 1 trừ đi.
:::
%end
@qs Bài luyện chương 16: m.pra.11 m.prb.12 m.prc.13.s m.pra.14 m.prb.15 m.xp.16.s
%deep
## Vượt đề thật
Nhóm này **cố ý khó hơn** câu khó của đề thật, theo đúng dạng câu của đề. Quen với mức này thì vào phòng thi bạn còn dư sức. Mỗi câu cho mình tối đa 4 phút. Hết giờ thì đọc **dòng đầu** của lời giải rồi tự làm tiếp.
@qs Vượt đề thật: r.u2.17 r.u2.18 r.u2.19 r.u2.20
%end
