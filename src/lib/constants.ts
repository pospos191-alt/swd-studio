export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME || "SWD Studio";
export const CONTACT_PHONE = "091-155-0503";
export const CONTACT_NAME = "mr.poter";

export const SERVICES = [
  { key: "web", en: "Web Development", th: "ทำเว็บไซต์", icon: "web", points: ["เว็บบริษัท / ร้านค้า", "ร้านค้าออนไลน์ + ชำระเงิน", "รองรับมือถือ ติด SEO"] },
  { key: "design", en: "UI/UX & Branding", th: "ออกแบบ", icon: "design", points: ["โลโก้ & CI แบรนด์", "UI/UX เว็บและแอป", "กราฟิกโซเชียล"] },
  { key: "app", en: "Mobile Apps", th: "สร้างแอป", icon: "app", points: ["iOS / Android", "เว็บแอป / PWA", "เชื่อมต่อ API"] },
  { key: "token", en: "Token & NFT", th: "สร้างเหรียญ", icon: "token", points: ["Token ERC-20 / BEP-20 / SPL", "NFT Collection", "Tokenomics + Whitepaper"] },
  { key: "chain", en: "Smart Contracts", th: "รันบนเชน", icon: "chain", points: ["เขียน Smart Contract", "dApp เชื่อม Wallet", "Deploy Testnet / Mainnet"] },
  { key: "backoffice", en: "Back-office", th: "ระบบหลังบ้าน", icon: "dash", points: ["Dashboard สรุปยอด รายงาน", "จัดการสินค้า ออเดอร์ สมาชิก", "กำหนดสิทธิ์ผู้ใช้ Admin"] },
  { key: "systems", en: "Custom Systems", th: "ระบบต่างๆ", icon: "systems", points: ["สมาชิก · จองคิว · POS", "QR PromptPay · LINE OA", "ERP / CRM"] },
  { key: "domain", en: "Domain & Hosting", th: "จดโดเมน · โฮสติ้ง", icon: "globe", points: [".com .co.th .in.th", "Cloud Server + SSL", "อีเมลองค์กร"] },
  { key: "care", en: "Care & Support", th: "ดูแลระบบรายเดือน", icon: "support", points: ["ดูแลรายเดือน (MA)", "แก้บั๊ก อัปเดต Backup", "ซัพพอร์ตผ่าน LINE"] },
] as const;

export const SERVICE_LABEL: Record<string, string> = Object.fromEntries(SERVICES.map((s) => [s.key, s.th]));

export const BUDGETS = ["ไม่เกิน 10,000 ฿", "10,000 – 30,000 ฿", "30,000 – 100,000 ฿", "100,000 – 300,000 ฿", "มากกว่า 300,000 ฿", "ยังไม่แน่ใจ"];

export const STATUSES = [
  { key: "new", th: "งานใหม่", color: "bg-sky-100 text-sky-800" },
  { key: "reviewing", th: "กำลังประเมิน", color: "bg-amber-100 text-amber-800" },
  { key: "quoted", th: "ส่งใบเสนอราคาแล้ว", color: "bg-violet-100 text-violet-800" },
  { key: "in_progress", th: "กำลังพัฒนา", color: "bg-indigo-100 text-indigo-800" },
  { key: "review", th: "รอลูกค้าตรวจงาน", color: "bg-orange-100 text-orange-800" },
  { key: "completed", th: "เสร็จสมบูรณ์", color: "bg-emerald-100 text-emerald-800" },
  { key: "cancelled", th: "ยกเลิก", color: "bg-slate-200 text-slate-700" },
] as const;
export const STATUS_MAP: Record<string, { th: string; color: string }> = Object.fromEntries(STATUSES.map((s) => [s.key, s]));

export const PORTFOLIO = [
  { name: "SAWASDEE COIN (SWD)", url: "https://www.sawasdeecoin.com/", host: "sawasdeecoin.com", desc: "เว็บไซต์โปรเจกต์เหรียญ + ระบบสร้างโทเคนแบบไม่ต้องเขียนโค้ด บน Solana และ EVM", tags: ["Website", "Token Creator", "Solana", "EVM"] },
  { name: "ZETAPHY Web3 App", url: "https://app.sawasdeecoin.com/", host: "app.sawasdeecoin.com", desc: "เว็บแอปบนเชน ZETAPHY รวมกระเป๋า สว็อป สเตกกิ้ง และเครื่องมือ NFT", tags: ["Web App", "Wallet", "Swap", "NFT"] },
];

export function baht(n: number | string) {
  return Number(n).toLocaleString("th-TH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
export function thDate(d: string | Date | null) {
  if (!d) return "-";
  return new Date(d).toLocaleDateString("th-TH", { day: "numeric", month: "short", year: "numeric" });
}
export function thDateTime(d: string | Date) {
  return new Date(d).toLocaleString("th-TH", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
}
