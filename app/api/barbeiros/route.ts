import { NextResponse } from "next/server";
import { z } from "zod";
import { requireSession } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const schema = z.object({ userId: z.string().uuid(), role: z.enum(["BARBEIRO", "SHOP_ADMIN"]).default("BARBEIRO") });

export async function POST(req: Request) {
  try {
    const session = await requireSession();
    if (!["SHOP_ADMIN", "DEV_SUPERADMIN"].includes(session.role)) return NextResponse.json({ error: "Acesso negado" }, { status: 403 });
    const payload = schema.parse(await req.json());

    const supabase = createSupabaseServerClient();
    const { error } = await supabase.from("profiles").update({ role: payload.role, shop_id: session.shopId }).eq("id", payload.userId);
    if (error) throw new Error(error.message);

    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 });
  }
}
