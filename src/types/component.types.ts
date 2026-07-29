/**
 * Contratos consumidos pelos componentes copiados dos projetos Dental UNI e
 * Odontolife. Existem aqui porque a regra de copia (SPEC_001 R3) autoriza apenas
 * corrigir o path de import quebrado, nunca redefinir o tipo dentro do componente.
 */

export interface BackButtonProps {
  href?: string;
  onClick?: () => void;
}

export interface BreadcrumbItem {
  label: string;
  href: string;
  icon?: string;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  isMobile?: boolean;
  lengthWordLimit?: number;
}
