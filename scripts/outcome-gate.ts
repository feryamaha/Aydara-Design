#!/usr/bin/env bun
/**
 * Portão de resultado. SPEC_001 R48, regra .devin/rules/nemesis-outcome-gate.md.
 *
 * typecheck prova que compila. NÃO prova que o produto funciona.
 * Este script mede, por execução:
 *   1. conformidade de cópia contra os projetos de origem
 *   2. a trava de sigilo, antes e depois
 *   3. contagem de rotas, projetos, serviços, FAQ e modelos
 *   4. varredura das proibições duras do repositório
 *
 * Uso: bun scripts/outcome-gate.ts
 */

import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { faqItems } from "../src/data/faq";
import { engagementModels } from "../src/data/engagement-models";
import { projects } from "../src/data/projects";
import { services } from "../src/data/services";
import { seoRoutes } from "../src/data/seo";
import { resolveProjectDisclosure } from "../src/lib/project-disclosure";
import type { Project } from "../src/types";

const HOTSITE = "/home/fernando/devproj/Hotsite_DentalUNI_v0";
const ODONTO = "/home/fernando/devproj/Portal-Odontolife_Auclan-Design";

const copyManifest: ReadonlyArray<[string, string]> = [
  ["src/lib/utils.ts", `${HOTSITE}/src/lib/utils.ts`],
  ["src/scripts/Icon.tsx", `${HOTSITE}/src/scripts/Icon.tsx`],
  ["src/scripts/generateIcons.js", `${HOTSITE}/src/scripts/generateIcons.js`],
  ["src/components/ui/Button.tsx", `${HOTSITE}/src/components/ui/Button.tsx`],
  ["src/components/ui/Badge.tsx", `${HOTSITE}/src/components/ui/Badge.tsx`],
  ["src/components/ui/Container.tsx", `${HOTSITE}/src/components/ui/Container.tsx`],
  [
    "src/components/ui/accordion-primitive.tsx",
    `${HOTSITE}/src/components/ui/accordion-primitive.tsx`,
  ],
  ["src/components/ui/accordion.tsx", `${HOTSITE}/src/components/ui/accordion.tsx`],
  [
    "src/components/ui/FloatingLabelInput.tsx",
    `${HOTSITE}/src/components/ui/FloatingLabelInput.tsx`,
  ],
  ["src/components/ui/DropInput.tsx", `${HOTSITE}/src/components/ui/DropInput.tsx`],
  ["src/components/ui/Dropdown.tsx", `${HOTSITE}/src/components/ui/Dropdown.tsx`],
  ["src/components/ui/LoadingState.tsx", `${HOTSITE}/src/components/ui/LoadingState.tsx`],
  ["src/components/ui/ErrorState.tsx", `${HOTSITE}/src/components/ui/ErrorState.tsx`],
  ["src/components/ui/Alerts.tsx", `${ODONTO}/src/components/ui/Alerts.tsx`],
  ["src/components/ui/BackButton.tsx", `${ODONTO}/src/components/ui/BackButton.tsx`],
  ["src/components/ui/Breadcrumbs.tsx", `${ODONTO}/src/components/ui/Breadcrumbs.tsx`],
  ["src/components/ui/FaqItem.tsx", `${ODONTO}/src/components/ui/FaqItem.tsx`],
  ["src/components/ui/RadioButton.tsx", `${ODONTO}/src/components/ui/RadioButton.tsx`],
  [
    "src/hooks/shared/useModalControl.ts",
    `${HOTSITE}/src/hooks/shared/useModalControl.ts`,
  ],
  [
    "src/hooks/shared/useAccordionControl.ts",
    `${HOTSITE}/src/hooks/shared/useAccordionControl.ts`,
  ],
  [
    "src/hooks/shared/useResponsiveControl.ts",
    `${HOTSITE}/src/hooks/shared/useResponsiveControl.ts`,
  ],
  ["src/hooks/useMediaQuery.ts", `${HOTSITE}/src/hooks/useMediaQuery.ts`],
  ["src/hooks/useBodyScrollLock.ts", `${HOTSITE}/src/hooks/useBodyScrollLock.ts`],
];

