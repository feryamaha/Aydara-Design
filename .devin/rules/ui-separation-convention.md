# Aydara: UI Separation (Portal convention)

> Adaptado de Portal-Dental-UNI. Espelho: `.claude/rules/ui-separation-convention.md`.

## Nucleo

```text
UI(.tsx)  = JSX + classes + rendering
Logic     = hooks | lib (NOT inside domain .tsx as god-components)
Typings   = src/types/** (NEVER domain types defined only inside UI)
```

## Camadas

| Layer | Location | Contains |
|-------|----------|----------|
| UI | `src/components/**` | JSX, classes, visual conditionals, handlers that only delegate |
| Hooks | `src/hooks/**` | state, effects, orchestration |
| Lib | `src/lib/**` | pure helpers, parse, FS, storage |
| Data | `src/data/**` | canonicals, configs, i18n messages |
| Types | `src/types/**` | contracts |

## Proibido em .tsx de dominio (exceto ui/ smart minimos)

```text
[NO] fluxos longos de useEffect + fetch + business rules embutidos na page
[NO] tipagens de dominio exportadas so do componente
[NO] parse/normalizacao de CV/jobs no meio do JSX
```

## Permitido em .tsx

```text
[YES] JSX + Tailwind
[YES] import hooks | lib | data | types
[YES] handlers finos: () => hook.method()
[YES] useState local puramente visual (ex.: open menu) em layout/ui
```

## Naming hooks

```text
use-cv-page.hook.ts
use-jobs.hook.ts
```
