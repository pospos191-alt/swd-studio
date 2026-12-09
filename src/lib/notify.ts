import "server-only";
import { SITE_NAME } from "./constants";

function siteUrl() {
  return process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");
}

/** Push a text message to the shop owner's LINE (Messaging API). Silently skipped if not configured. */
export async function notifyLine(text: string) {
  const token = process.env.LINE_CHANNEL_ACCESS_TOKEN;
  const to = process.env.LINE_ADMIN_TO;
  if (!token || !to) return;
  try {
    const res = await fetch("https://api.line.me/v2/bot/message/push", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ to, messages: [{ type: "text", text: text.slice(0, 4900) }] }),
    });
    if (!res.ok) console.error("[line] push failed", res.status, await res.text());
  } catch (e) {
    console.error("[line] push error", e);
  }
}

/** Send an email via Resend. Silently skipped if not configured. */
export async function sendEmail(to: string, subject: string, lines: string[], link?: string) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM || `${SITE_NAME} <onboarding@resend.dev>`;
  if (!key || !to) return;
  const esc = (s: string) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]!);
  const html = `<div style="font-family:sans-serif;font-size:15px;line-height:1.6;color:#0A0B24">
${lines.map((l) => `<p style="margin:0 0 8px">${esc(l)}</p>`).join("")}
${link ? `<p style="margin:16px 0"><a href="${siteUrl()}${link}" style="background:#6C5CE7;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none">เปิดดูในระบบ</a></p>` : ""}
<p style="color:#888;font-size:12px">${esc(SITE_NAME)}</p></div>`;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({ from, to, subject, html }),
    });
    if (!res.ok) console.error("[email] send failed", res.status, await res.text());
  } catch (e) {
    console.error("[email] send error", e);
  }
}

/** Notify the owner on all configured channels. */
export async function notifyOwner(subject: string, lines: string[], link?: string) {
  await Promise.all([
    notifyLine([`🔔 ${subject}`, ...lines, link ? `${siteUrl()}${link}` : ""].filter(Boolean).join("\n")),
    process.env.ADMIN_NOTIFY_EMAIL ? sendEmail(process.env.ADMIN_NOTIFY_EMAIL, subject, lines, link) : Promise.resolve(),
  ]);
}
