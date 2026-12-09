import { AppShell } from "@/components/AppShell";
import { requireAdmin } from "@/lib/session";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireAdmin();
  const nav = [
    { href: "/admin", label: "แดชบอร์ด", icon: "dash" },
    { href: "/admin/projects", label: "งานทั้งหมด", icon: "folder" },
    { href: "/admin/customers", label: "ลูกค้า", icon: "user" },
  ];
  return <AppShell user={user} nav={nav}>{children}</AppShell>;
}
