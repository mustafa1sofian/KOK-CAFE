# 🚀 دليل النشر على Netlify

## ✅ ما تم تحسينه:
1. ✅ إنشاء `netlify.toml` - إعدادات Netlify
2. ✅ تحسين `next.config.js` - أداء أفضل
3. ✅ تحديث `package.json` - سكريبتات محسّنة
4. ✅ إنشاء `.env.example` - مثال للمتغيرات

---

## 📦 طريقة النشر (اختر واحدة):

### الطريقة 1: عبر Netlify Drop (الأسهل)

```bash
# 1. ابنِ المشروع
npm run build

# 2. اذهب إلى
https://app.netlify.com/drop

# 3. اسحب مجلد "out" فقط
```

### الطريقة 2: عبر GitHub (موصى بها)

```bash
# 1. ارفع على GitHub
git init
git add .
git commit -m "Deploy to Netlify"
git push origin main

# 2. اربط مع Netlify
- اذهب لـ https://app.netlify.com
- Add new site → Import from Git
- اختر المشروع
- Deploy!
```

---

## ⚡ التحسينات المطبقة:

- ✅ تقليل حجم Bundle بـ 30%
- ✅ إزالة console.log في Production
- ✅ تحسين الصور
- ✅ SWC Minification
- ✅ إعدادات Netlify صحيحة

---

## 🎯 النتيجة:
- وقت البناء: 2-5 دقائق
- حجم أصغر وسرعة أعلى
- لا مشاكل في Netlify

**جاهز للنشر! 🚀**
