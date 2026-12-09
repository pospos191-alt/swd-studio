import { notFound } from "next/navigation";
import Link from "next/link";
import { one, type Doc, type Project, type User } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { CONTACT_PHONE, SITE_NAME, baht, thDate } from "@/lib/constants";
import { PrintButton } from "@/components/PrintButton";
import { setDocumentStatusAction } from "@/app/actions/projects";

export default async function DocPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const { id } = await params;
  const d = await one<Doc>("SELECT * FROM documents WHERE id=$1", [Number(id)]);
  if (!d) notFound();
  const p = await one<Project>("SELECT * FROM projects WHERE id=$1", [d.project_id]);
  if (!p || (user.role !== "admin" && p.customer_id !== user.id)) notFound();
  const c = await one<User>("SELECT * FROM users WHERE id=$1", [p.customer_id]);
  const back = user.role === "admin" ? `/admin/projects/${p.id}` : `/portal/projects/${p.id}`;
  const vat = Number(d.total) - Number(d.subtotal);
  return (
    <div className="min-h-screen bg-surf py-8 print:bg-white print:py-0">
      <div className="no-print mx-auto mb-4 flex max-w-3xl flex-wrap items-center justify-between gap-3 px-5">
        <Link href={back} className="btn btn-ghost">← กลับ</Link>
        <div className="flex gap-2">
          {user.role !== "admin" && d.kind === "quote" && d.status === "sent" && (
            <form action={setDocumentStatusAction}><input type="hidden" name="doc_id" value={d.id} /><input type="hidden" name="status" value="accepted" /><button className="btn btn-primary">อนุมัติใบเสนอราคา</button></form>
          )}
          <PrintButton />
        </div>
      </div>
      <article className="mx-auto max-w-3xl bg-white p-10 shadow-sm print:shadow-none">
        <header className="flex flex-wrap items-start justify-between gap-6 border-b border-line pb-6">
          <div>
            <div className="flex items-center gap-2 font-display text-xl font-bold"><span className="grad inline-flex h-8 w-8 items-center justify-center rounded-lg text-white">S</span>{SITE_NAME}</div>
            <p className="mt-2 text-sm text-muted">โทร {CONTACT_PHONE}</p>
          </div>
          <div className="text-right">
            <h1 className="font-display text-2xl font-bold">{d.kind === "quote" ? "ใบเสนอราคา" : "ใบแจ้งหนี้"}</h1>
            <p className="font-mono text-sm">{d.number}</p>
            <p className="text-sm text-muted">วันที่ {thDate(d.created_at)}</p>
            {d.due_date && <p className="text-sm text-muted">{d.kind === "quote" ? "ยืนราคาถึง" : "ครบกำหนดชำระ"} {thDate(d.due_date)}</p>}
          </div>
        </header>
        <section className="grid gap-4 py-6 sm:grid-cols-2">
          <div><p className="text-xs font-semibold uppercase text-muted">ลูกค้า</p><p className="font-semibold">{c?.name}</p>{c?.company && <p>{c.company}</p>}<p className="text-sm text-muted">{c?.email} · {c?.phone}</p></div>
          <div><p className="text-xs font-semibold uppercase text-muted">งาน</p><p className="font-semibold">{p.title}</p><p className="font-mono text-sm text-muted">{p.code}</p></div>
        </section>
        <table className="w-full text-sm">
          <thead><tr className="border-y border-line text-left text-muted"><th className="py-2">รายการ</th><th className="w-16 py-2 text-right">จำนวน</th><th className="w-28 py-2 text-right">ราคา/หน่วย</th><th className="w-32 py-2 text-right">รวม</th></tr></thead>
          <tbody>
            {d.items.map((it, i) => (
              <tr key={i} className="border-b border-line"><td className="py-2.5">{it.desc}</td><td className="py-2.5 text-right">{it.qty}</td><td className="py-2.5 text-right">{baht(it.price)}</td><td className="py-2.5 text-right">{baht(it.qty * it.price)}</td></tr>
            ))}
          </tbody>
        </table>
        <div className="ml-auto mt-4 w-64 space-y-1 text-sm">
          <div className="flex justify-between"><span>รวมเป็นเงิน</span><span>{baht(d.subtotal)}</span></div>
          {Number(d.vat_pct) > 0 && <div className="flex justify-between"><span>VAT {Number(d.vat_pct)}%</span><span>{baht(vat)}</span></div>}
          <div className="flex justify-between border-t border-line pt-2 text-lg font-bold"><span>ยอดสุทธิ</span><span>{baht(d.total)} ฿</span></div>
        </div>
        {d.notes && <section className="mt-8 rounded-xl bg-surf p-4 text-sm"><p className="mb-1 font-semibold">หมายเหตุ</p><p className="whitespace-pre-wrap">{d.notes}</p></section>}
      </article>
    </div>
  );
}
