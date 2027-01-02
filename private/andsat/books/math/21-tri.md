# Right triangles and trigonometry
% part: Phần 5: Geometry and Trigonometry
% desc: Pythagoras, hai tam giác đặc biệt, sin và cos của góc phụ nhau
> en Label the sides from the angle you are using: opposite, adjacent, hypotenuse. || Đặt tên cạnh theo góc đang dùng: đối, kề, huyền.
## Pythagoras và các bộ số nên nhớ
$a^2 + b^2 = c^2$. Bộ số: 3-4-5, 5-12-13, 8-15-17, 7-24-25 và các bội của chúng như 6-8-10.
## Hai tam giác đặc biệt
<figure class="bf"><svg viewBox="0 0 400 160" class="fig" role="img" aria-label="A 45-45-90 triangle and a 30-60-90 triangle with side ratios"><path d="M30 130H130V30Z" class="sh"/><path d="M118 130V118H130" class="ln"/><text x="80" y="148" text-anchor="middle">s</text><text x="138" y="84" text-anchor="start">s</text><text x="72" y="74" text-anchor="end" style="fill:#2643f5;font-weight:700">s√2</text><text x="58" y="126" text-anchor="middle">45°</text><path d="M200 130H364V35Z" class="sh"/><path d="M352 130V118H364" class="ln"/><text x="282" y="148" text-anchor="middle" style="fill:#2643f5;font-weight:700">x√3</text><text x="372" y="88" text-anchor="start">x</text><text x="274" y="74" text-anchor="end">2x</text><text x="240" y="126" text-anchor="middle">30°</text><text x="347" y="62" text-anchor="middle">60°</text></svg><figcaption>Trái: 45-45-90. Phải: 30-60-90, cạnh ngắn x đối diện góc 30°.</figcaption></figure>
| Góc | Cạnh |
| 45-45-90 | $x$, $x$, $x\sqrt{2}$ |
| 30-60-90 | $x$ (đối 30°), $x\sqrt{3}$ (đối 60°), $2x$ (huyền) |
Bảng công thức trong phần mềm có cả hai.
## SOH CAH TOA
<figure class="bf"><svg viewBox="0 0 400 190" class="fig" role="img" aria-label="A right triangle with the sides named from angle A"><path d="M40 160H250V30Z" class="sh"/><path d="M236 160V146H250" class="ln"/><text x="76" y="154" text-anchor="middle" style="fill:#c4244f;font-weight:700">A</text><text x="145" y="178" text-anchor="middle">adjacent: kề A</text><text x="258" y="100" text-anchor="start">opposite: đối A</text><text x="132" y="84" text-anchor="end">hypotenuse</text><text x="262" y="140" text-anchor="start" style="fill:#2643f5;font-weight:700">sin A = opp / hyp</text><text x="262" y="157" text-anchor="start" style="fill:#2643f5;font-weight:700">cos A = adj / hyp</text><text x="262" y="174" text-anchor="start" style="fill:#2643f5;font-weight:700">tan A = opp / adj</text></svg><figcaption>Đổi góc thì opposite và adjacent đổi chỗ. Hypotenuse không đổi.</figcaption></figure>
| Tỉ số | Bằng |
| $\sin$ | opposite ÷ hypotenuse (đối trên huyền) |
| $\cos$ | adjacent ÷ hypotenuse (kề trên huyền) |
| $\tan$ | opposite ÷ adjacent (đối trên kề) |
## Góc phụ nhau
$\sin x^\circ = \cos(90 - x)^\circ$. Trong tam giác vuông tại $C$: $\sin A = \cos B$. Đề hỏi ý này gần như mỗi kỳ.
> think Thấy "$\sin(\ldots) = \cos(\ldots)$" với hai góc nhọn thì cho **tổng hai góc bằng 90** rồi giải. Không cần tính sin.
> warn Tam giác đồng dạng có cùng sin, cos, tan. Phóng to gấp 5 lần thì cạnh đổi, tỉ số lượng giác **không** đổi.
%deep
## Năm dạng câu trong đề
:::type Dạng 1: Tỉ số lượng giác từ cạnh
**Dấu hiệu**: tam giác vuông, cho hai cạnh.
" In right triangle $JKL$, angle $K$ is a right angle, $JK = 20$, and $KL = 21$. What is $\sin J$?
1. Huyền: $\sqrt{400 + 441} = 29$.
2. Đối góc $J$ là $KL = 21$.
3. $\sin J = \frac{21}{29}$.
**Đáp án: 21/29.** Bẫy: $\frac{20}{29}$, là $\cos J$.
:::
:::type Dạng 2: Góc phụ nhau
**Dấu hiệu**: $\sin(\ldots) = \cos(\ldots)$.
" If $\sin(3x + 5)^\circ = \cos(2x + 15)^\circ$, where both angles are acute, what is $x$?
1. Tổng bằng 90: $5x + 20 = 90$.
2. $x = 14$.
**Đáp án: 14.**
:::
:::type Dạng 3: Tam giác 30-60-90
**Dấu hiệu**: góc 30° hoặc 60°, tam giác đều, đáp án có $\sqrt{3}$.
" An equilateral triangle has side length 12. What is its area?
1. Đường cao chia đôi đáy: cạnh 6, cao $6\sqrt{3}$.
2. $\frac{1}{2} \cdot 12 \cdot 6\sqrt{3} = 36\sqrt{3}$.
**Đáp án: $36\sqrt{3}$.**
:::
:::type Dạng 4: Đồng dạng và lượng giác
**Dấu hiệu**: *triangle ABC is similar to triangle DEF*, hỏi sin, cos, tan.
" Right triangles $ABC$ and $DEF$ are similar, where $A$ corresponds to $D$ and angles $C$ and $F$ are right angles. If $\tan A = \frac{8}{15}$, what is $\cos D$?
1. $D = A$, nên cùng tỉ số.
2. Cạnh 8, 15, huyền 17.
3. $\cos D = \frac{15}{17}$.
**Đáp án: 15/17.**
:::
:::type Dạng 5: Bài thực tế với góc
**Dấu hiệu**: thang, bóng cây, *angle of elevation*.
" A 20-foot ladder leans against a wall and makes a $60^\circ$ angle with the ground. How high up the wall does it reach?
1. Thang là cạnh huyền. Chiều cao đối diện góc 60°.
2. $20 \cdot \sin 60^\circ = 10\sqrt{3}$.
**Đáp án: $10\sqrt{3}$ feet**, khoảng 17.3.
:::
> desmos Máy tính Desmos trong phòng thi có hai chế độ. Trước khi gõ `sin(60)`, bấm cờ lê và chọn **Degrees**. Để Radians thì mọi kết quả đều sai.
%end
@drill Tính nhanh
- Hai cạnh góc vuông 9 và 12. Cạnh huyền? => 15 || Bộ 3-4-5 nhân 3.
- $\sin 20^\circ = \cos ?$ => 70° || Hai góc phụ nhau: $90 - 20$.
- $\tan A = \frac{5}{12}$, $A$ nhọn. $\cos A$? => $\frac{12}{13}$ || Đối 5, kề 12, huyền 13; cos là kề trên huyền.
- Tam giác 30-60-90 có cạnh huyền 10. Cạnh đối góc 60°? => $5\sqrt{3}$ || Cạnh ngắn bằng nửa huyền là 5, đối 60° là $5\sqrt{3}$.
- Đường chéo hình vuông cạnh 6? => $6\sqrt{2}$ || Hai cạnh và đường chéo tạo tam giác 45-45-90.
@ex r.ma.35
@ex r.ma.36
%deep
:::sum Nhớ sau chương này
- Đánh dấu đối, kề, huyền **từ góc đang xét**.
- $\sin = \cos$ thì tổng hai góc là 90°.
- Đồng dạng: tỉ số lượng giác không đổi.
:::
%end
@qs Bài luyện chương 21: m.tra.11.s m.trd.12 m.trb.13 m.trc.14 m.tra.15 m.xh.16.s
%deep
## Vượt đề thật
Nhóm này **cố ý khó hơn** câu khó của đề thật, theo đúng dạng câu của đề. Quen với mức này thì vào phòng thi bạn còn dư sức. Mỗi câu cho mình tối đa 4 phút. Hết giờ thì đọc **dòng đầu** của lời giải rồi tự làm tiếp.
@qs Vượt đề thật: r.u3.9 r.u3.10 r.u3.11 r.u3.12
%end
