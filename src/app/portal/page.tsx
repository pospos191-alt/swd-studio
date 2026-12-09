import Link from "next/link";
import { q, type Project } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { SERVICE_LABEL, thDate } from "@/lib/constants";
import { StatusBadge } from "@/components/StatusBadge";
import { ProgressBar } from "@/components/ProjectParts";
import { Icon } from "@/components/Icon";

export const metadata = { title: "งานของฉัน" };
export default async function PortalHome() {
  const user = await requireUser();
  const projects = await q<Project & { unread: number }>("SELECT * FROM projects WHERE customer_id=$1 ORDER BY updated_at DESC", [user.id]);
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-muted">สวัสดีคุณ {user.name}</p>
          <h1 className="font-display text-3xl font-bold">งานของฉัน</h1>
        </div>
        <Link href="/request" className="btn btn-primary"><Icon name="plus" size={18} />ส่งงานใหม่</Link>
      </div>
      {projects.length === 0 ? (
        <div className="card mt-8 p-10 text-center">
          <p className="text-lg font-semibold">ยังไม่มีงาน</p>
          <p className="mt-1 text-muted">ส่งรายละเอียดงานแรกของคุณ แล้วทีมงานจะติดต่อกลับ</p>
          <Link href="/request" className="btn btn-primary mt-5">ขอใบเสนอราคา</Link>
        </div>
      ) : (
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {projects.map((p) => (
            <li key={p.id}>
              <Link href={`/portal/projects/${p.id}`} className="card block p-5 transition hover:shadow-lg">
                <div className="flex flex-wrap items-center justify-between gap-2"><span className="font-mono text-xs text-muted">{p.code}</span><StatusBadge status={p.status} /></div>
                <h2 className="mt-2 text-xl font-semibold">{p.title}</h2>
                <p className="text-sm text-muted">{SERVICE_LABEL[p.service_type] ?? p.service_type} · อัปเดต {thDate(p.updated_at)}</p>
                <div className="mt-4 flex items-center gap-3"><ProgressBar value={p.progress} /><span className="text-sm font-semibold">{p.progress}%</span></div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
