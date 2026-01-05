# Hướng Dẫn Sử Dụng Ứng Dụng Kilo Note

## Giới thiệu

Kilo Note là một ứng dụng ghi chú đơn giản, hiệu quả, cho phép người dùng tạo, chỉnh sửa, quản lý và tìm kiếm các ghi chú cá nhân với giao diện thân thiện và hỗ trợ định dạng Markdown. Ứng dụng sử dụng IndexedDB để lưu trữ dữ liệu cục bộ trên trình duyệt.

## Tính năng

- **Tạo ghi chú mới**: Tạo ghi chú với tiêu đề và nội dung hỗ trợ định dạng Markdown
- **Chỉnh sửa ghi chú**: Cho phép chỉnh sửa nội dung và tiêu đề của ghi chú đã tồn tại
- **Quản lý ghi chú**: Hiển thị danh sách ghi chú, tạo thư mục để tổ chức ghi chú
- **Tìm kiếm ghi chú**: Tìm kiếm theo từ khóa trong tiêu đề và nội dung ghi chú
- **Đánh dấu ghi chú quan trọng**: Đánh dấu các ghi chú quan trọng để dễ dàng tìm lại
- **Hỗ trợ đính kèm tệp**: Cho phép người dùng đính kèm tệp vào ghi chú
- **Giao diện thân thiện**: Giao diện được xây dựng với các component hiện đại

## Giao diện

Ứng dụng có giao diện chia làm 2 phần chính:

### Sidebar (Thanh bên trái)
- **Thanh tìm kiếm**: Tìm kiếm ghi chú theo tiêu đề và nội dung
- **Nút "Ghi chú mới"**: Tạo ghi chú mới
- **Danh sách thư mục**: Danh sách các thư mục để tổ chức ghi chú
- **Danh sách ghi chú**: Danh sách các ghi chú đã tạo

### Content Area (Vùng nội dung chính)
- **Tiêu đề ghi chú**: Hiển thị hoặc cho phép chỉnh sửa tiêu đề ghi chú
- **Nút đánh dấu quan trọng**: Đánh dấu hoặc bỏ đánh dấu ghi chú là quan trọng
- **Nút hành động**: Các nút như Sao chép, Tải về, Xóa, Chỉnh sửa
- **Nội dung ghi chú**: Hiển thị hoặc cho phép chỉnh sửa nội dung ghi chú
- **Thông tin thời gian**: Thời gian tạo và cập nhật ghi chú

## Cách sử dụng

### Tạo ghi chú mới
1. Nhấn vào nút **"Ghi chú mới"** ở phía trên bên trái
2. Ứng dụng sẽ tạo một ghi chú mới với tiêu đề mặc định "Ghi chú mới"
3. Nhấn vào nút **"Chỉnh sửa"** để chỉnh sửa tiêu đề và nội dung ghi chú
4. Nhấn **"Lưu"** để lưu các thay đổi

### Chỉnh sửa ghi chú
1. Chọn một ghi chú từ danh sách ở sidebar
2. Nhấn vào nút **"Chỉnh sửa"** ở phía trên cùng của nội dung ghi chú
3. Thay đổi tiêu đề và nội dung theo ý muốn
4. Nhấn **"Lưu"** để lưu các thay đổi hoặc **"Hủy"** để hủy bỏ các thay đổi

### Đánh dấu ghi chú quan trọng
1. Chọn ghi chú muốn đánh dấu
2. Nhấn vào biểu tượng ngôi sao ở phía bên phải tiêu đề ghi chú
3. Ghi chú sẽ được đánh dấu là quan trọng và có thể dễ dàng tìm thấy

### Xóa ghi chú
1. Chọn ghi chú muốn xóa
2. Nhấn vào nút thùng rác ở phía trên cùng của nội dung ghi chú
3. Xác nhận xóa ghi chú

### Quản lý thư mục
1. Trong sidebar, bạn có thể thấy danh sách các thư mục
2. Tính năng tạo và quản lý thư mục hiện đang được phát triển

### Tìm kiếm ghi chú
1. Sử dụng ô tìm kiếm ở phía trên cùng của sidebar
2. Nhập từ khóa bạn muốn tìm kiếm
3. Danh sách ghi chú sẽ được lọc theo từ khóa

### Định dạng Markdown
Khi tạo hoặc chỉnh sửa ghi chú, bạn có thể sử dụng cú pháp Markdown để định dạng văn bản:
- **Đậm**: `**text**` hoặc `__text__`
- *Nghiêng*: `*text*` hoặc `_text_`
- `Mã nguồn`: đặt text trong dấu `` ` ``
- Danh sách:
  ```
  - Mục 1
 - Mục 2
  ```
- Tiêu đề: `# Tiêu đề 1`, `## Tiêu đề 2`, v.v.

## Lưu trữ dữ liệu

- Dữ liệu ghi chú được lưu trữ cục bộ trong IndexedDB của trình duyệt
- Dữ liệu sẽ vẫn còn khi bạn đóng và mở lại trình duyệt
- Dữ liệu sẽ bị mất nếu bạn xóa dữ liệu trình duyệt

## Hỗ trợ

Nếu bạn gặp vấn đề khi sử dụng ứng dụng, vui lòng:

1. Đảm bảo bạn đang sử dụng trình duyệt hiện đại hỗ trợ IndexedDB
2. Làm mới trang nếu ứng dụng không phản hồi
3. Xóa bộ nhớ đệm trình duyệt nếu gặp lỗi bất thường

## Phát triển trong tương lai

- Tính năng dark mode
- Tính năng đồng bộ hóa giữa các thiết bị
- Xuất ghi chú sang các định dạng khác nhau
- Hỗ trợ đính kèm tệp hoàn chỉnh
- Cải thiện hiệu suất với lượng ghi chú lớn