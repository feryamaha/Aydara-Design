---
trigger: always_on
---
# Aydara: Regras de Seguranca (destiladas do Semgrep)

> Regras canonicas para varredura estatica de seguranca do **Aydara**.
> O agente aplica estas regras lendo o codigo com busca e `read_file`, sem ferramenta externa.
> Stack: Next.js App Router + React 19 + TypeScript + Tailwind + Bun + Biome + next-intl.

## Como o agente aplica

1. Para cada regra, buscar o padrao em `src/` e configs na raiz
   (`next.config.ts`, `biome.json`, etc.).
2. Para cada match, ler o arquivo e o contexto ao redor para confirmar (evitar falso positivo).
3. Verificar se existe mitigacao na mesma funcao/arquivo.
4. Classificar: ERROR (bloqueante), WARNING (avaliar), INFO (informativo).
5. Silenciamento: comentario `// nosemgrep: <rule-id>` na linha suprime o finding.

## Superficie mapeada do projeto (Aydara)

### Fase UI (atual)

- **Paginas:** `src/app/[locale]/` (dashboard, jobs, matches, cv, settings).
- **Componentes:** `src/components/ui`, `layout`, `branding`, `jobs`, `matches`, `cv`.
- **i18n:** `src/messages/en.json`, `src/messages/pt-BR.json`, `src/lib/i18n.ts`.
- **Mock data:** `src/lib/mock-data.ts` (sem secrets reais).
- **Upload CV (UI only):** drag-and-drop visual; sem processamento real de arquivo.
- **Config:** `next.config.ts` (headers quando presentes).
- **Assets:** `public/` (logo, favicon; sem segredos).

### Fases futuras (quando existirem, incluir na varredura)

- **API:** `src/app/api/jobs`, `src/app/api/matches`, `src/app/api/cv`, `src/app/api/schedules`.
- **Motor:** scrape de boards, matching deterministico, scheduler, integracao IA opcional.
- **Dados:** CV em disco/DB, keywords, blacklist, preferencias de notificacao.

### Fora de escopo da fase UI

- Nao ha auth multi-usuario, admin, CPF/OTP, nem backend PHP. Nao aplicar expectativas
  de rotas `path_*` ou `requireUser` ate a SPEC correspondente existir.

---

## R1: XSS via dangerouslySetInnerHTML

- **Severidade:** ERROR
- **CWE:** CWE-79
- **Padrao:** `dangerouslySetInnerHTML={{ __html: $VAL }}` em arquivos `.tsx`/`.jsx`
- **Mitigacao aceita:** `DOMPurify.sanitize(...)` envolvendo `$VAL`
- **Falso positivo conhecido:** nenhum

## R2: XSS via stripHtml com regex

- **Severidade:** WARNING
- **CWE:** CWE-79
- **Padrao:** `.replace(/<[^>]*>/g, '')` (regex para remover tags HTML)
- **Risco:** regex nao parseia HTML; bypass com `<img onerror=...>`
- **Mitigacao aceita:** usar `DOMPurify` ou parser DOM

## R3: Secret hardcoded no codigo

- **Severidade:** ERROR
- **CWE:** CWE-798
- **Padrao:** `const|let|var $NAME = "..."` onde `$NAME` contem password, passwd, secret, api_key, apikey, token, private_key (case-insensitive) e a string tem 4+ caracteres
- **Excecao:** `process.env.$NAME` nao conta como hardcoded
- **Excecao fase UI:** strings de mock em `lib/mock-data.ts` (titulos de vaga, empresas) nao sao secrets

## R4: Secret de env exposto em componente client

- **Severidade:** ERROR
- **CWE:** CWE-200
- **Padrao:** `process.env.$KEY` em arquivo `.tsx` onde `$KEY` contem SECRET, PASSWORD, API_KEY, TOKEN, PRIVATE (case-insensitive)
- **Excecao:** arquivos em `app/api/**`, `lib/server/**`, `lib/security/**` sao server-side
- **Nota next-intl:** `NEXT_PUBLIC_*` so para valores publicos de proposito

## R5: console.log/error com env sensivel

