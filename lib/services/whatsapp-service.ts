import twilio from "twilio";
import { env } from "@/lib/env";

type WhatsappPayload = { to: string; body: string };

export async function sendWhatsappMessage({ to, body }: WhatsappPayload) {
  if (!env.twilioAccountSid || !env.twilioAuthToken || !env.twilioWhatsAppFrom) {
    console.warn("Twilio desabilitado por ausência de ENV.");
    return;
  }

  const client = twilio(env.twilioAccountSid, env.twilioAuthToken);
  await client.messages.create({
    from: env.twilioWhatsAppFrom,
    to: `whatsapp:${to}`,
    body
  });
}
