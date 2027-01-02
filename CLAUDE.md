# Ghi chú làm việc cho Claude – web tài liệu Mr. Anh Đinh

Đọc file này trước khi sửa repo. Trả lời thầy bằng tiếng Việt. Thầy muốn Claude tự sửa, commit và push.

## Repo và cách push
- Repo `andydinhteacher/tailieutienganhanhdinh`, web: https://andydinhteacher.github.io/tailieutienganhanhdinh/
- Push: `git -c push.negotiate=true push origin HEAD:main`. Commit message tiếng Việt.
- CSS là Tailwind build sẵn: `tailwind.css?v=...` (đổi `v` khi build lại). Có GitHub Action tự build lại CSS.
- Kiểm tra bằng Playwright + `/usr/bin/google-chrome`, chạy server local; máy làm việc không ra được Internet nên chặn request ngoài.

## Các trang
- `index.html` – trang bán: giỏ hàng, VietQR VietinBank **109889005304** (DINH HOANG TUAN ANH, BIN 970415). Ưu đãi: 2 bộ −5%, từ 3 bộ −10%; combo theo mã CK trong mảng `COMBOS` (hiện: đủ 4 bộ `L6..L9 BoTro HK1` −15%, đủ 4 bộ `L6..L9 BoTro HK2` −15%, 4 bộ Listening `L6 Listening`+`L7 ListenPr`+`L8 Listening`+`L9 Listen36` giá trọn gói 799k qua trường `total`, 4 bộ TS10 HCM 27-28 `TS10 HCM B1..B4` giá trọn gói 789k (khớp dòng combo `TS10 HCM80` trong Sheet, đổi giá thì sửa cả hai; dòng này nằm trong `NO_BULK_CODES` nên không được giảm thêm 5/10%; trường `scope` thay chữ "lớp 6-7-8-9" trên nút), 2 tập C1 MCQ `C1 MCQ T1`+`C1 MCQ T2` giá trọn gói 349k (khớp dòng combo `C1 MCQ800` trong Sheet, cũng nằm trong `NO_BULK_CODES`; đổi giá thì sửa cả hai), 2 tập A2–B1 MCQ THCS `A2B1 MCQ T1`+`A2B1 MCQ T2` giá trọn gói 349k (tương tự, dòng combo `A2B1 MCQ800`), các bộ khác trong giỏ vẫn theo mốc 5/10%). Nút đỏ chọn nhanh combo trong khung ưu đãi (`renderComboButtons`, vẽ từ `COMBOS`): bấm là chọn đủ bộ, mở luôn đơn + QR; tự ẩn nếu Sheet thiếu bộ. Đủ combo thì nội dung CK ghi mã chung `ck` trong `COMBOS` (vd `Combo BoTro HK1 L6789`). Giá kiểu …9k. Dải "Mới cập nhật". Trong từng tab lớp, tài liệu còn nhãn "Mới" tự lên đầu, ngày mới nhất trước (`newFirst`); tab "Tất cả" giữ thứ tự Sheet. `?q=` để tìm sẵn.
- `bai-tap-online.html` – MỘT trang duy nhất, tab theo lớp (6–12). Dữ liệu ở mảng `LEVELS` trong file. Lớp 8, 9 là link Azota; lớp 6, 7, 10, 11, 12 làm trên web (`lam-bai.html?id=...`).
- `lam-bai.html?id=<tên>` – trang làm bài chung, đọc `quiz/<tên>.json`. Đảo câu trong từng phần, đảo phương án (trừ câu `fixed`), chấm điểm /10, giải thích, "Làm lại câu sai", lưu điểm cao nhất (localStorage).
- `toeic-part5.html?set=rc2027|ets2027|dec2026|ets2023` – TOEIC Part 5 online (46 đề, bộ đầu mảng `SETS` là bộ mở mặc định). Bộ `rc2027` = 10 test câu mới soạn theo dạng RC 2027: `quiz/toeic-rc2027-test01..10.json`. Mỗi đề trong `tests` là link Azota (chuỗi) hoặc `{ url: "lam-bai.html?id=...", lbl, num, web: true }` cho đề làm trên web (mở cùng tab). Đề web của TOEIC: `quiz/toeic-ets2027-b01-de01..05.json` (Bộ 01) và `b02-de06..10` (Bộ 02), `b03-de11..15` (Bộ 03 ETS 2027 Vocab); thêm bộ mới thì nối vào CUỐI mảng `tests` (tiến độ học sinh lưu theo số thứ tự) và sửa tổng số đề ở `toeic-part5.html` + `bai-tap-online.html`, JSON có thêm `level`, `back`, `backText`, `upsellQ` để lam-bai.html không hiện "Lớp". Đề nguồn: `/mnt/project-files/toeic-part5-vocab-plan/json/deNN.json` của channel toeic-anh-đinh (bộ k = đề 5k-4..5k).
  - Trang bán chỉ để MỘT thẻ TOEIC online (Sheet, mã CK `TOEIC P5 Onl`, link `toeic-part5.html` không kèm `?set=`). Thêm bộ mới thì sửa số đề + ngày "Mới" ở dòng đó, đừng thêm dòng mới.
