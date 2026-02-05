import { NextResponse } from "next/server";
import { requireSession } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  try {
    const session = await requireSession();
    if (!["SHOP_ADMIN", "DEV_SUPERADMIN"].includes(session.role)) return NextResponse.json({ error: "Acesso negado" }, { status: 403 });

    const supabase = createSupabaseServerClient();
    const { error } = await supabase
      .from("profiles")
      .update({ shop_id: null, role: "CLIENTE" })
      .eq("id", params.id)
      .eq("shop_id", session.shopId);

    if (error) throw new Error(error.message);
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 });
  }
}
