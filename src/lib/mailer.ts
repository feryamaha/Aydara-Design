import type { LongContactPayload, ShortContactPayload } from "@/types";

export type DeliveryReason = "sent" | "not_configured" | "transport_error";

export interface DeliveryResult {
  delivered: boolean;
  reason: DeliveryReason;
}

type ContactPayload = ShortContactPayload | Partial<LongContactPayload>;

function renderBody(payload: ContactPayload): string {
  return Object.entries(payload)
    .filter(([key]) => key !== "website" && key !== "startedAt")
    .map(([key, value]) => `${key}: ${String(value ?? "")}`)
    .join("\n");
}

export async function sendContactEmail(
  payload: ContactPayload,
  kind: "curto" | "longo"
): Promise<DeliveryResult> {
  const smtpUrl = process.env.CONTACT_SMTP_URL;
  const to = process.env.CONTACT_TO;

  if (!smtpUrl || !to) {
    console.info(
      JSON.stringify({
        event: "contato.recebido",
        transport: "log",
        kind,
        at: new Date().toISOString(),
        payload: {
          ...payload,
          website: undefined,
          startedAt: undefined,
        },
      })
    );
    return { delivered: false, reason: "not_configured" };
  }

  try {
    const { createTransport } = await import("nodemailer");
    const transport = createTransport(smtpUrl);
    await transport.sendMail({
      to,
      from: to,
      subject: `Aydara, novo contato (${kind})`,
      text: renderBody(payload),
    });
    return { delivered: true, reason: "sent" };
  } catch (error) {
    console.error(
      JSON.stringify({
        event: "contato.falha_envio",
        at: new Date().toISOString(),
        message: error instanceof Error ? error.message : "erro desconhecido",
      })
    );
    return { delivered: false, reason: "transport_error" };
  }
}
