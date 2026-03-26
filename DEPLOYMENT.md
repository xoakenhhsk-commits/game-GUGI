# 🚀 Hướng Dẫn Deploy Lên Vercel

## 📋 Chuẩn Bị

### Yêu Cầu
- Tài khoản Vercel (miễn phí tại https://vercel.com)
- GitHub account
- Node.js installed (để test local)

## 🔧 Cách 1: Deploy Tự Động Qua GitHub (Khuyến Nghị)

### Bước 1: Đẩy code lên GitHub

```bash
# Khởi tạo git repository
cd C:\Users\ADMIN\Desktop\gameGUGI
git init
git add .
git commit -m "Initial commit - Street Seller Simulator"

# Tạo repository mới trên GitHub rồi push
git remote add origin https://github.com/YOUR_USERNAME/street-seller-simulator.git
git branch -M main
git push -u origin main
```

### Bước 2: Kết nối với Vercel

1. Truy cập https://vercel.com/dashboard
2. Click **"Add New Project"**
3. Chọn **"Import Git Repository"**
4. Chọn repository `street-seller-simulator` từ GitHub
5. Click **"Import"**

### Bước 3: Cấu hình Deploy

Trong Vercel project settings:

**Build & Development Settings:**
- Framework Preset: `Other`
- Root Directory: `./`
- Build Command: `npm run build` (hoặc để trống)
- Output Directory: `frontend`
- Install Command: `npm install`

**Environment Variables:**
```
NODE_ENV=production
VERCEL=true
```

### Bước 4: Deploy

Click **"Deploy"** và chờ 2-3 phút.

Vercel sẽ cung cấp URL: `https://your-project.vercel.app`

## 🔧 Cách 2: Deploy Bằng Vercel CLI

### Bước 1: Cài đặt Vercel CLI

```bash
npm install -g vercel
```

### Bước 2: Login vào Vercel

```bash
vercel login
```

### Bước 3: Deploy

```bash
cd C:\Users\ADMIN\Desktop\gameGUGI
vercel
```

Trả lời các câu hỏi:
- Set up and deploy? **Y**
- Which scope? **Chọn account của bạn**
- Link to existing project? **N**
- Project name? **street-seller-simulator**
- Directory? **Y** (để mặc định)
- Override settings? **N**

### Bước 4: Deploy Production

```bash
vercel --prod
```

## ⚠️ Lưu Ý Quan Trọng

### Socket.io trên Vercel

Vercel Serverless có hạn chế với WebSocket:
- **Miễn phí**: WebSocket không hoạt động tốt
- **Pro ($20/tháng)**: Hỗ trợ WebSocket tốt hơn

**Giải pháp thay thế:**
1. Sử dụng Vercel Pro
2. Deploy backend riêng (Heroku, Railway, Render)
3. Sử dụng polling thay vì WebSocket

### Cấu hình cho Serverless

Trong `frontend/js/game.js`, cập nhật SERVER_URL:

```javascript
const CONFIG = {
  // ...
  SERVER_URL: process.env.VERCEL 
    ? 'https://your-project.vercel.app' 
    : 'http://localhost:3000'
};
```

### Database

Vercel serverless không lưu trữ file lâu dài. Sử dụng:
- **Supabase** (miễn phí)
- **MongoDB Atlas** (miễn phí)
- **Firebase** (miễn phí)

## 🔧 Cách 3: Deploy Backend Riêng + Frontend trên Vercel

### Backend (Railway.app - Miễn phí)

1. Tạo account tại https://railway.app
2. Tạo project mới
3. Connect GitHub repository
4. Deploy `backend/server.js`
5. Lấy URL backend

### Frontend (Vercel)

1. Cập nhật `game.js`:
```javascript
const CONFIG = {
  SERVER_URL: 'https://your-backend.railway.app'
};
```

2. Deploy frontend lên Vercel như bình thường

## 🎯 Deploy Nhanh (Test)

```bash
# Cài đặt Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
cd C:\Users\ADMIN\Desktop\gameGUGI
vercel --prod
```

## 📊 Kiểm Tra Sau Deploy

1. ✅ Website load thành công
2. ✅ Đăng nhập hoạt động
3. ✅ Nút SELL hoạt động
4. ✅ Shop mở được
5. ✅ Ngôn ngữ Việt/Anh hoạt động
6. ✅ Save game hoạt động

## 🐛 Xử Lý Lỗi

### Lỗi: "Module not found"
```bash
npm install
```

### Lỗi: CORS
Thêm vào `backend/server.js`:
```javascript
app.use(cors({
  origin: true,
  credentials: true
}));
```

### Lỗi: Socket.io connection failed
Kiểm tra SERVER_URL trong `game.js`

## 📞 Hỗ Trợ

- Vercel Docs: https://vercel.com/docs
- Socket.io on Vercel: https://vercel.com/guides/deploying-socket-io-with-vercel

---

**Chúc bạn deploy thành công! 🎉**
