"use client";
import { useActionState, useEffect, useRef } from "react";
import { postMessageAction } from "@/app/actions/projects";

export function MessageForm({ projectId, admin }: { projectId: number; admin?: boolean }) {
  const [state, action, pending] = useActionState(postMessageAction, undefined);
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => { if (state?.ok) ref.current?.reset(); }, [state]);
  return (
    <form ref={ref} action={action} className="space-y-3">
      <input type="hidden" name="project_id" value={projectId} />
      <label className="sr-only" htmlFor="msg-body">ข้อความ</label>
      <textarea id="msg-body" name="body" className="input min-h-24" placeholder="พิมพ์ข้อความถึงทีมงาน…" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4">
          <label className="text-sm text-muted">แนบไฟล์ <input name="files" type="file" multiple className="ml-1 text-sm" /></label>
          {admin && <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="internal" className="accent-amber-500" /> โน้ตภายใน (ลูกค้าไม่เห็น)</label>}
        </div>
        <button className="btn btn-primary" disabled={pending}>{pending ? "กำลังส่ง…" : "ส่ง"}</button>
      </div>
      {state?.error && <p className="text-sm text-red-700">{state.error}</p>}
    </form>
  );
}
