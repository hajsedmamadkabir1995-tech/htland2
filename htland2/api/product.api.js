GET    /api/v1/products                # لیست محصولات (با فیلتر)
GET    /api/v1/products/:id            # جزئیات محصول
POST   /api/v1/products                # ایجاد محصول (ادمین)
PUT    /api/v1/products/:id            # ویرایش محصول (ادمین)
DELETE /api/v1/products/:id            # حذف محصول (ادمین)
GET    /api/v1/products/featured       # محصولات ویژه
GET    /api/v1/products/search         # جستجوی محصولات
GET    /api/v1/products/categories/stats  # آمار دسته‌بندی‌ها
POST   /api/v1/products/:id/check-stock   # بررسی موجودی