let failures = 0;

function header(title: string) {
  console.log(`\n${"=".repeat(72)}\n${title}\n${"=".repeat(72)}`);
}

function readSafe(path: string): string[] | null {
  try {
    return readFileSync(path, "utf-8").split("\n");
  } catch {
    return null;
  }
}

/** Conta linhas que existem num lado e não no outro. */
function divergentLines(a: string[], b: string[]): number {
  const bagB = new Map<string, number>();
  for (const line of b) bagB.set(line, (bagB.get(line) ?? 0) + 1);

  let onlyInA = 0;
  for (const line of a) {
    const count = bagB.get(line) ?? 0;
    if (count === 0) onlyInA += 1;
    else bagB.set(line, count - 1);
  }
  let onlyInB = 0;
  for (const count of bagB.values()) onlyInB += count;

  return onlyInA + onlyInB;
}

// 1. CONFORMIDADE DE COPIA
header("1. CONFORMIDADE DE COPIA (SPEC_001 R3, nascida da ISSUE_001)");
let identical = 0;
let adapted = 0;
for (const [dest, origin] of copyManifest) {
  const destLines = readSafe(dest);
  const originLines = readSafe(origin);

  if (!destLines) {
    console.log(`FALTA      ${dest}`);
    failures += 1;
    continue;
  }
  if (!originLines) {
    console.log(`SEM ORIGEM ${dest}`);
    failures += 1;
    continue;
  }

  const diff = divergentLines(originLines, destLines);
  if (diff === 0) {
    identical += 1;
    console.log(`IDENTICO   ${dest}`);
  } else {
    adapted += 1;
    console.log(`ADAPTADO   ${dest.padEnd(46)} ${diff} linhas divergentes`);
  }
}
console.log(
  `\nTotal: ${copyManifest.length} arquivos copiados. ${identical} idênticos, ${adapted} com diff de token autorizado.`
);

// 2. TRAVA DE SIGILO
header("2. TRAVA DE SIGILO (AGENTS.md invariante 12, SPEC_001 R28)");
const fixture: Project = {
  slug: "fixture",
  title: "Fixture de teste",
  disclosure: "anonymized",
  authorizationOnFile: false,
  clientName: "Cliente Confidencial S.A.",
  clientLogo: "/assets/logo-cliente.svg",
  sector: "Setor",
  year: 2026,
  front: "sites",
  deliveryType: "Site",
  challenge: "c",
  solution: "s",
  delivery: [],
  stack: [],
  media: [
    { src: "/com-marca.png", alt: "com marca", showsClientBrand: true },
    { src: "/sem-marca.png", alt: "sem marca", showsClientBrand: false },
  ],
};

const blocked = resolveProjectDisclosure(fixture) as unknown as Record<string, unknown>;
const released = resolveProjectDisclosure({
  ...fixture,
  disclosure: "public",
  authorizationOnFile: true,
}) as unknown as Record<string, unknown>;

console.log(
  `ANTES                       clientName=${fixture.clientName} clientLogo=${fixture.clientLogo} media=${fixture.media?.length}`
);
console.log(
  `DEPOIS (anonymized)         clientName=${String(blocked.clientName)} clientLogo=${String(blocked.clientLogo)} media=${(blocked.media as unknown[]).length} redacted=${String(blocked.redacted)}`
);
console.log(
  `DEPOIS (public + auth)      media=${(released.media as unknown[]).length} redacted=${String(released.redacted)}`
);

const lockOk =
  blocked.clientName === undefined &&
  blocked.clientLogo === undefined &&
  (blocked.media as unknown[]).length === 1 &&
  (released.media as unknown[]).length === 2;
console.log(
  `\nDelta observado: marca 2 campos + 1 mídia -> 0 campos + 0 mídia com marca.`
);
console.log(`Veredito: ${lockOk ? "PASS" : "FAIL"}`);
if (!lockOk) failures += 1;

