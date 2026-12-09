"use client";
import { useActionState, useState } from "react";
import { createDocumentAction, updateProjectAction } from "@/app/actions/projects";

export function StatusForm({ projectId, status, progress, statuses }: { projectId: number; status: string; progress: number; statuses: { key: string; th: string }[] }) {
  const [state, action, pending] = useActionState(updateProjectAction, undefined);
  const [prog, setProg] = useState(progress);
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="project_id" value={projectId} />
      <div><label className="label" htmlFor="status">สถานะ</label><select id="status" name="status" defaultValue={status} className="input">{statuses.map((s) => <option key={s.key} value={s.key}>{s.th}</option>)}</select></div>
      <div><label className="label" htmlFor="progress">ความคืบหน้า {prog}%</label><input id="progress" name="progress" type="range" min={0} max={100} step={5} value={prog} onChange={(e) => setProg(Number(e.target.value))} className="w-full accent-[#5B4BFF]" /></div>
      <div><label className="label" htmlFor="note">หมายเหตุ (แสดงในไทม์ไลน์ลูกค้า)</label><input id="note" name="note" className="input" placeholder="เช่น ส่งดีไซน์รอบแรกแล้ว" /></div>
      <div className="flex items-center gap-3"><button className="btn btn-primary" disabled={pending}>บันทึก</button>{state?.ok && <span className="text-sm text-emerald-700">{state.ok}</span>}{state?.error && <span className="text-sm text-red-700">{state.error}</span>}</div>
    </form>
  );
}

type Row = { desc: string; qty: number; price: number };
export function DocumentForm({ projectId }: { projectId: number }) {
  const [state, action, pending] = useActionState(createDocumentAction, undefined);
  const [rows, setRows] = useState<Row[]>([{ desc: "", qty: 1, price: 0 }]);
  const [vat, setVat] = useState(0);
  const sub = rows.reduce((s, r) => s + (r.qty || 0) * (r.price || 0), 0);
  const set = (i: number, k: keyof Row, v: string) => setRows(rows.map((r, j) => (j === i ? { ...r, [k]: k === "desc" ? v : Number(v) } : r)));
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="project_id" value={projectId} />
      <div className="flex gap-4">
        <label className="flex items-center gap-2"><input type="radio" name="kind" value="quote" defaultChecked className="accent-[#5B4BFF]" />ใบเสนอราคา</label>
        <label className="flex items-center gap-2"><input type="radio" name="kind" value="invoice" className="accent-[#5B4BFF]" />ใบแจ้งหนี้</label>
      </div>
      <div className="space-y-2">
        {rows.map((r, i) => (
          <div key={i} className="grid grid-cols-[1fr_64px_110px_32px] gap-2">
            <input aria-label="รายการ" name="item_desc" className="input" placeholder="รายการ" value={r.desc} onChange={(e) => set(i, "desc", e.target.value)} />
            <input aria-label="จำนวน" name="item_qty" type="number" min={0} step="any" className="input !px-2" value={r.qty} onChange={(e) => set(i, "qty", e.target.value)} />
            <input aria-label="ราคา" name="item_price" type="number" min={0} step="any" className="input !px-2" value={r.price} onChange={(e) => set(i, "price", e.target.value)} />
            <button type="button" aria-label="ลบรายการ" onClick={() => setRows(rows.filter((_, j) => j !== i))} className="text-muted hover:text-red-600">×</button>
          </div>
        ))}
        <button type="button" onClick={() => setRows([...rows, { desc: "", qty: 1, price: 0 }])} className="text-sm font-semibold text-brand">+ เพิ่มรายการ</button>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div><label className="label" htmlFor="vat_pct">VAT %</label><input id="vat_pct" name="vat_pct" type="number" min={0} step="any" className="input" value={vat} onChange={(e) => setVat(Number(e.target.value))} /></div>
        <div><label className="label" htmlFor="due_date">ยืนราคา / ครบกำหนด</label><input id="due_date" name="due_date" type="date" className="input" /></div>
      </div>
      <div><label className="label" htmlFor="notes">หมายเหตุ / เงื่อนไขการชำระ</label><textarea id="notes" name="notes" className="input min-h-20" placeholder="เช่น มัดจำ 50% ก่อนเริ่มงาน · โอนเข้าบัญชี …" /></div>
      <p className="text-right">รวม {sub.toLocaleString("th-TH")} ฿ · สุทธิ <b className="font-display text-lg">{(sub * (1 + vat / 100)).toLocaleString("th-TH", { maximumFractionDigits: 2 })} ฿</b></p>
      <div className="flex items-center gap-3"><button className="btn btn-primary" disabled={pending}>สร้างและส่งให้ลูกค้า</button>{state?.ok && <span className="text-sm text-emerald-700">{state.ok}</span>}{state?.error && <span className="text-sm text-red-700">{state.error}</span>}</div>
    </form>
  );
}
