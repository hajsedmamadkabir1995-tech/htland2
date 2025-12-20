GET    /api/v1/addresses               # لیست آدرس‌های کاربر
GET    /api/v1/addresses/:id           # دریافت یک آدرس
POST   /api/v1/addresses               # ایجاد آدرس جدید
PUT    /api/v1/addresses/:id           # ویرایش آدرس
DELETE /api/v1/addresses/:id           # حذف آدرس
POST   /api/v1/addresses/:id/set-default  # تنظیم آدرس پیش‌فرض
GET    /api/v1/addresses/default       # آدرس پیش‌فرض
POST   /api/v1/addresses/:id/validate-for-order  # اعتبارسنجی آدرس