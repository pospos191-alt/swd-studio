import { AppShell } from "@/components/AppShell";
import { requireUser } from "@/lib/session";

export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const nav = [
    { href: "/portal", label: "งานของฉัน", icon: "folder" },
    { href: "/request", label: "ส่งงานใหม่", icon: "plus" },
    { href: "/portal/profile", label: "โปรไฟล์", icon: "user" },
    ...(user.role === "admin" ? [{ href: "/admin", label: "หลังบ้าน", icon: "dash" }] : []),
  ];
  return <AppShell user={user} nav={nav}>{children}</AppShell>;
}
