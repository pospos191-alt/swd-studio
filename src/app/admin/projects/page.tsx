import Link from "next/link";
import { q, type Project } from "@/lib/db";
import { STATUSES } from "@/lib/constants";
import { ProjectTable } from "@/components/ProjectTable";

export const metadata = { title: "งานทั้งหมด" };
export const dynamic = "force-dynamic";

export default async function AdminProjects({ searchParams }: { searchParams: Promise<{ status?: string; q?: string }> }) {
  const sp = await searchParams;
  const params: unknown[] = [];
  const where: string[] = [];
  if (sp.status) { params.push(sp.status); where.push(`p.status=$${params.length}`); }
  if (sp.q) { params.push(`%${sp.q}%`); where.push(`(p.title ILIKE $${params.length} OR p.code ILIKE $${params.length} OR u.name ILIKE $${params.length} OR u.email ILIKE $${params.length})`); }
  const rows = await q<Project & { customer_name: string }>(
    `SELECT p.*, u.name customer_name FROM projects p JOIN users u ON u.id=p.customer_id ${where.length ? "WHERE " + where.join(" AND ") : ""} ORDER BY p.updated_at DESC LIMIT 300`, params);
  return (
    <div className="space-y-5">
      <h1 className="font-display text-3xl font-bold">งานทั้งหมด</h1>
      <form className="flex flex-wrap gap-2">
        <label className="sr-only" htmlFor="q">ค้นหา</label>
        <input id="q" name="q" defaultValue={sp.q} className="input max-w-xs" placeholder="ค้นหา ชื่องาน รหัส ลูกค้า" />
        {sp.status && <input type="hidden" name="status" value={sp.status} />}
        <button className="btn btn-ghost">ค้นหา</button>
      </form>
      <div className="flex flex-wrap gap-2">
        <Link href="/admin/projects" className={`rounded-full px-3 py-1.5 text-sm font-semibold ${!sp.status ? "bg-navy text-white" : "bg-white border border-line"}`}>ทั้งหมด</Link>
        {STATUSES.map((s) => <Link key={s.key} href={`/admin/projects?status=${s.key}`} className={`rounded-full px-3 py-1.5 text-sm font-semibold ${sp.status === s.key ? "bg-navy text-white" : s.color}`}>{s.th}</Link>)}
      </div>
      <div className="card"><ProjectTable rows={rows} /></div>
    </div>
  );
}
