# Algebra at the limit
% part: Part 3: Math, câu cực khó
% desc: Tham số, số nghiệm, hàm lồng nhau và bài toán lời văn nhiều điều kiện
> en Parameters are just numbers you have not met yet. Treat them as numbers. || Tham số chỉ là con số mình chưa biết. Hãy đối xử với nó như một con số.
## Số nghiệm, viết gọn
| Điều kiện | Một ẩn $ax + b = cx + d$ | Hệ hai đường thẳng |
| một nghiệm | $a \ne c$ | hệ số góc khác nhau |
| vô nghiệm | $a = c$, $b \ne d$ | song song, khác tung độ gốc |
| vô số | $a = c$, $b = d$ | trùng nhau |
> warn Với "no solution", tìm được tham số rồi vẫn phải kiểm tra hằng số **khác** nhau. Đề có câu mà giá trị đó lại cho vô số nghiệm, và đáp án là không tồn tại.
## Hàm viết lạ
$f(f(x))$, $f(2x) - 2f(x)$, $h(x + 2) - h(x)$: viết $f(x) = mx + b$ rồi thay vào. Luôn ra một phương trình theo $m$ và $b$.
## Lời văn nhiều điều kiện
Gạch từng điều kiện và đánh dấu khi đã dùng. *Consecutive even integers*, *at most*, *greatest possible value of the largest*: ba điều kiện, ba dấu.
%deep
## Bốn kiểu câu khóa điểm 800
:::type Kiểu 1: vô nghiệm và cái bẫy hằng số
" In the equation $k(2x - 3) = 8x - 3k + 1$, $k$ is a constant. For what value of $k$ does the equation have no solution?
1. $2kx - 3k = 8x - 3k + 1$.
2. $-3k$ có ở cả hai vế nên mất: $2kx = 8x + 1$.
3. Vô nghiệm khi $2k = 8$, tức $k = 4$, vì khi đó $0 = 1$.
**Đáp án: 4.** Nếu số 1 không có mặt, $k = 4$ lại cho **vô số** nghiệm. Luôn kiểm tra hằng số.
:::
:::type Kiểu 2: hàm lồng nhau
" The linear function $f$ has positive slope, and $f(f(x)) = 9x + 8$ for all $x$. What is $f(5)$?
1. $f(x) = mx + b$: $f(f(x)) = m^2 x + mb + b$.
2. $m^2 = 9$, $m > 0$ nên $m = 3$. $4b = 8$, $b = 2$.
3. $f(5) = 17$.
**Đáp án: 17.**
:::
:::type Kiểu 3: hai điều kiện nguyên
" A shop sells pens for ¤3 and notebooks for ¤7. A customer spends exactly ¤80 and buys at least one of each. What is the greatest possible number of items bought?
1. $3p + 7n = 80$. Muốn nhiều món thì mua nhiều bút, ít vở.
2. $n = 1$: $73 \div 3$ không nguyên. $n = 2$: $66 \div 3 = 22$.
3. Tổng: $22 + 2 = 24$.
**Đáp án: 24.** *Ép* biến đắt xuống mức nhỏ nhất **được phép**.
:::
:::type Kiểu 4: diện tích tạo bởi đường thẳng
" The line $y = mx + 12$, where $m < 0$, forms a triangle with the $x$- and $y$-axes. The area of the triangle is 48. What is $m$?
1. Cạnh trên trục $y$: 12. $\frac{1}{2} \cdot 12 \cdot b = 48$, nên $b = 8$.
2. Đường qua $(0, 12)$ và $(8, 0)$: $m = -\frac{12}{8} = -\frac{3}{2}$.
**Đáp án: −3/2.**
:::
%end
@ex r.mx.1
@ex r.mx.3
%deep
:::sum One-page recap
- Tham số là số chưa biết: cứ biến đổi như số.
- $f$ bậc nhất: viết $mx + b$ rồi so hệ số.
- Nghiệm nguyên: thử từ đầu mút, có trật tự.
:::
%end
@qs Practice, chapter 13: r.mx.2 r.mx.5 r.mx.6 m.le1x1.21 m.le1x2.22.s m.le1x3.23.s m.le1x4.24 m.xw.25.s m.le2x1.26 m.le2x2.27 m.le2x3.28 m.lfx1.21 m.lfx2.22.s m.lfx3.23 m.syx1.24 m.syx2.25 m.syx3.26.s m.xl.27 m.inx1.21 m.inx2.22.s m.inx3.23.s
