# 🚀 HƯỚNG DẪN DEPLOY LÊN VERCEL - TỪNG BƯỚC

## 📋 Bước 1: Cài Đặt Công Cụ

### Cài đặt Git (nếu chưa có)
1. Tải tại: https://git-scm.com/download/win
2. Cài đặt mặc định
3. Mở Command Prompt và kiểm tra:
```bash
git --version
```

### Cài đặt Vercel CLI
```bash
npm install -g vercel
```

### Kiểm tra
```bash
vercel --version
```

---

## 📋 Bước 2: Tạo GitHub Account

1. Truy cập https://github.com
2. Click **"Sign up"**
3. Điền email, username, password
4. Verify email
5. ✅ Xong!

---

## 📋 Bước 3: Đẩy Code Lên GitHub

### Mở Command Prompt tại folder game:
```bash
cd C:\Users\ADMIN\Desktop\gameGUGI
```

### Khởi tạo Git repository:
```bash
git init
git add .
git commit -m "Street Seller Simulator - Ready to deploy"
```

### Tạo repository trên GitHub:
1. Truy cập https://github.com/new
2. **Repository name**: `street-seller-simulator`
3. **Description**: "Street Seller Simulator Online - Vietnamese Game"
4. **Public** (chọn public để deploy miễn phí)
5. **KHÔNG** chọn "Add README"
6. Click **"Create repository"**

### Push code lên GitHub:
```bash
# Thay YOUR_USERNAME bằng username GitHub của bạn
git remote add origin https://github.com/YOUR_USERNAME/street-seller-simulator.git

git branch -M main
git push -u origin main
```

**✅ Nếu thấy "Branch main set up to track remote" là thành công!**

---

## 📋 Bước 4: Deploy Lên Vercel

### Cách A: Deploy Tự Động (Khuyến Nghị)

1. **Truy cập Vercel:**
   - Mở https://vercel.com
   - Click **"Sign up"**
   - Chọn **"Continue with GitHub"**

2. **Import Project:**
   - Click **"Add New Project"**
   - Chọn **"Import Git Repository"**
   - Tìm `street-seller-simulator` trong danh sách
   - Click **"Import"**

3. **Cấu hình:**
   - **Framework Preset**: `Other`
   - **Root Directory**: `./` (giữ nguyên)
   - **Build Command**: `npm run build` (hoặc để trống)
   - **Output Directory**: `frontend`
   - **Install Command**: `npm install`

4. **Deploy:**
   - Click **"Deploy"**
   - Chờ 2-3 phút ⏳

5. **✅ Xong!**
   - Vercel sẽ cung cấp URL: `https://street-seller-simulator.vercel.app`

### Cách B: Deploy Bằng CLI (Nhanh)

```bash
cd C:\Users\ADMIN\Desktop\gameGUGI

# Login vào Vercel
vercel login

# Deploy (chọn Y cho các câu hỏi)
vercel

# Deploy production
vercel --prod
```

---

## 📋 Bước 5: Kiểm Tra

### Truy cập URL Vercel cung cấp:
```
https://your-project-name.vercel.app
```

### Checklist:
- [ ] Trang web load thành công
- [ ] Đăng nhập được
- [ ] Nút SELL hoạt động
- [ ] Shop mở được
- [ ] Chuyển ngôn ngữ VI/EN được
- [ ] Click ra tiền ✅

---

## ⚠️ Xử Lý Lỗi

### Lỗi 1: "Git is not recognized"
**Giải pháp:** Cài đặt Git từ https://git-scm.com/download/win

### Lỗi 2: "Permission denied" khi push
**Giải pháp:** 
```bash
# Kiểm tra GitHub username
git config user.name "YourGitHubUsername"
git config user.email "your-email@example.com"
```

### Lỗi 3: "Build failed" trên Vercel
**Giải pháp:**
- Kiểm tra vercel.json có đúng không
- Đảm bảo package.json ở root folder
- Xem logs trong Vercel dashboard

### Lỗi 4: Socket.io không connect
**Giải pháp:**
- WebSocket không hoạt động tốt trên Vercel Free
- Sử dụng polling mode (đã config sẵn)
- Hoặc deploy backend riêng (xem DEPLOYMENT.md)

---

## 🎯 Deploy Nhanh (3 Phút)

```bash
# 1. Cài đặt (chỉ lần đầu)
npm install -g vercel

# 2. Đẩy code lên GitHub
cd C:\Users\ADMIN\Desktop\gameGUGI
git init
git add .
git commit -m "Deploy"
git remote add origin https://github.com/YOUR_USERNAME/street-seller.git
git push -u origin main

# 3. Deploy lên Vercel
vercel login
vercel --prod
```

**🎉 Xong! Game của bạn đã online!**

---

## 📊 URL Sau Khi Deploy

```
Frontend: https://street-seller-simulator.vercel.app
Backend API: https://street-seller-simulator.vercel.app/api
```

---

## 🔧 Cập Nhật Game Sau Này

```bash
# Chỉnh sửa code
# Sau đó:
git add .
git commit -m "Update: mô tả thay đổi"
git push

# Vercel tự động deploy lại!
```

---

**Chúc bạn deploy thành công! 🚀**

Cần hỗ trợ thêm? Xem file DEPLOYMENT.md
