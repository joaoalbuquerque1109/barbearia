import { NextResponse } from "next/server";
import { z } from "zod";
import { requireSession } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createNotification } from "@/lib/services/notification-service";
import { sendWhatsappMessage } from "@/lib/services/whatsapp-service";

const schema = z.object({
  barberId: z.string().uuid(),
  serviceId: z.string().uuid(),
  startsAt: z.string().datetime()
});

export async function POST(req: Request) {
  try {
    const session = await requireSession();
    if (session.role !== "CLIENTE" && session.role !== "DEV_SUPERADMIN") {
      return NextResponse.json({ error: "Somente cliente pode solicitar." }, { status: 403 });
    }

    const body = schema.parse(await req.json());
    const supabase = createSupabaseServerClient();

    const { data: appointment, error } = await supabase
      .from("appointments")
      .insert({
        client_id: session.userId,
        barber_id: body.barberId,
        service_id: body.serviceId,
        shop_id: session.shopId,
        starts_at: body.startsAt,
        status: "PENDING_CONFIRMATION"
      })
      .select("id,barber:profiles!appointments_barber_id_fkey(id,phone)")
      .single();

    if (error || !appointment) throw new Error(error?.message ?? "Erro ao criar agendamento");

    await createNotification({
      userId: body.barberId,
      type: "APPOINTMENT_PENDING",
      title: "Novo pedido de agendamento",
      message: "Você possui um pedido pendente para confirmação.",
      metadata: { appointmentId: appointment.id }
    });

    const phone = (appointment as { barber?: { phone?: string | null } }).barber?.phone;
    if (phone) {
      await sendWhatsappMessage({
        to: phone,
        body: "Você recebeu um novo pedido de agendamento no app Barbearia Individual."
      });
    }

    return NextResponse.json({ id: appointment.id, status: "PENDING_CONFIRMATION" }, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 });
  }
}
