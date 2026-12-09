import { SiteHeader } from "@/components/SiteHeader";
import { LoginForm } from "@/components/forms/AuthForms";

export const metadata = { title: "เข้าสู่ระบบ" };
export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return (
    <>
      <SiteHeader />
      <main className="grid-bg flex min-h-[80vh] items-center justify-center px-5 py-12">
        <div className="card w-full max-w-md p-8 shadow-xl shadow-indigo-900/5">
          <h1 className="font-display text-3xl font-bold">เข้าสู่ระบบ</h1>
          <p className="mb-6 mt-1 text-muted">ติดตามงาน ใบเสนอราคา และคุยกับทีมงาน</p>
          <LoginForm next={next} />
        </div>
      </main>
    </>
  );
}
