"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { logEvent, one, q, type Project, type User } from "@/lib/db";
import { currentUser, createSession, requireAdmin, requireUser } from "@/lib/session";
import { saveFile, MAX_FILE_BYTES } from "@/lib/storage";
import { notifyOwner, sendEmail } from "@/lib/notify";
import { SERVICE_LABEL, STATUS_MAP } from "@/lib/constants";
import { registerUser, type FormState } from "./auth";

async function canAccess(user: User, projectId: number) {
  const p = await one<Project>("SELECT * FROM projects WHERE id=$1", [projectId]);
  if (!p) return null;
  if (user.role !== "admin" && p.customer_id !== user.id) return null;
  return p;
}

async function attachFiles(projectId: number, uploaderId: number, files: File[]) {
  const saved: string[] = [];
  for (const f of files) {
    if (!f || typeof f === "string" || f.size === 0) continue;
    if (f.size > MAX_FILE_BYTES) throw new Error(`ไฟล์ ${f.name} ใหญ่เกิน 15MB`);
    const r = await saveFile(projectId, f);
    await q("INSERT INTO attachments (project_id,uploader_id,filename,url,size) VALUES ($1,$2,$3,$4,$5)", [projectId, uploaderId, r.filename, r.url, r.size]);
    saved.push(r.filename);
  }
  if (saved.length) await logEvent(projectId, "files", `แนบไฟล์: ${saved.join(", ")}`);
  return saved;
}

const RequestSchema = z.object({
  title: z.string().trim().min(3, "กรอกชื่องาน"),
  service_type: z.string().min(1, "เลือกประเภทงาน"),
  description: z.string().trim().min(10, "อธิบายรายละเอียดงานอย่างน้อย 10 ตัวอักษร"),
  budget_range: z.string().optional(),
  deadline: z.string().optional(),
});

