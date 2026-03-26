# 🎮 STREET SELLER SIMULATOR - HƯỚNG DẪN DEPLOY

## 🚀 CÁCH 1: Deploy Tự Động (Dễ Nhất - 3 Phút)

### Bước 1: Chạy Script Deploy

**Double-click vào file:**
```
C:\Users\ADMIN\Desktop\gameGUGI\deploy.bat
```

Script sẽ tự động:
1. ✅ Kiểm tra Git đã cài chưa
2. ✅ Cài đặt Vercel CLI nếu cần
3. ✅ Đẩy code lên GitHub
4. ✅ Deploy lên Vercel

### Bước 2: Làm Theo Hướng Dẫn

Script sẽ yêu cầu:
1. **Tạo GitHub repository** (nếu chưa có)
   - Vào https://github.com/new
   - Tên: `street-seller-simulator`
   - Click "Create repository"

2. **Nhập GitHub URL**
   - Dạng: `https://github.com/YOUR_USERNAME/street-seller-simulator.git`

3. **Login Vercel** (nếu chưa login)
   - Chọn login bằng GitHub

### Bước 3: Xong! 🎉

Vercel sẽ cung cấp URL:
```
https://street-seller-simulator.vercel.app
```

---

## 🚀 CÁCH 2: Deploy Thủ Công (Từng Bước)

### Bước 1: Cài Đặt Công Cụ

```bash
# Cài đặt Vercel CLI
npm install -g vercel
```

### Bước 2: Đẩy Code Lên GitHub

```bash
cd C:\Users\ADMIN\Desktop\gameGUGI

# Khởi tạo Git
git init
git add .
git commit -m "First commit"

# Tạo remote (thay YOUR_USERNAME bằng username của bạn)
git remote add origin https://github.com/YOUR_USERNAME/street-seller-simulator.git

# Push lên GitHub
git branch -M main
git push -u origin main
```

### Bước 3: Deploy Lên Vercel

**Cách A - Dùng Web:**
1. Truy cập https://vercel.com/new
2. Login bằng GitHub
3. Import repository `street-seller-simulator`
4. Click "Deploy"

**Cách B - Dùng CLI:**
```bash
vercel login
vercel --prod
```

---

## 📱 Kiểm Tra Sau Deploy

### Truy cập URL:
```
https://your-project.vercel.app
```

### Test các tính năng:
- [ ] Load trang thành công
- [ ] Nhập tên và chơi được
- [ ] Nút SELL ra tiền
- [ ] Mở Shop được
- [ ] Chuyển ngôn ngữ VI/EN
- [ ] Mua đồ và trang bị

---

## ⚠️ Lỗi Thường Gặp & Cách Sửa

### ❌ "git is not recognized"

**Nguyên nhân:** Chưa cài Git

**Cách sửa:**
1. Tải tại: https://git-scm.com/download/win
2. Cài đặt (next, next, finish)
3. Mở lại Command Prompt

### ❌ "npm is not recognized"

**Nguyên nhân:** Chưa cài Node.js

**Cách sửa:**
1. Tải tại: https://nodejs.org
2. Cài đặt bản LTS
3. Restart máy

### ❌ "Permission denied" khi push

**Cách sửa:**
```bash
# Cấu hình GitHub username
git config user.name "YourUsername"
git config user.email "your-email@gmail.com"

# Thử push lại
git push -u origin main
```

### ❌ "Build failed" trên Vercel

**Kiểm tra:**
1. File `package.json` có ở root folder không
2. File `vercel.json` có đúng không
3. Xem logs trong Vercel dashboard

### ❌ Game không save được

**Nguyên nhân:** Vercel serverless không lưu file lâu dài

**Cách sửa:**
- Game vẫn save được trong localStorage (trình duyệt)
- Để save server, cần database online (Supabase, MongoDB)

---

## 🎯 Deploy Nhanh (Cho Người Biết Rõ)

```bash
# 1. Cài tool
npm i -g vercel

# 2. Đẩy code
cd C:\Users\ADMIN\Desktop\gameGUGI
git init && git add . && git commit -m "Deploy"
git remote add origin https://github.com/USERNAME/street-seller.git
git push -u origin main

# 3. Deploy
vercel login
vercel --prod
```

**⏱️ Thời gian: ~3 phút**

---

## 📊 URL Sau Khi Deploy

```
🎮 Game:     https://your-project.vercel.app
📡 API:      https://your-project.vercel.app/api
📊 Stats:    https://vercel.com/your-project
```

---

## 🔄 Cập Nhật Game

Mỗi lần sửa code:

```bash
git add .
git commit -m "Update: mô tả"
git push

# Vercel tự động deploy lại!
```

Không cần chạy lệnh deploy lại!

---

## 💡 Mẹo

### Để có URL đẹp:
1. Vào Vercel Dashboard
2. Chọn project
3. Settings → Domains
4. Thêm custom domain (nếu có)

### Để game chạy nhanh hơn:
1. Enable "Edge Network" trong Vercel
2. Compress ảnh (nếu có)
3. Minify JS/CSS

### Để nhiều người chơi cùng:
- Deploy backend riêng (Railway.app)
- Dùng database online (Supabase)
- Xem file DEPLOYMENT.md để biết chi tiết

---

## 📞 Cần Hỗ Trợ?

### Tài liệu:
- 📄 DEPLOYMENT.md - Hướng dẫn chi tiết
- 📄 DEPLOY-STEP-BY-STEP.md - Từng bước cụ thể
- 📄 SUMMARY.md - Tổng quan project

### Video hướng dẫn:
- Git cơ bản: https://www.youtube.com/results?search_query=git+tutorial
- Vercel deploy: https://www.youtube.com/results?search_query=vercel+deploy+tutorial

---

## ✅ Checklist Deploy Thành Công

- [ ] Git đã cài đặt
- [ ] Node.js đã cài đặt
- [ ] GitHub account đã tạo
- [ ] Vercel account đã tạo
- [ ] Code đã push lên GitHub
- [ ] Deploy trên Vercel thành công
- [ ] URL game hoạt động
- [ ] Chơi thử được

**Chúc bạn deploy thành công! 🚀**

---

**Liên hệ hỗ trợ:** Nếu gặp vấn đề, check logs trong Vercel dashboard hoặc xem các file hướng dẫn.
