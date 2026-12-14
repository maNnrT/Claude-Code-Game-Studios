# Game Brief: Ash Between Us (Tro Tàn Giữa Chúng Ta)

## In your words

> game metroidvania, với 2 nhân vật chính là kẻ thù, nhưng không nhân vật nào là người ác, chỉ là những con người cố gắng sống sót trong 1 thế giới hậu tận thế, thế giới hậu tận thế sau chiến tranh hạt nhân, với những con quái vật gớm ghiếc, nhân vật 1 là 1 người cha muốn bảo vệ con gái, nhân vật 2 là 1 người đàn ông đã mất tất cả và giờ là 1 kẻ lang bạt, mỗi 1 nhân vật đều có kỹ năng đặc trưng gắn liền với xuất thân/thiết lập của họ, nhân vật 1 lối chơi đặc trừng là ẩn nấp, lén lút, nhân vật 2 có lối chơi chiến đấu cận chiến mạnh mẽ, game có nhiều cái kết, lựa chọn của người chơi khi điều khiển nhân vật này có thể ảnh hưởng đến nhân vật kia

1. Hai nhân vật: Chơi lần lượt theo cốt truyện, như tlou 2 hay re requiem
2. Ảnh hưởng chéo: c (cả trạng thái thế giới lẫn cách đối xử với người kia)
3. Kết thúc: 1 vài cuộc đụng độ của 2 nhân vật sẽ ảnh hưởng đến kết thúc của thế giới, còn con đường của từng nhân vật sẽ được quyết bởi hành trình của riêng nhân vật đó
4. Lối chơi: bộ kỹ năng của người cha sẽ khuyến khích lén lút, bộ kỹ năng của kẻ lang bạt sẽ khuyến khích chiến đấu trực diện, nhưng không nhân vật nào bị giới hạn cách chơi
5. Độ khó: chết thì sẽ quay về điểm nghỉ, không mất gì, game dễ thôi, nhưng vẫn có những màn chơi đẩy độ khó lên cao (1 chút thôi) để tạo sự căng thẳng, hồi hộp cần thiết
6. Lớn lên: thiết kế theo kiểu lock-key, nhân vật này có thể mở đường cho nhân vật kia, nhưng nếu bỏ qua thì vẫn có con đường khác để đi, hoặc 1 con đường nhưng nhân vật kia phải làm nhiều việc hơn để đi được con đường đó
7. Look: vẽ tay như hades và hades 2
8. Slice: 1 phiên chơi ngắn cho cả 2 nhân vật đi, có thể đổi qua lại, 2 màn chơi được thiết kế để có thể đi cả theo hướng lén lút hoặc chiến đấu trực diện

**Pitch:** Hai người sống sót đi qua cùng một khu đổ nát nhiễm xạ, lần lượt theo chương — và mỗi cánh cửa bạn nạy mở hay chặn lại khi chơi người này sẽ nằm nguyên đó chờ người kia.

**Genre:** metroidvania × lén lút (mashup)

**Controls:** ←/→ hoặc A/D đi · Space nhảy · S/↓ ngồi thấp (đi im tiếng) · J ra đòn · K kỹ năng đặc trưng · E tương tác (ghế nghỉ, nạy, nhặt) · Tab bản đồ *(guessed)*

**Question:** Việc một nhân vật mở hay chặn đường cho nhân vật kia có khiến người chơi thật sự dừng lại cân nhắc không? *(guessed)*

**Hooks:** Hai nhân vật là kẻ thù của nhau mà không ai là kẻ ác · việc bạn làm ở chương này nằm lại trong thế giới và chương sau phải sống với nó · kỹ năng khuyến khích một lối chơi nhưng không khóa cứng lối nào.

**Intent:**

## Look and references

