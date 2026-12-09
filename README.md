# SWD Studio — ระบบรับงาน

Next.js 15 + PostgreSQL ระบบรับงานทำเว็บ / แอป / เหรียญ / ระบบหลังบ้าน

## ฟีเจอร์
- หน้าเว็บบริการ + ผลงาน + ขั้นตอน
- ฟอร์มขอใบเสนอราคา (แนบไฟล์ได้) สมัครบัญชีลูกค้าในขั้นตอนเดียว
- พอร์ทัลลูกค้า: ติดตามสถานะ/ความคืบหน้า แชทกับทีมงาน ไฟล์ ใบเสนอราคา (กดอนุมัติ) ใบแจ้งหนี้ พิมพ์/บันทึก PDF
- หลังบ้าน: แดชบอร์ด KPI งานตามสถานะ ค้นหา อัปเดตสถานะ/ความคืบหน้า โน้ตภายใน ออกใบเสนอราคา/ใบแจ้งหนี้ (VAT) บันทึกชำระเงิน รายชื่อลูกค้า
- แจ้งเตือน: LINE OA (Messaging API) + อีเมล (Resend) — ข้ามอัตโนมัติถ้ายังไม่ได้ตั้งค่า

## Environment variables
| Key | จำเป็น | คำอธิบาย |
|---|---|---|
| DATABASE_URL (หรือ POSTGRES_URL) | ✓ | Postgres (Neon) |
| SESSION_SECRET | ✓ | สุ่ม 32+ ตัวอักษร |
| ADMIN_EMAIL / ADMIN_PASSWORD | ✓ | บัญชีแอดมิน (สร้างอัตโนมัติเมื่อล็อกอินครั้งแรก) |
| BLOB_READ_WRITE_TOKEN | | Vercel Blob สำหรับไฟล์แนบ (ถ้าไม่มี เก็บไฟล์ใน Postgres) |
| LINE_CHANNEL_ACCESS_TOKEN / LINE_ADMIN_TO | | แจ้งเตือน LINE OA (LINE_ADMIN_TO = userId หรือ groupId) |
| RESEND_API_KEY / EMAIL_FROM / ADMIN_NOTIFY_EMAIL | | แจ้งเตือนอีเมล |
| SITE_URL | | URL เว็บจริง สำหรับลิงก์ในแจ้งเตือน |

## รัน
```
npm install
npm run migrate   # สร้างตาราง
npm run dev
```
`npm run build` จะรัน migration ให้อัตโนมัติก่อน build
