# Equivalent expressions
% part: Phần 3: Advanced Math
% desc: Khai triển, phân tích thành nhân tử, lũy thừa, phân thức
> en Two expressions are equivalent when they give the same value for every x. Test one value and you can eliminate. || Hai biểu thức tương đương khi cho cùng giá trị với mọi x. Thử một giá trị là loại được đáp án.
## Hằng đẳng thức phải thuộc
| Tên trong tiếng Anh | Công thức |
| difference of squares | $a^2 - b^2 = (a - b)(a + b)$ |
| square of a sum | $(a + b)^2 = a^2 + 2ab + b^2$ |
| square of a difference | $(a - b)^2 = a^2 - 2ab + b^2$ |
> warn $(x + 3)^2$ không bằng $x^2 + 9$. Thiếu $6x$. Đáp án sai này có mặt trong gần như mọi câu khai triển.
## Phân tích $ax^2 + bx + c$
1. Rút nhân tử chung trước.
2. Với $a = 1$: tìm hai số có **tích** $c$ và **tổng** $b$.
3. Với $a \ne 1$: tìm hai số có tích $ac$, tổng $b$, rồi tách số hạng giữa.
## Lũy thừa
| Quy tắc | Ví dụ |
| $x^a \cdot x^b = x^{a+b}$ | $x^3 \cdot x^4 = x^7$ |
| $\frac{x^a}{x^b} = x^{a-b}$ | $\frac{x^9}{x^4} = x^5$ |
| $(x^a)^b = x^{ab}$ | $(x^3)^4 = x^{12}$ |
| $x^{-a} = \frac{1}{x^a}$ | $2^{-3} = \frac{1}{8}$ |
| $x^{\frac{a}{b}} = \sqrt[b]{x^a}$ | $x^{\frac{2}{3}} = \sqrt[3]{x^2}$ |
| $x^0 = 1$ với $x \ne 0$ | $5^0 = 1$ |
## Phân thức
Chỉ được rút gọn **nhân tử**, không rút gọn số hạng. $\frac{x + 6}{x}$ không bằng 6. Muốn cộng thì quy đồng.
## Hai cách kiểm tra 15 giây
- **Thay số**: chọn $x = 2$, tính đề và tính bốn đáp án.
- **Vẽ**: hai đồ thị trùng khít là tương đương.
> think Câu cho đẳng thức "true for all x" với vài hằng số: khai triển rồi **so hệ số** từng lũy thừa. Hệ số $x^2$ hai bên bằng nhau, hệ số $x$ hai bên bằng nhau, hằng số hai bên bằng nhau.
%deep
## Sáu dạng câu trong đề
:::type Dạng 1: Khai triển và thu gọn
**Dấu hiệu**: *which expression is equivalent to ...*
" Which expression is equivalent to $(3x - 2)(x + 5) - 4x$?
1. $3x^2 + 15x - 2x - 10 - 4x$.
2. $3x^2 + 9x - 10$.
**Đáp án: $3x^2 + 9x - 10$.** Kiểm tra bằng $x = 1$: đề cho $1 \cdot 6 - 4 = 2$; đáp án cho $3 + 9 - 10 = 2$.
:::
:::type Dạng 2: So hệ số
**Dấu hiệu**: *for all values of x*, có hằng số.
" The equation $(ax + 3)(2x - 5) = 8x^2 + bx - 15$ is true for all values of $x$, where $a$ and $b$ are constants. What is $b$?
1. Hệ số $x^2$: $2a = 8$, nên $a = 4$.
2. Hệ số $x$: $-5a + 6 = -20 + 6 = -14$.
**Đáp án: −14.**
:::
:::type Dạng 3: Lũy thừa phân số
**Dấu hiệu**: căn và số mũ trộn nhau.
" For $x > 0$, which expression is equivalent to $\sqrt[3]{x^2} \cdot x^{\frac{1}{2}}$?
1. $\sqrt[3]{x^2} = x^{\frac{2}{3}}$.
2. Nhân thì **cộng** mũ: $\frac{2}{3} + \frac{1}{2} = \frac{7}{6}$.
**Đáp án: $x^{\frac{7}{6}}$.** Bẫy: $x^{\frac{1}{3}}$, do nhân hai số mũ.
:::
:::type Dạng 4: Cộng phân thức
**Dấu hiệu**: hai phân số có $x$ ở mẫu.
" Which expression is equivalent to $\frac{3}{x - 2} + \frac{2}{x + 1}$ for $x > 2$?
1. Mẫu chung $(x - 2)(x + 1)$.
2. Tử: $3(x + 1) + 2(x - 2) = 5x - 1$.
**Đáp án: $\frac{5x - 1}{(x - 2)(x + 1)}$.** Bẫy: cộng tử với tử, mẫu với mẫu.
:::
:::type Dạng 5: Tìm nhân tử
**Dấu hiệu**: *which of the following is a factor of ...*
" Which of the following is a factor of $6x^2 - 7x - 20$?
1. Tích $ac = -120$, tổng $-7$: hai số $-15$ và $8$.
2. $6x^2 - 15x + 8x - 20 = 3x(2x - 5) + 4(2x - 5)$.
3. $= (3x + 4)(2x - 5)$.
**Đáp án: $2x - 5$ hoặc $3x + 4$**, tùy cái nào có trong bốn lựa chọn.
:::
:::type Dạng 6: Cho giá trị, không cần tìm x
**Dấu hiệu**: cho $x - y$ và $x + y$, hỏi $x^2 - y^2$.
" If $x + y = 12$ and $x^2 - y^2 = 60$, what is the value of $x - y$?
1. $x^2 - y^2 = (x + y)(x - y)$.
2. $60 = 12(x - y)$, nên $x - y = 5$.
**Đáp án: 5.**
:::
:::desmos Kiểm tra tương đương trong 10 giây
1. Gõ biểu thức gốc.
2. Gõ từng đáp án. Đường nào **đè khít** đường gốc là đúng.
3. Có hằng số $a$, $b$: thay số vào trước, ví dụ $a = 3$.
:::
%end
@drill Viết gọn
- $(2x - 3)^2$ => $4x^2 - 12x + 9$ || Số hạng giữa: $2 \cdot 2x \cdot 3 = 12x$.
- $x^2 - 49$ => $(x - 7)(x + 7)$ || Hiệu hai bình phương: $49 = 7^2$.
- $\frac{x^2 + 5x}{x}$ với $x \ne 0$ => $x + 5$ || Rút nhân tử: $x(x + 5)$, rồi mới giản ước $x$.
- $(3x^2)^3$ => $27x^6$ || Số 3 cũng được lũy thừa.
- $\sqrt{x^5}$ với $x > 0$ => $x^{\frac{5}{2}}$ || Căn bậc hai là mũ $\frac{1}{2}$: $5 \cdot \frac{1}{2}$.
- $8^{\frac{2}{3}}$ => 4 || Căn bậc ba của 8 là 2, rồi $2^2$.
@ex r.ma.11
@ex r.ma.12
%deep
:::sum Nhớ sau chương này
- Nhân cùng cơ số: cộng mũ. Lũy thừa của lũy thừa: nhân mũ.
- *True for all x*: so từng hệ số.
- $a^2 - b^2$ xuất hiện dưới nhiều lớp áo. Tìm nó trước.
:::
%end
@qs Bài luyện chương 9: m.eqa.11 m.eqb.12 m.eqc.13 m.eqe.14.s m.eqd.15 m.eqf.16
%deep
## Vượt đề thật
Nhóm này **cố ý khó hơn** câu khó của đề thật, theo đúng dạng câu của đề. Quen với mức này thì vào phòng thi bạn còn dư sức. Mỗi câu cho mình tối đa 4 phút. Hết giờ thì đọc **dòng đầu** của lời giải rồi tự làm tiếp.
@qs Vượt đề thật: r.u1.21 r.u1.22 r.u1.23 r.u1.24
%end
