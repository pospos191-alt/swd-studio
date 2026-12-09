import Link from "next/link";
import { StatusBadge } from "./StatusBadge";
import { SERVICE_LABEL, thDate } from "@/lib/constants";
import type { Project } from "@/lib/db";

export function ProjectTable({ rows }: { rows: (Project & { customer_name: string })[] }) {
  if (!rows.length) return <p className="p-8 text-center text-muted">ไม่มีงาน</p>;
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] text-sm">
        <thead><tr className="border-b border-line text-left text-muted"><th className="px-4 py-3">รหัส</th><th className="px-4 py-3">งาน</th><th className="px-4 py-3">ลูกค้า</th><th className="px-4 py-3">ประเภท</th><th className="px-4 py-3">สถานะ</th><th className="px-4 py-3 text-right">อัปเดต</th></tr></thead>
        <tbody>
          {rows.map((p) => (
            <tr key={p.id} className="border-b border-line last:border-0 hover:bg-surf">
              <td className="px-4 py-3 font-mono text-xs">{p.code}</td>
              <td className="px-4 py-3"><Link href={`/admin/projects/${p.id}`} className="font-semibold hover:text-brand">{p.title}</Link></td>
              <td className="px-4 py-3">{p.customer_name}</td>
              <td className="px-4 py-3">{SERVICE_LABEL[p.service_type] ?? p.service_type}</td>
              <td className="px-4 py-3"><StatusBadge status={p.status} /></td>
              <td className="px-4 py-3 text-right text-muted">{thDate(p.updated_at)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
