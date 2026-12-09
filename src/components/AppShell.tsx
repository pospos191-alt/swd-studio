import Link from "next/link";
import { Icon } from "./Icon";
import { logoutAction } from "@/app/actions/auth";
import { SITE_NAME } from "@/lib/constants";
import type { User } from "@/lib/db";

export function AppShell({ user, nav, children }: { user: User; nav: { href: string; label: string; icon: string }[]; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-surf">
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3">
          <Link href="/" className="flex items-center gap-2.5 font-display text-lg font-bold">
            <span className="grad inline-flex h-9 w-9 items-center justify-center rounded-lg text-white">S</span>
            {SITE_NAME}
            {user.role === "admin" && <span className="rounded-md bg-navy px-2 py-0.5 text-xs font-semibold text-white">Admin</span>}
          </Link>
          <nav className="flex flex-wrap items-center gap-1 text-sm font-medium">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="flex items-center gap-1.5 rounded-lg px-3 py-2 hover:bg-surf"><Icon name={n.icon} size={17} className="text-brand" />{n.label}</Link>
            ))}
            <form action={logoutAction}><button className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-muted hover:bg-surf"><Icon name="logout" size={17} />ออกจากระบบ</button></form>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-8">{children}</main>
    </div>
  );
}
