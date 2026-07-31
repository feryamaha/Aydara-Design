import type {
  Project,
  ProjectCategory,
  ProjectCategoryMeta,
  SectionHeading,
} from "@/types";

/**
 * Portfolio da Aydara, **agnostico e por tipo de entrega**.
 *
 * Decisao do Fernando em 30/07/2026: a Aydara ainda nao tem projeto de cliente que possa
 * ser divulgado, e publicar case de cliente anonimizado dava pouca informacao. No lugar,
 * cada "projeto" e um **case do tipo de produto**: abrir "Sites" mostra como a Aydara
 * constroi um site, com cenario, desafios, entregaveis e resultado.
 *
 * Estrutura destilada das duas referencias, lidas em 30/07/2026:
 *   - `insany.com.br/projetos/uol-edtech` da a espinha: introducao, ficha tecnica
 *     (ano, industria, servico, solucao), "O cenario", "Desafios" em lista, "Resultados";
 *   - `auclandesign.com/cases/Owna` da a profundidade: blocos por entregavel, cada um com
 *     etiqueta, disciplina, titulo e narrativa, mais a lista numerada de funcionalidades.
 * A media entre as duas, que o Fernando pediu, e a espinha da Insany com os blocos e a
 * numeracao da Auclan.
 *
 * As seis categorias sao exatamente os seis servicos que a Aydara presta. "Automacoes"
 * saiu: o que existe e **integracao com IA**, que nao e a mesma coisa.
 *
 * Nenhum nome de cliente, nenhum setor e nenhuma tecnologia aparecem aqui. Quem escolhe a
 * stack e o cliente.
 */

export const projectsHeading: SectionHeading = {
  eyebrow: "Projetos · 2024 a 2026",
  title: "Projetos",
  subtitle:
    "Cada card abre um case completo do tipo de produto: o cenário, os desafios, o que entra na entrega e o resultado. É assim que a Aydara constrói.",
};

export const projectDetailLabels = {
  intro: "Introdução",
  scenario: "O cenário",
  challenges: "Desafios",
  blocks: "Como fazemos",
  features: "O que entra na entrega",
  results: "Resultados",
  capabilities: "Competências aplicadas",
  more: "Mais projetos",
  back: "Voltar para projetos",
} as const;

export const projectCategories: readonly ProjectCategoryMeta[] = [
  { slug: "sites", label: "Sites" },
  { slug: "landing-pages", label: "Landing pages" },
  { slug: "sistemas", label: "Sistemas" },
  { slug: "dashboards", label: "Dashboards" },
  { slug: "app-mobile", label: "App mobile" },
  { slug: "ia", label: "Integração com IA" },
] as const;

export const projectCategoryLabel: Readonly<Record<ProjectCategory, string>> = {
  sites: "Sites",
  "landing-pages": "Landing pages",
  sistemas: "Sistemas",
  dashboards: "Dashboards",
  "app-mobile": "App mobile",
  ia: "Integração com IA",
};

export const projectFilterAllLabel = "Todos";

/** capa por categoria, em `public/assets/img/projects/` (ver CREDITOS.md) */
export const projectCoverImage: Readonly<Record<ProjectCategory, string>> = {
  sites: "/assets/img/projects/sites.jpg",
  "landing-pages": "/assets/img/projects/landing-pages.jpg",
  sistemas: "/assets/img/projects/sistemas.jpg",
  dashboards: "/assets/img/projects/dashboards.jpg",
  "app-mobile": "/assets/img/projects/app-mobile.jpg",
  ia: "/assets/img/projects/ia.jpg",
};

