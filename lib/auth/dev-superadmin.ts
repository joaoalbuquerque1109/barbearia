import { env } from "@/lib/env";

export const isDevSuperAdmin = (email?: string | null, secret?: string | null) => {
  if (!env.devAdminEnabled) return false;
  if (!email || !secret) return false;
  return email === env.devAdminEmail && secret === env.devAdminSecret;
};
