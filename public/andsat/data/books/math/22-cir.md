# Circles
% part: Phần 5: Geometry and Trigonometry
% desc: Phương trình đường tròn, cung, hình quạt, radian
> en Every circle question is about the center, the radius, or a fraction of the whole circle.
## Phương trình
$(x - h)^2 + (y - k)^2 = r^2$: tâm $(h, k)$, bán kính $r$.
> warn Hai bẫy trong một dòng: tâm lấy **ngược dấu** ($(x + 3)^2$ cho $h = -3$), và vế phải là $r^2$, phải lấy căn.
## Hoàn thành bình phương (completing the square)
$x^2 + y^2 + 8x - 12y + 27 = 0$
1. Gom: $(x^2 + 8x) + (y^2 - 12y) = -27$.
2. Lấy nửa hệ số, bình phương, cộng **hai vế**: $16$ và $36$.
3. $(x + 4)^2 + (y - 6)^2 = 25$. Tâm $(-4, 6)$, bán kính 5.
> tip Chỉ cần tâm hoặc bán kính? Gõ nguyên phương trình vào Desmos và đọc điểm cao nhất, thấp nhất.
## Cung và hình quạt
Phần của đường tròn = $\frac{\text{góc}}{360}$.
| Cần | Tính |
| arc length | phần × $2\pi r$ |
| sector area | phần × $\pi r^2$ |
| đổi độ sang radian | nhân $\frac{\pi}{180}$ |
| cung khi góc là radian | $s = r\theta$ |
## Góc và tiếp tuyến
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
- Tâm và bán kính của $(x + 2)^2 + (y - 7)^2 = 36$ => $(-2, 7)$, bán kính 6
- 60° ra radian => $\frac{\pi}{3}$
- Bán kính 9, góc 40°. Độ dài cung? => $2\pi$
- Góc ở tâm 80°, góc nội tiếp cùng chắn cung đó? => 40°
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
