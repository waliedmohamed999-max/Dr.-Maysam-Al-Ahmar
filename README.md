# Arabic Portfolio

موقع Portfolio عربي بسيط وخفيف مبني باستخدام Next.js و Tailwind CSS. مناسب لعرض الأعمال، الأبحاث، الفعاليات، التدريب، والتكريمات.

## التشغيل محليا

```bash
npm install
npm run dev
```

افتح الرابط:

```text
http://localhost:3000
```

## تعديل البيانات

كل المحتوى موجود في:

```text
data/portfolio.json
```

كل عنصر يستخدم البنية التالية:

```json
{
  "title": "العنوان",
  "description": "الوصف المختصر",
  "year": "2025",
  "category": "achievement",
  "link": "https://example.com"
}
```

## الرفع على GitHub

```bash
git init
git add .
git commit -m "Initial portfolio website"
git branch -M main
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main
```

## ملاحظات

- الموقع يدعم العربية و RTL بالكامل.
- الصورة الرئيسية موجودة في `public/images/hero-tech-fashion.png`.
- استبدل الروابط التي تحتوي على `#` بروابط أعمالك الفعلية.
