import type { Metadata } from "next";
import "./globals.css";
import { SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: { default: `${SITE_NAME} — รับทำเว็บ แอป เหรียญ ระบบบนเชน`, template: `%s | ${SITE_NAME}` },
  description: "รับทำเว็บไซต์ ออกแบบ สร้างแอป สร้างเหรียญ Smart Contract ระบบหลังบ้าน จดโดเมน และดูแลระบบ ครบจบในทีมเดียว",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=IBM+Plex+Sans+Thai:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  );
}
