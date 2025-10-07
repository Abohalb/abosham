ملف لوحة abosham جاهز للرفع على GitHub Pages

الملفات الموجودة في هذا الأرشيف:
- admin.html   : صفحة تسجيل الدخول (كلمة المرور: 5000)
- index.html   : لوحة التحكم متصلة بالـ API
- style.css    : تصميم
- script.js    : كود الجافاسكربت يتصل بـ https://syraia.free.nf/api.php

خطوات النشر على GitHub Pages:
1) أنشئ مستودع جديد على GitHub باسم abosham
2) ارفع الملفات داخل المستودع (root)
3) فعل GitHub Pages من Settings -> Pages -> Main branch
4) افتح الموقع: https://<your-username>.github.io/abosham/
5) سجّل الدخول بكلمة المرور: 5000

ملاحظة مهمة عن CORS:
إذا واجهت مشاكل في الاتصال (خطأ CORS) فافتح ملف api.php على الاستضافة وأضف السطر التالي قبل أي إخراج:
header('Access-Control-Allow-Origin: *');
وأيضًا للسماح بطرق PUT/DELETE يمكن إضافة:
header('Access-Control-Allow-Methods: GET, POST, OPTIONS, PUT, DELETE');
