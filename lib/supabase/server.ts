import { createClient } from "@supabase/supabase-js";
import { env } from "@/lib/env";

export const createSupabaseServerClient = () =>
  createClient(env.supabaseUrl, env.supabaseServiceKey, {
    auth: { persistSession: false, autoRefreshToken: false }
  });