export const projects: readonly Project[] = [
  {
    slug: "sites",
    title: "Sites que explicam o negócio em cinco segundos",
    disclosure: "own_product",
    authorizationOnFile: false,
    category: "sites",
    year: 2026,
    front: "sites",
    deliveryType: "Site institucional",
    cover: projectCoverImage.sites,
    intro:
      "Um site institucional não é um folheto na internet. É o lugar onde a pessoa decide, em poucos segundos, se a sua empresa resolve o problema dela. Construímos partindo dessa decisão e voltando até a primeira tela.",
    facts: [
      { label: "Tipo", value: "Site institucional" },
      { label: "Frente", value: "Sites" },
      { label: "Entrega", value: "Design e engenharia" },
      { label: "Prazo típico", value: "4 a 8 semanas" },
    ],
    scenarioTitle: "O site existe, mas não diz o que a empresa faz",
    scenarioBody:
      "O caso mais comum não é a ausência de site: é o site que fala de tudo e não convence de nada. A empresa cresceu, passou a atender públicos diferentes, e a página continuou contando a história antiga. Quem chega não se reconhece, não entende a oferta e vai embora antes do primeiro scroll terminar.",
    challengesTitle: "O que precisa ser resolvido",
    challenges: [
      "Dizer, na primeira tela, o que a empresa faz e para quem",
      "Organizar a informação por público, sem repetir a mesma página quatro vezes",
      "Sustentar a promessa com prova, e não com adjetivo",
      "Carregar rápido no celular, que é de onde vem a maior parte do tráfego",
      "Dar autonomia para o time interno atualizar conteúdo sem chamar o fornecedor",
      "Ser encontrado nas buscas por quem procura a solução, não pelo nome da empresa",
    ],
    blocks: [
      {
        id: "descoberta",
        eyebrow: "Descoberta",
        discipline: "Estratégia de conteúdo",
        title: "Primeiro entender a decisão, depois desenhar a tela",
        body: "Começamos mapeando quem chega, o que essa pessoa já sabe e o que ela precisa saber para avançar. Desse mapa sai a arquitetura de informação: quantas páginas existem, o que cada uma resolve e em que ordem. Nenhuma tela é desenhada antes disso.",
      },
      {
        id: "estrutura",
        eyebrow: "Estrutura",
        discipline: "Arquitetura de informação",
        title: "Uma jornada por público, um núcleo só de produto",
        body: "Quando a empresa atende perfis diferentes, cada um ganha a sua entrada, mas todos leem o mesmo núcleo de produto na linguagem que reconhecem. Isso evita o texto genérico que tenta servir a todos e não serve a ninguém.",
      },
      {
        id: "interface",
        eyebrow: "Interface",
        discipline: "Design de interface",
        title: "Hierarquia tipográfica faz o trabalho do ornamento",
        body: "O que guia a leitura é o contraste de tamanho, peso e espaço, não o enfeite. Construímos um Design System pequeno e consistente, para que a próxima página nasça no mesmo padrão sem depender de quem a desenha.",
      },
      {
        id: "engenharia",
        eyebrow: "Engenharia",
        discipline: "Desenvolvimento",
        title: "Performance é decisão de projeto, não ajuste no fim",
        body: "Decidimos campo a campo o que pode ser preparado antes e o que precisa ser buscado na hora. Peso de página e velocidade são medidos a cada entrega, não estimados na véspera do lançamento.",
      },
    ],
    features: [
      {
        number: "1",
        title: "Arquitetura de informação",
        body: "Mapa de páginas e jornadas, aprovado antes de qualquer tela.",
      },
      {
        number: "2",
        title: "Design System",
        body: "Componentes e tokens que mantêm o padrão nas páginas futuras.",
      },
      {
        number: "3",
        title: "Formulário que avisa",
        body: "Validação de verdade e e-mail para a sua equipe a cada envio.",
      },
      {
        number: "4",
        title: "Encontrabilidade",
        body: "Metadados, mapa do site e dados estruturados desde a primeira versão.",
      },
      {
        number: "5",
        title: "Medição na entrega",
        body: "Velocidade e acessibilidade verificadas, com número, antes de publicar.",
      },
    ],
    resultsTitle: "Um site que sustenta a decisão de compra",
    resultsBody:
      "No fim, a empresa tem uma página que explica o próprio negócio sem intermediário, uma base para publicar novas frentes sem recomeçar, e números de velocidade e acessibilidade verificados. O código e o repositório são seus desde o primeiro commit.",
    challenge:
      "Dizer o que a empresa faz, para quem, e sustentar isso com prova, antes que a pessoa desista.",
    solution:
      "Arquitetura de informação por público, hierarquia tipográfica no lugar de ornamento e performance decidida no projeto.",
    delivery: [
      "Arquitetura de informação aprovada antes das telas",
      "Design System com componentes e tokens",
      "Formulário com validação e e-mail automático",
      "SEO técnico desde a primeira versão",
      "Velocidade e acessibilidade medidas na entrega",
    ],
    capabilities: [
      "Arquitetura de informação",
      "Design de interface",
      "Design System",
      "Performance",
      "Acessibilidade",
    ],
  },
  {
    slug: "landing-pages",
    title: "Landing pages construídas em cima de uma decisão só",
    disclosure: "own_product",
    authorizationOnFile: false,
    category: "landing-pages",
    year: 2026,
    front: "landing-pages",
    deliveryType: "Landing page de conversão",
    cover: projectCoverImage["landing-pages"],
    intro:
      "Uma landing page tem um trabalho e um só: transformar interesse em ação antes que ele esfrie. Tudo que não serve a essa decisão sai da página, inclusive o que é bonito.",
    facts: [
      { label: "Tipo", value: "Landing page" },
      { label: "Frente", value: "Landing pages" },
      { label: "Entrega", value: "Design e engenharia" },
      { label: "Prazo típico", value: "2 a 4 semanas" },
    ],
    scenarioTitle: "O investimento em tráfego morre no carregamento",
    scenarioBody:
      "A campanha funciona, o clique acontece, e a página demora. Ou abre rápido e pede informação demais. Ou converte e ninguém sabe, porque nada é rastreado. O dinheiro entra no anúncio e vaza na página, e o relatório do mês não explica onde.",
    challengesTitle: "O que precisa ser resolvido",
    challenges: [
      "Abrir instantaneamente, inclusive em rede móvel ruim",
      "Sustentar uma única ação, sem menu que convide a sair",
      "Pedir só a informação que a equipe comercial realmente usa",
      "Rastrear cada conversão, para a campanha ser avaliada com dado",
      "Falar com a persona da campanha, não com o público em geral",
      "Permitir variações de teste sem refazer a página inteira",
    ],
    blocks: [
      {
        id: "foco",
        eyebrow: "Foco",
        discipline: "Design de conversão",
        title: "Uma página, uma ação, nenhuma saída lateral",
        body: "A landing page não repete a navegação do site. Cada bloco existe para levar à mesma ação, e o que não contribui é removido. A objeção mais comum do público é respondida antes de o formulário aparecer.",
      },
      {
        id: "velocidade",
        eyebrow: "Velocidade",
        discipline: "Performance",
        title: "O que pode chegar pronto, chega pronto",
        body: "Conteúdo estável é preparado antes; só o que muda é buscado na hora. Imagem entra dimensionada e no formato certo. O peso da página é acompanhado a cada entrega, porque em campanha um segundo a mais é orçamento perdido.",
      },
      {
        id: "medicao",
        eyebrow: "Medição",
        discipline: "Rastreamento",
        title: "Conversão que não é medida não existe",
        body: "Mapeamos os eventos que importam antes de publicar: visualização, início de preenchimento, envio e erro. A equipe passa a saber onde a pessoa desiste, e não apenas quantas chegaram.",
      },
    ],
    features: [
      {
        number: "1",
        title: "Bloco de objeção",
        body: "A dúvida que trava a decisão respondida antes do formulário.",
      },
      {
        number: "2",
        title: "Formulário enxuto",
        body: "Só os campos que o time comercial usa de fato, com validação.",
      },
      {
        number: "3",
        title: "Eventos rastreados",
        body: "Visualização, início, envio e erro, mapeados antes de publicar.",
      },
      {
        number: "4",
        title: "Variações de teste",
        body: "Estrutura preparada para trocar título e oferta sem refazer a página.",
      },
    ],
    resultsTitle: "Campanha avaliada por dado, não por impressão",
    resultsBody:
      "A página abre rápido, pede o mínimo e informa cada etapa do funil. A equipe passa a discutir a campanha com número na mão: onde a pessoa entra, onde ela para e o que mudou depois do ajuste.",
    challenge:
      "Converter o interesse pago em contato qualificado antes de ele esfriar, e saber exatamente onde ele se perde.",
    solution:
      "Página de ação única, preparada para carregar instantaneamente e instrumentada para medir cada etapa.",
    delivery: [
      "Página de ação única, sem saída lateral",
      "Formulário enxuto com validação",
      "Eventos de conversão mapeados",
      "Estrutura pronta para variação de teste",
      "Peso da página controlado a cada entrega",
    ],
    capabilities: [
      "Design de conversão",
      "Performance",
      "Rastreamento",
      "Redação de estrutura",
    ],
  },
  {
    slug: "sistemas",
    title: "Sistemas que o time consegue evoluir depois",
    disclosure: "own_product",
    authorizationOnFile: false,
    category: "sistemas",
    year: 2026,
    front: "sistemas",
    deliveryType: "Sistema sob medida",
    cover: projectCoverImage.sistemas,
    intro:
      "Sistema não se julga no dia da entrega. Se julga seis meses depois, quando alguém precisa mudar uma regra e descobre se consegue. Construímos pensando nessa segunda pessoa.",
    facts: [
      { label: "Tipo", value: "Sistema sob medida" },
      { label: "Frente", value: "Sistemas" },
      { label: "Entrega", value: "Design, engenharia e documentação" },
      { label: "Prazo típico", value: "3 a 9 meses" },
    ],
    scenarioTitle: "A operação inteira mora numa planilha compartilhada",
    scenarioBody:
      "O processo funciona porque três pessoas sabem de cor como ele funciona. O controle de acesso é uma combinação verbal. Quando alguém sai, o conhecimento sai junto. E quando o volume cresce, a planilha começa a travar, duplicar e discordar de si mesma.",
    challengesTitle: "O que precisa ser resolvido",
    challenges: [
      "Transformar processo informal em regra explícita, sem engessar a operação",
      "Dar a cada perfil só o que lhe compete, verificado no servidor",
      "Manter o dado íntegro quando duas pessoas mexem ao mesmo tempo",
      "Migrar o que já existe sem parar o trabalho de ninguém",
      "Deixar o sistema legível para quem entrar no time depois",
      "Registrar quem fez o quê, para auditar quando precisar",
    ],
    blocks: [
      {
        id: "mapeamento",
        eyebrow: "Mapeamento",
        discipline: "Análise de processo",
        title: "Desenhar o processo real, não o processo do manual",
        body: "Antes de qualquer tela, acompanhamos como o trabalho acontece hoje, inclusive os contornos que ninguém documentou. É ali que estão as regras de verdade, e ignorá-las é o jeito mais rápido de entregar um sistema que ninguém usa.",
      },
      {
        id: "camadas",
        eyebrow: "Arquitetura",
        discipline: "Engenharia",
        title: "Contratos explícitos entre as camadas",
        body: "Interface, orquestração, regra de negócio e dado ficam separados, com contrato declarado entre eles. Mudar uma regra deixa de ser uma escavação: o lugar onde ela vive é óbvio, e o que depende dela é rastreável.",
      },
      {
        id: "acesso",
        eyebrow: "Acesso",
        discipline: "Segurança de aplicação",
        title: "Esconder o botão não é controle de acesso",
        body: "A permissão é verificada onde o usuário não alcança. Cada perfil tem a sua matriz, e ela é testada como qualquer outra regra, porque um erro aqui não é bug de interface: é vazamento.",
      },
      {
        id: "entrega",
        eyebrow: "Entrega",
        discipline: "Documentação",
        title: "O sistema vem com o manual de como operá-lo",
        body: "Diagrama de como as partes conversam, modelo de dado e runbook das rotinas críticas. Continuar com a Aydara depois da entrega precisa ser escolha do cliente, nunca dependência.",
      },
    ],
    features: [
      {
        number: "1",
        title: "Matriz de permissão",
        body: "Cada perfil com o seu escopo, verificado no servidor e coberto por teste.",
      },
      {
        number: "2",
        title: "Trilha de auditoria",
        body: "Registro de quem alterou o quê e quando, consultável depois.",
      },
      {
        number: "3",
        title: "Validação nas fronteiras",
        body: "Todo dado que entra é conferido antes de tocar a regra de negócio.",
      },
      {
        number: "4",
        title: "Plano de migração",
        body: "O que já existe entra por etapas, sem parar a operação.",
      },
      {
        number: "5",
        title: "Runbook de operação",
        body: "As rotinas críticas escritas, para o time rodar sem depender de nós.",
      },
    ],
    resultsTitle: "Processo que sobrevive à saída de quem o criou",
    resultsBody:
      "O conhecimento sai da cabeça de três pessoas e passa a viver no sistema, com regra explícita, acesso controlado e histórico consultável. O time interno consegue evoluir o produto, porque a estrutura foi escrita para ser lida.",
    challenge:
      "Tirar a operação da planilha sem engessar o processo, e deixar o sistema legível para quem entrar depois.",
    solution:
      "Processo real mapeado antes das telas, camadas com contrato explícito e permissão verificada no servidor.",
    delivery: [
      "Matriz de permissão por perfil, verificada no servidor",
      "Trilha de auditoria consultável",
      "Validação de todo dado que entra",
      "Migração por etapas, sem parar a operação",
      "Runbook das rotinas críticas",
    ],
    capabilities: [
      "Análise de processo",
      "Arquitetura em camadas",
      "Controle de acesso",
      "Testes automatizados",
      "Documentação técnica",
    ],
  },
  {
    slug: "dashboards",
    title: "Dashboards que respondem a pergunta, não que mostram tudo",
    disclosure: "own_product",
    authorizationOnFile: false,
    category: "dashboards",
    year: 2026,
    front: "dashboards",
    deliveryType: "Painel operacional",
    cover: projectCoverImage.dashboards,
    intro:
      "Painel bom não é o que exibe mais número. É o que faz a pessoa saber o que fazer em seguida. Partimos sempre da decisão que o painel precisa apoiar.",
    facts: [
      { label: "Tipo", value: "Painel operacional" },
      { label: "Frente", value: "Dashboards" },
      { label: "Entrega", value: "Design de dado e engenharia" },
      { label: "Prazo típico", value: "6 a 12 semanas" },
    ],
    scenarioTitle: "Muito número na tela e nenhuma decisão tomada",
    scenarioBody:
      "O painel existe, tem dezenas de indicadores, e mesmo assim a reunião continua discutindo qual número está certo. Ninguém sabe de onde vem cada métrica, com que frequência atualiza, nem o que fazer quando ela piora. O painel virou decoração cara.",
    challengesTitle: "O que precisa ser resolvido",
    challenges: [
      "Definir quais decisões o painel apoia, antes de escolher os gráficos",
      "Declarar a origem e a frequência de cada indicador",
      "Mostrar variação com contexto, não número solto",
      "Diferenciar o que exige ação do que é apenas acompanhamento",
      "Carregar rápido mesmo quando a base cresce",
      "Funcionar na tela onde a decisão acontece, inclusive no celular",
    ],
    blocks: [
      {
        id: "pergunta",
        eyebrow: "Pergunta",
        discipline: "Design de dado",
        title: "Cada bloco existe para responder uma pergunta escrita",
        body: "Listamos as perguntas que o time precisa responder toda semana e só então escolhemos a visualização. Indicador que não responde a nenhuma pergunta da lista não entra, por mais fácil que seja de calcular.",
      },
      {
        id: "confianca",
        eyebrow: "Confiança",
        discipline: "Integridade de dado",
        title: "Todo número diz de onde veio e quando foi atualizado",
        body: "Origem e horário ficam visíveis junto do indicador. Quando a base não sustenta o cálculo, o painel diz isso em vez de exibir um número redondo que ninguém consegue defender na reunião.",
      },
      {
        id: "hierarquia",
        eyebrow: "Hierarquia",
        discipline: "Design de interface",
        title: "O que exige ação vem antes do que é acompanhamento",
        body: "A tela é organizada por urgência, não por assunto. O que está fora do esperado ganha destaque e caminho de ação; o que está estável ocupa o espaço proporcional à sua importância, que costuma ser pequeno.",
      },
    ],
    features: [
      {
        number: "1",
        title: "Perguntas antes de gráficos",
        body: "Lista escrita das decisões que o painel apoia, aprovada na partida.",
      },
      {
        number: "2",
        title: "Procedência visível",
        body: "Origem e horário de atualização ao lado de cada indicador.",
      },
      {
        number: "3",
        title: "Variação com contexto",
        body: "Comparação com o período anterior e com o esperado, não número solto.",
      },
      {
        number: "4",
        title: "Alerta com caminho",
        body: "O que sai do esperado aparece com a ação sugerida ao lado.",
      },
    ],
    resultsTitle: "A reunião passa a discutir decisão, não planilha",
    resultsBody:
      "Com origem declarada e hierarquia por urgência, o time para de auditar o painel e começa a usá-lo. O tempo que ia para conferir número passa a ir para decidir o que fazer com ele.",
    challenge:
      "Fazer o painel apoiar decisão em vez de exibir número, e sustentar a confiança em cada indicador.",
    solution:
      "Perguntas escritas antes dos gráficos, procedência visível em cada número e hierarquia por urgência.",
    delivery: [
      "Lista de decisões que o painel apoia",
      "Origem e horário ao lado de cada indicador",
      "Comparação com período anterior e esperado",
      "Alertas com caminho de ação",
      "Desempenho mantido com a base crescendo",
    ],
    capabilities: [
      "Design de dado",
      "Integridade de dado",
      "Design de interface",
      "Performance",
    ],
  },
  {
    slug: "app-mobile",
    title: "Apps que funcionam na mão, na rua e na rede ruim",
    disclosure: "own_product",
    authorizationOnFile: false,
    category: "app-mobile",
    year: 2026,
    front: "app-mobile",
    deliveryType: "Aplicativo mobile",
    cover: projectCoverImage["app-mobile"],
    intro:
      "No celular a pessoa está em pé, com uma mão, com pressa e às vezes sem sinal. Projetar para essa condição, e não para a mesa do escritório, é o que separa o app usado do app instalado e esquecido.",
    facts: [
      { label: "Tipo", value: "Aplicativo mobile" },
      { label: "Frente", value: "App mobile" },
      { label: "Entrega", value: "Design e engenharia" },
      { label: "Prazo típico", value: "3 a 8 meses" },
    ],
    scenarioTitle: "O app é o site espremido numa tela menor",
    scenarioBody:
      "A empresa levou para o celular a mesma jornada do desktop, com os mesmos formulários longos e a mesma dependência de conexão estável. No campo, onde o app deveria ajudar, ele trava, perde o preenchimento e obriga a pessoa a refazer tudo.",
    challengesTitle: "O que precisa ser resolvido",
    challenges: [
      "Caber no alcance do polegar, com a ação principal ao alcance",
      "Continuar útil quando a conexão cai no meio da tarefa",
      "Reduzir digitação, que é o maior atrito no celular",
      "Respeitar o consumo de bateria e de dado do usuário",
      "Manter uma base só de regra entre o app e o restante do produto",
      "Publicar atualização sem quebrar quem está na versão anterior",
    ],
    blocks: [
      {
        id: "contexto",
        eyebrow: "Contexto",
        discipline: "Pesquisa de uso",
        title: "Projetar para a mão, não para a tela",
        body: "Observamos onde e como o app será usado: em pé, em movimento, com luva, no sol. Isso define tamanho de alvo, contraste e quantidade de passos, muito antes de qualquer decisão estética.",
      },
      {
        id: "offline",
        eyebrow: "Resiliência",
        discipline: "Engenharia mobile",
        title: "A tarefa não pode morrer junto com o sinal",
        body: "O que a pessoa preencheu fica guardado no aparelho e sincroniza quando a rede volta. O app avisa o que está pendente em vez de fingir que deu certo, e nenhuma informação se perde por causa de um elevador.",
      },
      {
        id: "atrito",
        eyebrow: "Atrito",
        discipline: "Design de interação",
        title: "Cada campo digitado é um motivo para desistir",
        body: "Trocamos digitação por escolha, câmera, leitura de código e valor já conhecido sempre que possível. O formulário longo do desktop vira uma sequência curta, que cabe entre duas interrupções.",
      },
    ],
    features: [
      {
        number: "1",
        title: "Alcance do polegar",
        body: "Ação principal na zona confortável, com alvo de toque generoso.",
      },
      {
        number: "2",
        title: "Trabalho offline",
        body: "Preenchimento guardado no aparelho e sincronizado quando a rede volta.",
      },
      {
        number: "3",
        title: "Menos digitação",
        body: "Câmera, leitura de código e escolha no lugar do teclado.",
      },
      {
        number: "4",
        title: "Regra compartilhada",
        body: "Uma base só de regra entre o app e o restante do produto.",
      },
    ],
    resultsTitle: "Um app que a equipe de campo escolhe abrir",
    resultsBody:
      "A tarefa termina mesmo quando o sinal falha, a digitação cai e a jornada cabe no tempo real de uso. O app deixa de ser obrigação de processo e passa a ser a forma mais rápida de fazer o trabalho.",
    challenge:
      "Fazer a tarefa sobreviver à rua: uma mão, pressa, interrupção e conexão instável.",
    solution:
      "Jornada desenhada para o contexto de uso, trabalho offline com sincronização e digitação reduzida ao mínimo.",
    delivery: [
      "Ação principal no alcance do polegar",
      "Preenchimento preservado sem conexão",
      "Entrada por câmera e leitura de código",
      "Base única de regra com o restante do produto",
      "Atualização sem quebrar a versão anterior",
    ],
    capabilities: [
      "Pesquisa de uso",
      "Design de interação",
      "Engenharia mobile",
      "Sincronização de dado",
    ],
  },
  {
    slug: "ia",
    title: "Integração com IA sobre a sua informação, com fonte à vista",
    disclosure: "own_product",
    authorizationOnFile: false,
    category: "ia",
    year: 2026,
    front: "ia",
    deliveryType: "Integração com IA",
    cover: projectCoverImage.ia,
    intro:
      "IA útil não é a que responde bonito: é a que responde sobre a sua informação, mostra de onde tirou e para antes do passo sem volta. Integramos com esse contrato, não com promessa de mágica.",
    facts: [
      { label: "Tipo", value: "Integração com IA" },
      { label: "Frente", value: "Integração com IA" },
      { label: "Entrega", value: "Engenharia e governança" },
      { label: "Prazo típico", value: "6 a 16 semanas" },
    ],
    scenarioTitle: "A ferramenta genérica não conhecia o negócio",
    scenarioBody:
      "A empresa testou uma ferramenta de prateleira, o time achou impressionante na primeira semana e abandonou na terceira. O motivo é quase sempre o mesmo: ela não conhecia a informação da casa, respondia com segurança coisas erradas e ninguém conseguia conferir de onde a resposta tinha vindo.",
    challengesTitle: "O que precisa ser resolvido",
    challenges: [
      "Responder sobre a informação da empresa, não sobre a internet",
      "Mostrar a fonte de cada resposta, para dar para conferir",
      "Admitir quando não sabe, em vez de inventar com convicção",
      "Exigir aprovação humana antes de qualquer ação irreversível",
      "Registrar cada decisão automática, para auditar depois",
      "Manter custo por uso previsível e visível",
    ],
    blocks: [
      {
        id: "fonte",
        eyebrow: "Fonte",
        discipline: "Engenharia de dado",
        title: "A resposta nasce da sua informação, não do palpite do modelo",
        body: "Organizamos a base que a IA pode consultar e amarramos cada resposta ao trecho que a originou. Quem lê consegue abrir a fonte e conferir, o que transforma a resposta de opinião em referência.",
      },
      {
        id: "limite",
        eyebrow: "Limite",
        discipline: "Governança",
        title: "Regra resolve primeiro, IA entra onde regra não alcança",
        body: "Boa parte do que parece pedir IA é regra clara e determinística, mais barata e mais confiável. Automatizamos essa parte primeiro e reservamos o modelo para o que exige interpretação de linguagem.",
      },
      {
        id: "freio",
        eyebrow: "Freio",
        discipline: "Segurança de aplicação",
        title: "Nenhum passo sem volta acontece sem uma pessoa aprovar",
        body: "Enviar, apagar, cobrar e publicar passam por confirmação humana. O sistema prepara a ação e apresenta o que vai fazer; quem decide é alguém do time, e a decisão fica registrada.",
      },
      {
        id: "custo",
        eyebrow: "Custo",
        discipline: "Operação",
        title: "Uso, custo e qualidade em painel, desde o primeiro dia",
        body: "Quanto foi consultado, quanto custou e com que taxa de acerto ficam visíveis. Sem isso, a conta chega no fim do mês sem explicação e o projeto perde patrocínio interno.",
      },
    ],
    features: [
      {
        number: "1",
        title: "Resposta com fonte",
        body: "Cada resposta amarrada ao trecho da sua base que a originou.",
      },
      {
        number: "2",
        title: "Confiança declarada",
        body: "Quando a base não sustenta, o sistema diz que não sabe.",
      },
      {
        number: "3",
        title: "Aprovação humana",
        body: "Ação irreversível só acontece depois de alguém do time confirmar.",
      },
      {
        number: "4",
        title: "Registro auditável",
        body: "Cada decisão automática guardada, com entrada, saída e horário.",
      },
      {
        number: "5",
        title: "Painel de custo",
        body: "Uso, gasto e qualidade acompanhados desde o primeiro dia.",
      },
    ],
    resultsTitle: "IA que o time confia porque consegue conferir",
    resultsBody:
      "Com fonte à vista, limite declarado e freio humano, a ferramenta deixa de ser demonstração e vira parte do processo. O uso continua depois da terceira semana, que é o único teste que importa.",
    challenge:
      "Fazer a IA responder sobre a informação da casa, de forma conferível, sem agir sozinha no que não tem volta.",
    solution:
      "Base própria como fonte, regra determinística antes do modelo, aprovação humana no irreversível e custo em painel.",
    delivery: [
      "Resposta amarrada à fonte na sua base",
      "Recusa explícita quando a base não sustenta",
      "Aprovação humana antes de ação irreversível",
      "Registro auditável de cada decisão automática",
      "Painel de uso, custo e qualidade",
    ],
    capabilities: [
      "Engenharia de dado",
      "Governança de IA",
      "Segurança de aplicação",
      "Observabilidade",
    ],
  },
] as const;

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** os outros cases, para o bloco "Mais projetos" do rodape do case */
export function getOtherProjects(slug: string, limit = 2): readonly Project[] {
  return projects.filter((project) => project.slug !== slug).slice(0, limit);
}
