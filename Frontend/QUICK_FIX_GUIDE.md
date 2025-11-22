# دليل الإصلاح السريع (Quick Fix Guide)

## الأخطاء الثلاثة - الحل السريع

### ✅ الخطأ 1: Chrome Extension Errors (آمن - يمكن تجاهله)
```
Unchecked runtime.lastError: Could not establish connection...
```
**الحل:** تجاهل - لا يؤثر على التطبيق

---

### ⚠️ الخطأ 2: Google Apps Script غير مفعّل
```
خطأ في sendRequest: Google Apps Script غير مفعّل
```

**الحل السريع:**
1. افتح **الإعدادات** في التطبيق
2. فعّل **Google Apps Script**
3. أدخل رابط Google Apps Script (ينتهي بـ `/exec`)
4. احفظ

**مثال على الرابط:**
```
https://script.google.com/macros/s/AKfycby.../exec
```

---

### ⚠️ الخطأ 3: معرف Google Sheets غير محدد
```
خطأ في إرسال البيانات: معرف Google Sheets غير محدد
```

**الحل السريع:**
1. افتح **الإعدادات** في التطبيق
2. فعّل **Google Sheets**
3. أدخل معرف Google Sheets (من رابط الجدول)
4. احفظ

**كيفية الحصول على المعرف:**
- افتح Google Sheets
- انسخ الرابط: `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit`
- استخرج `SPREADSHEET_ID` فقط

---

## خطوات الإصلاح الكاملة (5 دقائق)

### الخطوة 1: إعداد Google Apps Script
```
1. اذهب إلى script.google.com
2. أنشئ مشروع جديد
3. انسخ الكود من Backend/HSE-Backend-Project/
4. انشر كـ Web app (Deploy > New deployment > Web app)
5. انسخ رابط Web app URL
```

### الخطوة 2: إعداد Google Sheets
```
1. اذهب إلى sheets.google.com
2. أنشئ جدول جديد
3. انسخ معرف الجدول من الرابط
```

### الخطوة 3: إدخال الإعدادات في التطبيق
```
1. افتح قسم الإعدادات
2. فعّل Google Apps Script + أدخل الرابط
3. فعّل Google Sheets + أدخل المعرف
4. احفظ الإعدادات
5. حدّث الصفحة
```

---

## التحقق من الإصلاح

افتح وحدة التحكم (F12) واكتب:
```javascript
// يجب أن يكون:
AppState.googleConfig.appsScript.enabled === true
AppState.googleConfig.appsScript.scriptUrl !== ''
AppState.googleConfig.sheets.spreadsheetId !== ''
```

---

## إذا استمرت المشكلة

1. **تحقق من صحة الرابط:**
   - يجب أن ينتهي بـ `/exec`
   - يجب أن يكون من `script.google.com`

2. **تحقق من نشر Google Apps Script:**
   - يجب أن يكون منشوراً كـ **Web app**
   - يجب أن يكون الوصول **Anyone**

3. **تحقق من الاتصال:**
   - افتح Network tab
   - ابحث عن طلبات إلى `script.google.com`
   - تحقق من عدم وجود أخطاء CORS

---

**للتفاصيل الكاملة:** راجع `ERROR_EXPLANATION.md`

