# Nonlinear equations and systems
% part: Phần 3: Advanced Math
% desc: Phương trình bậc hai, căn, giá trị tuyệt đối, hệ có parabol
> en The discriminant counts the solutions. Zero means the graphs just touch.
## Bốn đường giải phương trình bậc hai
| Trông thế nào | Dùng |
| Dễ phân tích | $(x - p)(x - q) = 0$ |
| $(x - 3)^2 = 20$ | Căn hai vế, nhớ $\pm$ |
| Bất kỳ | $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$ |
| Không cần dạng chính xác | Desmos |
## Discriminant (delta)
$D = b^2 - 4ac$
| D | Số nghiệm thực | Đồ thị |
| $D > 0$ | hai | cắt trục $x$ hai điểm |
| $D = 0$ | một | chạm trục $x$ |
| $D < 0$ | không | không chạm trục $x$ |
> think Thấy cụm **exactly one solution**, **intersects at exactly one point**, **is tangent to** thì viết ngay $b^2 - 4ac = 0$. Ba cách nói đó cùng một ý.
## Tổng và tích hai nghiệm
Tổng $= -\frac{b}{a}$, tích $= \frac{c}{a}$. Định lý Viète bạn đã học ở lớp 9, trong đề giúp bỏ qua cả bước giải.
## Phương trình có căn
Bình phương hai vế có thể sinh **nghiệm ngoại lai** (extraneous solution). Luôn thay ngược lại vào phương trình **gốc**.
$\sqrt{x + 1} = x - 1$ cho $x = 0$ hoặc $x = 3$. Thay $x = 0$: $1 = -1$, sai. Chỉ có $x = 3$.
## Giá trị tuyệt đối
$|x - 9| = 14$ tách thành $x - 9 = 14$ hoặc $x - 9 = -14$. Nếu vế phải âm thì không có nghiệm.
## Hệ gồm đường thẳng và parabol
Cho hai vế $y$ bằng nhau, chuyển hết về một vế, được phương trình bậc hai. Số nghiệm của nó là số giao điểm.
> vn Dạng này là thế mạnh của học sinh Việt, nên đừng để mất điểm vì đọc sót: *positive solution*, *sum of the solutions*, *x-coordinate* hay *y-coordinate*.
%deep
## Sáu dạng câu trong đề
:::type Dạng 1: Giải và chọn nghiệm đúng yêu cầu
**Dấu hiệu**: *positive solution, greater solution*.
" What is the positive solution to $2x^2 - 5x - 12 = 0$?
1. $ac = -24$, tổng $-5$: $-8$ và $3$.
2. $(2x + 3)(x - 4) = 0$, nên $x = -\frac{3}{2}$ hoặc $x = 4$.
**Đáp án: 4.**
:::
:::type Dạng 2: Một nghiệm, tìm hằng số
**Dấu hiệu**: *exactly one real solution*.
" The equation $x^2 + kx + 49 = 0$ has exactly one real solution, where $k$ is a positive constant. What is $k$?
1. $k^2 - 4(1)(49) = 0$, nên $k^2 = 196$.
2. $k > 0$, nên $k = 14$.
**Đáp án: 14.** Bẫy: 7, là một nửa của $k$.
:::
:::type Dạng 3: Không có nghiệm thực
**Dấu hiệu**: *no real solution*, hỏi số nguyên lớn nhất hoặc nhỏ nhất.
" The equation $3x^2 - 10x + c = 0$ has no real solution. What is the least integer value of $c$?
1. $100 - 12c < 0$, nên $c > 8.33...$
2. Số nguyên nhỏ nhất: 9.
**Đáp án: 9.** Thử 8: $100 - 96 = 4 > 0$, vẫn còn nghiệm.
:::
:::type Dạng 4: Đường thẳng cắt parabol
**Dấu hiệu**: *system of equations* có một phương trình bậc hai.
" The graphs of $y = x^2 - 3x + 7$ and $y = x + 4$ intersect at $(a, b)$ and $(c, d)$, where $a < c$. What is $d$?
1. $x^2 - 3x + 7 = x + 4$ thành $x^2 - 4x + 3 = 0$.
2. $x = 1$ hoặc $x = 3$. $c = 3$, $d = 7$.
**Đáp án: 7.** Đề hỏi $d$ là **tung độ** của điểm thứ hai.
:::
:::type Dạng 5: Phương trình có căn
**Dấu hiệu**: dấu căn, *what is the solution*.
" What is the solution to $\sqrt{2x + 11} = x - 2$?
1. Bình phương: $2x + 11 = x^2 - 4x + 4$.
2. $x^2 - 6x - 7 = 0$, nên $x = 7$ hoặc $x = -1$.
3. Thử lại: $x = 7$: $5 = 5$. $x = -1$: $3 = -3$, loại.
**Đáp án: 7.**
:::
:::type Dạng 6: Tổng hoặc tích các nghiệm
**Dấu hiệu**: *sum of the solutions*, *product of the solutions*.
" What is the sum of the solutions to $4x^2 - 26x + 15 = 0$?
1. Tổng $= -\frac{b}{a} = \frac{26}{4} = \frac{13}{2}$.
**Đáp án: 13/2.** Phương trình này nghiệm rất xấu, nên giải ra là mất thời gian vô ích.
:::
:::desmos Hai mẹo mạnh nhất
1. Gõ nguyên phương trình một ẩn, ví dụ `2x^2-5x-12=0`: máy vẽ các đường thẳng đứng tại nghiệm.
2. Có hằng số $k$: tạo slider và kéo tới khi parabol **chạm** trục.
:::
%end
@drill Có bao nhiêu nghiệm thực?
- $x^2 + 6x + 9 = 0$ => Một
- $x^2 + 4 = 0$ => Không
- $|x + 2| = -3$ => Không
- $\sqrt{x} = -5$ => Không || Căn bậc hai không âm.
- $x^2 = 5x$ => Hai: 0 và 5 || Chia cho $x$ sẽ làm mất nghiệm 0.
@ex r.ma.13
@ex r.ma.14
%deep
:::sum Nhớ sau chương này
- $D > 0$: hai. $D = 0$: một. $D < 0$: không.
- Bình phương hai vế thì phải thử lại.
- Tổng $-\frac{b}{a}$, tích $\frac{c}{a}$.
:::
%end
@qs Bài luyện chương 10: m.nea.11.s m.neg.12.s m.neb.13 m.ned.14.s m.nec.15.s m.nee.16 m.nef.17.s
