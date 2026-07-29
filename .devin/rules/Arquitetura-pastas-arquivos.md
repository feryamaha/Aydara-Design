# Aydara: Arquitetura de pastas e arquivos

> Adaptado do Portal-Dental-UNI. Espelho: `.claude/rules/Arquitetura-pastas-arquivos.md`.

## Camadas (natureza do codigo)

```text
PAGE (app/)     = rota fina: monta hook + JSX de pagina
UI (components/ui) = JSX basico, sem logica de dominio
SHARED          = blocos reutilizaveis entre telas
LAYOUT          = chrome (header, sidebar, footer)
DOMAIN UI       = components/cv|jobs|matches… so apresentacao
DATA (data/)    = dados estaticos, copy i18n, JSON store
HOOKS (hooks/)  = estado, effects, orquestracao
TYPES (types/)  = contratos TypeScript
LIB (lib/)      = logica de dominio, BFF helpers, i18n infra, FS
UTILS (utils/)  = helpers puros sem dominio (cn, formatDate)
```

## Scaffold canónico

```text
src/
  app/                 # pages + api routes (BFF)
  components/
    ui/
    shared/
    layout/
    cv/ | jobs/ | matches/
  data/
    *.ts               # modules planos
    i18n/messages/     # copy UI (next-intl JSON)
    cv-db/             # store JSON de versoes do CV (dados, nao logica)
  hooks/               # PLANO: use-*.hook.ts|tsx + index.ts
  types/               # PLANO: *.types.ts + index.ts
  lib/                 # PLANO: logica + index.ts
  utils/               # PLANO: helpers + index.ts
  proxy.ts             # boundary Next 16
```

## Regras de barrel

```text
[YES] um unico index.ts por pasta de LOGICA: hooks, types, lib, utils, data
[NO]  barrel em pasta de UI/domain components (import path direto do ficheiro)
[NO]  subpastas desnecessarias em hooks/types/lib/utils quando poucos ficheiros
[YES] subpasta so para assets de dados (cv-db JSON, i18n messages)
```

## O que e i18n?

| Ficheiro | Natureza | Pasta |
|----------|----------|--------|
| `lib/i18n-routing.ts` | config next-intl (LIB) | lib |
| `lib/i18n-request.ts` | loader de dicionarios (LIB) | lib |
| `lib/i18n-navigation.ts` | Link/useRouter (LIB) | lib |
| `data/i18n/messages/*.json` | copy da interface (DATA) | data |

Nao e hook. Nao e UI. Nao e o conteudo do CV.

## Validacao obrigatoria apos reorganizar

```bash
bun run typecheck
bun run lint
bun run build
```
