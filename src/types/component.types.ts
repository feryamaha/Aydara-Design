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
