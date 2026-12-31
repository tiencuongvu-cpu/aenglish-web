# Linear inequalities
% part: Phần 2: Algebra
% desc: Bất phương trình, làm tròn đúng chiều, và vùng nghiệm
> en Flip the sign only when you multiply or divide by a negative number.
## Một quy tắc phải nhớ
Nhân hoặc chia hai vế cho số **âm** thì đổi chiều. Cộng, trừ thì không đổi.
$20 - 7x \le 27$ thành $-7x \le 7$, rồi $x \ge -1$.
## Làm tròn trong bài thực tế
| Đề nói | Tính ra 13,7 | Trả lời |
| maximum number of sessions | $n \le 13{,}7$ | 13 |
| minimum number of boxes | $n \ge 13{,}7$ | 14 |
> think Đừng nhớ quy tắc làm tròn. Hãy thử lại: 14 buổi thì có vượt tiền không? 13 hộp thì có đủ không?
## Vùng nghiệm trên mặt phẳng
- $y > mx + b$: phía **trên** đường, nét đứt.
- $y \le mx + b$: phía **dưới** đường, nét liền.
- Hệ hai bất phương trình: phần **chung**. Một điểm là nghiệm khi thỏa **cả hai**.
Cách nhanh nhất cho câu "which point is a solution" là thay từng điểm. Sai một bất phương trình là loại.
## Tìm giá trị lớn nhất, nhỏ nhất
Điểm xa nhất của vùng chung thường là giao điểm của hai đường. Tìm giao điểm, rồi kiểm tra dấu có chứa bằng ($\le$, $\ge$) hay không.
> vn Từ *at least* dịch sát là "ít nhất", dễ làm bạn nghĩ tới dấu nhỏ hơn. "Ít nhất 5" là 5 trở **lên**: $\ge 5$.
%deep
## Bốn dạng câu trong đề
:::type Dạng 1: Ngân sách, giới hạn
**Dấu hiệu**: *at most, no more than, a budget of*.
" A club has ¤500 to spend. It must pay ¤135 for a room and ¤11.50 for each guest. What is the greatest number of guests the club can afford?
1. $135 + 11.50g \le 500$.
2. $g \le 31.7...$, nên lấy **31**.
**Đáp án: 31.** Thử 32: $135 + 368 = 503$, vượt.
:::
:::type Dạng 2: Hệ bất phương trình từ lời văn
**Dấu hiệu**: hai điều kiện, bốn đáp án là bốn hệ.
" Ana makes bracelets in 20 minutes and necklaces in 45 minutes. She can work at most 6 hours and must make at least 10 items. Which system represents this, where $b$ is the number of bracelets and $n$ is the number of necklaces?
1. Thời gian phải cùng đơn vị: 6 giờ là 360 phút.
2. $20b + 45n \le 360$.
3. $b + n \ge 10$.
**Đáp án**: $20b + 45n \le 360$ và $b + n \ge 10$. Bẫy số một: để nguyên $\le 6$.
:::
:::type Dạng 3: Điểm có thuộc vùng nghiệm không
**Dấu hiệu**: *which ordered pair is a solution to the system*.
" Which point $(x, y)$ satisfies both $y > 2x - 1$ and $y \le -x + 5$? The choices are $(3, 5)$, $(1, 1)$, $(1, 4)$, and $(2, 4)$.
1. $(3, 5)$: $5 > 5$ sai.
2. $(1, 1)$: $1 > 1$ sai.
3. $(1, 4)$: $4 > 1$ đúng; $4 \le 4$ đúng.
4. $(2, 4)$: $4 > 3$ đúng; $4 \le 3$ sai.
**Đáp án: $(1, 4)$.** Dấu $>$ không nhận bằng, dấu $\le$ thì có.
:::
:::type Dạng 4: Giá trị lớn nhất có thể của một ẩn
**Dấu hiệu**: *what is the greatest possible value of y*.
" If $y \le 3x + 2$ and $y \le -2x + 27$, what is the greatest possible value of $y$?
1. Vùng nghiệm nằm dưới cả hai đường, một đường lên, một đường xuống. Đỉnh cao nhất là giao điểm.
2. $3x + 2 = -2x + 27$, nên $x = 5$, $y = 17$.
**Đáp án: 17.** Cả hai dấu đều có bằng nên lấy được 17.
:::
> desmos Gõ bất phương trình y như đề, dùng `<=` và `>=`. Máy tô màu. Vùng tô **hai lần** là nghiệm của hệ. Gõ thêm bốn điểm của đáp án là thấy ngay.
%end
@drill Viết và giải
- 4 less than x is at most 9. => $x - 4 \le 9$, nên $x \le 13$
- $-2x > 8$ => $x < -4$
- Taxi: ¤3 plus ¤2 per mile, at most ¤20. Số dặm nguyên lớn nhất? => 8 || $3 + 2n \le 20$, $n \le 8{,}5$.
- Mỗi xe chở 8 người, có 50 người. Ít nhất mấy xe? => 7 || $50 \div 8 = 6{,}25$, làm tròn lên.
@ex r.ma.9
@ex r.ma.10
%deep
:::sum Nhớ sau chương này
- Chỉ đổi chiều khi nhân, chia số âm.
- *at least* là $\ge$, *at most* là $\le$.
- Đổi đơn vị trước khi viết bất phương trình.
:::
%end
@qs Bài luyện chương 8: m.ina.11 m.ine.12 m.inb.13 m.inc.14.s m.ind.15 m.xt.16.s
