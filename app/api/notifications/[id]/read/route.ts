import { NextResponse } from "next/server";
import { requireSession } from "@/lib/auth/session";
import { markNotificationAsRead } from "@/lib/services/notification-service";

export async function PATCH(_: Request, { params }: { params: { id: string } }) {
  try {
    const session = await requireSession();
    await markNotificationAsRead(params.id, session.userId);
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 });
  }
}
