import { Pool, type QueryResultRow } from "pg";

const url = process.env.DATABASE_URL || process.env.POSTGRES_URL || "";
const g = globalThis as unknown as { __pool?: Pool };

export const pool =
  g.__pool ??
  new Pool({
    connectionString: url,
    ssl: /localhost|127\.0\.0\.1/.test(url) ? false : { rejectUnauthorized: false },
    max: 5,
  });
if (process.env.NODE_ENV !== "production") g.__pool = pool;

export async function q<T extends QueryResultRow = QueryResultRow>(text: string, params: unknown[] = []) {
  const res = await pool.query<T>(text, params);
  return res.rows;
}
export async function one<T extends QueryResultRow = QueryResultRow>(text: string, params: unknown[] = []) {
  const rows = await q<T>(text, params);
  return rows[0] ?? null;
}

export type User = {
  id: number; email: string; name: string; phone: string | null; line_id: string | null;
  company: string | null; role: "customer" | "admin"; created_at: string;
};
export type Project = {
  id: number; code: string; customer_id: number; title: string; service_type: string;
  description: string; budget_range: string | null; deadline: string | null; status: string;
  progress: number; created_at: string; updated_at: string;
};
export type Message = { id: number; project_id: number; author_id: number; body: string; internal: boolean; created_at: string; author_name: string; author_role: string };
export type Attachment = { id: number; project_id: number; uploader_id: number; filename: string; url: string; size: number; created_at: string };
export type DocItem = { desc: string; qty: number; price: number };
export type Doc = {
  id: number; project_id: number; kind: "quote" | "invoice"; number: string; items: DocItem[];
  vat_pct: string; subtotal: string; total: string; status: string; notes: string | null;
  due_date: string | null; created_at: string;
};
export type EventRow = { id: number; project_id: number; kind: string; detail: string | null; created_at: string };

export async function logEvent(projectId: number, kind: string, detail?: string) {
  await q("INSERT INTO events (project_id, kind, detail) VALUES ($1,$2,$3)", [projectId, kind, detail ?? null]);
}
