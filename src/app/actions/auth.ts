"use server";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { z } from "zod";
import { one, q } from "@/lib/db";
import { createSession, destroySession } from "@/lib/session";

export type FormState = { error?: string; ok?: string } | undefined;

async function ensureAdmin(email: string, password: string) {
  const adminEmail = process.env.ADMIN_EMAIL?.toLowerCase();
  const adminPass = process.env.ADMIN_PASSWORD;
  if (!adminEmail || !adminPass || email !== adminEmail || password !== adminPass) return;
  const existing = await one<{ id: number }>("SELECT id FROM users WHERE email=$1", [email]);
  if (!existing) {
    await q("INSERT INTO users (email,password_hash,name,role) VALUES ($1,$2,$3,'admin')", [email, await bcrypt.hash(password, 10), "Admin"]);
  }
}

export async function loginAction(_: FormState, fd: FormData): Promise<FormState> {
  const email = String(fd.get("email") || "").trim().toLowerCase();
  const password = String(fd.get("password") || "");
  const next = String(fd.get("next") || "");
  if (!email || !password) return { error: "กรอกอีเมลและรหัสผ่าน" };
  await ensureAdmin(email, password);
  const u = await one<{ id: number; password_hash: string; role: string }>("SELECT id,password_hash,role FROM users WHERE email=$1", [email]);
  if (!u || !(await bcrypt.compare(password, u.password_hash))) return { error: "อีเมลหรือรหัสผ่านไม่ถูกต้อง" };
  await createSession(u.id);
  redirect(next.startsWith("/") ? next : u.role === "admin" ? "/admin" : "/portal");
}

const RegisterSchema = z.object({
  name: z.string().trim().min(2, "กรอกชื่อ"),
  email: z.string().trim().toLowerCase().email("อีเมลไม่ถูกต้อง"),
  phone: z.string().trim().min(9, "กรอกเบอร์โทร"),
  line_id: z.string().trim().optional(),
  company: z.string().trim().optional(),
  password: z.string().min(8, "รหัสผ่านอย่างน้อย 8 ตัว"),
});

export async function registerUser(fd: FormData): Promise<{ id?: number; error?: string }> {
  const parsed = RegisterSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const d = parsed.data;
  const exists = await one("SELECT 1 FROM users WHERE email=$1", [d.email]);
  if (exists) return { error: "อีเมลนี้มีบัญชีแล้ว กรุณาเข้าสู่ระบบ" };
  const row = await one<{ id: number }>(
    "INSERT INTO users (email,password_hash,name,phone,line_id,company) VALUES ($1,$2,$3,$4,$5,$6) RETURNING id",
    [d.email, await bcrypt.hash(d.password, 10), d.name, d.phone, d.line_id || null, d.company || null],
  );
  return { id: row!.id };
}

export async function registerAction(_: FormState, fd: FormData): Promise<FormState> {
  const r = await registerUser(fd);
  if (r.error) return { error: r.error };
  await createSession(r.id!);
  redirect("/portal");
}

export async function logoutAction() {
  await destroySession();
  redirect("/");
}
