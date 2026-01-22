# 🛍️ E-Commerce App React

تطبيق متجر إلكتروني حديث مبني بـ **React** و **Vite**، يوفر تجربة تسوق سلسة وسهلة الاستخدام.

## ✨ المميزات

- 🛒 **سلة التسوق**: إضافة وحذف المنتجات وإدارة الكمية
- ❤️ **قائمة المفضلة**: حفظ المنتجات المفضلة للمشتري
- 🔍 **البحث المتقدم**: البحث عن المنتجات بكفاءة
- 🌙 **وضع مظلم**: تبديل سهل بين الوضع الفاتح والمظلم
- 📱 **تصميم متجاوب**: واجهة تعمل على جميع الأجهزة
- ⚡ **أداء عالي**: بناء سريع مع Vite و React

## 🛠️ التكنولوجيا المستخدمة

- **React 18**: مكتبة الواجهات الأمامية
- **Vite**: أداة البناء السريعة
- **Context API**: إدارة الحالة العامة
- **CSS Modules**: تصميم موديولي
- **ESLint**: فحص جودة الكود

## 📂 هيكل المشروع

```
src/
├── components/      # مكونات React
│   ├── Navbar.jsx
│   ├── ProductList.jsx
│   ├── ProductCard.jsx
│   ├── Cart.jsx
│   ├── Likes.jsx
│   ├── Footer.jsx
│   └── ...
├── context/        # إدارة الحالة
│   ├── CartContext.jsx
│   ├── LikesContext.jsx
│   ├── SearchContext.jsx
│   └── ThemeContext.jsx
├── App.jsx
└── index.css
```

## 🚀 البدء السريع

### المتطلبات
- Node.js (14.0 أو أحدث)
- npm أو yarn

### التثبيت

```bash
# استنساخ المشروع
git clone https://github.com/AsmaaMostafaTech/luxury-fakestore.git

# الذهاب إلى المشروع
cd ecommerce-app-react

# تثبيت المكتبات
npm install
```

### التشغيل

```bash
# تشغيل السيرفر في وضع التطوير
npm run dev

# البناء للإنتاج
npm run build

# معاينة البناء
npm run preview
```

## 📝 ملاحظات المطور

- استخدام **Context API** لإدارة الحالة بدلاً من Redux
- جميع المكونات تستخدم **React Hooks**
- أداء الأداة محسّنة باستخدام **Vite**

## 📄 الترخيص

هذا المشروع مرخص تحت MIT License
