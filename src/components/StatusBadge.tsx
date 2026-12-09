import { STATUS_MAP } from "@/lib/constants";
export function StatusBadge({ status }: { status: string }) {
  const s = STATUS_MAP[status] ?? { th: status, color: "bg-slate-100 text-slate-700" };
  return <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${s.color}`}>{s.th}</span>;
}
