# Desmos: khi nào dùng, dùng thế nào
% part: Phần 1: Nền móng
% desc: Bảy thao tác đủ dùng cho cả kỳ thi, và khi nào giải tay nhanh hơn
> en Use the calculator to see and to check. Decide first, type second. || Dùng máy để nhìn và để kiểm tra. Quyết định trước, gõ sau.
Máy tính đồ thị có sẵn trong phần mềm thi. Phòng thi thử của ADSAT cũng có máy tính đồ thị để bạn quen tay. Trước ngày thi, hãy tập thêm trên phần mềm Bluebook chính thức vì đó đúng là máy bạn sẽ dùng.
## Bảy thao tác
| Việc | Gõ | Đọc kết quả |
| 1. Giải phương trình | Gõ vế trái: $y = 3x^2 - 5x$, vế phải: $y = 12$ | Hoành độ giao điểm |
| 2. Giải hệ | Gõ hai phương trình y như đề, không cần rút $y$ | Bấm vào giao điểm |
| 3. Tìm đỉnh, nghiệm | Gõ hàm số | Bấm vào điểm chấm xám trên đồ thị |
| 4. Kiểm tra biểu thức tương đương | Gõ biểu thức gốc và một đáp án | Hai đồ thị trùng khít |
| 5. Tìm tham số | Gõ có chữ $k$, bấm **add slider** | Kéo tới khi đồ thị thỏa điều kiện |
| 6. Khớp đường thẳng hoặc đường cong | Bảng số liệu, rồi y₁ ~ mx₁ + b | Máy cho $m$ và $b$ |
| 7. Thống kê | mean(3,5,9), median(3,5,9), stdev(3,5,9) | Kết quả ngay |
> warn Phương trình một ẩn như $3x^2 - 5x = 12$ có thể gõ nguyên. Máy vẽ các đường thẳng đứng tại nghiệm. Thấy hai đường thẳng đứng nghĩa là hai nghiệm.
## Khi nào dùng, khi nào không
| Dùng máy | Làm tay |
| Hệ có hệ số xấu | Phương trình hai bước |
| Giao điểm của parabol và đường thẳng | Hỏi biểu thức có thể nhìn ra ngay |
| Hỏi số nghiệm | Đáp án chứa chữ $a$, $b$, $k$ |
| Kiểm tra lại đáp án | Đọc hiểu ý nghĩa của hệ số |
> think Trước khi gõ, hãy nói được: "Mình đang tìm điểm nào trên đồ thị?". Không trả lời được thì gõ vào cũng chỉ thấy một đường cong.
## Ba lỗi khi dùng máy
1. **Khung nhìn quá nhỏ**: hai đồ thị cắt nhau ngoài màn hình nên tưởng vô nghiệm. Hãy phóng ra hoặc chỉnh trục.
2. **Quên ngoặc**: $\frac{x + 3}{2}$ phải gõ (x+3)/2.
3. **Đọc nhầm hoành độ khi đề hỏi tung độ**: giao điểm $(3, 7)$ có hai số, đọc lại câu hỏi.
## Thay số, công cụ thứ hai
Khi đáp án có chữ, chọn một số dễ cho chữ đó, tính đề ra một kết quả, rồi thay cùng số đó vào bốn đáp án. Tránh chọn 0, 1 và số có sẵn trong đề vì dễ làm hai đáp án trùng nhau.
%deep
## Tám bài giải bằng Desmos, từng phím một
:::desmos 1. Hệ phương trình
" If $4x + 3y = 27$ and $2x - y = 1$, what is the value of $x + y$?
1. Dòng 1: `4x+3y=27`. Dòng 2: `2x-y=1`.
2. Bấm giao điểm: $(3, 5)$.
**Đáp án: 8.** Đề hỏi **tổng**, không hỏi $x$.
:::
:::desmos 2. Số nghiệm có tham số
" For what positive value of $k$ does $x^2 + 6x + k = 0$ have exactly one real solution?
1. Gõ `y=x^2+6x+k`, bấm **add slider: k**.
2. Kéo tới khi parabol **chạm** trục $x$.
**Đáp án: 9.** Kiểm tra bằng delta: $36 - 4k = 0$.
:::
:::desmos 3. Phương trình căn
" What is the solution to $\sqrt{3x + 7} = x - 1$?
1. Dòng 1: `y=sqrt(3x+7)`. Dòng 2: `y=x-1`.
2. Chỉ có **một** giao điểm: $x = 6$.
**Đáp án: 6.** Máy tự loại nghiệm ngoại lai $x = -1$, vì hai đồ thị không cắt nhau ở đó.
:::
:::desmos 4. Parabol qua ba điểm
" A quadratic function $f$ satisfies $f(0) = 5$, $f(1) = 2$, and $f(4) = 5$. What is $f(6)$?
1. Tạo bảng ba điểm.
2. Gõ `y1 ~ a x1^2 + b x1 + c`: $a = 1$, $b = -4$, $c = 5$.
3. Gõ `36a+6b+c`.
**Đáp án: 17.**
:::
:::desmos 5. Đường tròn: tâm và bán kính
" What is the radius of the circle $x^2 + y^2 - 6x + 8y = 0$?
1. Gõ nguyên phương trình.
2. Đọc điểm cao nhất $(3, 1)$ và thấp nhất $(3, -9)$.
3. Đường kính 10.
**Đáp án: 5.**
:::
:::desmos 6. Bất phương trình
" Which point satisfies $y > 2x - 3$ and $y \le -x + 6$?
1. Gõ hai bất phương trình, tìm vùng **chồng màu**.
2. Gõ bốn điểm đáp án, ví dụ `(1,2)`: điểm nằm trong vùng chồng là đúng.
Cẩn thận: đường **nét đứt** không thuộc nghiệm.
:::
:::desmos 7. Giá trị lớn nhất
" The function $P(x) = -2x^2 + 80x - 350$ gives a shop's daily profit. What is the maximum profit?
1. Gõ `y=-2x^2+80x-350`.
2. Không thấy đỉnh? Bấm hình cờ lê, đặt $x$ từ 0 đến 50, $y$ từ $-400$ đến 600.
3. Đỉnh $(20, 450)$.
**Đáp án: 450.** Bẫy: 20 là số tạo ra lợi nhuận đó.
:::
:::desmos 8. Kiểm tra biểu thức tương đương
" Which expression is equivalent to $\frac{x^2 - 9}{x^2 + 3x}$ for $x > 0$?
1. Dòng 1: biểu thức gốc.
2. Dòng 2: từng đáp án. `(x-3)/x` đè khít.
**Đáp án: $\frac{x - 3}{x}$.**
:::
%end
@drill Chọn đường ngắn nhất: tay hay máy?
- If $4x + 6 = 22$, what is $2x + 3$? => Tay: chia đôi hai vế, được 11 || $2x + 3$ đúng bằng một nửa $4x + 6$, không cần tìm $x$.
- How many solutions: $2x^2 + 3x + 7 = 0$? => Máy hoặc delta: đồ thị không chạm trục $x$, nên 0 nghiệm || $9 - 56 = -47 < 0$.
- $y = 2.3x + 7.1$ and $y = -1.7x + 15.1$. Find $x$. => Máy: giao điểm có $x = 2$ || Hệ số lẻ thì máy nhanh hơn. Thử lại: $2{,}3 \cdot 2 + 7{,}1 = 11{,}7 = -1{,}7 \cdot 2 + 15{,}1$.
- Which expression equals $(x + a)^2 - a^2$? => Tay: $x^2 + 2ax$ || $(x + a)^2 = x^2 + 2ax + a^2$, bớt $a^2$. Có chữ $a$ nên gõ máy còn lâu hơn.
- What does 45 represent in $C = 45 + 12n$? => Tay: đọc hiểu, đó là phí cố định || $n = 0$ thì $C = 45$. Câu hỏi ý nghĩa thì máy không giúp được.
%deep
:::sum Nhớ sau chương này
- Trước khi gõ, nói được mình tìm **điểm nào**.
- Không thấy đồ thị: chỉnh khung nhìn, đừng kết luận vô nghiệm.
- Giao điểm có hai số. Đọc lại đề hỏi số nào.
:::
%end
