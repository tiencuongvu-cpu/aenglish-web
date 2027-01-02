# Inference and margin of error
% part: Phần 4: Data Analysis
% desc: Từ mẫu suy ra tổng thể, và hiểu đúng biên sai số
> en A sample gives an estimate for the whole group, plus or minus the margin of error. || Mẫu cho một ước lượng về cả nhóm lớn, cộng trừ margin of error.
Kỹ năng này gần như không có trong chương trình Việt Nam, nhưng chỉ có ba ý:
## 1. Ước lượng
Tỉ lệ trong mẫu × số lượng tổng thể. 12 bóng hỏng trong 40, lô hàng 3.200 bóng: $\frac{12}{40} \cdot 3200 = 960$.
## 2. Khoảng hợp lý
<figure class="bf"><svg viewBox="0 0 380 96" class="fig" role="img" aria-label="A number line from 38 to 48 percent with the interval 40 to 46 marked"><path d="M20 50H360" class="ax"/><path d="M30 45V55" class="ax"/><text x="30" y="72" text-anchor="middle">38%</text><path d="M94 45V55" class="ax"/><text x="94" y="72" text-anchor="middle">40%</text><path d="M158 45V55" class="ax"/><text x="158" y="72" text-anchor="middle">42%</text><path d="M222 45V55" class="ax"/><text x="222" y="72" text-anchor="middle">44%</text><path d="M286 45V55" class="ax"/><text x="286" y="72" text-anchor="middle">46%</text><path d="M350 45V55" class="ax"/><text x="350" y="72" text-anchor="middle">48%</text><path d="M94 50H286" class="cv" style="stroke-width:7;stroke-opacity:.5"/><circle cx="190" cy="50" r="4" style="fill:#c4244f"/><text x="190" y="34" text-anchor="middle" style="fill:#c4244f;font-weight:700">mẫu: 43%</text><text x="142" y="34" text-anchor="end">− 3</text><text x="238" y="34" text-anchor="start">+ 3</text><text x="190" y="90" text-anchor="middle" style="fill:#2643f5;font-weight:700">cả nhóm lớn: hợp lý từ 40% đến 46%</text></svg><figcaption>Ví dụ: mẫu cho 43%, margin of error 3 điểm phần trăm.</figcaption></figure>
estimate ± margin of error. Ước lượng 21%, biên 5%: khoảng **plausible** (có thể tin) từ 16% tới 26%.
| Cách nói | Đúng hay sai |
| It is plausible that the true percent is between 16% and 26%. | Đúng |
| The true percent is exactly 21%. | Sai: mẫu chỉ cho ước lượng |
| Between 16% and 26% of the sample agreed. | Sai: khoảng này nói về **tổng thể** |
| Every person has a 21% chance of agreeing. | Sai: không nói về từng người |
## 3. Thu hẹp biên sai số
**Tăng cỡ mẫu** thì biên sai số nhỏ đi. Muốn nói về một nhóm thì phải lấy mẫu **ngẫu nhiên từ chính nhóm đó**.
> think Hỏi "nhóm nào đã được bốc thăm?". Kết luận chỉ áp dụng cho nhóm đó. Bốc thăm học sinh lớp 12 thì không nói được về cả trường.
%deep
## Ba dạng câu trong đề
:::type Dạng 1: Ước lượng số lượng trong tổng thể
**Dấu hiệu**: *based on the sample, how many ... in the population*.
" In a random sample of 150 voters from a town of 12,000 voters, 57 support a new park. Which is the best estimate of the number of voters in the town who support the park?
1. $\frac{57}{150} = 0.38$.
2. $0.38 \cdot 12000 = 4560$.
**Đáp án: 4,560.**
:::
:::type Dạng 2: Đọc margin of error
**Dấu hiệu**: *margin of error*, *which conclusion is most appropriate*.
" A random sample of a city's bakeries has a mean loaf price of ¤4.20, with an associated margin of error of ¤0.35. Which is the most appropriate conclusion?
1. Khoảng tin được: $4.20 - 0.35 = 3.85$ tới $4.20 + 0.35 = 4.55$.
2. Khoảng này nói về **mean** của **mọi** tiệm bánh trong thành phố.
**Đáp án**: it is plausible that the mean loaf price for all bakeries in the city is between ¤3.85 and ¤4.55. Bẫy: *all bakeries charge between ...*, vì khoảng không nói về từng tiệm.
:::
:::type Dạng 3: Làm biên sai số nhỏ lại
**Dấu hiệu**: *which would most likely result in a smaller margin of error*.
" A researcher surveyed 200 randomly selected residents. Which change would most likely decrease the margin of error?
**Đáp án**: surveying a larger random sample of residents. Bẫy: hỏi nhiều người hơn nhưng **không ngẫu nhiên**, hoặc hỏi cùng 200 người thêm lần nữa.
:::
%end
@drill Đúng hay sai?
- Mẫu ngẫu nhiên 500 cư dân thành phố X cho phép kết luận về mọi thành phố. => Sai || Mẫu lấy từ thành phố X nên chỉ nói được về X.
- Mẫu 1.000 người cho biên nhỏ hơn mẫu 250 người, cùng cách chọn. => Đúng || Cùng cách chọn ngẫu nhiên thì mẫu lớn hơn cho biên nhỏ hơn.
- Mean 7,2 giờ, biên 0,3: mean của tổng thể có thể là 7,4. => Đúng || Khoảng hợp lý là 6,9 đến 7,5, có chứa 7,4.
- Mean 7,2 giờ, biên 0,3: không ai ngủ dưới 6,9 giờ. => Sai || Khoảng này nói về mean, không về từng người.
@ex r.ma.27
@ex r.ma.28
%deep
:::sum Nhớ sau chương này
- Mẫu ngẫu nhiên từ nhóm nào thì chỉ nói về nhóm đó.
- estimate ± margin là khoảng cho **con số của tổng thể**.
- Mẫu ngẫu nhiên lớn hơn, biên nhỏ hơn.
:::
%end
@qs Bài luyện chương 17: m.isb.11.s m.isa.12 m.isc.13 m.isb.14 m.isa.15
%deep
## Vượt đề thật
Nhóm này **cố ý khó hơn** câu khó của đề thật, theo đúng dạng câu của đề. Quen với mức này thì vào phòng thi bạn còn dư sức. Mỗi câu cho mình tối đa 4 phút. Hết giờ thì đọc **dòng đầu** của lời giải rồi tự làm tiếp.
@qs Vượt đề thật: r.u2.21 r.u2.22 r.u2.23 r.u2.24
%end