- **Severidade:** WARNING
- **CWE:** CWE-532
- **Padrao:** `console.log(...)` ou `console.error(...)` com `process.env.$KEY` onde `$KEY` contem SECRET, PASSWORD, API_KEY, TOKEN, PRIVATE

## R6: API route mutante sem validacao de input

- **Severidade:** ERROR
- **CWE:** CWE-20
- **Padrao:** `export async function POST|PUT|PATCH|DELETE` em `app/api/**` sem schema
  (Zod ou equivalente) no body antes da logica de negocio
- **Mitigacao requerida:** validar body com schema `.strict()` (ou select explicito de campos)
- **Excecao fase UI:** se nao houver `app/api/**`, regra N/A

## R7: Endpoint de CV ou dados pessoais sem protecao de cache

- **Severidade:** WARNING
- **CWE:** CWE-525
- **Padrao:** rota que devolve conteudo de CV, matches com PII, ou settings de usuario sem
  `Cache-Control: no-store` (ou equivalente)
- **Mitigacao aceita:** `Cache-Control: no-store` / `no-cache, no-store, must-revalidate`

## R8: allowDangerousEmailAccountLinking: true

- **Severidade:** ERROR
- **CWE:** CWE-287
- **Padrao:** `allowDangerousEmailAccountLinking: true`
- **Correcao:** deve ser `false` (quando Auth.js/NextAuth existir)

## R9: Cookie sem httpOnly

- **Severidade:** ERROR
- **CWE:** CWE-1004
- **Padrao:** `.set($NAME, $VALUE, { ... })` em `cookies()` sem `httpOnly: true` nas options
- **Risco:** JavaScript no client pode ler o cookie (XSS leva a roubo de sessao)

## R10: Cookie com sameSite: 'none'

- **Severidade:** WARNING
- **CWE:** CWE-1275
- **Padrao:** `sameSite: 'none'` sem `Secure` adicional
- **Correcao:** preferir `'lax'` ou `'strict'`

## R11: Open redirect com input de usuario

- **Severidade:** ERROR
- **CWE:** CWE-601
- **Padrao:** `NextResponse.redirect(new URL($INPUT, ...))` ou `redirect($INPUT)` onde `$INPUT` nao comeca com `'/'` ou nao passa por helper de allowlist de path
- **Mitigacao aceita:** path relativo interno validado, ou helper `safeCallbackUrl($INPUT)` se existir em `lib/security/`

## R12: eval() ou new Function()

- **Severidade:** ERROR
- **CWE:** CWE-95
- **Padrao:** `eval($ARG)` ou `new Function($ARG)`
- **Correcao:** remover; refatorar para logica sem codigo dinamico

## R13: Conteudo de CV ou hash de senha em resposta de API

- **Severidade:** ERROR
- **CWE:** CWE-200
- **Padrao:** `Response.json` incluindo `passwordHash`, corpo bruto de CV, ou texto integral do CV
  em rota publica/listagem
- **Correcao:** nunca expor hash de senha; CV so em rotas autenticadas/locais com proposito explicito

## R14: ID interno de usuario em resposta publica

- **Severidade:** WARNING
- **CWE:** CWE-200
- **Padrao:** `Response.json({ ..., id: $USER.id, ... })` em rotas publicas de listagem
- **Risco:** vazar identificador interno de banco

## R15: CSP com unsafe-eval

- **Severidade:** WARNING
- **CWE:** CWE-693
- **Padrao:** `'unsafe-eval'` em `script-src` no CSP de `next.config.ts`
- **Excecao conhecida:** Next.js exige `unsafe-eval` em dev/HMR. Avaliar se e necessario em producao.

## R16: X-Frame-Options ausente

- **Severidade:** WARNING
- **CWE:** CWE-1021
- **Padrao:** ausencia de `X-Frame-Options` nos securityHeaders de `next.config.ts`
- **Correcao:** manter `X-Frame-Options: DENY`

## R17: poweredByHeader: true

- **Severidade:** WARNING
- **CWE:** CWE-200
- **Padrao:** `poweredByHeader: true` em `next.config.*`
- **Correcao:** manter `false`

## R18: JSON.parse sem validacao de schema

- **Severidade:** WARNING
- **CWE:** CWE-20
- **Padrao:** `JSON.parse($INPUT)` em API routes sem schema `.safeParse(...)` apos
- **Excecao:** parse de arquivo proprio controlado pelo servidor (nao input de usuario)

