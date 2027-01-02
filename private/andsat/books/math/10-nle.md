# Nonlinear equations and systems
% part: Phần 3: Advanced Math
% desc: Phương trình bậc hai, căn, giá trị tuyệt đối, hệ có parabol
> en The discriminant counts the solutions. Zero means the graphs just touch. || Discriminant đếm số nghiệm. Bằng 0 nghĩa là hai đồ thị vừa chạm nhau.
## Bốn đường giải phương trình bậc hai
| Trông thế nào | Dùng |
| Dễ phân tích | $(x - p)(x - q) = 0$ |
| $(x - 3)^2 = 20$ | Căn hai vế, nhớ $\pm$ |
| Bất kỳ | $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$ |
| Không cần dạng chính xác | Desmos |
## Discriminant (delta)
<figure class="bf"><svg viewBox="0 0 368 156" class="fig" role="img" aria-label="Three parabolas that meet the x-axis twice, once, and never"><path d="M8 92.1H114" class="ax"/><text x="110" y="87.1" text-anchor="end" class="it">x</text><path d="M61 24V130" class="ax"/><text x="67" y="34" text-anchor="start" class="it">y</text><path d="M18.1 25.4L18.6 27.6L19.1 29.8L19.7 31.9L20.2 34.1L20.7 36.1L21.3 38.2L21.8 40.2L22.3 42.2L22.8 44.2L23.4 46.2L23.9 48.1L24.4 50L25 51.8L25.5 53.7L26 55.5L26.6 57.3L27.1 59L27.6 60.8L28.1 62.5L28.7 64.1L29.2 65.8L29.7 67.4L30.3 69L30.8 70.6L31.3 72.1L31.9 73.6L32.4 75.1L32.9 76.6L33.4 78L34 79.4L34.5 80.8L35 82.1L35.6 83.5L36.1 84.8L36.6 86L37.1 87.3L37.7 88.5L38.2 89.7L38.7 90.8L39.3 91.9L39.8 93.1L40.3 94.1L40.9 95.2L41.4 96.2L41.9 97.2L42.5 98.2L43 99.1L43.5 100L44 100.9L44.6 101.8L45.1 102.6L45.6 103.4L46.2 104.2L46.7 104.9L47.2 105.6L47.8 106.3L48.3 107L48.8 107.6L49.3 108.3L49.9 108.8L50.4 109.4L50.9 109.9L51.5 110.4L52 110.9L52.5 111.4L53.1 111.8L53.6 112.2L54.1 112.6L54.6 112.9L55.2 113.2L55.7 113.5L56.2 113.8L56.8 114L57.3 114.2L57.8 114.4L58.4 114.5L58.9 114.6L59.4 114.7L59.9 114.8L60.5 114.8L61 114.9L61.5 114.8L62.1 114.8L62.6 114.7L63.1 114.6L63.7 114.5L64.2 114.4L64.7 114.2L65.2 114L65.8 113.8L66.3 113.5L66.8 113.2L67.4 112.9L67.9 112.6L68.4 112.2L69 111.8L69.5 111.4L70 110.9L70.5 110.4L71.1 109.9L71.6 109.4L72.1 108.8L72.7 108.3L73.2 107.6L73.7 107L74.3 106.3L74.8 105.6L75.3 104.9L75.8 104.2L76.4 103.4L76.9 102.6L77.4 101.8L78 100.9L78.5 100L79 99.1L79.6 98.2L80.1 97.2L80.6 96.2L81.1 95.2L81.7 94.1L82.2 93.1L82.7 91.9L83.3 90.8L83.8 89.7L84.3 88.5L84.9 87.3L85.4 86L85.9 84.8L86.4 83.5L87 82.1L87.5 80.8L88 79.4L88.6 78L89.1 76.6L89.6 75.1L90.2 73.6L90.7 72.1L91.2 70.6L91.7 69L92.3 67.4L92.8 65.8L93.3 64.1L93.9 62.5L94.4 60.8L94.9 59L95.5 57.3L96 55.5L96.5 53.7L97 51.8L97.6 50L98.1 48.1L98.6 46.2L99.2 44.2L99.7 42.2L100.2 40.2L100.8 38.2L101.3 36.1L101.8 34.1L102.3 31.9L102.9 29.8L103.4 27.6L103.9 25.4" class="cv" style="stroke:#2643f5"/><circle cx="39.4" cy="92.1" r="4" style="fill:#c4244f"/><circle cx="82.6" cy="92.1" r="4" style="fill:#c4244f"/><text x="61" y="14" text-anchor="middle" style="font-weight:700">D > 0</text><text x="61" y="148" text-anchor="middle">2 nghiệm</text><path d="M130 92.1H236" class="ax"/><text x="232" y="87.1" text-anchor="end" class="it">x</text><path d="M183 24V130" class="ax"/><text x="189" y="34" text-anchor="start" class="it">y</text><path d="M145.9 25.4L146.4 27.3L147 29.1L147.5 31L148 32.8L148.6 34.6L149.1 36.3L149.6 38.1L150.1 39.8L150.7 41.4L151.2 43.1L151.7 44.7L152.3 46.3L152.8 47.9L153.3 49.4L153.9 50.9L154.4 52.4L154.9 53.9L155.4 55.3L156 56.7L156.5 58.1L157 59.4L157.6 60.7L158.1 62L158.6 63.3L159.2 64.5L159.7 65.8L160.2 66.9L160.7 68.1L161.3 69.2L161.8 70.3L162.3 71.4L162.9 72.5L163.4 73.5L163.9 74.5L164.5 75.4L165 76.4L165.5 77.3L166 78.2L166.6 79L167.1 79.9L167.6 80.7L168.2 81.5L168.7 82.2L169.2 82.9L169.8 83.6L170.3 84.3L170.8 84.9L171.3 85.5L171.9 86.1L172.4 86.7L172.9 87.2L173.5 87.7L174 88.2L174.5 88.7L175.1 89.1L175.6 89.5L176.1 89.8L176.6 90.2L177.2 90.5L177.7 90.8L178.2 91L178.8 91.3L179.3 91.5L179.8 91.7L180.4 91.8L180.9 91.9L181.4 92L181.9 92.1L182.5 92.1L183 92.1L183.5 92.1L184.1 92.1L184.6 92L185.1 91.9L185.7 91.8L186.2 91.7L186.7 91.5L187.2 91.3L187.8 91L188.3 90.8L188.8 90.5L189.4 90.2L189.9 89.8L190.4 89.5L191 89.1L191.5 88.7L192 88.2L192.5 87.7L193.1 87.2L193.6 86.7L194.1 86.1L194.7 85.5L195.2 84.9L195.7 84.3L196.3 83.6L196.8 82.9L197.3 82.2L197.8 81.5L198.4 80.7L198.9 79.9L199.4 79L200 78.2L200.5 77.3L201 76.4L201.6 75.4L202.1 74.5L202.6 73.5L203.1 72.5L203.7 71.4L204.2 70.3L204.7 69.2L205.3 68.1L205.8 66.9L206.3 65.8L206.9 64.5L207.4 63.3L207.9 62L208.4 60.7L209 59.4L209.5 58.1L210 56.7L210.6 55.3L211.1 53.9L211.6 52.4L212.2 50.9L212.7 49.4L213.2 47.9L213.7 46.3L214.3 44.7L214.8 43.1L215.3 41.4L215.9 39.8L216.4 38.1L216.9 36.3L217.5 34.6L218 32.8L218.5 31L219 29.1L219.6 27.3L220.1 25.4" class="cv" style="stroke:#2643f5"/><circle cx="183" cy="92.1" r="4" style="fill:#c4244f"/><text x="183" y="14" text-anchor="middle" style="font-weight:700">D = 0</text><text x="183" y="148" text-anchor="middle">1 nghiệm</text><path d="M252 92.1H358" class="ax"/><text x="354" y="87.1" text-anchor="end" class="it">x</text><path d="M305 24V130" class="ax"/><text x="311" y="34" text-anchor="start" class="it">y</text><path d="M273.2 24.9L273.7 26.5L274.3 28.1L274.8 29.7L275.3 31.2L275.9 32.7L276.4 34.2L276.9 35.7L277.4 37.1L278 38.5L278.5 39.9L279 41.2L279.6 42.6L280.1 43.9L280.6 45.1L281.2 46.4L281.7 47.6L282.2 48.8L282.7 49.9L283.3 51.1L283.8 52.2L284.3 53.2L284.9 54.3L285.4 55.3L285.9 56.3L286.5 57.3L287 58.2L287.5 59.1L288 60L288.6 60.9L289.1 61.7L289.6 62.5L290.2 63.3L290.7 64L291.2 64.8L291.8 65.5L292.3 66.1L292.8 66.8L293.3 67.4L293.9 68L294.4 68.5L294.9 69.1L295.5 69.6L296 70L296.5 70.5L297.1 70.9L297.6 71.3L298.1 71.7L298.6 72L299.2 72.3L299.7 72.6L300.2 72.9L300.8 73.1L301.3 73.3L301.8 73.5L302.4 73.6L302.9 73.8L303.4 73.8L303.9 73.9L304.5 74L305 74L305.5 74L306.1 73.9L306.6 73.8L307.1 73.8L307.7 73.6L308.2 73.5L308.7 73.3L309.2 73.1L309.8 72.9L310.3 72.6L310.8 72.3L311.4 72L311.9 71.7L312.4 71.3L313 70.9L313.5 70.5L314 70L314.5 69.6L315.1 69.1L315.6 68.5L316.1 68L316.7 67.4L317.2 66.8L317.7 66.1L318.3 65.5L318.8 64.8L319.3 64L319.8 63.3L320.4 62.5L320.9 61.7L321.4 60.9L322 60L322.5 59.1L323 58.2L323.6 57.3L324.1 56.3L324.6 55.3L325.1 54.3L325.7 53.2L326.2 52.2L326.7 51.1L327.3 49.9L327.8 48.8L328.3 47.6L328.9 46.4L329.4 45.1L329.9 43.9L330.4 42.6L331 41.2L331.5 39.9L332 38.5L332.6 37.1L333.1 35.7L333.6 34.2L334.2 32.7L334.7 31.2L335.2 29.7L335.7 28.1L336.3 26.5L336.8 24.9" class="cv" style="stroke:#2643f5"/><text x="305" y="14" text-anchor="middle" style="font-weight:700">D < 0</text><text x="305" y="148" text-anchor="middle">0 nghiệm</text></svg><figcaption>Discriminant đếm số lần parabol gặp trục x.</figcaption></figure>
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
- $x^2 + 6x + 9 = 0$ => Một || $(x + 3)^2 = 0$, hay $36 - 36 = 0$.
- $x^2 + 4 = 0$ => Không || $x^2 = -4$: không số thực nào có bình phương âm.
- $|x + 2| = -3$ => Không || Giá trị tuyệt đối không bao giờ âm.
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
%deep
## Vượt đề thật
Nhóm này **cố ý khó hơn** câu khó của đề thật, theo đúng dạng câu của đề. Quen với mức này thì vào phòng thi bạn còn dư sức. Mỗi câu cho mình tối đa 4 phút. Hết giờ thì đọc **dòng đầu** của lời giải rồi tự làm tiếp.
@qs Vượt đề thật: r.u1.25 r.u1.26 r.u1.27 r.u1.28
%end
