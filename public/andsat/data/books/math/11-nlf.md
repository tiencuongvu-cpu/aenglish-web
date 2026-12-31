# Nonlinear functions
% part: Phần 3: Advanced Math
% desc: Parabol ba dạng, hàm mũ, đa thức và đồ thị
> en Each form of a quadratic shows one thing at a glance: the zeros, the vertex, or the y-intercept.
## Parabol có ba bộ mặt
| Dạng | Công thức | Thấy ngay |
| standard | $ax^2 + bx + c$ | cắt trục $y$ tại $c$ |
| factored | $a(x - p)(x - q)$ | hai nghiệm $p$, $q$ |
| vertex | $a(x - h)^2 + k$ | đỉnh $(h, k)$ |
$a > 0$ mở lên, có minimum. $a < 0$ mở xuống, có maximum.
Hoành độ đỉnh: $h = -\frac{b}{2a}$, và cũng là **trung bình cộng hai nghiệm**. Rộng hơn: nếu $f(p) = f(q)$ thì đỉnh nằm tại $\frac{p + q}{2}$.
> think Câu "which form displays the minimum value as a constant" không cần tính. Tìm đáp án dạng **vertex**.
## Hàm mũ
$f(t) = a \cdot b^t$: $a$ là lượng ban đầu, $b$ là số nhân mỗi bước.
| Đề nói | b |
| increases by 4% each year | $1{,}04$ |
| decreases by 25% each day | $0{,}75$ |
| doubles every 8 hours | $2^{\frac{t}{8}}$ |
| triples every 5 years | $3^{\frac{t}{5}}$ |
> warn "Tăng 4%" là $1{,}04$, không phải $0{,}04$ hay $1{,}4$. Tăng 40% mới là $1{,}4$.
## Bậc nhất hay mũ?
- Cùng một **lượng** mỗi bước: bậc nhất.
- Cùng một **phần trăm** hoặc cùng **số lần** mỗi bước: mũ.
## Đa thức
- $p(4) = 0$ nghĩa là $x - 4$ là một nhân tử (factor), và đồ thị cắt trục $x$ tại 4.
- Phần dư khi chia $p(x)$ cho $x - c$ chính là $p(c)$.
## Đơn vị thời gian trong số mũ
$V(t) = 300(1{,}44)^{t}$ với $t$ là số lần 6 tháng. Muốn theo năm: một năm có hai lần 6 tháng nên nhân $1{,}44^2$. Muốn theo quý: nửa bước nên nhân $\sqrt{1{,}44} = 1{,}2$.
%deep
## Sáu dạng câu trong đề
:::type Dạng 1: Giá trị lớn nhất, nhỏ nhất
**Dấu hiệu**: *maximum height, minimum value*.
" The function $h(t) = -16t^2 + 96t + 5$ gives the height, in feet, of a ball $t$ seconds after it is thrown. What is the maximum height?
1. $t = -\frac{96}{2(-16)} = 3$.
2. $h(3) = -144 + 288 + 5 = 149$.
**Đáp án: 149.** Bẫy: 3, là **thời điểm** đạt cao nhất.
:::
:::type Dạng 2: Đỉnh từ hai điểm cùng độ cao
**Dấu hiệu**: hai giá trị $x$ cho cùng $f(x)$.
" The graph of the quadratic function $f$ passes through $(-3, 8)$ and $(11, 8)$. For what value of $x$ does $f$ reach its minimum?
1. Đỉnh nằm chính giữa: $\frac{-3 + 11}{2} = 4$.
**Đáp án: 4.**
:::
:::type Dạng 3: Viết hàm mũ
**Dấu hiệu**: *increases by p% every ...*
" A colony of 600 bees grows by 15% every 2 months. Which function gives the number of bees after $m$ months?
1. Số ban đầu 600, số nhân $1.15$.
2. Cứ 2 tháng nhân một lần, nên số lần là $\frac{m}{2}$.
**Đáp án: $N(m) = 600(1.15)^{\frac{m}{2}}$.** Bẫy: số mũ $2m$, tức là một tháng nhân hai lần.
:::
:::type Dạng 4: Ý nghĩa số trong hàm mũ
**Dấu hiệu**: *what is the best interpretation of 0.94*.
" The function $V(t) = 28{,}000(0.88)^t$ gives the value, in dollars, of a truck $t$ years after purchase. By what percent does the value decrease each year?
1. $1 - 0.88 = 0.12$.
**Đáp án: 12%.** Bẫy: 88%.
:::
:::type Dạng 5: Đa thức và nhân tử
**Dấu hiệu**: bảng giá trị của $p(x)$, hoặc $p(3) = 0$.
" The polynomial $p$ satisfies $p(-2) = 0$, $p(0) = 6$, and $p(5) = 0$. Which of the following must be a factor of $p(x)$?
1. $p(-2) = 0$ cho nhân tử $x + 2$.
2. $p(5) = 0$ cho nhân tử $x - 5$.
**Đáp án: $x + 2$ hoặc $x - 5$.** Bẫy: $x - 2$, quên đổi dấu, và $x - 6$, lẫn với $p(0)$.
:::
:::type Dạng 6: Tịnh tiến parabol
**Dấu hiệu**: $g(x) = f(x + 2) - 3$.
" The function $f(x) = (x - 6)^2 + 1$ is shifted left 4 units and up 5 units to form $g$. What is the vertex of the graph of $g$?
1. Đỉnh cũ $(6, 1)$.
2. Sang trái 4, lên 5: $(2, 6)$.
**Đáp án: $(2, 6)$.** Làm trên **đỉnh** thì không phải nghĩ về dấu trong ngoặc.
:::
> desmos Gõ hàm, bấm vào đường cong: đỉnh, nghiệm và giao điểm trục $y$ hiện thành chấm xám. Nhớ chỉnh khung nhìn khi số lớn: bấm hình cờ lê, đặt $y$ từ 0 tới 200.
%end
@drill Đọc nhanh
- Đỉnh của $y = 2(x + 3)^2 - 5$ => $(-3, -5)$
- Nghiệm của $f(x) = (x - 2)(x + 6)$; đỉnh tại $x$ bằng? => 2 và $-6$; đỉnh tại $x = -2$
- $f(x) = 500(0{,}9)^x$ giảm mấy phần trăm mỗi bước? => 10%
- Doubles every 3 hours, bắt đầu 50. Sau 9 giờ? => 400
- $f(1) = 7$ và $f(9) = 7$, $f$ bậc hai. Trục đối xứng? => $x = 5$
@ex r.ma.15
@ex r.ma.16
%deep
:::sum Nhớ sau chương này
- Đỉnh tại $-\frac{b}{2a}$, chính giữa hai nghiệm.
- Hàm mũ: số đầu × số nhân mũ **số lần nhân**.
- $p(c) = 0$ thì $x - c$ là nhân tử.
:::
%end
@qs Bài luyện chương 11: m.nfa.11 m.nff.12.s m.nfb.13.s m.nfc.14 m.nfd.15.s m.nfe.16.s m.nfg.17.s
