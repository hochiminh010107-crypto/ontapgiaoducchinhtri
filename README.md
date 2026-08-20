# Ôn thi Giáo dục Chính trị — Web trắc nghiệm ngẫu nhiên

Trang web tĩnh (HTML/CSS/JS thuần, không cần cài đặt gì) để luyện thi trắc nghiệm:
mỗi lượt làm bài rút ngẫu nhiên **40 câu** trong ngân hàng **298 câu**, trộn thứ tự
đáp án, chấm điểm, cho phép **làm lại không giới hạn số lần** với đề khác nhau mỗi lần,
và lưu lại lịch sử điểm số trên máy.

## Cách chạy

### Cách 1 — Nhanh nhất: mở trực tiếp
Bấm đúp vào file `index.html`, trình duyệt sẽ mở web luôn (không cần server).

### Cách 2 — Chạy trong VS Code (khuyên dùng khi chỉnh sửa)
1. Mở thư mục `on-thi-gdct` này bằng VS Code (`File → Open Folder…`).
2. Cài extension **Live Server** (tác giả: Ritwick Dey) từ tab Extensions nếu chưa có.
3. Chuột phải vào file `index.html` → chọn **Open with Live Server**.
4. Trình duyệt sẽ tự mở tại `http://127.0.0.1:5500` và tự tải lại mỗi khi bạn sửa file.

### Cách 3 — Dùng terminal (nếu có Python)
```bash
cd on-thi-gdct
python3 -m http.server 8000
```
Rồi mở `http://localhost:8000` trên trình duyệt.

## Cấu trúc file

```
on-thi-gdct/
├── index.html      → khung trang, chỉ nạp CSS/JS
├── style.css        → toàn bộ giao diện (giấy thi, con dấu đỏ, mực navy)
├── questions.js      → NGÂN HÀNG 298 CÂU HỎI (sửa/thêm câu ở đây)
├── app.js            → logic: trộn đề, chấm điểm, điều hướng, lưu lịch sử
└── README.md
```

## Nguồn dữ liệu

298/300 câu trong đề cương gốc được đưa vào ngân hàng câu hỏi:
- Câu 133 ("Phong trào Đông Du (1906–1908) do ai lãnh đạo?") bị loại vì đáp án in đậm
  trong file gốc bị sai (ghi "Phan Chu Trinh" thay vì "Phan Bội Châu") — đã xác nhận lỗi
  từ giáo viên.
- Câu 148 ("Trong tư tưởng Hồ Chí Minh, giải phóng con người trước hết là...") bị loại vì
  đề cương ghi chú rõ là "(không ôn)".

Đáp án đúng của từng câu còn lại được xác định theo phần in đậm trong file PDF gốc, đã
đối chiếu thêm với kiến thức lịch sử/lý luận chuẩn cho nhóm câu hỏi dạng sự kiện – nhân
vật (ai lãnh đạo, ai sáng lập, thành lập khi nào...) — nhóm dễ sai giống câu 133 nhất.

## Cách thêm / sửa câu hỏi

Mở `questions.js`, mỗi câu là một object trong mảng `QUESTIONS`:

```js
{
  q: "Nội dung câu hỏi ở đây?",
  options: ["Đáp án A", "Đáp án B", "Đáp án C", "Đáp án D"],
  correct: 1   // chỉ số đáp án đúng, đếm từ 0 → ở đây đáp án đúng là "Đáp án B"
}
```

Thêm bao nhiêu câu cũng được — chỉ cần thêm object mới vào mảng, cách nhau dấu phẩy.
Ứng dụng sẽ tự động rút ngẫu nhiên 40 câu trong toàn bộ ngân hàng mỗi lượt làm bài.

## Tùy chỉnh số câu mỗi đề

Mở `app.js`, dòng đầu tiên:

```js
const QUESTIONS_PER_ATTEMPT = 40;
```

Đổi số `40` thành số câu bạn muốn mỗi đề.

## Cách hoạt động (tóm tắt)

- **Trộn đề:** mỗi lần bấm "Bắt đầu làm bài" hoặc "Làm lại", `app.js` xáo trộn toàn bộ
  298 câu (thuật toán Fisher–Yates) rồi lấy 40 câu đầu tiên → đề luôn khác nhau.
- **Trộn đáp án:** với mỗi câu được chọn, 4 đáp án cũng được xáo trộn ngẫu nhiên, kèm
  cờ đánh dấu đáp án nào đúng — người làm bài không thể học "vị trí đáp án".
- **Chấm điểm:** khi nộp bài, đếm số câu có đáp án đã chọn trùng với đáp án đúng.
- **Lịch sử:** mỗi lượt nộp bài được lưu vào `localStorage` của trình duyệt (không gửi
  lên mạng, không cần backend) — nên lịch sử chỉ hiển thị trên đúng máy/trình duyệt đó.
  Muốn xóa lịch sử: mở Console trình duyệt (F12) và chạy
  `localStorage.removeItem("onthi_gdct_history_v1")`.

## Triển khai lên mạng (tuỳ chọn)

Vì đây chỉ là file tĩnh, bạn có thể kéo cả thư mục lên các dịch vụ hosting miễn phí
như **GitHub Pages**, **Netlify** hoặc **Vercel** (kéo-thả thư mục là chạy được ngay)
để chia sẻ link cho bạn học cùng làm bài trên điện thoại.