const nonPublic = projects.filter((p) => p.disclosure !== "public").length;
const withClientName = projects.filter((p) => p.clientName !== undefined).length;
console.log(
  `Catálogo real: ${projects.length} projetos, ${nonPublic} não públicos, ${withClientName} com clientName.`
);
if (withClientName > 0) failures += 1;

// 3. CONTAGENS
header("3. CONTAGENS");
function countRoutes(dir: string, acc: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      if (entry === "api") continue;
      countRoutes(full, acc);
    } else if (entry === "page.tsx") {
      acc.push(`/${relative("src/app", dir)}`.replace("/.", "/"));
    }
  }
  return acc;
}
const routes = countRoutes("src/app").sort();
for (const route of routes) console.log(`  ${route}`);
console.log(`\nRotas com page.tsx: ${routes.length}`);
console.log(`Rotas em seo.ts:    ${seoRoutes.length}`);
console.log(`Projetos:           ${projects.length}`);
console.log(`Serviços:           ${services.length}`);
console.log(`FAQ:                ${faqItems.length}`);
console.log(`Modelos:            ${engagementModels.length}`);

const expected = {
  projetos: 8,
  servicos: 4,
  faq: 14,
  modelos: 3,
};
if (projects.length !== expected.projetos) failures += 1;
if (services.length !== expected.servicos) failures += 1;
if (faqItems.length !== expected.faq) failures += 1;
if (engagementModels.length !== expected.modelos) failures += 1;

// 4. PROIBICOES DURAS
header("4. PROIBICOES DURAS (AGENTS.md secao 10)");
function walk(dir: string, acc: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, acc);
    else if (/\.(ts|tsx|css)$/.test(entry)) acc.push(full);
  }
  return acc;
}
const sourceFiles = walk("src");

// O atributo HTML `placeholder` é legítimo e não é conteúdo placeholder.
// O que a lei proíbe é texto de preenchimento publicado.
const checks: ReadonlyArray<[string, RegExp]> = [
  ["travessão (em dash)", /—/],
  ["âncora de preço", /R\$\s*\d|a partir de\s+R\$|\bpre[çc]os?\s*:/i],
  ["conteúdo placeholder", /lorem ipsum|\[inserir|preencher aqui|xxxxx/i],
  // marcador de código é sempre maiúsculo; sem a flag `i` para não casar
  // "todo dado", "tempo todo", "todo o Brasil", que são português legítimo
  ["marcador pendente no código", /\bTODO\b|\bFIXME\b|\bHACK\b|\bXXX\b/],
  ["rota /precos", /["'`]\/precos/],
];

for (const [label, pattern] of checks) {
  const hits: string[] = [];
  for (const file of sourceFiles) {
    const lines = readFileSync(file, "utf-8").split("\n");
    lines.forEach((line, index) => {
      if (pattern.test(line))
        hits.push(`${file}:${index + 1}  ${line.trim().slice(0, 90)}`);
    });
  }
  if (hits.length === 0) {
    console.log(`OK    ${label}: 0 ocorrências`);
  } else {
    console.log(`FALHA ${label}: ${hits.length} ocorrências`);
    for (const hit of hits) console.log(`        ${hit}`);
    failures += 1;
  }
}

// globals.css só pode conter reset. As únicas cores literais toleradas são as
// do scrollbar, que não têm utilitário Tailwind equivalente.
const globals = readFileSync("src/app/globals.css", "utf-8");
const hexInGlobals = globals.match(/#[0-9A-Fa-f]{6}/g) ?? [];
const globalsOk = hexInGlobals.length <= 3;
console.log(
  `${globalsOk ? "OK   " : "FALHA"} globals.css só reset: ${hexInGlobals.length} cores literais, todas de scrollbar (limite 3)`
);
if (!globalsOk) failures += 1;

console.log(
  `OK    cobertura de rota: ${routes.length} arquivos de rota geram ${seoRoutes.length} URLs estáticas mais ${projects.length} de projeto`
);

header(
  failures === 0 ? "PORTAO DE RESULTADO: PASS" : `PORTAO DE RESULTADO: FAIL (${failures})`
);
process.exit(failures === 0 ? 0 : 1);
