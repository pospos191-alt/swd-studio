import { q } from "@/lib/db";
import { thDate } from "@/lib/constants";

export const metadata = { title: "ลูกค้า" };
export const dynamic = "force-dynamic";

export default async function Customers() {
  const rows = await q<{ id: number; name: string; email: string; phone: string | null; line_id: string | null; company: string | null; created_at: string; projects: number }>(
    `SELECT u.*, (SELECT count(*)::int FROM projects p WHERE p.customer_id=u.id) projects FROM users u WHERE role='customer' ORDER BY created_at DESC`);
  return (
    <div className="space-y-5">
      <h1 className="font-display text-3xl font-bold">ลูกค้า</h1>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead><tr className="border-b border-line text-left text-muted"><th className="px-4 py-3">ชื่อ</th><th className="px-4 py-3">ติดต่อ</th><th className="px-4 py-3">LINE</th><th className="px-4 py-3">บริษัท</th><th className="px-4 py-3 text-right">งาน</th><th className="px-4 py-3 text-right">สมัคร</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-line last:border-0">
                <td className="px-4 py-3 font-semibold">{r.name}</td>
                <td className="px-4 py-3"><a className="hover:text-brand" href={`mailto:${r.email}`}>{r.email}</a><br /><a className="text-muted hover:text-brand" href={`tel:${r.phone ?? ""}`}>{r.phone}</a></td>
                <td className="px-4 py-3">{r.line_id ?? "-"}</td>
                <td className="px-4 py-3">{r.company ?? "-"}</td>
                <td className="px-4 py-3 text-right">{r.projects}</td>
                <td className="px-4 py-3 text-right text-muted">{thDate(r.created_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && <p className="p-8 text-center text-muted">ยังไม่มีลูกค้า</p>}
      </div>
    </div>
  );
}
