import { headers } from "next/headers";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isDevSuperAdmin } from "@/lib/auth/dev-superadmin";
import type { Profile } from "@/lib/types";

export type AppSession = {
  userId: string;
  email: string;
  role: Profile["role"] | "DEV_SUPERADMIN";
  shopId: string | null;
};

export async function requireSession(): Promise<AppSession> {
  const h = headers();
  const authorization = h.get("authorization") ?? "";
  const bearer = authorization.startsWith("Bearer ") ? authorization.slice(7) : undefined;
  const devSecret = h.get("x-dev-admin-secret");
  const supabase = createSupabaseServerClient();

  if (!bearer) throw new Error("Token ausente");
  const { data, error } = await supabase.auth.getUser(bearer);
  if (error || !data.user) throw new Error("Sessão inválida");

  if (isDevSuperAdmin(data.user.email, devSecret)) {
    return {
      userId: data.user.id,
      email: data.user.email ?? "",
      role: "DEV_SUPERADMIN",
      shopId: null
    };
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("id,email,role,shop_id,phone")
    .eq("id", data.user.id)
    .single<Profile>();

  if (profileError || !profile) throw new Error("Perfil não encontrado");

  return {
    userId: profile.id,
    email: profile.email,
    role: profile.role,
    shopId: profile.shop_id
  };
}
