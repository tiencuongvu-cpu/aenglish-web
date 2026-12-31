# Advanced Math at the limit
% part: Part 3: Math, câu cực khó
% desc: Parabol, tham số trong delta, hàm mũ và đa thức
> en Before you expand anything, look for a factor, a vertex, or a common base. || Trước khi khai triển, hãy tìm nhân tử chung, đỉnh, hoặc cơ số chung.
## Bản đồ phản xạ
| Đề nói | Viết ngay |
| exactly one solution, tangent, touches | $b^2 - 4ac = 0$ |
| no real solution | $b^2 - 4ac < 0$ |
| minimum value is $k$ at $x = h$ | $a(x - h)^2 + k$ |
| $f(p) = f(q)$ | trục $x = \frac{p + q}{2}$ |
| sum, product of solutions | $-\frac{b}{a}$, $\frac{c}{a}$ |
| $x - c$ is a factor | $p(c) = 0$ |
| $x + y$ và $xy$ | $x^2 + y^2 = (x + y)^2 - 2xy$ |
| $x + \frac{1}{x}$ | bình phương hai vế |
| $27^x$, $9^y$ | đưa về cơ số 3 |
| solutions of the form $h + \sqrt{k}$ | hoàn thành bình phương |
> think Đừng chia hai vế cho biểu thức có $x$. Chuyển vế, đặt nhân tử chung. Chia mất một nghiệm là một trong những lỗi đắt nhất ở câu cuối module.
## Biến đổi hàm số, tách làm ba
$g(x) = -2f(x + 1) + 5$:
1. Trong ngoặc: sang **trái** 1, không đổi giá trị $y$.
2. Nhân $-2$: giãn gấp 2 và **lật**, min thành max.
3. Cộng 5: lên 5.
## Hàm mũ và đơn vị thời gian
Mọi câu quy về một việc: trong khoảng thời gian được hỏi, số mũ tăng bao nhiêu? Lũy thừa cơ số với số đó, rồi đổi ra phần trăm.
%deep
## Năm kiểu câu khóa điểm 800
:::type Kiểu 1: tiếp xúc, có tham số ở hai chỗ
" The line $y = 2x + c$ is tangent to the parabola $y = x^2 - 6x + 20$. What is $c$?
1. $x^2 - 6x + 20 = 2x + c$, nên $x^2 - 8x + (20 - c) = 0$.
2. $64 - 4(20 - c) = 0$, nên $c = 4$.
**Đáp án: 4.** Kiểm tra: $x^2 - 8x + 16 = (x - 4)^2$.
:::
:::type Kiểu 2: tổng nghiệm có tham số
" The equation $x^2 - 2ax + a^2 - 9 = 0$, where $a$ is a constant, has solutions $p$ and $q$ with $p < q$. What is $q - p$?
1. $(x - a)^2 = 9$, nên $x = a \pm 3$.
2. $q - p = 6$.
**Đáp án: 6.** Tham số **phải** biến mất, vì đáp án là một số.
:::
:::type Kiểu 3: viết lại số mũ theo đơn vị khác
" The function $P(t) = 800(1.06)^{4t}$ models a population $t$ years after 2010. The function can be written as $P(t) = 800\left(1 + \frac{r}{100}\right)^{t}$. Which is closest to $r$?
1. Mỗi năm nhân $1.06^4$.
2. $1.06^4 = 1.2625$ (làm tròn), nên $r$ khoảng 26.2.
**Đáp án: 26.2.** Bẫy: $6 \cdot 4 = 24$, cộng phần trăm.
:::
:::type Kiểu 4: đa thức và phần dư
" When the polynomial $p(x) = 2x^3 + ax^2 - 5x + 4$ is divided by $x - 2$, the remainder is 22. What is $a$?
1. Phần dư là $p(2)$: $16 + 4a - 10 + 4 = 22$.
2. $4a = 12$, $a = 3$.
**Đáp án: 3.**
:::
:::type Kiểu 5: đếm nghiệm bằng đồ thị
" How many real solutions does the equation $|x^2 - 6x + 5| = 4$ have?
1. Tách hai: $x^2 - 6x + 5 = 4$ và $x^2 - 6x + 5 = -4$.
2. Cái đầu: $x^2 - 6x + 1 = 0$, $D = 32 > 0$: hai nghiệm.
3. Cái sau: $x^2 - 6x + 9 = 0$: một nghiệm, $x = 3$.
**Đáp án: 3.** Desmos: gõ hai đường, đếm giao điểm. Nhìn kỹ chỗ **chạm**.
:::
%end
@ex r.mx.10
@ex r.mx.16
%deep
:::sum One-page recap
- *Tangent, exactly one*: $b^2 - 4ac = 0$.
- Tham số trong đề, số trong đáp án: tham số tự triệt tiêu.
- Phần dư khi chia cho $x - c$ là $p(c)$.
:::
%end
@qs Practice, chapter 14: r.mx.7 r.mx.8 r.mx.9 r.mx.11 r.mx.13 r.mx.14 r.mx.15 r.mx.17 m.eqx1.21.s m.eqx2.22.s m.eqx3.23.s m.eqx4.24 m.xi.25.s m.xj.26 m.nex1.21.s m.nex2.22.s m.nex3.23.s m.xa.24.s m.xb.25.s m.xf.26 m.nfx1.21 m.nfx2.22 m.nfx3.23.s m.xg.24 m.xd.25.s m.xr.26 m.xv.27.s
