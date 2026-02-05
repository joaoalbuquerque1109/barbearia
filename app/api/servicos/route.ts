import { NextResponse } from "next/server";
import { z } from "zod";
import { requireSession } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const schema = z.object({ name: z.string().min(2), price: z.number().nonnegative(), durationMinutes: z.number().int().positive() });

export async function POST(req: Request) {
  try {
    const session = await requireSession();
    if (!["SHOP_ADMIN", "DEV_SUPERADMIN"].includes(session.role)) return NextResponse.json({ error: "Acesso negado" }, { status: 403 });
    const payload = schema.parse(await req.json());

    const supabase = createSupabaseServerClient();
    const { data, error } = await supabase.from("services").insert({
      shop_id: session.shopId,
      name: payload.name,
      price: payload.price,
      duration_minutes: payload.durationMinutes
    }).select("id").single();

    if (error) throw new Error(error.message);
    return NextResponse.json(data, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 });
  }
}
