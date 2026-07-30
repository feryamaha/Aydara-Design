import type { LegalPageContent } from "@/types";

/**
 * Copy literal de `claude-design-nova-ui-aydara/Legal.dc.html:61-77`.
 * O prototipo alterna as duas por aba; aqui cada uma e uma rota real
 * (R-C6 da SPEC_002), porque a regra 4 do pedido manda manter as rotas atuais.
 */

export const privacyPolicy: LegalPageContent = {
  title: "Política de privacidade",
  updatedAt: "Atualizado em 28 de julho de 2026",
  sections: [
    {
      heading: "Quem somos",
      body: [
        "A Aydara é um estúdio de design e tecnologia sediado em Marília, São Paulo. Contato para assuntos de privacidade: contato.aydara@gmail.com.",
      ],
    },
    {
      heading: "Que dado coletamos",
      body: [
        "Apenas o que você digita no formulário de contato: nome, e-mail, empresa, telefone quando informado, e as respostas de qualificação sobre o seu projeto.",
      ],
    },
    {
      heading: "Para que usamos",
      body: [
        "Exclusivamente para responder ao seu contato e conduzir a conversa comercial que você iniciou. Com consentimento, também para enviar conteúdo técnico por e-mail.",
      ],
    },
    {
      heading: "Base legal",
      body: [
        "Legítimo interesse para responder ao contato que você iniciou. Consentimento específico e separado para comunicação de marketing.",
      ],
    },
    {
      heading: "Por quanto tempo guardamos",
      body: [
        "Enquanto durar a conversa comercial e por até dois anos depois do último contato. Depois disso, apagamos.",
      ],
    },
    {
      heading: "Com quem compartilhamos",
      body: ["Com ninguém para fins comerciais. Não vendemos e não cedemos dado."],
    },
    {
      heading: "Seus direitos",
      body: [
        "Confirmar, acessar, corrigir, pedir anonimização ou exclusão, revogar consentimento e se opor ao tratamento. Escreva para contato.aydara@gmail.com.",
      ],
    },
    {
      heading: "Segurança",
      body: [
        "Tráfego cifrado, validação estrita na entrada, limitação de requisição e acesso restrito aos dados de contato.",
      ],
    },
  ],
};

export const termsOfUse: LegalPageContent = {
  title: "Termos de uso",
  updatedAt: "Atualizado em 28 de julho de 2026",
  sections: [
    {
      heading: "Sobre este site",
      body: [
        "Este site apresenta os serviços da Aydara. O conteúdo tem finalidade informativa e não constitui proposta comercial vinculante.",
      ],
    },
    {
      heading: "Propriedade intelectual",
      body: [
        "Textos, marca, símbolo, layout e código deste site pertencem à Aydara. Os projetos exibidos são apresentados de forma anonimizada.",
      ],
    },
    {
      heading: "Uso do formulário",
      body: [
        "Ao enviar o formulário, você declara que os dados informados são seus ou que você tem autorização para informá-los.",
      ],
    },
    {
      heading: "Disponibilidade",
      body: [
        "Trabalhamos para manter o site no ar, mas não garantimos disponibilidade ininterrupta.",
      ],
    },
    {
      heading: "Foro",
      body: ["Comarca de Marília, São Paulo."],
    },
  ],
};
