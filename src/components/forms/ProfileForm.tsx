"use client";
import { useActionState } from "react";
import { updateProfileAction } from "@/app/actions/projects";
import type { User } from "@/lib/db";

export function ProfileForm({ user }: { user: User }) {
  const [state, action, pending] = useActionState(updateProfileAction, undefined);
  return (
    <form action={action} className="grid gap-4 sm:grid-cols-2">
      <div><label className="label" htmlFor="name">ชื่อ-นามสกุล</label><input className="input" id="name" name="name" defaultValue={user.name} required /></div>
      <div><label className="label" htmlFor="company">บริษัท / ร้าน</label><input className="input" id="company" name="company" defaultValue={user.company ?? ""} /></div>
      <div><label className="label" htmlFor="phone">เบอร์โทร</label><input className="input" id="phone" name="phone" defaultValue={user.phone ?? ""} /></div>
      <div><label className="label" htmlFor="line_id">LINE ID</label><input className="input" id="line_id" name="line_id" defaultValue={user.line_id ?? ""} /></div>
      <div className="sm:col-span-2 flex items-center gap-3">
        <button className="btn btn-primary" disabled={pending}>บันทึก</button>
        {state?.ok && <span className="text-sm text-emerald-700">{state.ok}</span>}
        {state?.error && <span className="text-sm text-red-700">{state.error}</span>}
      </div>
    </form>
  );
}
