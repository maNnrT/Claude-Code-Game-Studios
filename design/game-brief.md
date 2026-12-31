# Game Brief: Thạch Tách Đôi

## In your words
"https://www.blockpuzzle.dev/ cook ra 1 bản như này, nhưng ít kinh di hơn"
"tôi muốn có 1 thuật toán để đảm bảo sinh ra những level có thể giải được, và phải có gợi ý"
After play: "bổ sung mục daily challenge, bảng xếp hạng, sắp xếp  theo thời gian"
After play: "gợi ý thì phải gợi ý miếng nào ở chỗ nào luôn"
After play: "deploy lên vercel", "Kèm bảng điểm chung"

**Pitch:** Xếp những miếng thạch biết cười vào khay cho kín; miếng nào to quá thì tách làm đôi, thành hai bé thạch vui vẻ. *(guessed)*

**Genre:** xếp hình logic (logic-puzzle)

**Controls:** Kéo thả bằng chuột hoặc ngón tay, không xoay khối; bấm dao rồi vuốt dọc theo đường nối để tách.

**Question:** Bỏ máu me rồi thì cắt và xếp có còn vui không? *(guessed)*

**Hooks:** Tách không làm đau ai: miếng thạch rung lên, "póc" một tiếng, và nửa mới cũng có mặt riêng. *(guessed)*

**Intent:** soft or no failure *(guessed)*

## Look and references
- Look: thạch trong bóng, bo tròn, màu trái cây; bàn bếp gỗ buổi sáng, nắng xiên. Mỗi dáng khối có nét mặt riêng. Mọi thứ đều vẽ, không emoji. *(guessed)*
- References: Block Puzzle của 혐규 (khay, số lần cắt có hạn, dọn phần dư).
- View: 2D · Camera: cố định, khay vừa cửa sổ. *(guessed)*

## First minute
Màn 1: khay 4x4 và 5 miếng thạch, 3 miếng vừa khít, 2 miếng dư đem đi ngủ trong giỏ. Màn 2 đưa ra con dao và một lần tách. Hai màn này làm tay; từ màn 3 là tự sinh. *(guessed)*

## Challenge
Từ màn 3 phải tính trước khi tách, vì tách sai chỗ là không xếp kín được. Làm lại miễn phí. Các màn sau khay to hơn (đến 6x6) và có 2 lần tách. *(guessed)*

## Core loop
- Nhìn chỗ trống và các miếng thạch
- Xếp miếng vừa, tách miếng quá to đúng chỗ
- Khay kín thì cho miếng dư đi ngủ trong giỏ
- Sang màn mới khó hơn; kẹt thì hoàn tác, xin gợi ý hoặc chơi lại màn

## Goal & fail state
- Qua 10 màn khó dần là hoàn thành, sau đó chơi tiếp vô tận nếu thích. Kẹt thì chơi lại màn đó, không có màn hình thua. *(guessed)*

## Features
- [x] Thuật toán sinh màn từ lời giải, bộ giải kiểm tra lại: màn nào cũng giải được, và phải tách mới giải được
- [x] Gợi ý chỉ luôn miếng nào đặt ở chỗ nào (và tách theo đường nào), tính từ khay hiện tại, báo được ngõ cụt và lần tách sai
- [x] Kéo thả hít vào ô, có bóng mờ báo chỗ đặt
- [x] Tách thạch, giới hạn số lần
- [x] Giỏ ngủ cho miếng dư
- [ ] Nét mặt và âm thanh vui, có nút tắt tiếng
- [x] Hoàn tác (cả lần tách) và chơi lại màn
- [x] Thử thách hằng ngày: mỗi ngày một màn chung, tính giờ, mỗi gợi ý cộng 30 giây, tính lần xong đầu tiên
- [x] Bảng xếp hạng theo ngày và của riêng tôi, xếp theo thời gian từ nhanh đến chậm; bảng chung trên bản Vercel (người chơi tự nhập tên) và khi mở từ link claude.ai

## Keep
-

## Avoid
- Kinh dị: máu, la hét, mặt sợ hãi hay đau đớn, thùng rác
- Tên, hình, nhân vật và giao diện của Block Puzzle gốc

## Out of scope
- Chống gian lận điểm: máy chủ chỉ chặn số vô lý và ghi dồn dập, không chứng minh được thời gian
- Kiểm tra trên điện thoại thật: cảm ứng có nhưng chưa kiểm tra

## Build order
1. Trọn 10 màn, từ mở đầu đến kết thúc, với bộ sinh màn, tách và gợi ý
2. Chỉnh cảm giác sau khi chơi

---
**Kill condition:** Nếu sau hai vòng chỉnh mà việc tách vẫn chỉ như làm bài tập. *(guessed)*

**Who it's for / what they feel:** Người thích giải đố nhẹ nhàng, thấy mình thông minh và được cười. *(guessed)*

**Games you love / don't:** Block Puzzle (thích xếp và cắt; không thích phần kinh dị).
