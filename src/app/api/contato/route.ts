import { NextResponse } from "next/server";
import type { ZodError } from "zod";
import { contactPageContent } from "@/data/PageContato/contact-form";
import { sendContactEmail } from "@/lib/mailer";
import { checkRateLimit, resolveClientIp } from "@/lib/rate-limit";
import { longContactSchema, shortContactSchema } from "@/schemas/contact.schema";

/**
 * Superfície sensível. SPEC_001 R35.
 * Zod .strict() no corpo, rate limit por IP, honeypot e verificação temporal.
 * Sem CAPTCHA de terceiro. Sem SMTP configurado, valida, registra em log
 * estruturado e devolve 200 com delivered: false.
 */

export const runtime = "nodejs";

function fieldErrors(error: ZodError): Record<string, string> {
  const result: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "_";
    if (!result[key]) result[key] = issue.message;
  }
  return result;
}

export async function POST(request: Request) {
  const ip = resolveClientIp(request.headers);
  const limit = checkRateLimit(ip);

  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message: "Muitos envios em pouco tempo. Tenta de novo mais tarde.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Corpo inválido." }, { status: 400 });
  }

  const raw = body as Record<string, unknown>;
  const kind = raw.kind === "curto" ? "curto" : "longo";
  const payload = { ...raw };
  delete payload.kind;

  const schema = kind === "curto" ? shortContactSchema : longContactSchema;
  const parsed = schema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: contactPageContent.errorMessage,
        errors: fieldErrors(parsed.error),
      },
      { status: 400 }
    );
  }

  try {
    const delivery = await sendContactEmail(parsed.data, kind);
    return NextResponse.json(
      {
        ok: true,
        delivered: delivery.delivered,
        reason: delivery.reason,
        message: contactPageContent.successMessage,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: contactPageContent.errorMessage },
      { status: 500 }
    );
  }
}
