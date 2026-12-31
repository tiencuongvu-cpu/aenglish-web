# Data and geometry at the limit
% part: Part 3: Math, câu cực khó
% desc: Phần trăm lồng nhau, ép giá trị, tỉ lệ diện tích, đường tròn và tam giác ẩn
> en Draw it, label it, and look for a hidden right triangle. || Vẽ ra, ghi số vào, và tìm tam giác vuông đang nấp.
## Dữ liệu
- **Phần trăm không có số**: đặt tổng 100. Hai phần trăm trên hai gốc khác nhau thì **không** cộng được.
- **Greatest possible value**: ép mọi số khác về mức nhỏ nhất **được phép**. Đọc kỹ *distinct*, *positive*, *integer*.
- **Làm chung**: tốc độ cộng được, thời gian thì không.
- **Tổng đổi khi lấy ra**: viết mẫu số mới.
## Hình học
<figure class="bf"><svg viewBox="0 0 412 190" class="fig" role="img" aria-label="A chord of length 16 at distance 6 from the center of a circle with radius 10"><circle cx="110" cy="95" r="80" class="ln"/><path d="M46 143H174" class="cv"/><path d="M110 95V143" class="ln" style="stroke:#c4244f;stroke-width:2.5"/><path d="M110 95L174 143" class="ln" style="stroke:#0f7446;stroke-width:2.5"/><path d="M110 133H120V143" class="ln"/><circle cx="110" cy="95" r="4" style="fill:#c4244f"/><text x="102" y="122" text-anchor="end" style="fill:#c4244f;font-weight:700">6</text><text x="150" y="114" text-anchor="start" style="fill:#0f7446;font-weight:700">10</text><text x="142" y="158" text-anchor="middle" style="fill:#2643f5;font-weight:700">8</text><text x="222" y="80" text-anchor="start">Bán kính 10, dây cách tâm 6</text><text x="222" y="98" text-anchor="start" style="fill:#2643f5;font-weight:700">6² + 8² = 10²</text><text x="222" y="116" text-anchor="start">dây dài 2 · 8 = 16</text></svg><figcaption>Hidden right triangle: bán kính, nửa dây cung, khoảng cách từ tâm.</figcaption></figure>
| Thấy | Vẽ thêm |
| dây cung | đường vuông góc từ tâm, chia đôi dây |
| tiếp tuyến | bán kính tới tiếp điểm, góc 90° |
| tam giác cân | đường cao, cũng là trung tuyến |
| đường song song trong tam giác | tam giác đồng dạng |
| đường cao xuống cạnh huyền | ba tam giác đồng dạng |
| hình nội tiếp | bán kính tới các đỉnh |
Tỉ lệ cạnh $k$ → diện tích $k^2$ → thể tích $k^3$. Đi ngược thì lấy căn.
> think Bài hình không cho góc nào: đặt **một** ẩn $x$ ở góc nhỏ nhất rồi lan ra bằng tam giác cân và góc ngoài. Khi đủ ba góc của một tam giác, viết tổng bằng 180.
> warn Đường tròn viết khai triển: hoàn thành bình phương phải cộng vào **hai** vế. Quên vế phải là lỗi số một ở mức điểm này.
%deep
## Năm kiểu câu khóa điểm 800
:::type Kiểu 1: ép giá trị
" The mean of 7 distinct positive integers is 11. What is the greatest possible value of the largest integer?
1. Tổng: 77.
2. Sáu số còn lại nhỏ nhất, **khác nhau**: $1 + 2 + 3 + 4 + 5 + 6 = 21$.
3. $77 - 21 = 56$.
**Đáp án: 56.** Quên chữ *distinct* sẽ ra $77 - 6 = 71$.
:::
:::type Kiểu 2: pha trộn
" How many liters of a 60% acid solution must be added to 12 liters of a 15% solution to make a 30% solution?
1. Lượng axit: $0.60x + 0.15 \cdot 12 = 0.30(x + 12)$.
2. $0.6x + 1.8 = 0.3x + 3.6$, nên $x = 6$.
**Đáp án: 6.**
:::
:::type Kiểu 3: dây cung
" A chord of length 24 is 5 units from the center of a circle. What is the circumference of the circle?
1. Vuông góc từ tâm chia đôi dây: 12.
2. $r = \sqrt{12^2 + 5^2} = 13$.
3. $C = 26\pi$.
**Đáp án: $26\pi$.**
:::
:::type Kiểu 4: đường cao xuống cạnh huyền
" In right triangle $ABC$, the right angle is at $C$, and $CD$ is the altitude to hypotenuse $AB$. If $AD = 4$ and $DB = 9$, what is $CD$?
1. Hai tam giác nhỏ đồng dạng: $\frac{AD}{CD} = \frac{CD}{DB}$.
2. $CD^2 = 36$, nên $CD = 6$.
**Đáp án: 6.**
:::
:::type Kiểu 5: diện tích bằng cách trừ
" A regular hexagon with side length 4 is inscribed in a circle. What is the area of the region inside the circle and outside the hexagon?
1. Lục giác đều gồm 6 tam giác đều cạnh 4, nên bán kính là 4.
2. Mỗi tam giác: $\frac{\sqrt{3}}{4} \cdot 16 = 4\sqrt{3}$. Sáu cái: $24\sqrt{3}$.
3. Đường tròn: $16\pi$.
**Đáp án: $16\pi - 24\sqrt{3}$.**
:::
%end
@ex r.mx.20
@ex r.mx.27
%deep
:::sum One-page recap
- *Greatest possible*: ép mọi số khác xuống mức nhỏ nhất được phép.
- Pha trộn: viết phương trình cho **chất tan**.
- Đường tròn: kẻ bán kính, tìm tam giác vuông ẩn.
:::
%end
@qs Practice, chapter 15, data: r.mx.18 r.mx.21 r.mx.22 m.rax1.21 m.rax2.22.s m.pcx1.23.s m.pcx2.24.s m.pcx3.25.s m.xe.26.s m.d1x1.21.s m.d1x2.22.s m.d1x3.23 m.d2x1.24.s m.d2x2.25 m.prx1.26.s m.prx2.27 m.isx1.21 m.isx2.22 m.clx1.23 m.clx2.24
@qs Practice, chapter 15, geometry: r.mx.23 r.mx.24 r.mx.25 r.mx.26 m.avx1.21.s m.avx2.22 m.avx3.23.s m.avx4.24 m.anx1.25.s m.anx2.26.s m.anx3.27.s m.trx1.21.s m.trx2.22 m.trx3.23 m.trx4.24.s m.xz.25 m.cix1.21.s m.cix2.22.s m.cix3.23.s m.cix4.24.s m.xu.25.s
