/**
 * Contrato dos tipos de projeto da Aydara.
 *
 * **Unificacao de 05/08/2026, ordem literal do Fernando:** /solucoes e /projetos eram a
 * mesma coisa dita duas vezes. A rota /solucoes foi descartada e /projetos passou a ser a
 * pagina unica, com a estrutura de abas que era de /solucoes.
 *
 * A Aydara nao tem projeto de cliente divulgavel, entao a pagina nao e vitrine de case:
 * cada aba e um **tipo de projeto** e responde quatro coisas, o que e, para que serve,
 * quando ter e para que ter. O processo de desenvolvimento e o que o cliente recebe sao
 * **identicos nos quatro tipos**, entao aparecem uma unica vez na pagina, e nao repetidos
 * dentro de cada aba.
 *
 * `clientName`, `clientLogo` e `media` continuam existindo e continuam passando pela trava
 * de sigilo (AGENTS.md invariante 12): o tipo seguro nao os declara, o que transforma
 * vazamento de marca de cliente em erro de compilacao no dia em que um projeto real entrar.
 */

export type Disclosure = "public" | "anonymized" | "own_product";

/**
 * Os quatro tipos de projeto da Aydara. Ordem literal do Fernando em 05/08/2026, que reduz
 * os seis anteriores aos que a Aydara entrega sem terceirizar: Sites, Landing pages,
 * App mobile e Dashboards.
 *
 * Sistemas e Integracao com IA sairam do catalogo. Anunciar o que dependeria de
 * terceirizar e promessa, nao oferta.
 */
export type ProjectCategory = "sites" | "landing-pages" | "app-mobile" | "dashboards";

/** Alias historico: as frentes de servico e os tipos de projeto sao a mesma lista. */
export type ServiceFront = ProjectCategory;

export interface ProjectCategoryMeta {
  slug: ProjectCategory;
  label: string;
}

export interface ProjectMedia {
  src: string;
  alt: string;
  showsClientBrand: boolean;
}

/**
 * Um tipo de projeto, no conteudo de uma aba.
 *
 * Os quatro campos de conteudo respondem, nesta ordem, as quatro perguntas pedidas:
 *   whatItIs      -> o que e
 *   purpose       -> para que serve
 *   signals       -> quando ter
 *   applications  -> para que ter
 */
export interface ProjectType {
  slug: ProjectCategory;
  /** indice editorial, "001" a "004" */
  number: string;
  title: string;
  /** rotulo curto da aba, do menu e do rodape */
  shortTitle: string;
  disclosure: Disclosure;
  authorizationOnFile: boolean;
  clientName?: string;
  clientLogo?: string;
  media?: readonly ProjectMedia[];

  cover: string;
  /** o beneficio em uma linha, na lingua do cliente */
  summary: string;
  disciplines: readonly string[];

  /** o que e */
  whatItIs: readonly string[];
  /** para que serve, em uma frase */
  purpose: string;
  /** quando ter: os sinais de que a empresa precisa disso */
  signals: readonly string[];
  /** para que ter: as aplicacoes concretas */
  applications: readonly string[];
  /** o que nao entra, para o escopo nao ficar implicito */
  notIncluded: readonly string[];
}

/**
 * Projecao segura. Sem `clientName`, sem `clientLogo`, e com `media` ja filtrada.
 * E o unico tipo que os componentes de projeto aceitam.
 */
export interface SafeProjectType {
  slug: ProjectCategory;
  number: string;
  title: string;
  shortTitle: string;
  disclosure: Disclosure;
  media: readonly ProjectMedia[];
  cover: string;
  summary: string;
  disciplines: readonly string[];
  whatItIs: readonly string[];
  purpose: string;
  signals: readonly string[];
  applications: readonly string[];
  notIncluded: readonly string[];
  /** true quando a trava removeu algum campo de marca */
  redacted: boolean;
}

/**
 * Uma etapa do processo de desenvolvimento, no formato de roadmap.
 *
 * O processo e o mesmo nos quatro tipos, porque um mesmo cliente costuma precisar de mais
 * de um deles. Por isso vive fora de `ProjectType`, numa lista unica.
 */
export interface ProcessStep {
  /** "01" a "05" */
  number: string;
  /** nome da etapa, no imperativo */
  name: string;
  /** o que acontece nesta etapa */
  body: string;
  /** o que sai dela, em frases curtas */
  outputs: readonly string[];
}

/** Um entregavel do bloco "O que voce recebe", tambem padrao nos quatro tipos. */
export interface DeliverableItem {
  title: string;
  body: string;
}
