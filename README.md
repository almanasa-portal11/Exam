# اختبار رياضيات إلكتروني

## الرفع على GitHub Pages
1. أنشئ مستودعًا جديدًا وارفع `index.html` (و `README.md` اختياري).
2. Settings > Pages > Source: `main` / root > Save.
3. رابط الاختبار: `https://USERNAME.github.io/REPO/`

## ربط حفظ النتائج (Google Sheets)
1. أنشئ Google Sheet جديد.
2. Extensions > Apps Script، والصق محتوى `apps-script.gs`.
3. Deploy > New deployment > Web app (Execute as: Me، Access: Anyone).
4. انسخ رابط `/exec` وضعه في `CONFIG.ENDPOINT` داخل `index.html`.
5. ورقة `Results` فيها النتائج والمخالفات، وورقة `Events` فيها كل حدث لحظة وقوعه.

## تعديل الأسئلة
عدّل مصفوفة `QUESTIONS` في `index.html` (`a` = رقم الإجابة الصحيحة يبدأ من 0).
