POST   /api/v1/orders                  # ایجاد سفارش جدید
GET    /api/v1/orders                  # لیست سفارشات کاربر
GET    /api/v1/orders/:id              # جزئیات سفارش
POST   /api/v1/orders/:id/cancel       # لغو سفارش
PUT    /api/v1/orders/:id/status       # تغییر وضعیت (ادمین)
GET    /api/v1/orders/track/:orderNumber  # پیگیری سفارش
GET    /api/v1/orders/payment/verify   # تایید پرداخت زرین‌پال
GET    /api/v1/orders/stats            # آمار سفارشات
GET    /api/v1/orders/recent           # سفارشات اخیر