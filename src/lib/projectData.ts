import "server-only";
import { q, one, type Attachment, type Doc, type EventRow, type Message, type Project, type User } from "./db";

export async function loadProject(id: number, viewer: User) {
  const project = await one<Project>("SELECT * FROM projects WHERE id=$1", [id]);
  if (!project) return null;
  if (viewer.role !== "admin" && project.customer_id !== viewer.id) return null;
  const [customer, messages, files, docs, events] = await Promise.all([
    one<User>("SELECT id,email,name,phone,line_id,company,role,created_at FROM users WHERE id=$1", [project.customer_id]),
    q<Message>(
      `SELECT m.*, u.name author_name, u.role author_role FROM messages m JOIN users u ON u.id=m.author_id
       WHERE m.project_id=$1 ${viewer.role === "admin" ? "" : "AND m.internal=false"} ORDER BY m.created_at`, [id]),
    q<Attachment>("SELECT * FROM attachments WHERE project_id=$1 ORDER BY created_at DESC", [id]),
    q<Doc>("SELECT * FROM documents WHERE project_id=$1 ORDER BY created_at DESC", [id]),
    q<EventRow>("SELECT * FROM events WHERE project_id=$1 ORDER BY created_at DESC", [id]),
  ]);
  return { project, customer: customer!, messages, files, docs, events };
}
