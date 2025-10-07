# 🍽️ KOK Cafe - Restaurant Website

موقع مطعم حديث ومتكامل مبني بـ Next.js و Firebase

## ✨ المميزات

- 🎨 تصميم عصري وجذاب
- 📱 متجاوب مع جميع الأجهزة
- 🌐 دعم اللغتين (عربي/إنجليزي)
- 🔥 Firebase Firestore للبيانات
- 📊 لوحة تحكم كاملة للإدارة
- 🖼️ معرض صور
- 📅 نظام حجوزات
- 🎉 إدارة الفعاليات والعروض

## 🚀 التقنيات المستخدمة

- **Framework:** Next.js 13.5.1
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** Firebase Firestore
- **Storage:** Firebase Storage
- **UI Components:** Radix UI + shadcn/ui
- **Icons:** Lucide React

## 📦 التثبيت والتشغيل

### المتطلبات
- Node.js 18.17.0 أو أحدث
- npm أو yarn

### خطوات التشغيل

1. **استنساخ المشروع:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/kok-cafe.git
   cd kok-cafe
   ```

2. **تثبيت المكتبات:**
   ```bash
   npm install
   ```

3. **إعداد Firebase:**
   - أنشئ مشروع Firebase جديد
   - فعّل Firestore Database
   - فعّل Storage
   - انسخ إعدادات Firebase إلى `lib/firebase.ts`

4. **تشغيل المشروع:**
   ```bash
   npm run dev
   ```

5. **فتح المتصفح:**
   ```
   http://localhost:3000
   ```

## 🔐 لوحة التحكم

- **الرابط:** `/admin/login`
- **Email:** `admin@admin.com`
- **Password:** `admin123`

⚠️ **مهم:** غيّر كلمة المرور في `lib/auth.ts` قبل النشر!

## 🗄️ تهيئة قاعدة البيانات

1. سجل دخول للوحة التحكم
2. اضغط على زر "Seed Database"
3. انتظر حتى يتم ملء البيانات التجريبية

## 🌐 النشر

### Netlify (موصى به)

```bash
# بناء المشروع
npm run build

# رفع مجلد "out" على Netlify Drop
https://app.netlify.com/drop
```

### Vercel

```bash
# ربط المشروع
vercel

# النشر
vercel --prod
```

## 📁 هيكل المشروع

```
├── app/                    # صفحات Next.js
│   ├── admin/             # لوحة التحكم
│   ├── menu/              # صفحة القائمة
│   └── page.tsx           # الصفحة الرئيسية
├── components/            # المكونات
├── lib/                   # المكتبات والوظائف
│   ├── firebase.ts        # إعدادات Firebase
│   ├── firestore.ts       # وظائف Firestore
│   └── auth.ts            # المصادقة
├── public/                # الملفات الثابتة
└── firestore.rules        # قواعد Firestore

## 🔧 الإعدادات

### Firebase Security Rules

تأكد من نشر قواعد Firestore:

```bash
firebase deploy --only firestore:rules
firebase deploy --only firestore:indexes
```

## 📝 الترخيص

هذا المشروع مفتوح المصدر

## 🤝 المساهمة

المساهمات مرحب بها! يرجى فتح Issue أو Pull Request

## 📧 التواصل

لأي استفسارات، يرجى التواصل عبر Issues

---

صنع بـ ❤️ باستخدام Next.js و Firebase
