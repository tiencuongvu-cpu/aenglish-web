# Area and volume
% part: Phần 5: Geometry and Trigonometry
% desc: Diện tích, thể tích, và quy tắc tỉ lệ bình phương, lập phương
> en Scale lengths by k, and areas grow by k squared, volumes by k cubed. || Cạnh nhân k thì diện tích nhân k bình phương, thể tích nhân k lập phương.
Bảng công thức có sẵn trong phần mềm thi. Vẫn nên thuộc để khỏi mở ra.
| Hình | Công thức |
| rectangle, triangle | $A = lw$, $A = \frac{1}{2}bh$ |
| circle | $A = \pi r^2$, $C = 2\pi r$ |
| rectangular prism | $V = lwh$ |
| cylinder | $V = \pi r^2 h$ |
| cone | $V = \frac{1}{3}\pi r^2 h$ |
| pyramid | $V = \frac{1}{3}lwh$ |
| sphere | $V = \frac{4}{3}\pi r^3$ |
## Tỉ lệ
<figure class="bf"><svg viewBox="-22 0 380 180" class="fig" role="img" aria-label="Squares with sides 1, 2 and 3 made of 1, 4 and 9 unit squares"><rect x="14" y="88" width="34" height="34" class="sh"/><text x="31" y="138" text-anchor="middle" style="font-weight:700">cạnh × 1</text><text x="31" y="155" text-anchor="middle">diện tích × 1</text><text x="31" y="172" text-anchor="middle">thể tích × 1</text><rect x="110" y="88" width="34" height="34" class="sh"/><rect x="110" y="54" width="34" height="34" class="sh"/><rect x="144" y="88" width="34" height="34" class="sh"/><rect x="144" y="54" width="34" height="34" class="sh"/><text x="144" y="138" text-anchor="middle" style="font-weight:700">cạnh × 2</text><text x="144" y="155" text-anchor="middle">diện tích × 4</text><text x="144" y="172" text-anchor="middle">thể tích × 8</text><rect x="240" y="88" width="34" height="34" class="sh"/><rect x="240" y="54" width="34" height="34" class="sh"/><rect x="240" y="20" width="34" height="34" class="sh"/><rect x="274" y="88" width="34" height="34" class="sh"/><rect x="274" y="54" width="34" height="34" class="sh"/><rect x="274" y="20" width="34" height="34" class="sh"/><rect x="308" y="88" width="34" height="34" class="sh"/><rect x="308" y="54" width="34" height="34" class="sh"/><rect x="308" y="20" width="34" height="34" class="sh"/><text x="291" y="138" text-anchor="middle" style="font-weight:700">cạnh × 3</text><text x="291" y="155" text-anchor="middle">diện tích × 9</text><text x="291" y="172" text-anchor="middle">thể tích × 27</text></svg><figcaption>Đếm ô vuông: cạnh gấp 3 thì cần 9 ô.</figcaption></figure>
| Cạnh nhân với | Diện tích nhân với | Thể tích nhân với |
| 2 | 4 | 8 |
| 3 | 9 | 27 |
| $k$ | $k^2$ | $k^3$ |
> think Đi ngược cũng được: thể tích gấp 27 thì cạnh gấp $\sqrt[3]{27} = 3$, diện tích gấp 9. Luôn quay về cạnh trước.
## Diện tích toàn phần (surface area)
Đề không cho công thức. Cộng diện tích từng mặt. Hộp chữ nhật: $2(lw + lh + wh)$. Hình lập phương: $6s^2$. Hình trụ kín: $2\pi r^2 + 2\pi rh$.
> warn Đọc kỹ **radius** hay **diameter**, và chiều cao **height** hay đường sinh, cạnh bên **slant height**. Hai cặp này tạo ra đa số đáp án sai.
%deep
## Năm dạng câu trong đề
:::type Dạng 1: Đi ngược từ thể tích
**Dấu hiệu**: cho thể tích, hỏi một kích thước.
" A right circular cylinder has a volume of $588\pi$ cubic inches and a height of 12 inches. What is the radius of its base?
1. $\pi r^2 \cdot 12 = 588\pi$, nên $r^2 = 49$.
2. $r = 7$.
**Đáp án: 7.** Bẫy: 49 và 14.
:::
:::type Dạng 2: Tỉ lệ của hai hình đồng dạng
**Dấu hiệu**: *similar*, *each dimension is multiplied by*.
" The volume of cube B is 64 times the volume of cube A. The surface area of cube A is 24 square centimeters. What is the surface area of cube B?
1. Cạnh gấp $\sqrt[3]{64} = 4$.
2. Diện tích gấp $4^2 = 16$: $24 \cdot 16 = 384$.
**Đáp án: 384.** Bẫy: $24 \cdot 64$.
:::
:::type Dạng 3: Hình ghép
**Dấu hiệu**: *consists of a cylinder and a hemisphere*.
" A silo is a cylinder with radius 3 meters and height 10 meters, topped by a hemisphere with radius 3 meters. What is its volume?
1. Trụ: $9\pi \cdot 10 = 90\pi$.
2. Nửa cầu: $\frac{1}{2} \cdot \frac{4}{3}\pi \cdot 27 = 18\pi$.
**Đáp án: $108\pi$.**
:::
:::type Dạng 4: Diện tích khi biết chu vi
**Dấu hiệu**: *perimeter* và *area* cùng một câu.
" The length of a rectangle is 5 centimeters more than its width. The perimeter is 58 centimeters. What is the area?
1. $2(w + w + 5) = 58$, nên $2w + 5 = 29$, $w = 12$.
2. Dài 17. Diện tích $12 \cdot 17 = 204$.
**Đáp án: 204.**
:::
:::type Dạng 5: Đổ nước, đổi mức
**Dấu hiệu**: một vật thả vào nước, hoặc rót từ bình này sang bình kia.
" A rectangular tank has a base of 50 centimeters by 20 centimeters. A stone is fully submerged and the water rises 3 centimeters. What is the volume of the stone?
1. Thể tích đá bằng thể tích nước dâng lên: $50 \cdot 20 \cdot 3 = 3000$.
**Đáp án: 3,000 cubic centimeters.**
:::
%end
@drill Tính nhanh
- Trụ có đường kính 6, cao 10. Thể tích? => $90\pi$ || Bán kính 3.
- Cầu bán kính 3. Thể tích? => $36\pi$ || $\frac{4}{3}\pi \cdot 27$.
- Lập phương có thể tích 64. Diện tích toàn phần? => 96 || Cạnh 4, $6 \cdot 16$.
- Hai hình đồng dạng, diện tích tỉ lệ 4 to 25. Cạnh tỉ lệ? => 2 to 5 || Lấy căn bậc hai của từng số.
@ex r.ma.31
@ex r.ma.32
%deep
:::sum Nhớ sau chương này
- Quay về **cạnh** hoặc **bán kính** trước mọi thứ khác.
- Dài $k$, diện tích $k^2$, thể tích $k^3$.
- Đánh dấu ngay: radius hay diameter.
:::
%end
@qs Bài luyện chương 19: m.ava.11.s m.avd.12.s m.avb.13.s m.avc.14.s m.avb.15 m.xm.16.s
%deep
## Vượt đề thật
Nhóm này **cố ý khó hơn** câu khó của đề thật, theo đúng dạng câu của đề. Quen với mức này thì vào phòng thi bạn còn dư sức. Mỗi câu cho mình tối đa 4 phút. Hết giờ thì đọc **dòng đầu** của lời giải rồi tự làm tiếp.
@qs Vượt đề thật: r.u3.1 r.u3.2 r.u3.3 r.u3.4
%end
