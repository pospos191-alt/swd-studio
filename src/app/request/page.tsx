import { SiteHeader } from "@/components/SiteHeader";
import { RequestForm } from "@/components/forms/RequestForm";
import { BUDGETS, SERVICES } from "@/lib/constants";
import { currentUser } from "@/lib/session";

export const metadata = { title: "ขอใบเสนอราคา" };

export default async function RequestPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const user = await currentUser();
  const { service } = await searchParams;
  return (
    <>
      <SiteHeader />
      <main className="grid-bg min-h-screen px-5 py-12">
        <div className="mx-auto max-w-3xl">
          <p className="font-mono text-sm text-brand">// START A PROJECT</p>
          <h1 className="mt-2 font-display text-4xl font-bold">ขอใบเสนอราคา <span className="grad-text">ฟรี</span></h1>
          <p className="mt-2 text-muted">{user ? `สวัสดีคุณ ${user.name} — ` : ""}กรอกรายละเอียด ทีมงานจะติดต่อกลับและส่งใบเสนอราคาในระบบ</p>
          <div className="mt-8">
            <RequestForm services={SERVICES.map(({ key, th, en }) => ({ key, th, en }))} budgets={BUDGETS} loggedIn={!!user} defaultService={service} />
          </div>
        </div>
      </main>
    </>
  );
}
