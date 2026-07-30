import { z } from "zod";

/**
 * Validação de fronteira do formulário. SPEC_001 R33.
 * `.strict()` nos dois: campo desconhecido no corpo é rejeitado.
 * Honeypot `website` precisa chegar vazio. `startedAt` recusa envio
 * abaixo de 3 segundos, que é comportamento de robô.
 */

export const MIN_FILL_MS = 3000;

const nome = z
  .string()
  .trim()
  .min(2, "Escreve o seu nome.")
  .max(120, "Nome longo demais.");

const email = z
  .string()
  .trim()
  .min(1, "Escreve o seu e-mail.")
  .email("Esse e-mail não parece válido.")
  .max(180, "E-mail longo demais.");

const empresa = z
  .string()
  .trim()
  .min(2, "Escreve o nome da empresa.")
  .max(140, "Nome de empresa longo demais.");

const mensagem = z
  .string()
  .trim()
  .min(20, "Conta um pouco mais, pelo menos vinte caracteres.")
  .max(4000, "Mensagem longa demais.");

const honeypot = z.literal("", {
  errorMap: () => ({ message: "Envio recusado." }),
});

const startedAt = z
  .number()
  .int()
  .positive()
  .refine((value) => Date.now() - value >= MIN_FILL_MS, {
    message: "Envio rápido demais. Confere os campos e tenta de novo.",
  });

const obrigatorio = (label: string) =>
  z.string().trim().min(1, `Escolhe uma opção em "${label}".`);

export const shortContactSchema = z
  .object({
    name: nome,
    email,
    company: empresa,
    message: mensagem,
    website: honeypot,
    startedAt,
  })
  .strict();

/**
 * Campos alinhados ao formulario desenhado em
 * `claude-design-nova-ui-aydara/Contato.dc.html:31-57`, que e a fonte de verdade da UI.
 *
 * O formulario anterior tinha tres campos a mais (`decisionStage`, `existingBuild` e
 * `source`); o novo nao os coleta, e campo exigido pelo schema mas ausente do formulario
 * reprovaria todo envio. `.strict()` continua valendo: campo desconhecido no corpo e
 * recusado. Superficie sensivel, decisao registrada no relatorio do ciclo (SPEC_002 R33).
 */
export const longContactSchema = z
  .object({
    name: nome,
    email,
    company: empresa,
    phone: z.string().trim().max(40).optional().or(z.literal("")),
    front: obrigatorio("Qual frente te interessa?"),
    message: mensagem,
    operationSize: obrigatorio("Tamanho da operação"),
    deadline: obrigatorio("Prazo pretendido"),
    newsletter: z.boolean(),
    website: honeypot,
    startedAt,
  })
  .strict();

export type ShortContactInput = z.infer<typeof shortContactSchema>;
export type LongContactInput = z.infer<typeof longContactSchema>;

/** Schemas de formulário: sem `startedAt` e sem honeypot, injetados no submit. */
export const shortFormSchema = shortContactSchema.omit({
  website: true,
  startedAt: true,
});
export const longFormSchema = longContactSchema.omit({
  website: true,
  startedAt: true,
});

export type ShortFormValues = z.infer<typeof shortFormSchema>;
export type LongFormValues = z.infer<typeof longFormSchema>;
