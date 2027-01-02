# Đọc biểu đồ cột và biểu đồ đường
% part: Phần 7: Đào sâu
% desc: Từ hình sang câu: trục, đơn vị, khoảng cách giữa hai đường, và chín câu luyện có biểu đồ
> en A graph can support many true sentences. The question asks for the one that does the job. || Một biểu đồ đỡ được rất nhiều câu đúng. Đề chỉ hỏi câu làm đúng việc được giao.
Chương 9 dạy cách ghép số liệu với luận điểm, dùng **bảng**. Trong đề thật, số liệu còn hiện thành **biểu đồ cột** hoặc **biểu đồ đường**. Cách nghĩ không đổi, nhưng có thêm vài chỗ dễ đọc nhầm.
## Mười lăm giây đầu tiên
1. **Tên biểu đồ**: đang đo cái gì?
2. **Đơn vị**: *percent, thousands, per hour*? Chữ nhỏ trong ngoặc quyết định con số thật.
3. **Chú thích màu**: cột nào, đường nào là nhóm nào?
4. Dừng. Quay lại tìm luận điểm trong đoạn, **chưa đọc số**.
> warn Quên *in thousands* là lỗi đắt nhất: cột cao 40 là 40.000 người. Đề hay đặt một đáp án ghi đúng "40" để đón người quên.
## Biểu đồ cột: so cao thấp
<figure class="bf"><svg viewBox="0 0 400 200" class="fig" role="img" aria-label="Grouped bars: tomatoes 30 and 48, beans 20 and 23 kilograms per row"><path d="M50 170H300" class="g"/><text x="42" y="174" text-anchor="end">0</text><path d="M50 140H300" class="g"/><text x="42" y="144" text-anchor="end">10</text><path d="M50 110H300" class="g"/><text x="42" y="114" text-anchor="end">20</text><path d="M50 80H300" class="g"/><text x="42" y="84" text-anchor="end">30</text><path d="M50 50H300" class="g"/><text x="42" y="54" text-anchor="end">40</text><path d="M50 20H300" class="g"/><text x="42" y="24" text-anchor="end">50</text><rect x="75" y="80" width="40" height="90" style="fill:#2643f5;fill-opacity:0.28;stroke:none"/><text x="95" y="75" text-anchor="middle" style="font-weight:700">30</text><rect x="117" y="26" width="40" height="144" style="fill:#2643f5;fill-opacity:1;stroke:none"/><text x="137" y="21" text-anchor="middle" style="font-weight:700">48</text><text x="116" y="188" text-anchor="middle">Tomatoes</text><rect x="195" y="110" width="40" height="60" style="fill:#2643f5;fill-opacity:0.28;stroke:none"/><text x="215" y="105" text-anchor="middle" style="font-weight:700">20</text><rect x="237" y="101" width="40" height="69" style="fill:#2643f5;fill-opacity:1;stroke:none"/><text x="257" y="96" text-anchor="middle" style="font-weight:700">23</text><text x="236" y="188" text-anchor="middle">Beans</text><path d="M50 170H300" class="ax"/><rect x="312" y="40" width="12" height="12" style="fill:#2643f5;fill-opacity:.28;stroke:none"/><rect x="312" y="62" width="12" height="12" style="fill:#2643f5;stroke:none"/><text x="330" y="50" text-anchor="start">Sprinkler</text><text x="330" y="72" text-anchor="start">Drip</text></svg><figcaption>Yield per Row (kilograms), theo hai cách tưới.</figcaption></figure>
| Luận điểm nói | Nhìn vào đâu |
| nhóm nào nhiều nhất | cột cao nhất **trong cùng một màu** |
| tác dụng của A | hai cột **cạnh nhau** trong cùng một nhóm |
| tác dụng ở X mạnh hơn ở Y | **chênh lệch** của cặp X so với cặp Y |
Ở hình trên, tưới nhỏ giọt giúp cà chua nhiều hơn hẳn đậu. Chứng cứ là **hai khoảng chênh**: cà chua 30 lên 48 (thêm 18), đậu 20 lên 23 (thêm 3). Câu "cà chua tưới nhỏ giọt cho 48, cao nhất biểu đồ" đúng nhưng không nói gì về *giúp nhiều hơn*.
## Biểu đồ đường: nhìn sự thay đổi
<figure class="bf"><svg viewBox="0 0 400 200" class="fig" role="img" aria-label="Two lines: Town A 22, 24, 25 and Town B 10, 20, 30 thousand residents"><path d="M50 170H285" class="g"/><text x="42" y="174" text-anchor="end">0</text><path d="M50 127H285" class="g"/><text x="42" y="131" text-anchor="end">10</text><path d="M50 84H285" class="g"/><text x="42" y="88" text-anchor="end">20</text><path d="M50 41H285" class="g"/><text x="42" y="45" text-anchor="end">30</text><path d="M50 170H285" class="ax"/><text x="60" y="188" text-anchor="middle">2000</text><text x="165" y="188" text-anchor="middle">2010</text><text x="270" y="188" text-anchor="middle">2020</text><path d="M60 75.4L165 66.8L270 62.5" class="cv" style="stroke:#c4244f"/><circle cx="60" cy="75.4" r="4" style="fill:#c4244f"/><circle cx="165" cy="66.8" r="4" style="fill:#c4244f"/><circle cx="270" cy="62.5" r="4" style="fill:#c4244f"/><path d="M60 127L165 84L270 41" class="cv" style="stroke:#2643f5"/><circle cx="60" cy="127" r="4" style="fill:#2643f5"/><circle cx="165" cy="84" r="4" style="fill:#2643f5"/><circle cx="270" cy="41" r="4" style="fill:#2643f5"/><text x="60" y="66.4" text-anchor="middle">22</text><text x="165" y="57.8" text-anchor="middle">24</text><text x="270" y="80.5" text-anchor="middle">25</text><text x="60" y="145" text-anchor="middle">10</text><text x="165" y="102" text-anchor="middle">20</text><text x="270" y="32" text-anchor="middle">30</text><text x="296" y="68.5" text-anchor="start" style="fill:#c4244f;font-weight:700">Town A</text><text x="296" y="43" text-anchor="start" style="fill:#2643f5;font-weight:700">Town B</text></svg><figcaption>Residents (in thousands), 2000 đến 2020.</figcaption></figure>
| Hình dáng | Nói bằng tiếng Anh |
| đi lên, xuống | *rose, fell, increased, declined* |
| gần như nằm ngang | *remained steady, changed little* |
| dốc hơn trước | *rose more sharply, at a faster rate* |
| hai đường xa nhau dần | *the gap widened, diverged* |
| hai đường lại gần nhau | *the gap narrowed, converged* |
| hai đường cắt nhau | *overtook, surpassed* |
Ở hình trên, thị trấn B vượt thị trấn A giữa năm 2010 và 2020. Muốn nói B **đuổi kịp**, cần cả lúc đầu (A cao hơn) lẫn lúc sau (B cao hơn). Chỉ nói năm 2020 thì mới được nửa câu chuyện.
> think Đường **đi lên** và đường **dốc hơn** là hai chuyện khác nhau. Một đường có thể vẫn tăng mà tăng **chậm lại**: *continued to rise, but more slowly*.
## Tăng bao nhiêu, và tăng gấp mấy
Từ 20 lên 30 là tăng **10 đơn vị**, và tăng **50 percent**. Từ 80 lên 95 là tăng 15 đơn vị, nhưng chưa tới 19 percent. Nhóm tăng nhiều đơn vị hơn có thể tăng **ít phần trăm** hơn.
| Chữ trong luận điểm | Phép tính |
| rose by more, larger gain, difference | trừ |
| relative to, compared with its original level, proportionally | chia |
| doubled, three times as many | chia |
%deep
## Hai câu giải mẫu, từng bước nghĩ
:::type Câu 1: chỗ trống giao hai việc
Dùng biểu đồ cột ở đầu chương.
" A farm compared two ways of watering. Drip watering helped both crops, but the benefit was far from equal: ______
1. Từ chìa khóa: *benefit* (hiệu số) và *far from equal* (hai hiệu số khác xa).
2. Cần: cà chua thêm bao nhiêu, đậu thêm bao nhiêu.
| Lựa chọn | Xét |
| it added 18 kilograms per row for tomatoes but only 3 for beans. | **Đúng.** Hai lợi ích đặt cạnh nhau. |
| with drip watering, tomatoes yielded 48 kilograms per row and beans yielded 23. | So hai **mức**, không so hai lợi ích. |
| tomatoes yielded more than beans with either way of watering. | Cà chua vốn đã nhiều hơn, không phải nhờ cách tưới. |
| drip watering raised the yield of tomatoes from 30 to 48 kilograms per row. | Mới có một cây, chưa thấy *far from equal*. |
:::
:::type Câu 2: số liệu làm yếu một kết luận
Dùng biểu đồ đường ở đầu chương. Năm 2010, thị trấn B mở một trường đại học; thị trấn A không có.
" A student concludes that the university is what made Town B grow. Which fact from the graph would most weaken this conclusion?
1. Kết luận: trường **là nguyên nhân**.
2. Muốn làm yếu: B đã tăng như vậy **trước khi** có trường.
3. Nhìn đường B trước 2010: từ 10 lên 20 trong mười năm, rồi 20 lên 30 trong mười năm sau. **Cùng tốc độ.**
**Đáp án**: *Town B gained about as many residents from 2000 to 2010 as it did from 2010 to 2020.* Bẫy: *Town B had more residents than Town A in 2020*. Đúng, nhưng không nói vì sao.
:::
%end
@drill Cần đọc những số nào trên biểu đồ?
- The gap between the two cities widened after 2015. => Cả hai thành phố, ở 2015 và ở một năm sau đó: bốn số || *Gap* là hiệu; *widened* so hai hiệu.
- Sales were highest in the month when the price was lowest. => Tháng có doanh số cao nhất, và giá của mọi tháng || Phải chắc rằng đó đúng là tháng giá thấp nhất.
- The new drug worked faster, though not better in the end. => Hai nhóm ở lúc đầu và ở lúc cuối || Lúc đầu khác nhau, lúc cuối gần bằng nhau.
- Rainfall continued to rise, but more slowly. => Hai mức tăng liên tiếp || Mức tăng sau vẫn dương nhưng nhỏ hơn mức trước.
- Only one of the four parks lost visitors. => Cả bốn công viên, hai năm || *Only one* buộc phải kiểm tra ba công viên còn lại.
@drill Đúng hay sai, theo hai biểu đồ đầu chương?
- Drip watering more than doubled the yield of tomatoes. => Sai || 30 lên 48 chỉ gấp 1,6 lần.
- Beans gained 15 percent from drip watering. => Đúng || $3 \div 20 = 0{,}15$.
- Town A lost residents between 2000 and 2020. => Sai || Đường A vẫn đi lên, chỉ chậm hơn: 22 rồi 24 rồi 25.
- In 2020, Town B had about 30 residents. => Sai || Đơn vị là **nghìn**: khoảng 30.000.
:::sum Nhớ sau chương này
- Tên, đơn vị, màu; rồi quay lại tìm luận điểm.
- *Gap, benefit, effect* là **hiệu**. So hai hiệu thì cần bốn số.
- *Relative to* thì chia, đừng trừ.
- Câu đúng số mà chỉ làm **nửa việc** là bẫy phổ biến nhất.
:::
@qs Khởi động: r.y3.1 r.y3.2 r.y3.3 r.y3.4
@qs Khó hơn: r.y3.5 r.y3.6 r.y3.7
@qs Vượt đề thật: r.y3.8 r.y3.9
