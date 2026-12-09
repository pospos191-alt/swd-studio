import "server-only";
import { put } from "@vercel/blob";
import crypto from "node:crypto";
import { q } from "./db";

export const MAX_FILE_BYTES = 15 * 1024 * 1024;

/** Saves an uploaded file. Uses Vercel Blob when configured, otherwise stores bytes in Postgres. */
export async function saveFile(projectId: number, file: File): Promise<{ url: string; size: number; filename: string }> {
  const filename = file.name.replace(/[^\p{L}\p{N}._ -]/gu, "_").slice(0, 120) || "file";
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    const blob = await put(`projects/${projectId}/${filename}`, file, { access: "public", addRandomSuffix: true });
    return { url: blob.url, size: file.size, filename };
  }
  const id = crypto.randomBytes(16).toString("hex");
  const buf = Buffer.from(await file.arrayBuffer());
  await q("INSERT INTO files_local (id, content_type, data) VALUES ($1,$2,$3)", [id, file.type || "application/octet-stream", buf]);
  return { url: `/api/files/${id}`, size: file.size, filename };
}
