import type { Note } from './db/schema';
import dbManager from './db/indexed-db';

export const addSampleData = async () => {
  try {
    // Get all notes to check if any already exist
    const allNotes = await dbManager.getAllNotes();
    
    // Only add sample data if no notes exist yet
    if (allNotes.length === 0) {
      // Add sample notes for the past week and month
      const sampleNotes: Omit<Note, 'id'>[] = [
        {
          title: 'Ghi chú về dự án React',
          content: `# Dự án React mới

## Tiến độ
- [x] Thiết kế UI
- [ ] Phát triển components
- [ ] Viết tests

## Ghi chú
Dự án này sử dụng Vite và TypeScript`,
          createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
          updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
          folderId: undefined
        },
        {
          title: 'Lịch họp tuần này',
          content: `# Lịch họp tuần này

## Thứ Hai
- Họp team: 9h sáng

## Thứ Tư
- Review code: 2h chiều

## Thứ Sáu
- Tổng kết tuần: 4h chiều`,
          createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
          updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
          folderId: undefined
        },
        {
          title: 'Ghi chú học TypeScript',
          content: `# Học TypeScript nâng cao

## Generic Types
\`\`\`ts
function identity<T>(arg: T): T {
  return arg;
}
\`\`\`

## Interfaces
- Có thể mở rộng
- Hỗ trợ kế thừa`,
          createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), // 4 days ago
          updatedAt: new Date(Date.now() - 4 * 24 * 60 * 1000),
          folderId: undefined
        },
        {
          title: 'Danh sách việc cần làm',
          content: `# Việc cần làm

## Hôm nay
- [x] Viết báo cáo
- [x] Gửi email cho khách hàng
- [ ] Cập nhật tài liệu

## Tuần này
- [ ] Hoàn thành dự án nhỏ
- [ ] Học React hooks`,
          createdAt: new Date(Date.now() - 5 * 24 * 60 * 1000), // 5 days ago
          updatedAt: new Date(Date.now() - 5 * 24 * 60 * 1000),
          folderId: undefined
        },
        {
          title: 'Ghi chú về CSS Grid',
          content: `# CSS Grid Layout

## Các thuộc tính chính
- \`grid-template-columns\`
- \`grid-template-rows\`
- \`grid-gap\`
- \`grid-area\`

## Ví dụ
\`\`\`css
.container {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  grid-gap: 10px;
}
\`\`\``,
          createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000), // 6 days ago
          updatedAt: new Date(Date.now() - 6 * 24 * 60 * 1000),
          folderId: undefined
        },
        {
          title: 'Ghi chú tuần trước - 1',
          content: `# Ghi chú tuần trước

## Dự án đang thực hiện
- [x] Thiết kế UI
- [x] Xây dựng components cơ bản
- [ ] Viết tests

## Ghi chú
Tuần này khá bận với các dự án khách hàng.`,
          createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000), // 8 days ago
          updatedAt: new Date(Date.now() - 8 * 24 * 60 * 1000),
          folderId: undefined
        },
        {
          title: 'Ghi chú tuần trước - 2',
          content: `# Tổng kết tuần trước

## Thành tích
- Hoàn thành 3 dự án nhỏ
- Học xong khóa TypeScript

## Mục tiêu tuần này
- Cải thiện hiệu suất ứng dụng
- Viết thêm tests`,
          createdAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000), // 9 days ago
          updatedAt: new Date(Date.now() - 9 * 24 * 60 * 1000),
          folderId: undefined
        },
        {
          title: 'Ghi chú tuần trước - 3',
          content: `# Ghi chú về React Hooks

## useState
Hook cơ bản để quản lý state

## useEffect
Dùng để xử lý side effects

## useMemo
Tối ưu hiệu suất bằng cách memo hóa`,
          createdAt: new Date(Date.now() - 10 * 24 * 60 * 1000), // 10 days ago
          updatedAt: new Date(Date.now() - 10 * 24 * 60 * 1000),
          folderId: undefined
        },
        {
          title: 'Ghi chú tuần trước - 4',
          content: `# Bài học từ dự án gần đây

## Những điều học được
1. Luôn viết tests từ đầu
2. Thiết kế UI trước khi code
3. Giao tiếp rõ ràng với khách hàng

## Cải tiến
- Sử dụng ESLint và Prettier
- Áp dụng TypeScript`,
          createdAt: new Date(Date.now() - 11 * 24 * 60 * 1000), // 11 days ago
          updatedAt: new Date(Date.now() - 11 * 24 * 60 * 1000),
          folderId: undefined
        },
        {
          title: 'Ghi chú tuần trước - 5',
          content: `# Ghi chú về Git Workflow

## Các nhánh chính
- \`main\`: Mã nguồn ổn định
- \`develop\`: Mã đang phát triển
- \`feature/*\`: Các tính năng riêng biệt

## Quy trình
1. Tạo nhánh feature từ develop
2. Commit và push lên remote
3. Tạo pull request`,
          createdAt: new Date(Date.now() - 12 * 24 * 60 * 1000), // 12 days ago
          updatedAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000),
          folderId: undefined
        },
        {
          title: 'Ghi chú tháng trước - 1',
          content: `# Báo cáo tháng trước

## Dự án A
- [x] Hoàn thành 90%
- [x] Khách hàng hài lòng
- [x] Đánh giá cuối cùng: 4.5/5

## Dự án B
- [x] Gặp khó khăn về deadline
- [x] Đã giải quyết thành công`,
          createdAt: new Date(Date.now() - 35 * 24 * 60 * 1000), // 35 days ago
          updatedAt: new Date(Date.now() - 35 * 24 * 60 * 1000),
          folderId: undefined
        },
        {
          title: 'Ghi chú tháng trước - 2',
          content: `# Ghi chú học Next.js

## Static Generation
Có thể sử dụng với \`getStaticProps\`

## Server-side Rendering
Dùng \`getServerSideProps\`

## Dynamic Routes
Sử dụng \`[param].js\``,
          createdAt: new Date(Date.now() - 36 * 24 * 60 * 1000), // 36 days ago
          updatedAt: new Date(Date.now() - 36 * 24 * 60 * 1000),
          folderId: undefined
        },
        {
          title: 'Ghi chú tháng trước - 3',
          content: `# Kế hoạch học tập tháng này

## Mục tiêu
- Học xong React Advanced
- Hoàn thành 2 dự án cá nhân
- Viết 3 bài blog về lập trình

## Lịch học
- Thứ 2,4,6: Học React
- Thứ 3,5: Thực hành dự án`,
          createdAt: new Date(Date.now() - 37 * 24 * 60 * 1000), // 37 days ago
          updatedAt: new Date(Date.now() - 37 * 24 * 60 * 1000),
          folderId: undefined
        },
        {
          title: 'Ghi chú tháng trước - 4',
          content: `# Ghi chú về API Design

## RESTful principles
- Sử dụng HTTP verbs đúng cách
- Trả về mã trạng thái phù hợp
- Thiết kế URL có ý nghĩa

## Best practices
- Dùng kebab-case cho resource
- Trả về JSON nhất quán`,
          createdAt: new Date(Date.now() - 38 * 24 * 60 * 1000), // 38 days ago
          updatedAt: new Date(Date.now() - 38 * 24 * 60 * 1000),
          folderId: undefined
        },
        {
          title: 'Ghi chú tháng trước - 5',
          content: `# Ghi chú về UI/UX

## Nguyên tắc thiết kế
- Đơn giản và dễ hiểu
- Tính nhất quán
- Phản hồi người dùng

## Công cụ
- Figma
- Adobe XD
- Sketch`,
          createdAt: new Date(Date.now() - 39 * 24 * 60 * 1000), // 39 days ago
          updatedAt: new Date(Date.now() - 39 * 24 * 60 * 1000),
          folderId: undefined
        },
        {
          title: 'Ghi chú tháng trước - 6',
          content: `# Tổng kết tháng trước

## Thành tích
- Hoàn thành 4 dự án
- Học xong khóa React
- Viết 5 bài blog

## Bài học
- Quản lý thời gian tốt hơn
- Giao tiếp hiệu quả với khách hàng
- Luôn cập nhật công nghệ mới`,
          createdAt: new Date(Date.now() - 40 * 24 * 60 * 1000), // 40 days ago
          updatedAt: new Date(Date.now() - 40 * 24 * 60 * 1000),
          folderId: undefined
        },
        {
          title: 'Ghi chú tháng trước - 7',
          content: `# Ghi chú về JavaScript ES6+

## Arrow functions
\`\`\`js
const add = (a, b) => a + b;
\`\`\`

## Destructuring
\`\`\`js
const {name, age} = person;
\`\`

## Template literals
\`\`\`js
const greeting = \`Hello \${name}\`;
\`\`\``,
          createdAt: new Date(Date.now() - 41 * 24 * 60 * 60 * 1000), // 41 days ago
          updatedAt: new Date(Date.now() - 41 * 24 * 60 * 1000),
          folderId: undefined
        },
        {
          title: 'Ghi chú tháng trước - 8',
          content: `# Ghi chú về Database

## Mongoose Schema
\`\`\`js
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true }
});
\`\`\`

## Relations
- One-to-one
- One-to-many
- Many-to-many`,
          createdAt: new Date(Date.now() - 42 * 24 * 60 * 60 * 1000), // 42 days ago
          updatedAt: new Date(Date.now() - 42 * 24 * 60 * 60 * 1000),
          folderId: undefined
        },
        {
          title: 'Ghi chú tháng trước - 9',
          content: `# Ghi chú về Testing

## Jest
Framework chính để testing

## React Testing Library
Dùng để test components

## Best practices
- Viết tests từ đầu
- Test behavior, không test implementation`,
          createdAt: new Date(Date.now() - 43 * 24 * 60 * 60 * 1000), // 43 days ago
          updatedAt: new Date(Date.now() - 43 * 24 * 60 * 60 * 100),
          folderId: undefined
        },
        {
          title: 'Ghi chú tháng trước - 10',
          content: `# Ghi chú về DevOps

## Docker
- Container hóa ứng dụng
- Dễ dàng deploy

## CI/CD
- Tự động hóa quá trình test
- Tự động deploy khi merge`,
          createdAt: new Date(Date.now() - 44 * 24 * 60 * 60 * 1000), // 44 days ago
          updatedAt: new Date(Date.now() - 44 * 24 * 60 * 1000),
          folderId: undefined
        }
      ];
      
      // Thêm tất cả các note cùng một lúc để tránh vấn đề đồng thời
      const addPromises = sampleNotes.map(note =>
        dbManager.addNote({
          title: note.title,
          content: note.content,
          createdAt: note.createdAt,
          updatedAt: note.updatedAt,
          folderId: note.folderId
        })
      );
      
      await Promise.all(addPromises);
    }
  } catch (error) {
    console.error('Error adding sample data:', error);
  }
};