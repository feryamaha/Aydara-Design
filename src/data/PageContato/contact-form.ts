import type { SectionHeading, SelectOption } from "@/types";

/**
 * Copy literal de `claude-design-nova-ui-aydara/Contato.dc.html:24-84`.
 * Substituicao de pontuacao da R-C1: item 12 (placeholder da mensagem, travessao para
 * virgula).
 *
 * O conjunto de campos aqui e a fonte: o formulario do prototipo tem nome, e-mail,
 * empresa, telefone, frente, mensagem, tamanho da operacao, prazo e consentimento.
 * `src/schemas/contact.schema.ts` foi alinhado a este conjunto (ver R33 e a decisao
 * registrada no relatorio do ciclo).
 */

export const contactHeading: SectionHeading = {
  eyebrow: "Vamos conversar",
  title: "Não precisa ter tudo pronto",
  subtitle:
    "Conta o que está travando e a gente destrava junto. Resposta em até um dia útil.",
};

export const contactFieldLabels = {
  name: "Nome",
  email: "E-mail",
  company: "Empresa",
  phone: "Telefone ou WhatsApp",
  front: "Qual frente te interessa?",
  message:
    "Conta o que está travando. Descreve como você contaria para um colega, não precisa de termo técnico.",
  operationSize: "Tamanho da operação",
  deadline: "Prazo pretendido",
  newsletter: "Quero receber conteúdo técnico da Aydara por e-mail, de vez em quando.",
  submit: "Enviar",
  submitting: "Enviando",
} as const;

export const frontOptions: readonly SelectOption[] = [
  { value: "", label: "Qual frente te interessa?" },
  { value: "sites", label: "Sites" },
  { value: "landing-pages", label: "Landing pages" },
  { value: "sistemas", label: "Sistemas" },
  { value: "dashboards", label: "Dashboards" },
  { value: "app-mobile", label: "App mobile" },
  { value: "ia", label: "Integração com IA" },
  { value: "nao-sei", label: "Ainda não sei" },
] as const;

export const operationSizeOptions: readonly SelectOption[] = [
  { value: "", label: "Tamanho da operação" },
  { value: "ate-10", label: "Até 10 pessoas" },
  { value: "11-50", label: "De 11 a 50 pessoas" },
  { value: "51-200", label: "De 51 a 200 pessoas" },
  { value: "200-mais", label: "Mais de 200 pessoas" },
] as const;

export const deadlineOptions: readonly SelectOption[] = [
  { value: "", label: "Prazo pretendido" },
  { value: "agora", label: "Preciso começar agora" },
  { value: "tres-meses", label: "Nos próximos três meses" },
  { value: "semestre", label: "Ainda neste semestre" },
  { value: "sem-data", label: "Sem data definida" },
] as const;

export const contactSuccess = {
  title: "Recebido.",
  body: "A gente responde em até um dia útil, no e-mail que você informou. Se for urgente, chama no WhatsApp.",
} as const;

export const contactChannels = {
  heading: "Outro canal",
  whatsapp: "WhatsApp",
} as const;

export const contactPageContent = {
  successMessage: contactSuccess.body,
  errorMessage: "Não foi possível enviar agora. Tenta de novo em instantes.",
} as const;
