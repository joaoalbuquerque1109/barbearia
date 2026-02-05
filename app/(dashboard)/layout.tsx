import { DashboardShell } from "@/components/dashboard-shell";
import { requireWebSession } from "@/lib/auth/web-session";

export default async function DashboardLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const session = await requireWebSession();
  return <DashboardShell session={session}>{children}</DashboardShell>;
}
