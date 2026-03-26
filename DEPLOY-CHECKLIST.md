# ✅ CHECKLIST DEPLOY VERCEL

## 📋 CHUẨN BỊ

### Công cụ cần thiết:
- [ ] Git đã cài đặt (https://git-scm.com/download/win)
- [ ] Node.js v14+ đã cài (https://nodejs.org)
- [ ] GitHub account đã tạo (https://github.com)
- [ ] Vercel account đã tạo (https://vercel.com)

### Kiểm tra:
```bash
git --version
node --version
npm --version
```

---

## 🚀 DEPLOY (Chọn 1 trong 3 cách)

### ☐ Cách 1: Script tự động (deploy.bat)
- [ ] Double-click `deploy.bat`
- [ ] Tạo GitHub repository tại https://github.com/new
- [ ] Tên repo: `street-seller-simulator`
- [ ] Nhập GitHub URL khi script yêu cầu
- [ ] Chờ script hoàn tất
- [ ] Copy URL Vercel cung cấp

### ☐ Cách 2: Command Line
- [ ] `npm install -g vercel`
- [ ] `cd C:\Users\ADMIN\Desktop\gameGUGI`
- [ ] `git init`
- [ ] `git add .`
- [ ] `git commit -m "Deploy"`
- [ ] `git remote add origin https://github.com/YOUR_USERNAME/street-seller-simulator.git`
- [ ] `git branch -M main`
- [ ] `git push -u origin main`
- [ ] `vercel login`
- [ ] `vercel --prod`

### ☐ Cách 3: Vercel Web UI
- [ ] Push code lên GitHub (7 bước đầu như Cách 2)
- [ ] Truy cập https://vercel.com/new
- [ ] Login bằng GitHub
- [ ] Import repository `street-seller-simulator`
- [ ] Click "Deploy"
- [ ] Chờ deployment hoàn tất

---

## ✅ KIỂM TRA SAU DEPLOY

### Website hoạt động:
- [ ] Truy cập URL Vercel cung cấp
- [ ] Trang web load thành công
- [ ] Không có lỗi console (F12)

### Gameplay:
- [ ] Nhập tên và đăng nhập được
- [ ] Nút SELL hoạt động
- [ ] Tiền tăng khi click
- [ ] Income per second hoạt động

### Tính năng:
- [ ] Mở Shop được
- [ ] Mua đồ được
- [ ] Trang bị đồ được
- [ ] Chuyển map được

### Ngôn ngữ:
- [ ] Tiếng Việt hoạt động
- [ ] Tiếng Anh hoạt động
- [ ] Chuyển đổi ngôn ngữ được

### Save system:
- [ ] F5 trang không mất progress
- [ ] Auto-save hoạt động

### Multiplayer (nếu có server):
- [ ] Hiển thị online players
- [ ] Chat hoạt động
- [ ] Leaderboard cập nhật

---

## 🐛 XỬ LÝ LỖI (Nếu có)

### Lỗi Git:
- [ ] "git is not recognized" → Cài Git
- [ ] "Permission denied" → `git config user.name` và `user.email`
- [ ] "Remote already exists" → `git remote remove origin`

### Lỗi npm:
- [ ] "npm is not recognized" → Cài Node.js
- [ ] "Cannot find module" → `npm install` trong folder backend

### Lỗi Vercel:
- [ ] "Not logged in" → `vercel login`
- [ ] "Build failed" → Xem logs trong dashboard
- [ ] "Deployment error" → Kiểm tra vercel.json

### Lỗi Game:
- [ ] Không save được → Check localStorage
- [ ] Socket.io không connect → Check CORS
- [ ] CSS không load → Check paths

---

## 📊 THÔNG TIN DEPLOY

### GitHub Repository:
- URL: https://github.com/YOUR_USERNAME/street-seller-simulator
- Branch: main
- Status: ☐ Public ☐ Private

### Vercel Project:
- URL: https://____________________.vercel.app
- Project Name: street-seller-simulator
- Status: ☐ Active

### Deployment History:
- Lần 1: ________________ (Success/Failed)
- Lần 2: ________________
- Lần 3: ________________

---

## 🔄 CẬP NHẬT (Mỗi lần sửa code)

- [ ] `git add .`
- [ ] `git commit -m "Update: ________________"`
- [ ] `git push`
- [ ] Kiểm tra Vercel auto-deploy
- [ ] Test tính năng mới

---

## 📝 GHI CHÚ

Deployment date: ________________

Issues encountered:
- 
- 
- 

Solutions:
- 
- 
- 

Next steps:
- 
- 
- 

---

## 🎉 HOÀN THÀNH!

Khi tất cả checkbox ✅ được tick, bạn đã deploy thành công!

URL game: https://____________________.vercel.app

Chia sẻ với bạn bè! 🎮

---

**Cần hỗ trợ?** Đọc file HƯỚNG-DẪN-DEPLOY.md