## R19: Endpoint mutante sem rateLimit (API futura)

- **Severidade:** WARNING
- **CWE:** CWE-307
- **Padrao:** `export async function POST` em `app/api/**` (jobs search trigger, cv upload,
  schedules) sem `rateLimit()` quando a camada de API existir
- **Risco:** abuso de scrape trigger / upload / brute force
- **Excecao fase UI:** N/A se nao houver API

## R20: Path traversal em join() com input de usuario

- **Severidade:** ERROR
- **CWE:** CWE-22
- **Padrao:** `join($BASE, $USER_INPUT)` ou `join(process.cwd(), ..., $USER_INPUT)` em
  `lib/server/**` ou handlers de CV onde `$USER_INPUT` nao e literal string
- **Risco:** escapar do diretorio de uploads/CV esperado

## R21: Mensagem de erro com detalhes internos

- **Severidade:** WARNING
- **CWE:** CWE-209
- **Padrao:** `Response.json({ error: $MSG }, { status: 500|502|503 })` onde `$MSG` contem file, path, env, database, sql, query, stack, trace, ENOENT, EACCES (case-insensitive)
- **Correcao:** usar mensagem generica ("Erro interno", "Servico indisponivel")

## R22: console.error com nome de env sensivel

- **Severidade:** WARNING
- **CWE:** CWE-532
- **Padrao:** `console.error(...)` mencionando `AUTH_SECRET`, `DATABASE_URL`, API keys, secrets de sessao ou tokens de board
- **Risco:** vazar configuracao interna em logs de producao

---

## Regras R23-R37 (expansao de cobertura)

## R23: SSRF via fetch/axios com URL de usuario ou board arbitrario

- **Severidade:** ERROR
- **CWE:** CWE-918
- **Padrao:** `fetch($INPUT)` ou `axios($INPUT)` ou `new URL($INPUT)` onde `$INPUT` provem de
  `req.json()`, `searchParams`, `params`, ou URL de board controlada por usuario sem allowlist
- **Risco:** servidor faz requisicao para URL arbitraria (SSRF); critico no motor de scrape
- **Mitigacao aceita:** allowlist de dominios de boards (Greenhouse, Lever, Ashby, etc.),
  ou URL construida com literais + path sanitizado
- **Verificar:** qualquer fetch no motor de busca / API de jobs (fases futuras)

## R24: SQL injection via sql.raw() ou concatenacao

- **Severidade:** ERROR
- **CWE:** CWE-89
- **Padrao:** `sql.raw($INPUT)` ou string template SQL com `${$VAR}` onde `$VAR` e input de usuario, ou `db.execute($STRING)` com concatenacao
- **Mitigacao aceita:** ORM parametrizado; sem concatenacao de SQL

## R25: DOM XSS via innerHTML / outerHTML / insertAdjacentHTML

- **Severidade:** ERROR
- **CWE:** CWE-79
- **Padrao:** `.innerHTML = $VAL` ou `.outerHTML = $VAL` ou `.insertAdjacentHTML(..., $VAL)` em arquivos `.ts`/`.tsx` onde `$VAL` nao passa por sanitizacao
- **Mitigacao aceita:** `DOMPurify.sanitize($VAL)` ou `textContent` no lugar

## R26: Crypto fraco (Math.random para tokens/secrets)

- **Severidade:** ERROR
- **CWE:** CWE-338
- **Padrao:** `Math.random()` usado para gerar token, secret, id de sessao, nonce, ou qualquer valor de seguranca
- **Mitigacao aceita:** `crypto.randomUUID()` ou `crypto.getRandomValues()`

## R27: JWT com algoritmo none ou secret hardcoded

- **Severidade:** ERROR
- **CWE:** CWE-347
- **Padrao:** `algorithm: 'none'` ou `jwt.sign($PAYLOAD, "..." )` com string literal como secret
- **Mitigacao aceita:** secret via `process.env`, algoritmo `HS256` ou superior

## R28: CORS com Access-Control-Allow-Origin: *

