# Data that argues
% part: Part 2: Reading and Writing, câu cực khó
% desc: Hai hiệu số, tỉ lệ bên trong nhóm, và nghịch lý Simpson
> en All four choices may be true. Only one does the job the sentence needs done. || Cả bốn đáp án có thể đều đúng sự thật. Chỉ một cái làm đúng việc mà câu văn cần.
## Ba công việc khó nhất của số liệu
1. **Difference of differences.** "X matters more in A than in B" cần **bốn** con số, hai hiệu.
2. **Rates within groups.** Tỉ lệ chung có thể ngược với tỉ lệ trong từng nhóm. Đó là **Simpson's paradox**: nhóm nộp nhiều vào phòng khó sẽ có tỉ lệ chung thấp dù phòng nào cũng nhận họ nhiều hơn.
3. **Risk versus average.** Trung bình cao hơn không có nghĩa là lựa chọn an toàn hơn. Nhìn trường hợp tệ nhất.
## Đọc chỗ trống như một bản đặt hàng
Gạch mọi điều kiện trong câu dẫn: *even in the absence of, regardless of, does not by itself, only when*. Mỗi điều kiện **che bớt** một phần bảng. Che bằng tay thật.
> think Trước khi đọc đáp án, nói ra: "Tôi cần hàng __ so với hàng __, ở cột __". Nói được câu này thì câu hỏi còn 15 giây.
> warn Đáp án á quân của dạng này **đúng và ấn tượng**: con số lớn nhất, nhóm giỏi nhất. Ấn tượng không phải là nhiệm vụ.
%deep
## Mổ một bảng có nghịch lý
:::type Tỉ lệ chung ngược với từng nhóm
| Clinic | Mild cases: cured / treated | Severe cases: cured / treated |
| East | 95 / 100 | 240 / 400 |
| West | 360 / 400 | 50 / 100 |
" Overall, West cured a higher share of its patients than East did. A health analyst argues that this overall figure is misleading as a measure of the quality of care.
1. Tính chung: East $\frac{335}{500} = 67\%$. West $\frac{410}{500} = 82\%$.
2. Theo nhóm: nhẹ 95% so với 90%; nặng 60% so với 50%. **East hơn ở cả hai nhóm.**
3. Lý do: East nhận nhiều ca nặng hơn.
**Đáp án**: *East cured a higher percentage than West of both mild cases and severe cases, but most of East's patients had severe cases.* Câu này có đủ hai mảnh: từng nhóm, và vì sao con số chung bị lệch.
**Á quân**: *West cured 410 of its 500 patients, whereas East cured only 335 of 500.* Số đúng, nhưng lặp lại chính con số mà nhà phân tích gọi là *misleading*.
:::
%end
@ex r.x1.13
@ex r.xr.14
%deep
:::sum One-page recap
- Đọc luận điểm như đơn đặt hàng: cần hàng nào, cột nào, mấy con số.
- Tỉ lệ chung có thể ngược với từng nhóm khi các nhóm **không đều**.
- Con số ấn tượng nhất hay là á quân.
:::
%end
@qs Practice, chapter 8: r.x1.14 r.x2.11 r.xr.15
