import { NextResponse } from "next/server";
import { z } from "zod";
import { requireSession } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createNotification } from "@/lib/services/notification-service";
import { sendWhatsappMessage } from "@/lib/services/whatsapp-service";

const schema = z.object({
  action: z.enum(["CONFIRMED", "REJECTED"])
});

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await requireSession();
    if (!["BARBEIRO", "SHOP_ADMIN", "DEV_SUPERADMIN"].includes(session.role)) {
      return NextResponse.json({ error: "Acesso negado" }, { status: 403 });
    }

    const { action } = schema.parse(await req.json());
    const supabase = createSupabaseServerClient();

    const { data: appointment, error } = await supabase
      .from("appointments")
      .update({ status: action })
      .eq("id", params.id)
      .eq("barber_id", session.userId)
      .select("id,client_id,client:profiles!appointments_client_id_fkey(phone)")
      .single();

    if (error || !appointment) throw new Error(error?.message ?? "Agendamento não encontrado");

    await createNotification({
      userId: appointment.client_id,
      type: `APPOINTMENT_${action}`,
      title: action === "CONFIRMED" ? "Agendamento confirmado" : "Agendamento recusado",
      message:
        action === "CONFIRMED"
          ? "Seu agendamento foi confirmado pelo barbeiro."
          : "Seu agendamento foi recusado pelo barbeiro.",
      metadata: { appointmentId: appointment.id }
    });

    const phone = (appointment as { client?: { phone?: string | null } }).client?.phone;
    if (phone) {
      await sendWhatsappMessage({
        to: phone,
        body: action === "CONFIRMED" ? "Seu agendamento foi confirmado." : "Seu agendamento foi recusado."
      });
    }

    return NextResponse.json({ id: appointment.id, status: action });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 });
  }
}
