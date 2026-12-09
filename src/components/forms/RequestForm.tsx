"use client";
import { useActionState } from "react";
import Link from "next/link";
import { createRequestAction } from "@/app/actions/projects";
import { AccountFields } from "./AuthForms";

type Svc = { key: string; th: string; en: string };
export function RequestForm({ services, budgets, loggedIn, defaultService }: { services: Svc[]; budgets: string[]; loggedIn: boolean; defaultService?: string }) {
  const [state, action, pending] = useActionState(createRequestAction, undefined);
  return (
    <form action={action} className="space-y-8">
      <fieldset className="card space-y-5 p-6">
        <legend className="px-2 font-display text-lg font-bold">รายละเอียดงาน</legend>
        <div>
          <span className="label">ประเภทงาน *</span>
          <div className="grid gap-2 sm:grid-cols-3">
            {services.map((s) => (
              <label key={s.key} className="flex cursor-pointer items-center gap-2 rounded-xl border border-line px-3 py-2.5 text-sm has-[:checked]:border-brand has-[:checked]:bg-[#F1EFFF]">
                <input type="radio" name="service_type" value={s.key} defaultChecked={s.key === defaultService} required className="accent-[#5B4BFF]" />
                <span><b className="font-semibold">{s.th}</b> <span className="text-muted">· {s.en}</span></span>
              </label>
            ))}
          </div>
        </div>
        <div><label className="label" htmlFor="title">ชื่องาน / โปรเจกต์ *</label><input className="input" id="title" name="title" required placeholder="เช่น เว็บร้านกาแฟพร้อมระบบสั่งออนไลน์" /></div>
        <div><label className="label" htmlFor="description">รายละเอียดที่ต้องการ *</label><textarea className="input min-h-36" id="description" name="description" required placeholder="ฟีเจอร์ที่ต้องการ ตัวอย่างเว็บ/แอปที่ชอบ กลุ่มลูกค้า ฯลฯ" /></div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="label" htmlFor="budget_range">งบประมาณ</label><select className="input" id="budget_range" name="budget_range" defaultValue=""><option value="">— เลือก —</option>{budgets.map((b) => <option key={b}>{b}</option>)}</select></div>
          <div><label className="label" htmlFor="deadline">ต้องการใช้งานภายใน</label><input className="input" id="deadline" name="deadline" type="date" /></div>
        </div>
        <div><label className="label" htmlFor="files">แนบไฟล์ (Brief, โลโก้, ตัวอย่าง) — สูงสุด 15MB/ไฟล์</label><input className="input" id="files" name="files" type="file" multiple /></div>
      </fieldset>
      {!loggedIn && (
        <fieldset className="card space-y-4 p-6">
          <legend className="px-2 font-display text-lg font-bold">ข้อมูลติดต่อ + สร้างบัญชีติดตามงาน</legend>
          <p className="text-sm text-muted">ใช้บัญชีนี้เข้าดูสถานะงาน ใบเสนอราคา และคุยกับทีมงาน · มีบัญชีแล้ว? <Link href="/login?next=/request" className="font-semibold text-brand">เข้าสู่ระบบ</Link></p>
          <AccountFields />
        </fieldset>
      )}
      {state?.error && <p className="rounded-lg bg-red-50 px-4 py-3 text-red-700">{state.error}</p>}
      <button className="btn btn-primary w-full !py-4 text-base" disabled={pending}>{pending ? "กำลังส่ง…" : "ส่งคำขอใบเสนอราคา"}</button>
    </form>
  );
}
