#!/usr/bin/env bun
/**
 * Auditoria de UI e acessibilidade das 12 rotas publicas.
 * Roda contra o servidor de desenvolvimento e verifica o HTML servido.
 *
 * Uso: bun scripts/audit-ui.ts [baseUrl]
 */

const base = process.argv[2] ?? "http://localhost:3000";

const rotas = [
  "/",
  "/solucoes",
  "/solucoes/sites",
  "/solucoes/sistemas",
  "/solucoes/modernizacao",
  "/solucoes/automacoes",
  "/projetos",
  "/projetos/portal-multiservico-saude-suplementar",
  "/sobre",
  "/contato",
  "/legal/privacidade",
  "/legal/termos",
];

interface Achado {
  rota: string;
  severidade: "ALTA" | "MEDIA" | "BAIXA";
  regra: string;
  detalhe: string;
}

const achados: Achado[] = [];
const linhas: string[] = [];

function conta(html: string, re: RegExp): number {
  return (html.match(re) ?? []).length;
}

for (const rota of rotas) {
  let html: string;
  let status: number;
  try {
    const res = await fetch(`${base}${rota}`);
    status = res.status;
    html = await res.text();
  } catch (e) {
    achados.push({
      rota,
      severidade: "ALTA",
      regra: "rota-inacessivel",
      detalhe: e instanceof Error ? e.message : "falha de rede",
    });
    continue;
  }

  if (status !== 200) {
    achados.push({
      rota,
      severidade: "ALTA",
      regra: "http",
      detalhe: `status ${status}`,
    });
    continue;
  }

  const h1 = conta(html, /<h1[\s>]/g);
  const main = conta(html, /<main[\s>]/g);
  const header = conta(html, /<header[\s>]/g);
  const footer = conta(html, /<footer[\s>]/g);
  const skip = /Pular para o conte/.test(html);
  const lang = /<html[^>]+lang="pt-BR"/.test(html);
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
  const canonical = /rel="canonical"/.test(html);
  const og = /property="og:title"/.test(html);
  const imgSemAlt = conta(html, /<img(?![^>]*\balt=)[^>]*>/g);
  const inputs = conta(html, /<input[\s>]/g);
  const labels = conta(html, /<label[\s>]/g);
  const travessao = conta(html, /—/g);
  const ariaExpanded = conta(html, /aria-expanded=/g);

  // regras
  if (h1 !== 1)
    achados.push({
      rota,
      severidade: "ALTA",
      regra: "h1-unico",
      detalhe: `${h1} elementos h1, esperado exatamente 1`,
    });
  if (main !== 1)
    achados.push({
      rota,
      severidade: "ALTA",
      regra: "landmark-main",
      detalhe: `${main} elementos main`,
    });
  if (header < 1 || footer < 1)
    achados.push({
      rota,
      severidade: "ALTA",
      regra: "landmarks",
      detalhe: `header=${header} footer=${footer}`,
    });
  if (!skip)
    achados.push({
      rota,
      severidade: "ALTA",
      regra: "skip-link",
      detalhe: "link de pular conteudo ausente",
    });
  if (!lang)
    achados.push({
      rota,
      severidade: "ALTA",
      regra: "lang",
      detalhe: "html sem lang=pt-BR",
    });
  if (!title)
    achados.push({ rota, severidade: "ALTA", regra: "title", detalhe: "vazio" });
  if (title.length > 65)
    achados.push({
      rota,
      severidade: "BAIXA",
      regra: "title-tamanho",
      detalhe: `${title.length} caracteres, acima de 65`,
    });
  if (!desc)
    achados.push({
      rota,
      severidade: "ALTA",
      regra: "meta-description",
      detalhe: "ausente",
    });
  if (desc && (desc.length < 70 || desc.length > 165))
    achados.push({
      rota,
      severidade: "BAIXA",
      regra: "description-tamanho",
      detalhe: `${desc.length} caracteres, fora de 70 a 165`,
    });
  if (!canonical)
    achados.push({
      rota,
      severidade: "MEDIA",
      regra: "canonica",
      detalhe: "ausente",
    });
  if (!og)
    achados.push({
      rota,
      severidade: "MEDIA",
      regra: "open-graph",
      detalhe: "og:title ausente",
    });
  if (imgSemAlt > 0)
    achados.push({
      rota,
      severidade: "ALTA",
      regra: "img-sem-alt",
      detalhe: `${imgSemAlt} imagens`,
    });
  if (inputs > 0 && labels < inputs)
    achados.push({
      rota,
      severidade: "ALTA",
      regra: "input-sem-label",
      detalhe: `${inputs} inputs para ${labels} labels`,
    });
  if (travessao > 0)
    achados.push({
      rota,
      severidade: "ALTA",
      regra: "travessao",
      detalhe: `${travessao} ocorrencias`,
    });

  linhas.push(
    `${rota.padEnd(48)} h1=${h1} main=${main} skip=${skip ? "s" : "N"} canon=${canonical ? "s" : "N"} og=${og ? "s" : "N"} acordeao=${ariaExpanded} title=${title.length} desc=${desc.length}`
  );
}

console.log("=".repeat(96));
console.log("AUDITORIA DE UI E ACESSIBILIDADE, 12 ROTAS");
console.log("=".repeat(96));
for (const l of linhas) console.log(l);

console.log(`\n${"=".repeat(96)}\nACHADOS\n${"=".repeat(96)}`);
const alta = achados.filter((a) => a.severidade === "ALTA");
const media = achados.filter((a) => a.severidade === "MEDIA");
const baixa = achados.filter((a) => a.severidade === "BAIXA");

for (const grupo of [alta, media, baixa]) {
  for (const a of grupo) {
    console.log(
      `${a.severidade.padEnd(6)} ${a.rota.padEnd(48)} ${a.regra}: ${a.detalhe}`
    );
  }
}
if (achados.length === 0) console.log("nenhum achado");

console.log(`\nTotal: ${alta.length} ALTA, ${media.length} MEDIA, ${baixa.length} BAIXA`);
process.exit(alta.length > 0 ? 1 : 0);

export {};
