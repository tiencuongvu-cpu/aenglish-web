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
@drill Có bao nhiêu nghiệm thực?
- $x^2 + 6x + 9 = 0$ => Một
- $x^2 + 4 = 0$ => Không
- $|x + 2| = -3$ => Không
- $\sqrt{x} = -5$ => Không || Căn bậc hai không âm.
- $x^2 = 5x$ => Hai: 0 và 5 || Chia cho $x$ sẽ làm mất nghiệm 0.
@ex r.ma.13
@ex r.ma.14
@qs Bài luyện chương 10: m.nea.11.s m.neg.12.s m.neb.13 m.ned.14.s m.nec.15.s m.nee.16 m.nef.17.s
