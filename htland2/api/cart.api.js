GET    /api/v1/cart                    # دریافت سبد خرید
POST   /api/v1/cart/items              # افزودن محصول به سبد
PUT    /api/v1/cart/items/:productId   # به‌روزرسانی تعداد
DELETE /api/v1/cart/items/:productId   # حذف محصول از سبد
DELETE /api/v1/cart                    # خالی کردن سبد
POST   /api/v1/cart/coupon             # اعمال کوپن
DELETE /api/v1/cart/coupon             # حذف کوپن
PUT    /api/v1/cart/shipping           # بروزرسانی هزینه ارسال
POST   /api/v1/cart/checkout/prepare   # آماده‌سازی پرداخت