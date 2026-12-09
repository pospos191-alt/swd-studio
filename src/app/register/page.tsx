import { SiteHeader } from "@/components/SiteHeader";
import { RegisterForm } from "@/components/forms/AuthForms";

export const metadata = { title: "สมัครสมาชิก" };
export default function RegisterPage() {
  return (
    <>
      <SiteHeader />
      <main className="grid-bg flex min-h-[80vh] items-center justify-center px-5 py-12">
        <div className="card w-full max-w-2xl p-8 shadow-xl shadow-indigo-900/5">
          <h1 className="font-display text-3xl font-bold">สมัครสมาชิก</h1>
          <p className="mb-6 mt-1 text-muted">สร้างบัญชีเพื่อส่งงานและติดตามความคืบหน้า</p>
          <RegisterForm />
        </div>
      </main>
    </>
  );
}