export async function createRequestAction(_: FormState, fd: FormData): Promise<FormState> {
  let user = await currentUser();
  const parsed = RequestSchema.safeParse({
    title: fd.get("title"), service_type: fd.get("service_type"), description: fd.get("description"),
    budget_range: fd.get("budget_range") || undefined, deadline: fd.get("deadline") || undefined,
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  if (!user) {
    const r = await registerUser(fd);
    if (r.error) return { error: r.error };
    await createSession(r.id!);
    user = (await one<User>("SELECT * FROM users WHERE id=$1", [r.id]))!;
  }
  const d = parsed.data;
  const p = await one<{ id: number }>(
    "INSERT INTO projects (customer_id,title,service_type,description,budget_range,deadline) VALUES ($1,$2,$3,$4,$5,$6) RETURNING id",
    [user.id, d.title, d.service_type, d.description, d.budget_range || null, d.deadline || null],
  );
  const code = `SWD-${String(p!.id).padStart(4, "0")}`;
  await q("UPDATE projects SET code=$1 WHERE id=$2", [code, p!.id]);
  await logEvent(p!.id, "created", "ส่งคำขอใบเสนอราคา");
  try {
    await attachFiles(p!.id, user.id, fd.getAll("files") as File[]);
  } catch (e) {
    console.error(e);
  }
  await notifyOwner(`งานใหม่ ${code}: ${d.title}`, [
    `ประเภท: ${SERVICE_LABEL[d.service_type] ?? d.service_type}`,
    `ลูกค้า: ${user.name} · ${user.phone ?? "-"} · ${user.email}${user.line_id ? ` · LINE ${user.line_id}` : ""}`,
    `งบประมาณ: ${d.budget_range || "-"} · ส่งงาน: ${d.deadline || "-"}`,
    d.description.slice(0, 500),
  ], `/admin/projects/${p!.id}`);
  redirect(`/portal/projects/${p!.id}?new=1`);
}

export async function postMessageAction(_: FormState, fd: FormData): Promise<FormState> {
  const user = await requireUser();
  const projectId = Number(fd.get("project_id"));
  const p = await canAccess(user, projectId);
  if (!p) return { error: "ไม่พบงาน" };
  const body = String(fd.get("body") || "").trim();
  const internal = user.role === "admin" && fd.get("internal") === "on";
  const files = fd.getAll("files") as File[];
  const hasFiles = files.some((f) => typeof f !== "string" && f.size > 0);
  if (!body && !hasFiles) return { error: "พิมพ์ข้อความหรือแนบไฟล์" };
  let saved: string[] = [];
  try {
    saved = await attachFiles(projectId, user.id, files);
  } catch (e) {
    return { error: (e as Error).message };
  }
  const text = body || `แนบไฟล์: ${saved.join(", ")}`;
  await q("INSERT INTO messages (project_id,author_id,body,internal) VALUES ($1,$2,$3,$4)", [projectId, user.id, text, internal]);
  await q("UPDATE projects SET updated_at=now() WHERE id=$1", [projectId]);
  if (!internal) {
    if (user.role === "admin") {
      const c = await one<User>("SELECT * FROM users WHERE id=$1", [p.customer_id]);
      if (c) await sendEmail(c.email, `ข้อความใหม่ในงาน ${p.code}`, [`ทีมงานตอบกลับในงาน "${p.title}"`, text.slice(0, 800)], `/portal/projects/${p.id}`);
    } else {
      await notifyOwner(`ข้อความจากลูกค้า ${p.code}`, [`${user.name}: ${text.slice(0, 800)}`], `/admin/projects/${p.id}`);
    }
  }
  revalidatePath(`/portal/projects/${projectId}`);
  revalidatePath(`/admin/projects/${projectId}`);
  return { ok: "ส่งแล้ว" };
}

export async function updateProjectAction(_: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const id = Number(fd.get("project_id"));
  const p = await one<Project>("SELECT * FROM projects WHERE id=$1", [id]);
  if (!p) return { error: "ไม่พบงาน" };
  const status = String(fd.get("status") || p.status);
  const progress = Math.max(0, Math.min(100, Number(fd.get("progress") ?? p.progress)));
  const note = String(fd.get("note") || "").trim();
  await q("UPDATE projects SET status=$1, progress=$2, updated_at=now() WHERE id=$3", [status, progress, id]);
  if (status !== p.status) {
    await logEvent(id, "status", `${STATUS_MAP[status]?.th ?? status}${note ? ` — ${note}` : ""}`);
    const c = await one<User>("SELECT * FROM users WHERE id=$1", [p.customer_id]);
    if (c) await sendEmail(c.email, `อัปเดตสถานะงาน ${p.code}: ${STATUS_MAP[status]?.th ?? status}`, [`งาน "${p.title}" เปลี่ยนสถานะเป็น ${STATUS_MAP[status]?.th ?? status}`, note], `/portal/projects/${id}`);
  } else if (progress !== p.progress) {
    await logEvent(id, "progress", `ความคืบหน้า ${progress}%${note ? ` — ${note}` : ""}`);
  } else if (note) {
    await logEvent(id, "note", note);
  }
  revalidatePath(`/admin/projects/${id}`);
  return { ok: "บันทึกแล้ว" };
}

export async function createDocumentAction(_: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const id = Number(fd.get("project_id"));
  const kind = fd.get("kind") === "invoice" ? "invoice" : "quote";
  const descs = fd.getAll("item_desc").map(String);
  const qtys = fd.getAll("item_qty").map(Number);
  const prices = fd.getAll("item_price").map(Number);
  const items = descs.map((desc, i) => ({ desc: desc.trim(), qty: qtys[i] || 0, price: prices[i] || 0 })).filter((it) => it.desc && it.qty > 0);
  if (!items.length) return { error: "เพิ่มรายการอย่างน้อย 1 รายการ" };
  const vat = Number(fd.get("vat_pct") || 0);
  const subtotal = items.reduce((s, it) => s + it.qty * it.price, 0);
  const total = Math.round(subtotal * (1 + vat / 100) * 100) / 100;
  const p = await one<Project>("SELECT * FROM projects WHERE id=$1", [id]);
  if (!p) return { error: "ไม่พบงาน" };
  const year = new Date().getFullYear();
  const count = await one<{ n: string }>("SELECT count(*)::text n FROM documents WHERE kind=$1", [kind]);
  const number = `${kind === "quote" ? "QT" : "INV"}-${year}-${String(Number(count!.n) + 1).padStart(4, "0")}`;
  const doc = await one<{ id: number }>(
    "INSERT INTO documents (project_id,kind,number,items,vat_pct,subtotal,total,status,notes,due_date) VALUES ($1,$2,$3,$4,$5,$6,$7,'sent',$8,$9) RETURNING id",
    [id, kind, number, JSON.stringify(items), vat, subtotal, total, String(fd.get("notes") || "") || null, fd.get("due_date") || null],
  );
  await logEvent(id, kind, `${kind === "quote" ? "ออกใบเสนอราคา" : "ออกใบแจ้งหนี้"} ${number}`);
  if (kind === "quote" && ["new", "reviewing"].includes(p.status)) {
    await q("UPDATE projects SET status='quoted', updated_at=now() WHERE id=$1", [id]);
    await logEvent(id, "status", STATUS_MAP.quoted.th);
  }
  const c = await one<User>("SELECT * FROM users WHERE id=$1", [p.customer_id]);
  if (c) await sendEmail(c.email, `${kind === "quote" ? "ใบเสนอราคา" : "ใบแจ้งหนี้"} ${number} — ${p.title}`, [`ยอดรวม ${total.toLocaleString("th-TH")} บาท`, "กดปุ่มด้านล่างเพื่อดูรายละเอียด"], `/doc/${doc!.id}`);
  revalidatePath(`/admin/projects/${id}`);
  return { ok: `สร้าง ${number} แล้ว` };
}

export async function setDocumentStatusAction(fd: FormData) {
  const user = await requireUser();
  const docId = Number(fd.get("doc_id"));
  const status = String(fd.get("status"));
  const doc = await one<{ id: number; project_id: number; kind: string; number: string; status: string }>("SELECT id,project_id,kind,number,status FROM documents WHERE id=$1", [docId]);
  if (!doc) return;
  const p = await canAccess(user, doc.project_id);
  if (!p) return;
  const customerAllowed = doc.kind === "quote" && ["accepted", "rejected"].includes(status) && doc.status === "sent";
  const adminAllowed = user.role === "admin" && ["sent", "accepted", "rejected", "paid", "void"].includes(status);
  if (!(customerAllowed || adminAllowed)) return;
  await q("UPDATE documents SET status=$1, updated_at=now() WHERE id=$2", [status, docId]);
  const label: Record<string, string> = { accepted: "ลูกค้าอนุมัติ", rejected: "ลูกค้าปฏิเสธ", paid: "ชำระเงินแล้ว", void: "ยกเลิกเอกสาร", sent: "ส่งเอกสารใหม่" };
  await logEvent(doc.project_id, "doc", `${doc.number}: ${label[status] ?? status}`);
  if (status === "accepted" && ["new", "reviewing", "quoted"].includes(p.status)) {
    await q("UPDATE projects SET status='in_progress', updated_at=now() WHERE id=$1", [p.id]);
    await logEvent(p.id, "status", STATUS_MAP.in_progress.th);
  }
  if (user.role !== "admin") await notifyOwner(`${doc.number} ${label[status]}`, [`งาน ${p.code}: ${p.title}`, `ลูกค้า: ${user.name}`], `/admin/projects/${p.id}`);
  revalidatePath(`/doc/${docId}`);
  revalidatePath(`/portal/projects/${p.id}`);
  revalidatePath(`/admin/projects/${p.id}`);
}

export async function updateProfileAction(_: FormState, fd: FormData): Promise<FormState> {
  const user = await requireUser();
  const name = String(fd.get("name") || "").trim();
  if (name.length < 2) return { error: "กรอกชื่อ" };
  await q("UPDATE users SET name=$1, phone=$2, line_id=$3, company=$4 WHERE id=$5", [name, fd.get("phone") || null, fd.get("line_id") || null, fd.get("company") || null, user.id]);
  revalidatePath("/portal");
  return { ok: "บันทึกแล้ว" };
}