- **Severidade:** WARNING
- **CWE:** CWE-942
- **Padrao:** `Access-Control-Allow-Origin: '*'` combinado com `Access-Control-Allow-Credentials: true`
- **Mitigacao aceita:** allowlist de origins, ou sem credentials quando `*`

## R29: Prototype pollution via Object.assign / spread com user input

- **Severidade:** ERROR
- **CWE:** CWE-1321
- **Padrao:** `Object.assign({}, $USER_INPUT)` ou `{ ...$USER_INPUT }` de `req.json()` sem
  schema `.strict()`, usado em insert/config
- **Mitigacao aceita:** schema `.strict()` ou sanitizacao de `__proto__` / `constructor` / `prototype`

## R30: ReDoS

- **Severidade:** WARNING
- **CWE:** CWE-1333
- **Padrao:** regex com backtracking catastrofico em input de usuario (CV text, keywords, job body)
- **Mitigacao aceita:** regex sem quantifiers aninhados perigosos; limite de tamanho no input
- **Verificar:** stemming/keyword extraction (fase motor) e filtros de UI

## R31: CSRF em POST mutante

- **Severidade:** WARNING
- **CWE:** CWE-352
- **Padrao:** POST em API que muta estado sem `sameSite` adequado ou token CSRF
- **Mitigacao aceita:** `sameSite: 'lax'` ou `'strict'`, ou token CSRF

## R32: Cache-Control ausente em dados sensiveis

- **Severidade:** WARNING
- **CWE:** CWE-525
- **Padrao:** paginas/API com CV, matches, settings sem `Cache-Control: no-store`
- **Mitigacao aceita:** `no-store` ou `no-cache, no-store, must-revalidate`

## R33: Source map ou debug em producao

- **Severidade:** WARNING
- **CWE:** CWE-489
- **Padrao:** `productionBrowserSourceMaps: true` em `next.config.*`
- **Mitigacao aceita:** source maps desativados em prod

## R34: Insecure transport (http:// em fetch ou redirect)

- **Severidade:** WARNING
- **CWE:** CWE-319
- **Padrao:** `fetch('http://...')` ou redirect `http://` em producao (nao localhost/dev)
- **Mitigacao aceita:** `https://` em producao

## R35: Mass assignment em insert/update

- **Severidade:** ERROR
- **CWE:** CWE-915
- **Padrao:** `db.insert/update` com objeto de user input sem schema `.strict()` / select de campos
- **Mitigacao aceita:** schema + select explicito

## R36: Log injection

- **Severidade:** WARNING
- **CWE:** CWE-117
- **Padrao:** log de input de usuario (CV text, job title raw) sem sanitizar `\n`/`\r`
- **Mitigacao aceita:** sanitizar quebras de linha ou logger estruturado

## R37: Comentarios que expoe segredos ou decisoes de seguranca

- **Severidade:** ERROR (se expoe segredo) / WARNING (se documenta bypass ou vulnerabilidade pendente)
- **CWE:** CWE-615
- **Padrao:** comentarios em `app/`, `components/`, `lib/`, `next.config.ts` com secret,
  bypass de auth/validacao, TODO de seguranca, ou decisao que facilita ataque
- **Mitigacao aceita:** nenhum segredo ou decisao sensivel em comentarios
- **Verificar:** grep por `(TODO|FIXME|HACK|XXX|gambiarra|workaround|bypass|skip.*auth|password|secret|token|api.?key)`

## R38: Scrape / motor sem respect a ToS e rate (fase futura)

- **Severidade:** WARNING (processo) / ERROR se hardcode de credenciais de board
- **CWE:** CWE-799 (improper control of interaction frequency) / CWE-798
- **Padrao:** scraper sem delay/rate limit; cookies/session tokens de LinkedIn/Indeed hardcoded
- **Mitigacao:** rate limit, allowlist de boards, secrets so em env; documentar ToS por board na SPEC

## R39: Upload de CV sem limite de tipo/tamanho (fase futura)

- **Severidade:** ERROR
- **CWE:** CWE-434
- **Padrao:** endpoint de upload que aceita qualquer MIME/tamanho sem allowlist (PDF/MD/TXT)
  e teto de bytes
- **Mitigacao aceita:** allowlist de MIME + extensao, tamanho maximo, store fora de webroot publico
