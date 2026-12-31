# Systems of two linear equations
% part: Phần 2: Algebra
% desc: Hệ hai phương trình: ba cách giải, và ba khả năng về số nghiệm
> en Two lines meet once, never, or everywhere. The coefficients tell you which.
## Ba cách, chọn theo hình dạng
| Hệ trông thế nào | Cách nhanh nhất |
| Một phương trình đã là $y = ...$ | Thế (substitution) |
| Hệ số của một ẩn bằng hoặc đối nhau | Cộng, trừ (elimination) |
| Số xấu, số thập phân | Desmos: gõ y như đề |
| Hỏi $x + y$ hay $3x - y$ | Cộng hoặc trừ hai phương trình trước, có khi ra ngay |
> think Đề hỏi $x + y$ chứ không hỏi $x$? Đừng giải vội. Cộng hai phương trình và xem có ra bội số của $x + y$ không.
## Số nghiệm
Nhân để hệ số của một ẩn giống nhau, rồi so:
| Vế trái | Vế phải | Kết quả |
| khác nhau | | một nghiệm |
| giống nhau | khác nhau | no solution, hai đường song song |
| giống nhau | giống nhau | infinitely many, hai đường trùng nhau |
Với $ax + by = c$ và $dx + ey = f$: vô nghiệm khi $\frac{a}{d} = \frac{b}{e} \ne \frac{c}{f}$.
## Bài toán lời văn
Hầu như luôn có hai câu: một câu đếm **số lượng**, một câu đếm **tiền hoặc khối lượng**.
" A bakery sold 26 muffins and cakes. Muffins cost ¤3, cakes cost ¤9, and sales were ¤126.
Thành $m + c = 26$ và $3m + 9c = 126$.
> warn Đọc lại câu hỏi sau khi giải: *how many muffins*, *how many cakes*, hay *how many more*. Cả ba con số đều có trong bốn đáp án.
%deep
## Năm dạng câu trong đề
:::type Dạng 1: Hỏi thẳng một tổ hợp
**Dấu hiệu**: *what is the value of x + y*.
" If $5x + 2y = 31$ and $2x + 5y = 25$, what is the value of $x + y$?
1. Cộng hai phương trình: $7x + 7y = 56$.
2. $x + y = 8$.
**Đáp án: 8.** Không cần tìm riêng $x$ và $y$.
:::
:::type Dạng 2: Hằng số để hệ vô nghiệm
**Dấu hiệu**: *the system has no solution*, có chữ $a$ hoặc $k$.
" In the system $6x - 9y = 5$ and $kx + 12y = 7$, $k$ is a constant. The system has no solution. What is $k$?
1. Cùng hệ số góc: $\frac{6}{k} = \frac{-9}{12}$.
2. $-9k = 72$, nên $k = -8$.
3. Kiểm tra vế phải: $\frac{5}{7} \ne \frac{-9}{12}$, đúng là song song.
**Đáp án: −8.** Bẫy: 8, quên dấu trừ.
:::
:::type Dạng 3: Hai loại, hai tổng
**Dấu hiệu**: một câu đếm số lượng, một câu đếm tiền.
" A museum sold 210 tickets for a total of ¤2,280. Adult tickets cost ¤14 and student tickets cost ¤8. How many student tickets were sold?
1. $a + s = 210$ và $14a + 8s = 2280$.
2. Nếu tất cả là vé học sinh thì được $1680$. Thiếu $600$. Mỗi vé người lớn thêm 6, nên $a = 100$.
3. $s = 110$.
**Đáp án: 110.** Bẫy: 100 là số vé người lớn.
:::
:::type Dạng 4: Ý nghĩa của nghiệm
**Dấu hiệu**: đồ thị hai đường, hỏi giao điểm nghĩa là gì.
" Two tanks are being filled. The equations $y = 3x + 20$ and $y = 5x + 8$ give the number of gallons $y$ in each tank after $x$ minutes. The graphs intersect at $(6, 38)$. What does this mean?
**Đáp án**: after 6 minutes, both tanks contain 38 gallons. Bẫy: *both tanks fill at the same rate*. Tốc độ là 3 và 5, không bao giờ bằng nhau.
:::
:::type Dạng 5: Vô số nghiệm với hai hằng số
**Dấu hiệu**: *infinitely many solutions*, hai chữ $a$, $b$.
" The system $ax + 3y = 12$ and $10x + by = 60$ has infinitely many solutions. What is the value of $a + b$?
1. Vế phải gấp 5 lần, nên mọi thứ đều gấp 5.
2. $5a = 10$ cho $a = 2$; $b = 15$.
**Đáp án: 17.**
:::
> desmos Gõ hai phương trình **y như đề**, không cần rút $y$. Bấm vào giao điểm để đọc tọa độ. Hệ có $k$: tạo slider, kéo đến khi hai đường không cắt.
%end
@drill Bao nhiêu nghiệm?
- $y = 2x + 1$ và $y = 2x - 4$ => Không || Cùng hệ số góc, khác giao điểm.
- $2x + 3y = 6$ và $4x + 6y = 12$ => Vô số
- $x + y = 5$ và $x - y = 1$ => Một: $(3, 2)$
- $3x - y = 2$ và $6x - 2y = 5$ => Không
@ex r.ma.7
@ex r.ma.8
%deep
:::sum Nhớ sau chương này
- Hỏi tổ hợp thì cộng, trừ trước.
- Vô nghiệm: tỉ lệ hệ số bằng nhau, vế phải thì không.
- Đọc lại xem đề hỏi loại nào.
:::
%end
@qs Bài luyện chương 7: m.sya.11 m.sye.12 m.syb.13.s m.syc.14.s m.syd.15.s m.syf.16.s
