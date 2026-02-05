import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isDevSuperAdmin } from "@/lib/auth/dev-superadmin";
import type { AppSession } from "@/lib/auth/session";
import type { Profile } from "@/lib/types";

export async function requireWebSession(): Promise<AppSession> {
  const jar = cookies();
  const token = jar.get("sb-access-token")?.value;
  const devSecret = jar.get("dev-admin-secret")?.value ?? null;

  if (!token) redirect("/login");

  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data.user) redirect("/login");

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
    .select("id,email,role,shop_id")
    .eq("id", data.user.id)
    .single<Profile>();

  if (profileError || !profile) redirect("/login");

  return {
    userId: profile.id,
    email: profile.email,
    role: profile.role,
    shopId: profile.shop_id
  };
}
