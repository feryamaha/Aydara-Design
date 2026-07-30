# Prompt para o Claude Code — cole isto no repo "Aydara - Design & Tecnologia"

Refatore este projeto Next.js aplicando a nova direção de UI/UX abaixo. O projeto já existe —
não recrie do zero. Modifique os componentes, o Tailwind config e os dados existentes,
mantendo rotas, conteúdo de `Feature-Documentation/CONTEUDO-SITE.md` e a arquitetura atual
de `src/`.

## Regras não-negociáveis desta refatoração

1. **100% Tailwind.** Nenhum `style={{...}}` inline novo. Toda cor, espaçamento, tipografia
   e animação usa classes utilitárias do `tailwind.config.ts` (estenda o config quando faltar
   um token, não escreva CSS solto).
2. **Componentes React reutilizáveis.** Não duplique JSX entre páginas. Toda peça que se repete
   (linha de serviço numerada, card, accordion, CTA final, badge "Exclusivo Aydara") vira um
   componente em `src/components/ui/` ou `src/components/PageHome/`, com props tipadas.
3. **Não recrie o repositório.** Edite os arquivos existentes (`Hero.tsx`, `Header.tsx`,
   `Footer.tsx`, seções de `src/components/PageHome/`, etc.). Rotas e estrutura de pastas
   continuam as mesmas.

## 1. Nova paleta — tirar o ruivo, entram duas cores novas

O token `primary` no `tailwind.config.ts` está literalmente comentado como
`// acento ruivo da marca` (`#C25A2C`) — é esse acento que sai. Os neutros (`neutral.*`,
`base`, `surface`, `line`, `ink`, `ink2`) ficam como estão, não são o problema.

Substitua o scale `primary` por um azul-cobalto (fica sendo o acento principal — links, CTAs,
números, ícones de destaque):

```ts
primary: {
  25:  "#F2F5FE", 50:  "#E4EBFD", 100: "#C2D2FA",
  200: "#95AFF6", 300: "#6488F0", 400: "#3D66EB",
  500: "#2547E0", 600: "#1D39C4", 700: "#182E9C",
  800: "#132377", 900: "#0E1854", 950: "#080D30",
},
```

Mantenha `accent2` (verde-azulado, `#1F5F5B`) como está — vira o acento secundário, usado em
badges e tags (ex.: "Exclusivo Aydara"). Atualize o alias `accent: "#C25A2C"` para
`accent: "#2547E0"`. Adicione um alias novo `black: "#121110"` para fundos escuros (hero,
footer, blocos de CTA) — mais quente que o `#000000` puro usado hoje, sem trocar o resto dos
neutros.

Regra de uso: no máximo dois fundos por página (`base` claro e `black` escuro). Nunca os dois
sem uma seção `surface` de respiro entre eles.

## 2. Nova marca — logo e favicon

Os arquivos `aydara-logo-black.png`, `aydara-logo-white.png`, `aydara-favicon-black.png` e
`aydara-favicon-white.png` (pasta `assets/` deste protótipo) substituem
`public/assets/img/brand-logo-*.png` e o favicon atual. O símbolo é um losango geométrico
abstrato com um recorte circular no topo — sem relação com nenhuma marca de terceiros.

- Copie os 4 PNGs para `public/assets/img/` no repo real.
- `Header.tsx`: troque a logo atual pela nova (`aydara-logo-black.png`), altura ~30px. **Remova**
  o texto "Design & Tecnologia" ao lado da logo — o novo arquivo já traz o wordmark completo
  embutido na imagem.
- `Footer.tsx`: troque pela versão branca (`aydara-logo-white.png`).
- Favicon: gere `app/icon.png` (Next.js App Router aceita PNG direto) a partir de
  `aydara-favicon-black.png`; adicione uma segunda entrada `app/icon-dark.png` com
  `aydara-favicon-white.png` se quiser suportar dark mode do SO via metadata `icons`.

## 3. Motion system — o que falta hoje

O `globals.css` já tem `.reveal` e classes de hero. Estenda com Framer Motion (já é
dependência do projeto), não com CSS solto:

- **Scroll reveal com stagger real**: cada card/linha dentro de uma seção com seu próprio
  delay, disparado por `whileInView` + `variants` com `staggerChildren`, roda por um hook
  `useSectionReveal()` reaproveitável entre todas as seções da Home.
- **Cursor de destaque**: dot de 10px (`primary-500`) que segue o mouse e cresce para ~34px
  com fundo `primary-500/20` sobre `a`/`button`. Componente global client-only montado em
  `layout.tsx`.
- **Botões magnéticos**: CTAs primários seguem o cursor num raio curto (`translate`
  proporcional à distância do centro, ~0.25–0.35x, reset no `mouseleave`). Hook
  `useMagnetic()` aplicado em `Button.tsx` quando `variant="primary"`.
- **Header que "respira"**: reduz de 84px para 64px e aumenta opacidade do blur/borda após
  24px de scroll — `useState` + listener de `scroll` em `Header.tsx`.
- **FAQ com grid animado**: accordion via `grid-template-rows: 0fr` → `1fr` com transição,
  mais leve que medir `scrollHeight`.
- Respeitar `prefers-reduced-motion` em todos os hooks novos (Framer Motion:
  `useReducedMotion()`).

## 4. Tratamento visual por seção (Home)

Mesma ordem de `page.tsx` (Hero → Services → WhyAydara → Problem → Engagement →
TechnicalMethod → Faq → FinalCta):

- **Hero**: vídeo de fundo mantido (`movie-2.mp4`), overlay diagonal sutil atrás do gradiente
  escuro existente. Título mais curto e direto.
- **Services**: lista editorial full-width numerada `(001)…(004)`, não cards em grid — seta
  que anima ao hover da linha inteira.
- **WhyAydara**: 3 cards com tag `Na prática · Tempo/Risco/Entrega`, lift de 6px + borda
  `primary-500` no hover.
- **Problem**: fundo `black` novo, diferenciais com ícone de check em `primary-500`.
- **Engagement**: 3 modelos lado a lado, badge "Exclusivo Aydara" em `accent2` no card de
  Extensão de time.
- **TechnicalMethod**: grid de 3 colunas com divisores `line`, número mono em `primary-500`.
- **FinalCta**: bloco `black`, CTA branco sobre escuro (contraste invertido do resto do site).

## 5. Copy

Reescreva os textos de `CONTEUDO-SITE.md` e dos arquivos de `src/data/` com tom mais direto e
frases mais curtas — mantendo os fatos e a estrutura de seções atuais. Depois de decidir a
versão final, os dois (doc e dados) devem ficar sincronizados como fonte de verdade.

## 6. Referência viva

Um protótipo navegável com todas as páginas (`Home`, `Solucoes`, `Projetos`, `Sobre`,
`Contato`, `Legal`) já demonstra motion system, hierarquia e tom de copy finais — use como
referência de comportamento e ritmo, não copie inline styles: tudo ali entra como classe
Tailwind e componente React no código real.
