import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/session";
import { loadProject } from "@/lib/projectData";
import { SERVICE_LABEL, STATUSES, thDate } from "@/lib/constants";
import { StatusBadge } from "@/components/StatusBadge";
import { DocList, FileList, MessageList, ProgressBar, Timeline } from "@/components/ProjectParts";
import { MessageForm } from "@/components/forms/MessageForm";
import { DocumentForm, StatusForm } from "@/components/forms/AdminForms";
import { Icon } from "@/components/Icon";

export const dynamic = "force-dynamic";

export default async function AdminProject({ params }: { params: Promise<{ id: string }> }) {
  const admin = await requireAdmin();
  const { id } = await params;
  const data = await loadProject(Number(id), admin);
  if (!data) notFound();
  const { project: p, customer: c, messages, files, docs, events } = data;
  return (
    <div className="space-y-6">
      <div className="card p-6">
        <div className="flex flex-wrap items-center justify-between gap-3"><span className="font-mono text-sm text-muted">{p.code} · สร้าง {thDate(p.created_at)}</span><StatusBadge status={p.status} /></div>
        <h1 className="mt-2 font-display text-3xl font-bold">{p.title}</h1>
        <p className="text-muted">{SERVICE_LABEL[p.service_type] ?? p.service_type} · งบ {p.budget_range ?? "-"} · ต้องการภายใน {thDate(p.deadline)}</p>
        <div className="mt-5 flex items-center gap-3"><ProgressBar value={p.progress} /><span className="font-semibold">{p.progress}%</span></div>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <section className="card p-6"><h2 className="mb-2 text-lg font-bold">รายละเอียดจากลูกค้า</h2><p className="whitespace-pre-wrap text-[15px]">{p.description}</p></section>
          <section className="card p-6">
            <h2 className="mb-4 text-lg font-bold">ข้อความ</h2>
            <MessageList messages={messages} viewerId={admin.id} />
            <div className="mt-5 border-t border-line pt-5"><MessageForm projectId={p.id} admin /></div>
          </section>
          <section className="card p-6"><h2 className="mb-4 text-lg font-bold">ออกใบเสนอราคา / ใบแจ้งหนี้</h2><DocumentForm projectId={p.id} /></section>
        </div>
        <div className="space-y-6">
          <section className="card p-6">
            <h2 className="mb-3 text-lg font-bold">ลูกค้า</h2>
            <p className="font-semibold">{c.name}{c.company ? ` · ${c.company}` : ""}</p>
            <ul className="mt-2 space-y-1.5 text-sm">
              <li className="flex items-center gap-2"><Icon name="phone" size={16} className="text-brand" /><a href={`tel:${c.phone ?? ""}`} className="hover:text-brand">{c.phone ?? "-"}</a></li>
              <li className="flex items-center gap-2"><Icon name="send" size={16} className="text-brand" /><a href={`mailto:${c.email}`} className="hover:text-brand">{c.email}</a></li>
              <li className="flex items-center gap-2"><Icon name="chat" size={16} className="text-brand" />LINE: {c.line_id ?? "-"}</li>
            </ul>
          </section>
          <section className="card p-6"><h2 className="mb-4 text-lg font-bold">อัปเดตสถานะ</h2><StatusForm projectId={p.id} status={p.status} progress={p.progress} statuses={STATUSES.map(({ key, th }) => ({ key, th }))} /></section>
          <section className="card p-6"><h2 className="mb-4 text-lg font-bold">เอกสาร</h2><DocList docs={docs} admin /></section>
          <section className="card p-6"><h2 className="mb-3 text-lg font-bold">ไฟล์</h2><FileList files={files} /></section>
          <section className="card p-6"><h2 className="mb-4 text-lg font-bold">ไทม์ไลน์</h2><Timeline events={events} /></section>
        </div>
      </div>
    </div>
  );
}
