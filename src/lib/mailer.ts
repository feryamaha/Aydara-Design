import type { LongContactPayload, ShortContactPayload } from "@/types";

/**
 * Envio real só com CONTACT_SMTP_URL e CONTACT_TO. SPEC_001 R36.
 * Sem elas, registra log estruturado e devolve `not_configured`, e o endpoint
 * ainda responde 200. O desenvolvimento não trava por falta de SMTP.
 */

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
