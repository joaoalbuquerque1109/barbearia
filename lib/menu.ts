import type { AppSession } from "@/lib/auth/session";

export function getMenuByRole(role: AppSession["role"]) {
  const base = [
    { href: "/dashboard", label: "Início" },
    { href: "/dashboard/agendamentos/pendentes", label: "Pedidos Pendentes" },
    { href: "/dashboard/relatorio", label: "Relatório" }
  ];

  if (role === "SHOP_ADMIN" || role === "DEV_SUPERADMIN") {
    base.splice(1, 0,
      { href: "/dashboard/configuracoes", label: "Serviços" },
      { href: "/dashboard/barbeiros", label: "Barbeiros" }
    );
  }

  return base;
}
