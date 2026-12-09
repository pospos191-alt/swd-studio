import Link from "next/link";
export default function NotFound() {
  return (
    <main className="grid-bg flex min-h-screen flex-col items-center justify-center gap-4 p-8 text-center">
      <p className="font-mono text-brand">404</p>
      <h1 className="font-display text-3xl font-bold">ไม่พบหน้าที่ต้องการ</h1>
      <Link href="/" className="btn btn-primary">กลับหน้าแรก</Link>
    </main>
  );
}
