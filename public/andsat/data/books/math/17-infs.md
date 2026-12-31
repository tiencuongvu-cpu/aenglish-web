# Inference and margin of error
% part: Phần 4: Data Analysis
% desc: Từ mẫu suy ra tổng thể, và hiểu đúng biên sai số
> en A sample gives an estimate for the whole group, plus or minus the margin of error.
Kỹ năng này gần như không có trong chương trình Việt Nam, nhưng chỉ có ba ý:
## 1. Ước lượng
Tỉ lệ trong mẫu × số lượng tổng thể. 12 bóng hỏng trong 40, lô hàng 3.200 bóng: $\frac{12}{40} \cdot 3200 = 960$.
## 2. Khoảng hợp lý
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
- Mẫu ngẫu nhiên 500 cư dân thành phố X cho phép kết luận về mọi thành phố. => Sai
- Mẫu 1.000 người cho biên nhỏ hơn mẫu 250 người, cùng cách chọn. => Đúng
- Mean 7,2 giờ, biên 0,3: mean của tổng thể có thể là 7,4. => Đúng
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