- `seasonal.js` – giao diện lễ hội tự bật 01/12–01/01, tự tắt (sửa file thì đổi `?v=` ở `index.html` + `bai-tap-online.html`). `?xmas=1` / `?xmas=0` để thử. Đã gỡ hẳn tuyết rơi (10/12/2026, thầy thấy rối mắt) – đừng thêm lại.

## Định dạng quiz JSON (`quiz/*.json`)
```json
{"id":"lop7-unit4","title":"Unit 4: Music and Arts","grade":"7","series":"Global Success",
 "sections":[{"instr":"Mark the letter ...","qs":[{"q":"câu hỏi","opts":["A","B","C","D"],"a":0,"ex":"giải thích tiếng Việt"}]}]}
```
- `[[...]]` trong `q` hoặc `opts` = phần gạch chân. `u: "ea"` = gạch chân lần xuất hiện đầu của chữ đó trong mỗi phương án (`"s$"` = lần cuối, cho đuôi -s/-es).
- Câu tìm lỗi sai: 4 phần `[[...]]` trong `q`, `opts` là 4 phần đó theo thứ tự, thêm `"fixed": true` (không đảo phương án, hiện chữ A–D dưới phần gạch chân).
- Giải thích không được nhắc chữ cái đáp án (vì phương án bị đảo); bỏ tiền tố kiểu "Đáp án C.".
- Đặt tên: `lop<lớp>-unit<n>` hoặc `lop<lớp>-hk1-de<n>`. Thêm mục vào `LEVELS` trong `bai-tap-online.html` (meta "30 câu · có giải thích").

## Đọc đề docx của thầy trên Drive
- Drive `read_file_content` làm MẤT gạch chân. Muốn giữ gạch chân: dùng Google Docs `read_doc` với ID file docx (kết quả lớn tự lưu ra file), rồi duyệt `textRun.textStyle.underline` để bọc `[[...]]`.
- Đối chiếu đáp án trong phần giải chi tiết với bảng đáp án; soát lại câu phát âm/trọng âm trước khi đưa lên.

## Google Sheet
- Sheet bán hàng "Tài liệu Tiếng Anh - Mr. Anh Đinh" `1aCkgQ7NsVVOivbIjAeC_KF9pZ_3dOgPbGT-CJ4WeqCU`, tab "Kho dữ liệu": A STT, B Khối lớp, C Tên, D Đơn giá, E Link Demo, F Ghi chú, G Mã CK.
  - **Mã CK** (cột G): mã ngắn không dấu (~≤12 ký tự, vd `L9 BoTro HK2`) ghép vào nội dung chuyển khoản sau SĐT. Thêm bộ mới thì điền luôn cột G. Trống thì web tự tạo "L<lớp> M<id>".
  - Apps Script (gắn với Sheet, Extensions → Apps Script) trả JSON `materials` có thêm `code` = cột G. Sửa script xong phải Deploy → Manage deployments → Edit → New version.
  - **KHÔNG ghi vào cột A** (A2 là `=SEQUENCE(COUNTA(C2:C))`, ghi vào là lỗi #REF!).
  - Ghi chú "Mới" hoặc "Mới dd/mm" (hết hạn sau 30 ngày).
  - Giá mở bán có hạn: Đơn giá giữ giá GỐC, Ghi chú thêm `KM 349k đến 03/01/2027` (phải đủ năm; `applyPromos` trong index.html). Web gạch giá gốc, giỏ hàng + QR tính giá KM, hết ngày đó (giờ VN) tự về giá gốc. Giảm không thời hạn thì chỉ ghi `KM 449k` (web hiện "Giảm 499k xuống 449k"), hết giảm thì xóa. Tab "Báo giá & Đặt hàng" vẫn lấy giá gốc.
  - Tab "Báo giá & Đặt hàng" dùng công thức INDEX từ Kho dữ liệu.
- **Chỉ đưa link DEMO lên web, không bao giờ link cả thư mục sản phẩm.**
- Kho PR (riêng tư): Sheet `1DP1Tb4X-UlzOBCN_dtdP-HqabX-4JdcGSQQHxP-riuU`, tab "Mẫu PR"; chỗ trống `{GIA}` `{DEMO}` `{WEB}` được trang Kho PR tự điền. Poster ở thư mục Drive "Poster PR" `12eYmXZVJkDT-FWLhukipQm2BCWIrqDZq`. Trang Kho PR là artifact https://claude.ai/artifact/CKPGhD9iD9veCPJimrFcer.

## Context soạn đề
- Thư mục Drive "Context 6–12 – Mr. Anh Đinh" `1CqCPhBLeCbJyEOkmkJL5E7iQrnncLHjf`: `Context_Lop6..9_GlobalSuccess.md` (mỗi file 8 mục: tổng quan, hướng dẫn, file, 12 Unit, cấu trúc đề, quy ước, lỗi hay gặp, đề đã soạn). Chỉ mở file của lớp cần dùng.

## Thương hiệu
- Style A (poster, video): nền kem #F6EFE2 chấm bi, tiêu đề Montserrat 900, tag navy #1F3864, highlight vàng #FFD54A, sticker giá đỏ #E53935, chân trang "Mr. Anh Đinh · Zalo 0765 822 911". Chi tiết trong skill `promo-video-style-a`.
