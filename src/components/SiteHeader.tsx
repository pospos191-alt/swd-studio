import Link from "next/link";
import { currentUser } from "@/lib/session";
import { SITE_NAME } from "@/lib/constants";

export async function SiteHeader() {
  const user = await currentUser();
  return (
    <header className="sticky top-0 z-30 border-b border-line/70 bg-white/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3">
        <Link href="/" className="flex items-center gap-2.5 font-display text-lg font-bold">
          <span className="grad inline-flex h-9 w-9 items-center justify-center rounded-lg text-white">S</span>
          {SITE_NAME}
        </Link>
        <nav className="flex flex-wrap items-center gap-1 text-sm font-medium">
          <Link href="/#services" className="rounded-lg px-3 py-2 hover:bg-surf">บริการ</Link>
          <Link href="/#work" className="rounded-lg px-3 py-2 hover:bg-surf">ผลงาน</Link>
          <Link href="/#process" className="rounded-lg px-3 py-2 hover:bg-surf">ขั้นตอน</Link>
          {user ? (
            <Link href={user.role === "admin" ? "/admin" : "/portal"} className="btn btn-ghost ml-1 !py-2">{user.role === "admin" ? "หลังบ้าน" : "งานของฉัน"}</Link>
          ) : (
            <Link href="/login" className="rounded-lg px-3 py-2 hover:bg-surf">เข้าสู่ระบบ</Link>
          )}
          <Link href="/request" className="btn btn-primary ml-1 !py-2">ขอใบเสนอราคา</Link>
        </nav>
      </div>
    </header>
  );
}
