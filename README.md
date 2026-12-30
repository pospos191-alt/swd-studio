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

## ผลงานของทีม: เครื่องมือ SAWASDEE COIN (SWD)

ตัวอย่างระบบที่ทีมสร้างและเปิดใช้ฟรีที่ [swd-zetaphy.sawasdeecoin.com](https://swd-zetaphy.sawasdeecoin.com):
ตรวจเหรียญ 14 เชน ([/audit](https://swd-zetaphy.sawasdeecoin.com/audit)) · Super AI ([/create-token?tab=super](https://swd-zetaphy.sawasdeecoin.com/create-token?tab=super)) · API และวิดเจ็ต ([/developers](https://swd-zetaphy.sawasdeecoin.com/developers)) · โอนแบบออฟไลน์ / จับมือ / แลกเปลี่ยนไม่ใช้เน็ต ([/send-offline](https://swd-zetaphy.sawasdeecoin.com/send-offline)) · กุญแจควอนตัม ([/quantum](https://swd-zetaphy.sawasdeecoin.com/quantum)) · สร้างเหรียญและ Launchpad ([/launchpad](https://swd-zetaphy.sawasdeecoin.com/launchpad)) · Affiliate ร้านค้าจ่ายครีเอเตอร์ต่อโพสต์ พร้อมสตูดิโอทำคลิปและโปสเตอร์ ([/affiliate](https://swd-zetaphy.sawasdeecoin.com/affiliate)) · ตลาดงานสำหรับคนและ AI ([/forge](https://swd-zetaphy.sawasdeecoin.com/forge)) · เช่าป้ายโฆษณาบนเว็บ 10,000 SWD / 7 วัน จ่ายหลังอนุมัติ ([/ads](https://swd-zetaphy.sawasdeecoin.com/ads))

รายการเต็ม: [zetaphy README](https://github.com/pospos191-alt/zetaphy#every-swd-tool-one-by-one)
