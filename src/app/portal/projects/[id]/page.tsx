import { notFound } from "next/navigation";
import { requireUser } from "@/lib/session";
import { loadProject } from "@/lib/projectData";
import { SERVICE_LABEL, thDate } from "@/lib/constants";
import { StatusBadge } from "@/components/StatusBadge";
import { DocList, FileList, MessageList, ProgressBar, Timeline } from "@/components/ProjectParts";
import { MessageForm } from "@/components/forms/MessageForm";

export default async function PortalProject({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ new?: string }> }) {
  const user = await requireUser();
  const { id } = await params;
  const { new: isNew } = await searchParams;
  const data = await loadProject(Number(id), user);
  if (!data) notFound();
  const { project: p, messages, files, docs, events } = data;
  return (
    <div className="space-y-6">
      {isNew && <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-emerald-900"><b>ส่งคำขอเรียบร้อย!</b> ทีมงานได้รับแจ้งแล้ว จะติดต่อกลับโดยเร็ว — ติดตามความคืบหน้าได้ที่หน้านี้</div>}
      <div className="card p-6">
        <div className="flex flex-wrap items-center justify-between gap-3"><span className="font-mono text-sm text-muted">{p.code}</span><StatusBadge status={p.status} /></div>
        <h1 className="mt-2 font-display text-3xl font-bold">{p.title}</h1>
        <p className="text-muted">{SERVICE_LABEL[p.service_type] ?? p.service_type} · งบ {p.budget_range ?? "-"} · ต้องการภายใน {thDate(p.deadline)}</p>
        <div className="mt-5 flex items-center gap-3"><ProgressBar value={p.progress} /><span className="font-semibold">{p.progress}%</span></div>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <section className="card p-6">
            <h2 className="mb-4 text-lg font-bold">คุยกับทีมงาน</h2>
            <MessageList messages={messages} viewerId={user.id} />
            <div className="mt-5 border-t border-line pt-5"><MessageForm projectId={p.id} /></div>
          </section>
          <section className="card p-6">
            <h2 className="mb-2 text-lg font-bold">รายละเอียดที่ส่งมา</h2>
            <p className="whitespace-pre-wrap text-[15px]">{p.description}</p>
          </section>
        </div>
        <div className="space-y-6">
          <section className="card p-6"><h2 className="mb-4 text-lg font-bold">ใบเสนอราคา / ใบแจ้งหนี้</h2><DocList docs={docs} /></section>
          <section className="card p-6"><h2 className="mb-3 text-lg font-bold">ไฟล์</h2><FileList files={files} /></section>
          <section className="card p-6"><h2 className="mb-4 text-lg font-bold">ไทม์ไลน์</h2><Timeline events={events} /></section>
        </div>
      </div>
    </div>
  );
}
