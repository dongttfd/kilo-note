# Brainstorm - Ứng dụng Notes Taking

## Problem
Xây dựng một ứng dụng quản lý ghi chú đơn giản, hiệu quả, cho phép người dùng tạo, chỉnh sửa, quản lý và tìm kiếm các ghi chú cá nhân với giao diện thân thiện và hỗ trợ định dạng Markdown.

## Goals
- Tạo ứng dụng ghi chú với giao diện hiện đại, dễ sử dụng
- Hỗ trợ soạn thảo ghi chú bằng Markdown
- Cho phép tạo, chỉnh sửa, xóa ghi chú
- Hỗ trợ tìm kiếm ghi chú theo từ khóa
- Cung cấp khả năng tổ chức ghi chú (thư mục, nhãn, v.v.)

## Assumptions
- Người dùng có kiến thức cơ bản về sử dụng ứng dụng web
- Ứng dụng chạy trên trình duyệt web
- Dữ liệu ghi chú có thể được lưu trữ cục bộ (IndexedDB)
- Không cần tính năng đồng bộ hóa giữa các thiết bị ở giai đoạn đầu

## Constraints
- Sử dụng công nghệ được chỉ định: Tailwind CSS, Shadcn, TypeScript, React+Vite
- Ứng dụng nên hoạt động offline
- Không phụ thuộc vào backend ở giai đoạn đầu
- Hiệu suất tải và phản hồi nhanh

## Ideas
- Sử dụng IndexedDB để lưu trữ ghi chú cục bộ
- Tích hợp trình soạn thảo Markdown với preview
- Giao diện chia làm 2 phần: danh sách ghi chú bên trái, nội dung bên phải
- Hỗ trợ tạo thư mục/giấy mời để tổ chức ghi chú
- Tính năng đánh dấu ghi chú quan trọng
- Tùy chọn giao diện tối/tối (dark/light mode)

## Alternatives
- Thay vì lưu trữ cục bộ, có thể tích hợp với cloud storage (Google Drive, Dropbox)
- Thay vì React, có thể sử dụng Vue hoặc Svelte
- Thay vì Tailwind CSS, có thể dùng một CSS framework khác như Bootstrap
- Có thể sử dụng một trình soạn thảo Markdown khác như Monaco Editor hoặc một thư viện WYSIWYG

## Risks
- Giới hạn dung lượng lưu trữ cục bộ (mặc dù IndexedDB có dung lượng lớn hơn localStorage)
- Khó khăn trong việc đồng bộ hóa nếu mở rộng sau này
- Hiệu suất giảm khi số lượng ghi chú lớn
- Khả năng mất dữ liệu nếu người dùng xóa trình duyệt

## Open Questions
- Có cần hỗ trợ xuất/nhập ghi chú không? => Không
- Có cần tính năng chia sẻ ghi chú không? => Không
- Có cần hỗ trợ đính kèm tệp không? => Có
- Có cần lịch sử phiên bản cho từng ghi chú không? => Không
- Có cần tích hợp với các dịch vụ khác không? => Không