import Link from "next/link";
import { getMenuByRole } from "@/lib/menu";
import type { AppSession } from "@/lib/auth/session";

export function DashboardShell({ session, children }: { session: AppSession; children: React.ReactNode }) {
  const items = getMenuByRole(session.role);
  return (
    <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", minHeight: "100vh" }}>
      <aside style={{ borderRight: "1px solid #ececec", padding: 16, background: "#fff" }}>
        <h3>Barbearia Individual</h3>
        <nav className="grid">
          {items.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main>{children}</main>
    </div>
  );
}
