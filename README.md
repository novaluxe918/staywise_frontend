# StayWise - Frontend

**StayWise** là nền tảng đặt phòng Homestay, giúp khách hàng tìm kiếm, xem thông tin và đặt phòng trực tuyến. Đồng thời, hệ thống cung cấp các chức năng quản lý dành cho chủ Homestay và quản trị viên.

Đây là repository chứa mã nguồn Frontend của dự án StayWise, được xây dựng bằng React, TypeScript và Vite.

## Công nghệ sử dụng

| Công nghệ | Mô tả |
|---|---|
| React | Xây dựng giao diện người dùng |
| TypeScript | Kiểm soát kiểu dữ liệu |
| Vite | Công cụ build và phát triển |
| Material UI (MUI) | Xây dựng giao diện và component |
| React Router DOM | Quản lý điều hướng |
| Axios | Gọi REST API từ Backend |
| React Hook Form | Quản lý biểu mẫu |
| Zod | Kiểm tra và xác thực dữ liệu |
| Lucide React | Thư viện biểu tượng |
| SweetAlert2 | Hiển thị thông báo và hộp thoại |
| Firebase | Hỗ trợ chức năng trò chuyện |
 
## Chức năng chính

### Khách hàng (USER)
- Đăng ký và đăng nhập.
- Xem và tìm kiếm Homestay.
- Xem thông tin chi tiết Homestay.
- Xem danh sách phòng và giá phòng.
- Đặt phòng trực tuyến.
- Quản lý thông tin cá nhân.
- Theo dõi lịch sử đặt phòng.

### Chủ Homestay (OWNER)
- Quản lý thông tin Homestay.
- Quản lý phòng và giường.
- Quản lý giá phòng.
- Quản lý đặt phòng.
- Theo dõi hoạt động kinh doanh.
- Dự đoán giá phòng bằng trí tuệ nhân tạo (AI).
- Trao đổi với quản trị viên thông qua chức năng trò chuyện.

### Quản trị viên (ADMIN)
- Quản lý người dùng.
- Quản lý và xét duyệt Homestay.
- Quản lý hệ thống.
- Hỗ trợ và trao đổi với chủ Homestay.

## Cấu trúc dự án

```text
src/
├── assets/          # Hình ảnh, tài nguyên
├── components/      # Các component dùng chung
├── context/         # Quản lý trạng thái toàn cục
├── hooks/           # Custom hooks
├── layouts/         # Bố cục giao diện
├── pages/           # Các trang chức năng
├── routes/          # Cấu hình điều hướng
├── services/        # Gọi API Backend
├── types/           # Định nghĩa TypeScript
├── utils/           # Các hàm tiện ích
├── App.tsx
└── main.tsx
```

## Yêu cầu môi trường

- Node.js 20 trở lên.
- npm.
- Backend StayWise đang hoạt động.

## Cài đặt và chạy dự án

**1. Clone repository**

```bash
git clone <FRONTEND_REPOSITORY_URL>
```

**2. Di chuyển vào thư mục dự án**

```bash
cd staywise_fe
```

**3. Cài đặt dependencies**

```bash
npm install
```

**4. Cấu hình biến môi trường**

Tạo file `.env` tại thư mục gốc:

```env
VITE_API_BASE_URL=http://localhost:8080
```

Thay đổi URL nếu Backend sử dụng địa chỉ hoặc cổng khác.

**5. Chạy ứng dụng**

```bash
npm run dev
```

Ứng dụng mặc định chạy tại:

```text
http://localhost:5173
```

## Các lệnh thường dùng

| Lệnh | Chức năng |
|---|---|
| `npm run dev` | Chạy môi trường phát triển |
| `npm run build` | Build dự án |
| `npm run lint` | Kiểm tra ESLint |
| `npm run preview` | Xem thử bản build |

## Backend

Frontend giao tiếp với Backend thông qua RESTful API.

Repository Backend: https://github.com/novaluxe918/staywise-backend

