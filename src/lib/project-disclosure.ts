import type { ProjectType, SafeProjectType } from "@/types";

export function isBrandDisclosable(type: ProjectType): boolean {
  return type.disclosure === "public" && type.authorizationOnFile === true;
}

export function resolveProjectDisclosure(type: ProjectType): SafeProjectType {
  const disclosable = isBrandDisclosable(type);

  const media = (type.media ?? []).filter(
    (item) => disclosable || item.showsClientBrand === false
  );

  const removedMedia = (type.media ?? []).length - media.length;
  const removedFields =
    (type.clientName !== undefined ? 1 : 0) + (type.clientLogo !== undefined ? 1 : 0);

  const safe: SafeProjectType = {
    slug: type.slug,
    number: type.number,
    title: type.title,
    shortTitle: type.shortTitle,
    disclosure: type.disclosure,
    media,
    cover: type.cover,
    summary: type.summary,
    disciplines: type.disciplines,
    whatItIs: type.whatItIs,
    purpose: type.purpose,
    signals: type.signals,
    applications: type.applications,
    notIncluded: type.notIncluded,
    redacted: !disclosable && (removedFields > 0 || removedMedia > 0),
  };

  return safe;
}

export function resolveProjectList(
  types: readonly ProjectType[]
): readonly SafeProjectType[] {
  return types.map(resolveProjectDisclosure);
}
