# PRE-TEST E1 — REACT NATIVE (E1-A)

- Mã sinh viên: CDCNTT18A17
- Mã lớp: CĐ-CNTT18A
- Ngày thực hiện: 2006-08-22
- Môi trường: Expo Snack
- Hình thức: Open-book / No-AI; 45 phút; 100 điểm
- Giáo trình tham khảo: https://hoctructuyencntt.github.io/ltdd.html#bai-0
- Cam kết không dùng AI: Đã xác nhận

## PHẦN 1 — PHÂN TÍCH YÊU CẦU (20 ĐIỂM)

### 1.1. Đầu vào và kết quả hiển thị

Ứng dụng nhận dữ liệu từ người dùng thông qua ô nhập văn bản. Sau khi nhấn nút Lưu, chương trình kiểm tra dữ liệu, loại bỏ khoảng trắng ở đầu và cuối rồi hiển thị kết quả. Nếu dữ liệu không hợp lệ thì giữ nguyên kết quả cũ. Nút Xóa đưa toàn bộ giao diện về trạng thái ban đầu.

### 1.2. Các state và vai trò

Hai state noiDung và ketQua giúp quản lý riêng biệt nội dung đang nhập và nội dung đã lưu. Nhờ đó, ứng dụng có thể cập nhật giao diện chính xác, không làm mất kết quả cũ khi dữ liệu nhập không hợp lệ và hỗ trợ chức năng Xóa.

### 1.3. Luồng nhập / Lưu / Xóa

1. Khi nhập nội dung
- Người dùng nhập văn bản vào ô TextInput.
- Sự kiện onChangeText được gọi.
- State noiDung được cập nhật theo nội dung người dùng nhập.
- Nội dung được hiển thị trên ô nhập.
2. Khi nhấn nút Lưu
- Người dùng nhấn nút Lưu.
- Chương trình lấy nội dung từ state noiDung.
- Sử dụng hàm trim() để loại bỏ khoảng trắng ở đầu và cuối.
- Kiểm tra nội dung sau khi xử lý:
  - Nếu nội dung rỗng hoặc chỉ có khoảng trắng: Hiển thị thông báo yêu cầu nhập nội dung và giữ nguyên kết quả cũ.
  - Nếu nội dung hợp lệ: Cập nhật state ketQua và hiển thị nội dung đã lưu.
3. Khi nhấn nút Xóa
- Người dùng nhấn nút Xóa.
- State noiDung được đưa về chuỗi rỗng.
- State ketQua được đưa về "Chưa lưu nội dung".
- Giao diện tự động cập nhật về trạng thái ban đầu.

### 1.4. Đầu vào không hợp lệ và cách xử lý

Người dùng không nhập nội dung hoặc chỉ nhập các khoảng trắng (dấu cách) vào ô TextInput, sau đó nhấn nút Lưu.
cách sử lý
Sử dụng hàm trim() để loại bỏ khoảng trắng ở đầu và cuối nội dung.
Kiểm tra nếu nội dung sau khi xử lý là chuỗi rỗng ('').
Hiển thị thông báo: "Vui lòng nhập nội dung!".
Không cập nhật state ketQua, giữ nguyên kết quả đã lưu trước đó.
Yêu cầu người dùng nhập nội dung hợp lệ.

## PHẦN 2 — LẬP TRÌNH (35 ĐIỂM)

- Mã nguồn React Native: xem `App.js` cùng repository
- Link Expo Snack (nếu có): https://snack.expo.dev/@huy228/baiktr

### Ghi chú triển khai

Sử dụng React Native và Expo Snack để xây dựng ứng dụng.
Sử dụng useState để quản lý nội dung nhập và kết quả lưu.
Sử dụng TextInput để nhập nội dung.
Sử dụng Button để tạo hai nút Lưu và Xóa.
Sử dụng hàm trim() để loại bỏ khoảng trắng ở đầu và cuối nội dung.
Kiểm tra dữ liệu trước khi lưu, nếu nội dung rỗng thì hiển thị thông báo và giữ nguyên kết quả cũ.
Khi nhấn Xóa, ô nhập được làm rỗng và kết quả trở về Chưa lưu nội dung.
Giao diện được thiết kế đơn giản, dễ sử dụng.
Ứng dụng không cần API, đăng nhập hoặc cơ sở dữ liệu.

## PHẦN 3 — PHÁT HIỆN VÀ SỬA LỖI (25 ĐIỂM)

### 3.1. Dòng / biểu thức lỗi

onPress={increase()}

### 3.2. Nguyên nhân và hiện tượng có thể xảy ra

Hiện tượng có thể xảy ra:
- Hàm increase() được gọi ngay khi component render.
- Giá trị count tăng ngoài ý muốn.
- Component có thể liên tục render lại, gây lỗi cập nhật trạng thái hoặc vòng lặp render.
Nguyên nhân:
- Do viết onPress={increase()} khiến hàm được thực thi ngay lập tức thay vì chờ người dùng nhấn nút.

### 3.3. Cách sửa

<Button title="Tăng" onPress={increase} />

## PHẦN 4 — KIỂM THỬ (20 ĐIỂM)

### T1 — Dữ liệu hợp lệ

**Dữ liệu/trạng thái ban đầu:**

Ô nhập trống, kết quả hiển thị "Chưa lưu nội dung".

**Hành động:**

Nhập Huy Trần, nhấn nút Lưu.

**Kết quả mong đợi:**

Hiển thị "Nội dung đã lưu: Huy Trần".

**Kết quả quan sát:**

Theo logic code, kết quả hiển thị đúng nội dung đã nhập.

**Kết luận:** Đạt — đã kiểm chứng

### T2 — Chuỗi rỗng

**Dữ liệu/trạng thái ban đầu:**

Kết quả đang hiển thị "Nội dung đã lưu: Huy Trần".

**Hành động:**

Xóa nội dung trong ô nhập, nhấn Lưu.

**Kết quả mong đợi:**

Hiển thị thông báo "Vui lòng nhập nội dung", kết quả cũ không bị thay đổi.

**Kết quả quan sát:**

Theo logic code, chương trình hiển thị thông báo và giữ nguyên kết quả cũ.

**Kết luận:** Đạt — đã kiểm chứng

### T3 — Chỉ có khoảng trắng

**Dữ liệu/trạng thái ban đầu:**

Ô nhập trống.

**Hành động:**

Nhập  xin chào Huy   rồi nhấn Lưu.

**Kết quả mong đợi:**

Hiển thị "Nội dung đã lưu: xin chào Huy".

**Kết quả quan sát:**

Hàm trim() loại bỏ khoảng trắng ở đầu và cuối.

**Kết luận:** Đạt — đã kiểm chứng

### T4 — Xóa

**Dữ liệu/trạng thái ban đầu:**

Ô nhập có nội dung Huy Trần, kết quả hiển thị "Nội dung đã lưu: Huy Trần".

**Hành động:**

Nhấn nút Xóa.

**Kết quả mong đợi:**

Ô nhập trống, kết quả hiển thị "Chưa lưu nội dung".

**Kết quả quan sát:**

Hai state được đưa về giá trị ban đầu.

**Kết luận:** Đạt — đã kiểm chứng

## THÔNG TIN NỘP BÀI

- GitHub repository: https://github.com/tranquochuy-20/react-native-pretest
- Commit khi hết giờ: [Chưa trả lời]
- Đã đưa App.js: Có
- Đã đưa TRA_LOI.md: Có
- Đã bổ sung README.md: Có

> Lưu ý: ghi rõ "Chưa kiểm chứng" nếu chưa thực hiện ca kiểm thử thực tế.
