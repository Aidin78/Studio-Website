# Infrastructure and Technology Stack

## هدف زیرساخت

این پروژه وب‌سایت انگلیسی یک استودیوی طراحی و توسعه وب بین‌المللی است. زیرساخت باید برای ارائه نمونه‌کارهای تصویری، داستان پروژه‌ها، انیمیشن‌های تعاملی، فرم تماس و رشد تدریجی آرشیو پروژه‌ها آماده باشد.

## Stack پیشنهادی

### Application

- **Next.js with App Router** برای ساخت صفحات سریع، ساختار قابل توسعه و بهینه‌سازی SEO
- **TypeScript** برای نگهداری‌پذیری و کاهش خطاهای زمان توسعه
- **React** برای ساخت رابط‌های تعاملی و اجزای قابل استفاده مجدد

### Styling and UI

- **Tailwind CSS** برای ساخت سیستم بصری منسجم و responsive
- **CSS Modules** در بخش‌هایی که استایل اختصاصی و ایزوله لازم است
- فونت‌های وب با مجوز مناسب و پشتیبانی از زبان انگلیسی

### Animation and Interaction

- **Motion** برای transitionها، micro-interactionها و animationهای رابط کاربری
- **GSAP** فقط برای انیمیشن‌های پیچیده، timelineها و تعاملات scroll-based که با Motion ساده‌تر قابل اجرا نیستند
- استفاده محدود و هدفمند از animation برای حفظ سرعت و خوانایی

### Content and Portfolio

در نسخه اول، محتوای پروژه‌ها به‌صورت **MDX یا فایل‌های داده ساختاریافته** داخل repository نگهداری می‌شود. این روش برای شروع سریع، کنترل نسخه و انتشار چند پروژه مناسب است.

در مرحله رشد، محتوای پروژه‌ها می‌تواند به **Sanity CMS** منتقل شود تا اضافه کردن پروژه، تصاویر، ویدیو و داستان پروژه بدون تغییر کد انجام شود.

### Images and Video

- استفاده از `next/image` برای بهینه‌سازی تصاویر
- نگهداری تصاویر سبک در repository فقط در صورت نیاز
- استفاده از **Cloudinary** یا سرویس مشابه برای گالری‌های بزرگ و ویدیوهای پروژه
- تولید نسخه‌های responsive و فرمت‌های بهینه مانند WebP یا AVIF

### Contact Form

- فرم تماس با Server Actions یا Route Handlers در Next.js
- ارسال ایمیل با **Resend** یا سرویس مشابه
- اعتبارسنجی سمت کاربر و سمت سرور
- نگهداری نکردن اطلاعات حساس فرم در repository

### Deployment

- **Vercel** برای deployment، preview environment و اتصال مستقیم به GitHub
- اتصال دامنه اختصاصی استودیو پس از آماده شدن نسخه اولیه
- فعال بودن HTTPS، caching و بهینه‌سازی تصویر در محیط production

### SEO and Analytics

- metadata اختصاصی برای صفحات و پروژه‌ها
- Open Graph و Twitter Card برای اشتراک‌گذاری لینک‌ها
- sitemap و robots.txt
- داده ساختاریافته برای صفحات پروژه و خدمات
- **Plausible** یا **Google Analytics 4** پس از مشخص شدن نیاز تحلیل رفتار کاربران

### Quality and Development Tools

- ESLint برای کنترل کیفیت کد
- Prettier برای یکدست بودن فرمت فایل‌ها
- GitHub Actions برای lint و build در pull requestها
- Playwright برای تست مسیرهای اصلی مانند مشاهده پروژه و ارسال فرم

## معماری پیشنهادی صفحات

- صفحات ثابت مانند Home، Services، Process و About با Next.js
- صفحات پروژه با route داینامیک مانند `/work/[slug]`
- محتوای پروژه‌ها با schema ثابت و قابل توسعه
- اجزای مشترک برای Header، Footer، CTA، Project Card و Contact Form
- لایه جداگانه برای media، metadata و داده پروژه‌ها

## مسیر اجرای زیرساخت

### نسخه اول

- Next.js
- TypeScript
- Tailwind CSS
- MDX یا داده ساختاریافته محلی
- Motion
- فرم تماس با Resend
- deployment روی Vercel

### مرحله رشد

- انتقال محتوا به Sanity CMS
- اتصال Cloudinary برای media
- اضافه کردن analytics
- اضافه کردن تست‌های end-to-end
- ایجاد preview workflow برای پروژه‌های جدید

## اصول فنی

- اولویت با performance و تجربه موبایل است
- animation نباید مسیر خواندن، مشاهده پروژه یا تماس را مختل کند
- پروژه‌ها باید بدون تغییر معماری اصلی قابل افزایش باشند
- اطلاعات حساس در environment variables نگهداری می‌شود
- هر قابلیت جدید باید با هدف مشخص و اثر قابل سنجش اضافه شود
