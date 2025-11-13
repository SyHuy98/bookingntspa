# 🌸 NT Beauty Spa - Hệ Thống Quản Lý Booking

Full-Stack Web Application quản lý lịch đặt khách cho spa laser hair removal NT Beauty Spa.

## 🚀 Tech Stack

### Backend
- **Node.js + Express 4.18** - REST API Server
- **JWT** - Authentication & Authorization
- **bcryptjs** - Password hashing
- **JSON Database** - Simple file-based storage

### Frontend
- **React 18.2** - Single Page Application
- **React Router v6** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Custom styling

## 📁 Cấu Trúc Dự Án

```
bookingntspa/
├── server/                   # Backend API
│   ├── index.js             # Express server
│   ├── database.json        # JSON database (auto-generated)
│   ├── package.json         # Backend dependencies
│   ├── .env                 # Environment variables
│   ├── .gitignore
│   └── node_modules/
│
├── client/                   # Frontend React App
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── services/        # API services
│   │   ├── styles/         # CSS files
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json         # Frontend dependencies
│   ├── .env
│   ├── .gitignore
│   └── node_modules/
│
├── .gitignore
└── README.md
```

## ⚙️ Cài Đặt & Chạy

### 1. Backend Setup

```bash
# Di chuyển vào thư mục server
cd server

# Cài đặt backend dependencies
npm install

# Chạy backend server (development mode)
npm run dev

# Hoặc chạy production mode
npm start
```

Server sẽ chạy tại: `http://localhost:5000`

### 2. Frontend Setup

```bash
# Mở terminal mới, di chuyển vào thư mục client
cd client

# Cài đặt dependencies
npm install

# Chạy React app
npm start
```

Frontend sẽ chạy tại: `http://localhost:3000`

## 👤 Tài Khoản Demo

### Manager (Quản lý)
- **Username:** admin
- **Password:** admin123
- Quyền: Xem, thêm, sửa, xóa tất cả

### Staff (Nhân viên)
- **Username:** staff1
- **Password:** staff123
- Quyền: Xem và cập nhật booking

## 🎯 Tính Năng Chính

### ✅ Dashboard
- Thống kê booking theo ngày
- Số lượng booking theo trạng thái
- Doanh thu theo ngày
- Danh sách booking hôm nay

### ✅ Quản Lý Booking
- Thêm booking mới
- Xem danh sách booking theo ngày
- Lọc booking theo trạng thái
- Cập nhật trạng thái booking:
  - Chờ xử lý (Pending)
  - Đang làm (In Progress)
  - Hoàn thành (Completed)
  - Đã hủy (Cancelled)
  - Không tới (No Show)
- Kiểm tra trùng lịch tự động

### ✅ Quản Lý Khách Hàng
- Thêm khách hàng mới
- Tìm kiếm khách hàng (tên, SĐT, email)
- Xem lịch sử khách hàng
- Thống kê tổng chi tiêu & số lần đến
- Badge VIP cho khách thân thiết

### ✅ Dịch Vụ
- Leg (Chân)
- Underarm (Nách)
- Bikini
- Full Arms (Tay)
- Giá theo gói: Single, 5 session, 2 year, Lifetime

## 📊 API Endpoints

### Authentication
- `POST /api/auth/login` - Đăng nhập
- `POST /api/auth/verify` - Xác thực token

### Customers
- `GET /api/customers` - Lấy danh sách khách hàng
- `GET /api/customers/:id` - Lấy thông tin khách hàng
- `GET /api/customers/search/:query` - Tìm kiếm khách hàng
- `POST /api/customers` - Thêm khách hàng mới
- `PATCH /api/customers/:id` - Cập nhật khách hàng

### Bookings
- `GET /api/bookings?date=YYYY-MM-DD` - Lấy booking theo ngày
- `POST /api/bookings` - Tạo booking mới
- `PATCH /api/bookings/:id` - Cập nhật booking
- `PATCH /api/bookings/:id/status` - Cập nhật trạng thái
- `DELETE /api/bookings/:id` - Xóa booking

### Services
- `GET /api/services` - Lấy danh sách dịch vụ

### Staff
- `GET /api/staff` - Lấy danh sách nhân viên

### Dashboard
- `GET /api/dashboard?date=YYYY-MM-DD` - Lấy thống kê

## 🔐 Environment Variables

### Backend (.env)
```env
PORT=5000
JWT_SECRET=your-secret-key-here
NODE_ENV=development
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 🚀 Deployment

### Backend (Railway.app / Render.com)
1. Push code lên GitHub
2. Connect repository với Railway/Render
3. Set environment variables
4. Deploy

### Frontend (Vercel / Netlify)
1. Push code lên GitHub
2. Connect repository với Vercel/Netlify
3. Set `REACT_APP_API_URL` = backend URL
4. Deploy

## 📝 Ghi Chú

- Database.json tự động được tạo khi server chạy lần đầu
- Sample data có sẵn để test
- Tất cả password được hash bằng bcryptjs
- JWT token có hiệu lực 24 giờ
- Responsive design cho mobile

## 🛠️ Phát Triển Tiếp

- [ ] Thêm calendar view (week/month)
- [ ] Notification system (SMS/Zalo)
- [ ] Customer rating & reviews
- [ ] Promo codes & discounts
- [ ] Booking history timeline
- [ ] Export reports (PDF/Excel)
- [ ] Multi-language support
- [ ] Dark mode

## 📞 Liên Hệ

NT Beauty Spa - Laser Hair Removal
Website: Coming soon
Email: contact@ntbeautyspa.com

---

Made with ❤️ for NT Beauty Spa
