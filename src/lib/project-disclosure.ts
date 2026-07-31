import type { Project, SafeProject } from "@/types";

/**
 * Trava de sigilo. Requisito funcional, não disciplina de escrita.
 * AGENTS.md invariante 12, SPEC_001 R28 e R29.
 *
 * A marca do cliente só atravessa esta função quando as DUAS condições valem:
 *   disclosure === "public"  E  authorizationOnFile === true
 *
 * Fora disso, `clientName` e `clientLogo` são descartados e toda mídia com
 * `showsClientBrand: true` é removida. Como `SafeProject` não declara esses
 * campos, nenhum componente consegue lê-los: o vazamento vira erro de compilação.
 */

export function isBrandDisclosable(project: Project): boolean {
  return project.disclosure === "public" && project.authorizationOnFile === true;
}

export function resolveProjectDisclosure(project: Project): SafeProject {
  const disclosable = isBrandDisclosable(project);

  const media = (project.media ?? []).filter(
    (item) => disclosable || item.showsClientBrand === false
  );

  const removedMedia = (project.media ?? []).length - media.length;
  const removedFields =
    (project.clientName !== undefined ? 1 : 0) +
    (project.clientLogo !== undefined ? 1 : 0);

  const safe: SafeProject = {
    slug: project.slug,
    title: project.title,
    disclosure: project.disclosure,
    category: project.category,
    year: project.year,
    front: project.front,
    deliveryType: project.deliveryType,
    challenge: project.challenge,
    solution: project.solution,
    delivery: project.delivery,
    capabilities: project.capabilities,
    media,
    cover: project.cover,
    intro: project.intro,
    facts: project.facts,
    scenarioTitle: project.scenarioTitle,
    scenarioBody: project.scenarioBody,
    challengesTitle: project.challengesTitle,
    challenges: project.challenges,
    blocks: project.blocks,
    features: project.features,
    resultsTitle: project.resultsTitle,
    resultsBody: project.resultsBody,
    redacted: !disclosable && (removedFields > 0 || removedMedia > 0),
  };

  return safe;
}

export function resolveProjectList(projects: readonly Project[]): readonly SafeProject[] {
  return projects.map(resolveProjectDisclosure);
}
