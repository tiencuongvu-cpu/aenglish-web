# Circles
% part: Phần 5: Geometry and Trigonometry
% desc: Phương trình đường tròn, cung, hình quạt, radian
> en Every circle question is about the center, the radius, or a fraction of the whole circle. || Câu đường tròn nào cũng xoay quanh tâm, bán kính, hoặc một phần của cả vòng.
## Phương trình
<figure class="bf"><svg viewBox="0 0 412 230" class="fig" role="img" aria-label="A circle with center (3, 2) and radius 4"><path d="M20 10V220" class="g"/><path d="M41 10V220" class="g"/><path d="M62 10V220" class="g"/><path d="M83 10V220" class="g"/><path d="M104 10V220" class="g"/><path d="M125 10V220" class="g"/><path d="M146 10V220" class="g"/><path d="M167 10V220" class="g"/><path d="M188 10V220" class="g"/><path d="M209 10V220" class="g"/><path d="M230 10V220" class="g"/><path d="M20 220H230" class="g"/><path d="M20 199H230" class="g"/><path d="M20 178H230" class="g"/><path d="M20 157H230" class="g"/><path d="M20 136H230" class="g"/><path d="M20 115H230" class="g"/><path d="M20 94H230" class="g"/><path d="M20 73H230" class="g"/><path d="M20 52H230" class="g"/><path d="M20 31H230" class="g"/><path d="M20 10H230" class="g"/><path d="M20 157H230" class="ax"/><text x="226" y="152" text-anchor="end" class="it">x</text><path d="M62 10V220" class="ax"/><text x="68" y="20" text-anchor="start" class="it">y</text><circle cx="125" cy="115" r="84" class="cv"/><path d="M125 115H209" class="ln" style="stroke:#c4244f;stroke-width:2.5"/><circle cx="125" cy="115" r="4" style="fill:#c4244f"/><text x="125" y="132" text-anchor="middle">(3, 2)</text><text x="167" y="109" text-anchor="middle" style="fill:#c4244f;font-weight:700">r = 4</text><text x="244" y="80" text-anchor="start" style="fill:#2643f5;font-weight:700">(x − 3)² + (y − 2)² = 16</text><text x="244" y="106" text-anchor="start">tâm: ngược dấu</text><text x="244" y="124" text-anchor="start">16 là r², nên r = 4</text></svg><figcaption>Đọc tâm và bán kính từ phương trình.</figcaption></figure>
$(x - h)^2 + (y - k)^2 = r^2$: tâm $(h, k)$, bán kính $r$.
> warn Hai bẫy trong một dòng: tâm lấy **ngược dấu** ($(x + 3)^2$ cho $h = -3$), và vế phải là $r^2$, phải lấy căn.
## Hoàn thành bình phương (completing the square)
$x^2 + y^2 + 8x - 12y + 27 = 0$
1. Gom: $(x^2 + 8x) + (y^2 - 12y) = -27$.
2. Lấy nửa hệ số, bình phương, cộng **hai vế**: $16$ và $36$.
3. $(x + 4)^2 + (y - 6)^2 = 25$. Tâm $(-4, 6)$, bán kính 5.
> tip Chỉ cần tâm hoặc bán kính? Gõ nguyên phương trình vào Desmos và đọc điểm cao nhất, thấp nhất.
## Cung và hình quạt
<figure class="bf"><svg viewBox="0 0 400 200" class="fig" role="img" aria-label="A 60 degree sector, and a central angle beside an inscribed angle on the same arc"><circle cx="95" cy="90" r="72" class="ln"/><path d="M95,90L167,90A72 72 0 0 0 131,27.6Z" style="fill:#2643f5;fill-opacity:.22"/><path d="M167,90A72 72 0 0 0 131,27.6" class="cv" style="stroke:#c4244f;stroke-width:4"/><path d="M131,27.6L95,90L167,90" class="ln"/><text x="117" y="81" text-anchor="middle">60°</text><text x="95" y="184" text-anchor="middle">cung, quạt = 60/360 = 1/6</text><circle cx="300" cy="90" r="72" class="ln"/><path d="M253.7,145.2L300,90L346.3,145.2" class="cv" style="stroke:#c4244f"/><path d="M253.7,145.2L287.5,19.1L346.3,145.2" class="cv"/><text x="300" y="114" text-anchor="middle" style="fill:#c4244f;font-weight:700">80°</text><text x="292.5" y="53.1" text-anchor="middle" style="fill:#2643f5;font-weight:700">40°</text><text x="300" y="184" text-anchor="middle">inscribed = một nửa central</text></svg><figcaption>Trái: một phần sáu vòng tròn. Phải: hai góc cùng chắn một cung.</figcaption></figure>
Phần của đường tròn = $\frac{\text{góc}}{360}$.
| Cần | Tính |
| arc length | phần × $2\pi r$ |
| sector area | phần × $\pi r^2$ |
| đổi độ sang radian | nhân $\frac{\pi}{180}$ |
| cung khi góc là radian | $s = r\theta$ |
## Góc và tiếp tuyến
<figure class="bf"><svg viewBox="0 0 400 190" class="fig" role="img" aria-label="A tangent line that meets the radius at a right angle"><circle cx="110" cy="95" r="70" class="ln"/><path d="M110 95L159.5 45.5" class="ln" style="stroke:#c4244f;stroke-width:2.5"/><path d="M95 -19L250 136" class="cv"/><path d="M151 54L159.5 62.5L168 54" class="ln"/><circle cx="110" cy="95" r="4" style="fill:#c4244f"/><circle cx="159.5" cy="45.5" r="4" style="fill:#2643f5"/><text x="103" y="112" text-anchor="middle">O</text><text x="172" y="42" text-anchor="start">P</text><text x="262" y="80" text-anchor="start" style="fill:#2643f5;font-weight:700">OP ⊥ tangent</text><text x="262" y="98" text-anchor="start">tích hệ số góc = −1</text></svg><figcaption>Thấy tangent thì vẽ ngay bán kính tới tiếp điểm.</figcaption></figure>
- **Central angle** bằng số đo cung. **Inscribed angle** bằng **một nửa** số đo cung.
- Góc nội tiếp chắn nửa đường tròn bằng 90°.
- **Tangent** vuông góc với bán kính tại tiếp điểm. Có vuông góc thì có tam giác vuông, hoặc có tích hệ số góc bằng $-1$.
> think Trong bài đường tròn, việc đầu tiên là **vẽ bán kính** tới mọi điểm đặc biệt. Bán kính bằng nhau tạo tam giác cân, và tam giác cân cho góc.
%deep
## Sáu dạng câu trong đề
:::type Dạng 1: Đọc tâm và bán kính
**Dấu hiệu**: phương trình đã ở dạng bình phương.
" A circle has equation $(x - 4)^2 + (y + 1)^2 = 81$. What is the length of its diameter?
1. $r^2 = 81$, nên $r = 9$.
2. Đường kính: 18.
**Đáp án: 18.** Bẫy: 9 và 81.
:::
:::type Dạng 2: Hoàn thành bình phương
**Dấu hiệu**: có cả $x^2 + bx$ và $y^2 + cy$.
" What is the radius of the circle with equation $x^2 + y^2 - 10x + 4y = 7$?
1. Cộng 25 và 4 vào hai vế: $(x - 5)^2 + (y + 2)^2 = 36$.
2. $r = 6$.
**Đáp án: 6.**
:::
:::type Dạng 3: Viết phương trình từ hai đầu đường kính
**Dấu hiệu**: *endpoints of a diameter*.
" The points $(-1, 2)$ and $(7, 8)$ are the endpoints of a diameter of a circle. Which equation represents the circle?
1. Tâm là trung điểm: $(3, 5)$.
2. $r^2 = (7 - 3)^2 + (8 - 5)^2 = 25$.
**Đáp án: $(x - 3)^2 + (y - 5)^2 = 25$.**
:::
:::type Dạng 4: Cung và hình quạt
**Dấu hiệu**: *arc length*, *sector*, *central angle*.
" A circle has a circumference of 90 centimeters. What is the length of an arc with a central angle of $64^\circ$?
1. Phần: $\frac{64}{360} = \frac{8}{45}$.
2. $90 \cdot \frac{8}{45} = 16$.
**Đáp án: 16.** Không cần tìm bán kính.
:::
:::type Dạng 5: Radian
**Dấu hiệu**: góc có $\pi$, hoặc chữ *radians*.
" A central angle of $\frac{5\pi}{12}$ radians intercepts an arc in a circle with radius 24. What is the length of the arc?
1. $s = r\theta = 24 \cdot \frac{5\pi}{12} = 10\pi$.
**Đáp án: $10\pi$.**
:::
:::type Dạng 6: Tiếp tuyến
**Dấu hiệu**: *tangent to the circle at point P*.
" A circle has center $(2, 1)$. A line is tangent to the circle at $(6, 3)$. What is the slope of the line?
1. Bán kính tới $(6, 3)$ có hệ số góc $\frac{3 - 1}{6 - 2} = \frac{1}{2}$.
2. Tiếp tuyến vuông góc: $-2$.
**Đáp án: −2.**
:::
%end
@drill Tính nhanh
- Tâm và bán kính của $(x + 2)^2 + (y - 7)^2 = 36$ => $(-2, 7)$, bán kính 6 || Tâm ngược dấu; $r = \sqrt{36}$.
- 60° ra radian => $\frac{\pi}{3}$ || $60 \cdot \frac{\pi}{180}$.
- Bán kính 9, góc 40°. Độ dài cung? => $2\pi$ || $\frac{40}{360} = \frac{1}{9}$ của chu vi $18\pi$.
- Góc ở tâm 80°, góc nội tiếp cùng chắn cung đó? => 40° || Góc nội tiếp bằng nửa góc ở tâm cùng chắn cung đó.
@ex r.ma.37
@ex r.ma.38
%deep
:::sum Nhớ sau chương này
- Tâm ngược dấu, vế phải là $r^2$.
- Mọi bài cung, quạt: tìm **phần** của đường tròn trước.
- Tiếp tuyến vuông góc với bán kính.
:::
%end
@qs Bài luyện chương 22: m.cia.11 m.cie.12.s m.cic.13 m.cid.14.s m.cib.15.s m.xc.16
%deep
## Vượt đề thật
Nhóm này **cố ý khó hơn** câu khó của đề thật, theo đúng dạng câu của đề. Quen với mức này thì vào phòng thi bạn còn dư sức. Mỗi câu cho mình tối đa 4 phút. Hết giờ thì đọc **dòng đầu** của lời giải rồi tự làm tiếp.
@qs Vượt đề thật: r.u3.13 r.u3.14 r.u3.15 r.u3.16
%end
