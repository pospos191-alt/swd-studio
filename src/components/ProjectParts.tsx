import Link from "next/link";
import { Icon } from "./Icon";
import { baht, thDateTime } from "@/lib/constants";
import type { Attachment, Doc, EventRow, Message } from "@/lib/db";
import { setDocumentStatusAction } from "@/app/actions/projects";

export function ProgressBar({ value }: { value: number }) {
  return (
    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#EEEFFF]" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <div className="grad h-full rounded-full" style={{ width: `${value}%` }} />
    </div>
  );
}

export function MessageList({ messages, viewerId }: { messages: Message[]; viewerId: number }) {
  if (!messages.length) return <p className="py-6 text-center text-sm text-muted">ยังไม่มีข้อความ</p>;
  return (
    <ul className="space-y-3">
      {messages.map((m) => {
        const mine = m.author_id === viewerId;
        return (
          <li key={m.id} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[85%] rounded-2xl px-4 py-3 ${m.internal ? "border border-dashed border-amber-400 bg-amber-50" : mine ? "bg-[#EEEFFF]" : "bg-surf"}`}>
              <div className="mb-1 flex items-center gap-2 text-xs text-muted">
                <b className="text-ink">{m.author_role === "admin" ? `ทีมงาน · ${m.author_name}` : m.author_name}</b>
                <span>{thDateTime(m.created_at)}</span>
                {m.internal && <span className="rounded bg-amber-200 px-1.5 font-semibold text-amber-900">โน้ตภายใน</span>}
              </div>
              <p className="whitespace-pre-wrap break-words text-[15px]">{m.body}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function FileList({ files }: { files: Attachment[] }) {
  if (!files.length) return <p className="text-sm text-muted">ยังไม่มีไฟล์</p>;
  return (
    <ul className="divide-y divide-line">
      {files.map((f) => (
        <li key={f.id} className="flex items-center gap-3 py-2.5">
          <Icon name="file" size={18} className="shrink-0 text-brand" />
          <a href={f.url} target="_blank" rel="noopener noreferrer" className="min-w-0 flex-1 truncate font-medium hover:text-brand">{f.filename}</a>
          <span className="shrink-0 text-xs text-muted">{f.size < 1024 * 1024 ? `${Math.max(1, Math.round(f.size / 1024))} KB` : `${(f.size / 1024 / 1024).toFixed(1)} MB`}</span>
        </li>
      ))}
    </ul>
  );
}

const DOC_STATUS: Record<string, { th: string; c: string }> = {
  sent: { th: "รอดำเนินการ", c: "bg-sky-100 text-sky-800" },
  accepted: { th: "อนุมัติแล้ว", c: "bg-emerald-100 text-emerald-800" },
  rejected: { th: "ปฏิเสธ", c: "bg-red-100 text-red-800" },
  paid: { th: "ชำระแล้ว", c: "bg-emerald-100 text-emerald-800" },
  void: { th: "ยกเลิก", c: "bg-slate-200 text-slate-700" },
};

export function DocList({ docs, admin }: { docs: Doc[]; admin?: boolean }) {
  if (!docs.length) return <p className="text-sm text-muted">ยังไม่มีใบเสนอราคา / ใบแจ้งหนี้</p>;
  return (
    <ul className="space-y-3">
      {docs.map((d) => {
        const s = DOC_STATUS[d.status] ?? { th: d.status, c: "bg-slate-100" };
        return (
          <li key={d.id} className="rounded-xl border border-line p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2"><Icon name="receipt" size={18} className="text-brand" /><b>{d.kind === "quote" ? "ใบเสนอราคา" : "ใบแจ้งหนี้"} {d.number}</b></div>
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${s.c}`}>{s.th}</span>
            </div>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
              <span className="font-display text-xl font-bold">{baht(d.total)} ฿</span>
              <div className="flex flex-wrap gap-2">
                <Link href={`/doc/${d.id}`} className="btn btn-ghost !min-h-9 !px-3 !py-1.5 text-sm">ดูเอกสาร</Link>
                {!admin && d.kind === "quote" && d.status === "sent" && (
                  <>
                    <form action={setDocumentStatusAction}><input type="hidden" name="doc_id" value={d.id} /><input type="hidden" name="status" value="accepted" /><button className="btn btn-primary !min-h-9 !px-3 !py-1.5 text-sm"><Icon name="check" size={16} />อนุมัติ</button></form>
                    <form action={setDocumentStatusAction}><input type="hidden" name="doc_id" value={d.id} /><input type="hidden" name="status" value="rejected" /><button className="btn btn-ghost !min-h-9 !px-3 !py-1.5 text-sm">ปฏิเสธ</button></form>
                  </>
                )}
                {admin && d.kind === "invoice" && d.status !== "paid" && (
                  <form action={setDocumentStatusAction}><input type="hidden" name="doc_id" value={d.id} /><input type="hidden" name="status" value="paid" /><button className="btn btn-primary !min-h-9 !px-3 !py-1.5 text-sm">บันทึกว่าชำระแล้ว</button></form>
                )}
                {admin && d.status !== "void" && d.status !== "paid" && (
                  <form action={setDocumentStatusAction}><input type="hidden" name="doc_id" value={d.id} /><input type="hidden" name="status" value="void" /><button className="btn btn-ghost !min-h-9 !px-3 !py-1.5 text-sm text-red-700">ยกเลิก</button></form>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function Timeline({ events }: { events: EventRow[] }) {
  if (!events.length) return null;
  return (
    <ol className="relative space-y-4 border-l-2 border-[#E3E1FF] pl-5">
      {events.map((e) => (
        <li key={e.id} className="relative">
          <span className="grad absolute -left-[27px] top-1.5 h-3 w-3 rounded-full ring-4 ring-white" />
          <p className="text-[15px]">{e.detail}</p>
          <p className="text-xs text-muted">{thDateTime(e.created_at)}</p>
        </li>
      ))}
    </ol>
  );
}
