# 📤 دليل رفع المشروع على GitHub

## 🎯 الخطوات الكاملة

### 1️⃣ تأكد من تثبيت Git

افتح Terminal واكتب:
```bash
git --version
```

إذا لم يكن مثبتاً، حمّله من: https://git-scm.com/

---

### 2️⃣ إنشاء Repository على GitHub

1. **اذهب إلى:** https://github.com/new
2. **اسم المشروع:** `kok-cafe` (أو أي اسم تريده)
3. **الوصف:** Restaurant Website with Next.js & Firebase
4. **اختر:** Public أو Private
5. **لا تختر:** Add README (لأنه موجود بالفعل)
6. **اضغط:** Create repository

---

### 3️⃣ رفع المشروع (من Terminal في VS Code)

افتح Terminal في VS Code (Ctrl + `) واكتب هذه الأوامر **بالترتيب**:

#### أ. تهيئة Git (إذا لم يكن مهيأً)
```bash
git init
```

#### ب. إضافة جميع الملفات
```bash
git add .
```

#### ج. عمل Commit
```bash
git commit -m "Initial commit - Restaurant website"
```

#### د. تغيير اسم الفرع إلى main
```bash
git branch -M main
```

#### هـ. ربط المشروع مع GitHub
**⚠️ استبدل YOUR_USERNAME باسم حسابك على GitHub:**
```bash
git remote add origin https://github.com/YOUR_USERNAME/kok-cafe.git
```

مثال:
```bash
git remote add origin https://github.com/ahmed123/kok-cafe.git
```

#### و. رفع المشروع
```bash
git push -u origin main
```

**ملاحظة:** قد يطلب منك تسجيل الدخول إلى GitHub

---

### 4️⃣ التحقق من الرفع

1. اذهب إلى: `https://github.com/YOUR_USERNAME/kok-cafe`
2. يجب أن ترى جميع ملفات المشروع

---

## 🔄 تحديث المشروع لاحقاً

عندما تريد رفع تغييرات جديدة:

```bash
# 1. إضافة التغييرات
git add .

# 2. عمل Commit مع وصف
git commit -m "وصف التغييرات"

# 3. رفع التغييرات
git push
```

---

## 🚀 ربط GitHub مع Netlify

بعد رفع المشروع على GitHub:

1. **اذهب إلى:** https://app.netlify.com/
2. **اضغط:** "Add new site" → "Import an existing project"
3. **اختر:** GitHub
4. **اختر:** المشروع `kok-cafe`
5. **الإعدادات:**
   - Build command: `npm run build`
   - Publish directory: `out`
6. **اضغط:** "Deploy site"

✅ **سيتم النشر تلقائياً في 2-5 دقائق!**

---

## ❓ حل المشاكل الشائعة

### مشكلة: "git: command not found"
**الحل:** ثبّت Git من https://git-scm.com/

### مشكلة: "Permission denied"
**الحل:** سجل دخول GitHub:
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### مشكلة: "remote origin already exists"
**الحل:** احذف الـ remote القديم:
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/kok-cafe.git
```

### مشكلة: "failed to push"
**الحل:** اسحب التغييرات أولاً:
```bash
git pull origin main --allow-unrelated-histories
git push -u origin main
```

---

## 📋 ملخص سريع

```bash
# 1. تهيئة
git init

# 2. إضافة الملفات
git add .

# 3. Commit
git commit -m "Initial commit"

# 4. تغيير الفرع
git branch -M main

# 5. ربط مع GitHub (غيّر YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/kok-cafe.git

# 6. رفع
git push -u origin main
```

---

**جاهز! 🎉**

بعد الرفع، يمكنك ربط GitHub مع Netlify للنشر التلقائي.
