import { one } from "@/lib/db";
import { currentUser } from "@/lib/session";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await currentUser();
  if (!user) return new Response("Unauthorized", { status: 401 });
  const att = await one<{ project_id: number; filename: string; customer_id: number }>(
    "SELECT a.project_id, a.filename, p.customer_id FROM attachments a JOIN projects p ON p.id=a.project_id WHERE a.url=$1",
    [`/api/files/${id}`],
  );
  if (!att || (user.role !== "admin" && att.customer_id !== user.id)) return new Response("Not found", { status: 404 });
  const f = await one<{ content_type: string; data: Buffer }>("SELECT content_type, data FROM files_local WHERE id=$1", [id]);
  if (!f) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(f.data), {
    headers: { "Content-Type": f.content_type, "Content-Disposition": `inline; filename*=UTF-8''${encodeURIComponent(att.filename)}`, "Cache-Control": "private, max-age=3600" },
  });
}
