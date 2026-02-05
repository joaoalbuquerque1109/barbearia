import { createSupabaseServerClient } from "@/lib/supabase/server";
import { requireWebSession } from "@/lib/auth/web-session";

export async function getPendingAppointments() {
  const session = await requireWebSession();
  const supabase = createSupabaseServerClient();

  let query = supabase
    .from("appointments")
    .select("id,starts_at,status,client:profiles!appointments_client_id_fkey(email),service:services(name)")
    .eq("status", "PENDING_CONFIRMATION")
    .order("starts_at", { ascending: true });

  if (session.role === "BARBEIRO") query = query.eq("barber_id", session.userId);
  if (session.shopId) query = query.eq("shop_id", session.shopId);

  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function getServices() {
  const session = await requireWebSession();
  if (!session.shopId) return [];
  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from("services")
    .select("id,name,price,duration_minutes")
    .eq("shop_id", session.shopId)
    .order("name");
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function getBarbers() {
  const session = await requireWebSession();
  if (!session.shopId) return [];
  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from("profiles")
    .select("id,email,role")
    .eq("shop_id", session.shopId)
    .in("role", ["BARBEIRO", "SHOP_ADMIN"])
    .order("email");
  if (error) throw new Error(error.message);
  return data ?? [];
}