- Look: 2D vẽ tay, nét mực dày và mảng sơn phủ, đặt trong tro bụi hậu hạt nhân. Nhân vật và quái là chỗ sáng/tối rõ nhất màn hình, nền giữ trong dải hẹp hơn; viền sáng hổ phách tách người khỏi nền. Hình khối: người gầy, góc cạnh, vai lệch; quái phình và sai tỉ lệ. Bảng màu: tro xám-xanh (nền), vàng-xanh bệnh (vùng nhiễm xạ), hổ phách ấm (đèn, ghế nghỉ — chỗ an toàn), đỏ son *chỉ* cho nguy hiểm và máu; bóng ngả lạnh, sáng ngả ấm. Chi tiết dồn vào mặt, bàn tay và vũ khí; nền để thưa sau chỗ chơi. Một mật độ nét, một luật viền, một kiểu đổ bóng. Nét riêng: tro bay chậm trôi ngang màn hình suốt, dày thêm khi có quái gần. Mọi hình đều vẽ, không emoji, không hình tròn trơn.
- References: Hades & Hades II (nét mực, mảng sơn, viền sáng) · The Last of Us Part II (chuyển chương giữa hai người đối đầu) · Hollow Knight (ghế nghỉ, bản đồ tự lấp dần).
- View: 2D · Camera: `follow2d`, nhìn ngang; camera dẫn theo hướng đi, đứng yên qua các cú nhảy thường, dừng ở mép mỗi phòng.

## First minute

*(guessed)* Mở ra ở một ghế nghỉ dưới hầm: người cha đang quấn áo quanh con gái ngủ. Không có chữ dạy — con bé ho một tiếng, và luồng gió kéo tro về phía lối ra bên phải. Bạn đi, học nhảy qua một khe nứt sàn. Hành lang sau đó có con quái đầu tiên: Kẻ Nghe, mù, đi theo tiếng động — chạy thì nó quay phắt lại, ngồi thấp (S) thì vòng tròn tiếng động quanh chân bạn co lại và nó đi lướt qua. Cuối hành lang là một cửa cuốn kẹt nửa chừng; bấm E để nạy, cửa bật mở rất to, Kẻ Nghe lao tới, bạn chui lọt và cửa sập sau lưng. Màn hình dừng một nhịp, một dòng chữ nhỏ: "Cửa cuốn khu B — đã mở." Đó là mối nối: nó mở cho bạn, và nó cũng sẽ mở sẵn cho gã lang bạt ở chương sau — kể cả khi bạn không muốn vậy.

## Challenge

Nguy hiểm thật đến trong 60–90 giây đầu (Kẻ Nghe ở hành lang mở màn). Nhìn chung game dễ: chết là về ghế nghỉ gần nhất, không mất gì, không có game over. Hai chỗ siết độ khó (một chút thôi): giữa chương người cha, một phòng có hai Kẻ Nghe và một Chó Tro *nhìn được* — không đánh thắng nổi cả ba, phải tính đường; và trong chương gã lang bạt, một Kẻ Ôm bọc giáp chặn lối hẹp, phải đỡ-phản đúng nhịp mới qua. Về sau quái không mạnh thêm, mà đứng chung với nhau theo kiểu khó chịu hơn.

## Core loop

- Vào một khu mới: đọc quái và địa hình, chọn lén qua hay đánh xuyên qua — cả hai đều đi được
- Mở được một lối (nạy cửa, đạp vỡ vật cản, hạ con chặn đường) → bản đồ co lại, ghế nghỉ gần hơn
- Lối bạn mở, hoặc bỏ qua, nằm lại trong thế giới → chương của nhân vật kia gặp đúng cái đó
- Hai người đụng nhau → một lựa chọn → thế giới nghiêng về một trong ba cái kết
- Chết → ghế nghỉ gần nhất, không mất gì → thử một đường khác

**Leads:** bản đồ, cổng khóa, ghế nghỉ và bản đồ tự lấp — metroidvania · tầm nhìn, tiếng động và báo động của quái — lén lút · nhịp ra đòn và đỡ-phản — metroidvania · cấu trúc chương và cách chuyển nhân vật — lời bạn (TLOU 2) · lock-key chéo giữa hai nhân vật — lời bạn.

## Goal & fail state

- Đưa cả hai nhân vật qua khu Trạm B *(guessed)* tới cuộc đụng độ cuối, và thấy một trong ba cái kết của thế giới. Chết chỉ đưa bạn về ghế nghỉ gần nhất, không mất gì. Một phiên trọn vẹn khi bạn chơi hết cả hai chương và xem xong cái kết.

## Features

