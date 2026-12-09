import Link from "next/link";
import { q, one, type Project } from "@/lib/db";
import { STATUSES, baht } from "@/lib/constants";
import { ProjectTable } from "@/components/ProjectTable";
import { Icon } from "@/components/Icon";

export const metadata = { title: "แดชบอร์ด" };
export const dynamic = "force-dynamic";

export default async function AdminHome() {
  const [counts, recent, money, customers] = await Promise.all([
    q<{ status: string; n: number }>("SELECT status, count(*)::int n FROM projects GROUP BY status"),
    q<Project & { customer_name: string }>("SELECT p.*, u.name customer_name FROM projects p JOIN users u ON u.id=p.customer_id ORDER BY p.updated_at DESC LIMIT 8"),
    one<{ accepted: string; paid: string; outstanding: string }>(`SELECT
      COALESCE(sum(total) FILTER (WHERE kind='quote' AND status='accepted'),0)::text accepted,
      COALESCE(sum(total) FILTER (WHERE kind='invoice' AND status='paid'),0)::text paid,
      COALESCE(sum(total) FILTER (WHERE kind='invoice' AND status='sent'),0)::text outstanding FROM documents`),
    one<{ n: number }>("SELECT count(*)::int n FROM users WHERE role='customer'"),
  ]);
  const c = Object.fromEntries(counts.map((r) => [r.status, r.n]));
  const active = (c.in_progress ?? 0) + (c.review ?? 0);
  const kpis = [
    { label: "งานใหม่รอประเมิน", value: (c.new ?? 0) + (c.reviewing ?? 0), icon: "chat" },
    { label: "กำลังทำ", value: active, icon: "code" },
    { label: "ยอดอนุมัติแล้ว (฿)", value: baht(money!.accepted), icon: "check" },
    { label: "ค้างชำระ (฿)", value: baht(money!.outstanding), icon: "receipt" },
    { label: "รับชำระแล้ว (฿)", value: baht(money!.paid), icon: "shield" },
    { label: "ลูกค้าทั้งหมด", value: customers!.n, icon: "user" },
  ];
  return (
    <div className="space-y-8">
      <h1 className="font-display text-3xl font-bold">แดชบอร์ด</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {kpis.map((k) => (
          <div key={k.label} className="card flex items-center gap-4 p-5">
            <span className="grad inline-flex h-12 w-12 items-center justify-center rounded-xl text-white"><Icon name={k.icon} size={22} /></span>
            <div><p className="text-sm text-muted">{k.label}</p><p className="font-display text-2xl font-bold">{k.value}</p></div>
          </div>
        ))}
      </div>
      <div className="card p-5">
        <h2 className="mb-3 font-bold">งานตามสถานะ</h2>
        <div className="flex flex-wrap gap-2">
          {STATUSES.map((s) => (
            <Link key={s.key} href={`/admin/projects?status=${s.key}`} className={`rounded-full px-3 py-1.5 text-sm font-semibold ${s.color}`}>{s.th} · {c[s.key] ?? 0}</Link>
          ))}
        </div>
      </div>
      <div className="card">
        <div className="flex items-center justify-between p-5 pb-2"><h2 className="font-bold">อัปเดตล่าสุด</h2><Link href="/admin/projects" className="text-sm font-semibold text-brand">ดูทั้งหมด</Link></div>
        <ProjectTable rows={recent} />
      </div>
    </div>
  );
}
