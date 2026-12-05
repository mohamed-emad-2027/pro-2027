# خطوات التشغيل من الأول — أيقونتا icon-192.jpeg و icon-512.jpeg في الجذر مباشرة بدون مجلد images

1. ضع الصورتين مباشرة في المجلد الرئيسي للموقع (نفس مجلد index.html و manifest.json وليس داخل images):
   - icon-192.jpeg
   - icon-512.jpeg

2. ارفع الملفات التالية إلى نفس المجلد الرئيسي للموقع:
   - manifest.json
   - sw.js
   - pwa-boot.js

3. أضف فقط هذا السطر في index.html مباشرة قبل </body> دون تعديل أي سطر قديم:
   <script src="pwa-boot.js" defer></script>

4. بعد الرفع، افتح الموقع واضغط Ctrl + F5 (أو امسح كاش الموقع من أدوات المطور Application > Clear storage) عشان المتصفح يقرأ الأيقونتين 100%.