- [x] Hai chương chơi lần lượt theo cốt truyện — người cha, rồi gã lang bạt — qua cùng một khu
- [x] Trạng thái thế giới mang sang: cửa mở/chặn, quái còn sống/đã chết, thuốc đã lấy; chương sau gặp đúng cái bạn để lại
- [x] Bộ kỹ năng riêng, không khóa lối chơi: người cha (ngồi thấp im tiếng, ném gạch đánh lạc hướng, nạy cửa) · gã lang bạt (đòn nặng, đỡ-phản, đạp vỡ vật cản)
- [x] 4 loại quái, mỗi loại một bóng dáng và một kiểu đe dọa khác nhau: Kẻ Nghe (mù, theo tiếng) · Chó Tro (nhìn, nhanh) · Kẻ Ôm (bọc giáp, chặn lối) · Mẹ Bào Tử (đứng yên, nhả khí độc) *(guessed — tên và loại)*
- [x] Nón nhìn vẽ trên sàn + vòng tiếng động quanh người chơi; con quái thoáng thấy bạn thì dấu nghi ngờ đầy dần, không báo động ngay
- [x] Ghế nghỉ (hồi máu, lưu, đánh dấu lối còn khóa) + bản đồ tự lấp dần theo từng phòng
- [x] Lock-key chéo: 3 chỗ nhân vật này mở đường cho nhân vật kia, mỗi chỗ đều có đường vòng đi được nhưng tốn công hơn
- [x] 3 cái kết của thế giới, quyết bởi 2 cuộc đụng độ giữa hai người cộng với cảnh cuối *(inferred (strong))*

## Your systems

- lén lút, ẩn nấp · in the slice
- chiến đấu cận chiến mạnh mẽ · in the slice
- kỹ năng đặc trưng gắn với xuất thân từng nhân vật · in the slice
- lựa chọn của nhân vật này ảnh hưởng nhân vật kia · in the slice
- nhiều cái kết · in the slice
- thiết kế lock-key, mở đường cho nhau · in the slice
- cốt truyện chuyển chương giữa hai nhân vật · in the slice
- con gái người cha · thin stand-in *(guessed)*

## Keep

-

## Avoid

- Không ai là kẻ ác: không nhân vật phản diện, không bên đúng bên sai
- Không khóa cứng lối chơi: không bắt người cha chỉ được lén, không bắt gã lang bạt chỉ được đánh
- Tên, nhân vật, logo và nghệ thuật cụ thể của Hades / Hades II — chỉ mượn hướng vẽ tay nét mực

## Out of scope

- Bản đồ lớn nhiều khu với nhiều kỹ năng: grow it
- Trùm canh mỗi kỹ năng mới: change it after play
- Phòng bí mật sau bức tường trông lạ: change it after play
- Dịch chuyển nhanh giữa các ghế nghỉ: change it after play
- Huy hiệu/bùa làm đổi kỹ năng: add it as a feature
- Con gái đi theo như bạn đồng hành không bao giờ làm lộ bạn: add it as a feature
- Nhiều lối giải cho mọi tình huống, bằng nói chuyện, dụng cụ hay vũ lực: grow it
- Thế giới thứ hai sau khi kết thúc: grow it

## Build order

1. (Lát cắt) Đi, nhảy, ngồi thấp + một phòng + một Kẻ Nghe với nón nhìn và vòng tiếng động — chứng minh lén lút đã tay
2. Đòn nặng và đỡ-phản của gã lang bạt trong đúng phòng đó — chứng minh cả hai lối chơi đều qua được
3. Ghế nghỉ, bản đồ tự lấp, chết-quay-về
4. Khu Trạm B đầy đủ: 4 loại quái, 3 chỗ lock-key chéo
5. Trạng thái thế giới mang sang giữa hai chương
6. Hai cuộc đụng độ + cảnh cuối + 3 cái kết
7. Âm thanh, hạt tro, nét mực và mảng sơn phủ

---

**Kill condition:** Nếu sau hai vòng chỉnh mà chuyện "mở đường cho người kia" vẫn không khiến người chơi dừng lại cân nhắc, thì cái móc câu này không có thật. *(guessed)*

**Who it's for / what they feel:** Người thích metroidvania có câu chuyện nặng, muốn ra khỏi game với cảm giác day dứt vì hiểu được cả hai phía. *(guessed)*

**Games you love / don't:** Love Hades & Hades II (nét vẽ tay) · The Last of Us Part II (hai phía, không ai là kẻ ác) · Resident Evil Requiem (chuyển nhân vật theo chương).
