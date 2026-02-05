import { NextResponse } from "next/server";
import { z } from "zod";
import { requireSession } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const schema = z.object({ name: z.string().min(2).optional(), price: z.number().nonnegative().optional(), durationMinutes: z.number().int().positive().optional() });

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await requireSession();
    if (!["SHOP_ADMIN", "DEV_SUPERADMIN"].includes(session.role)) return NextResponse.json({ error: "Acesso negado" }, { status: 403 });
    const payload = schema.parse(await req.json());
    const supabase = createSupabaseServerClient();
    const { error } = await supabase.from("services").update({
      name: payload.name,
      price: payload.price,
      duration_minutes: payload.durationMinutes
    }).eq("id", params.id).eq("shop_id", session.shopId);
    if (error) throw new Error(error.message);
    return NextResponse.json({ ok: true });
  } catch (e) { return NextResponse.json({ error: (e as Error).message }, { status: 400 }); }
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  try {
    const session = await requireSession();
    if (!["SHOP_ADMIN", "DEV_SUPERADMIN"].includes(session.role)) return NextResponse.json({ error: "Acesso negado" }, { status: 403 });
    const supabase = createSupabaseServerClient();
    const { error } = await supabase.from("services").delete().eq("id", params.id).eq("shop_id", session.shopId);
    if (error) throw new Error(error.message);
    return NextResponse.json({ ok: true });
  } catch (e) { return NextResponse.json({ error: (e as Error).message }, { status: 400 }); }
}
