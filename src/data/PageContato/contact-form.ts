import type { SelectOption } from "@/types";

/** Seção 5 de CONTEUDO-SITE.md, literal. */

export const contactPageContent = {
  title: "Vamos conversar",
  subtitle:
    "Não precisa ter tudo pronto. Conta o que está travando e a gente destrava junto. A resposta chega em até um dia útil.",
  submitLabel: "Enviar",
  submittingLabel: "Enviando",
  successMessage:
    "Recebido. A gente responde em até um dia útil, no e-mail que você informou. Se for urgente, chama no WhatsApp.",
  errorMessage:
    "Não conseguimos enviar agora. Tenta de novo em instantes, ou escreve direto para contato.aydara@gmail.com.",
  consentLabel: "Quero receber conteúdo técnico da Aydara por e-mail, de vez em quando.",
  messagePlaceholder:
    "Descreve o problema como você contaria para um colega. Não precisa de termo técnico.",
} as const;

export const contactLabels = {
  name: "Nome",
  email: "E-mail",
  company: "Empresa",
  phone: "Telefone ou WhatsApp",
  front: "Qual frente te interessa?",
  message: "Conta o que está travando",
  operationSize: "Tamanho da operação",
  deadline: "Prazo pretendido",
  decisionStage: "Em que ponto você está?",
  existingBuild: "Já existe algo construído?",
  source: "Como você nos encontrou?",
} as const;

export const frontOptions: readonly SelectOption[] = [
  { value: "sites", label: "Sites e hotsites de vendas" },
  { value: "sistemas", label: "Sistemas, dashboards e portais" },
  { value: "modernizacao", label: "Rebrand e modernização de software" },
  { value: "automacoes", label: "Automações inteligentes e integrações de IA" },
  { value: "nao-sei", label: "Ainda não sei" },
] as const;

export const operationSizeOptions: readonly SelectOption[] = [
  { value: "ate-10", label: "Até 10 pessoas" },
  { value: "11-50", label: "De 11 a 50 pessoas" },
  { value: "51-200", label: "De 51 a 200 pessoas" },
  { value: "200-mais", label: "Mais de 200 pessoas" },
] as const;

export const deadlineOptions: readonly SelectOption[] = [
  { value: "agora", label: "Preciso começar agora" },
  { value: "tres-meses", label: "Nos próximos três meses" },
  { value: "semestre", label: "Ainda neste semestre" },
  { value: "sem-data", label: "Sem data definida" },
] as const;

export const decisionStageOptions: readonly SelectOption[] = [
  { value: "levantando", label: "Levantando informação" },
  { value: "comparando", label: "Comparando fornecedores" },
  { value: "aprovado", label: "Projeto já aprovado internamente" },
] as const;

export const existingBuildOptions: readonly SelectOption[] = [
  { value: "zero", label: "Não, começaria do zero" },
  { value: "evoluir", label: "Sim, e precisa evoluir" },
  { value: "refazer", label: "Sim, e precisa ser refeito" },
  { value: "nao-sei", label: "Não sei dizer" },
] as const;

export const sourceOptions: readonly SelectOption[] = [
  { value: "indicacao", label: "Indicação" },
  { value: "google", label: "Busca no Google" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "conhecia", label: "Já conhecia o trabalho" },
  { value: "outro", label: "Outro" },
] as const;
