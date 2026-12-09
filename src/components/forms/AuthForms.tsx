"use client";
import { useActionState } from "react";
import Link from "next/link";
import { loginAction, registerAction } from "@/app/actions/auth";

export function LoginForm({ next }: { next?: string }) {
  const [state, action, pending] = useActionState(loginAction, undefined);
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="next" value={next ?? ""} />
      <div><label className="label" htmlFor="email">อีเมล</label><input className="input" id="email" name="email" type="email" required autoComplete="email" /></div>
      <div><label className="label" htmlFor="password">รหัสผ่าน</label><input className="input" id="password" name="password" type="password" required autoComplete="current-password" /></div>
      {state?.error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p>}
      <button className="btn btn-primary w-full" disabled={pending}>{pending ? "กำลังเข้าสู่ระบบ…" : "เข้าสู่ระบบ"}</button>
      <p className="text-center text-sm text-muted">ยังไม่มีบัญชี? <Link href="/register" className="font-semibold text-brand">สมัครสมาชิก</Link></p>
    </form>
  );
}

export function AccountFields() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div><label className="label" htmlFor="name">ชื่อ-นามสกุล *</label><input className="input" id="name" name="name" required autoComplete="name" /></div>
      <div><label className="label" htmlFor="company">บริษัท / ร้าน</label><input className="input" id="company" name="company" autoComplete="organization" /></div>
      <div><label className="label" htmlFor="phone">เบอร์โทร *</label><input className="input" id="phone" name="phone" required inputMode="tel" autoComplete="tel" /></div>
      <div><label className="label" htmlFor="line_id">LINE ID</label><input className="input" id="line_id" name="line_id" /></div>
      <div><label className="label" htmlFor="email">อีเมล *</label><input className="input" id="email" name="email" type="email" required autoComplete="email" /></div>
      <div><label className="label" htmlFor="password">ตั้งรหัสผ่าน * (8 ตัวขึ้นไป)</label><input className="input" id="password" name="password" type="password" required minLength={8} autoComplete="new-password" /></div>
    </div>
  );
}

export function RegisterForm() {
  const [state, action, pending] = useActionState(registerAction, undefined);
  return (
    <form action={action} className="space-y-5">
      <AccountFields />
      {state?.error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p>}
      <button className="btn btn-primary w-full" disabled={pending}>{pending ? "กำลังสมัคร…" : "สมัครสมาชิก"}</button>
      <p className="text-center text-sm text-muted">มีบัญชีแล้ว? <Link href="/login" className="font-semibold text-brand">เข้าสู่ระบบ</Link></p>
    </form>
  );
}
