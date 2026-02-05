import { createSupabaseServerClient } from "@/lib/supabase/server";
import { requireWebSession } from "@/lib/auth/web-session";

export default async function RelatorioPage() {
  const session = await requireWebSession();
  const supabase = createSupabaseServerClient();

  let query = supabase.from("appointments").select("id,status,starts_at");
  if (session.shopId) query = query.eq("shop_id", session.shopId);
  if (session.role === "BARBEIRO") query = query.eq("barber_id", session.userId);
  const { data } = await query;

  const total = data?.length ?? 0;
  const confirmed = data?.filter((item) => item.status === "CONFIRMED").length ?? 0;

  return (
    <section className="grid">
      <h1>Relatório</h1>
      <div className="card"><p>Total de agendamentos: {total}</p></div>
      <div className="card"><p>Confirmados: {confirmed}</p></div>
    </section>
  );
}
