import type { ComponentProps } from "react";

export interface ButtonProps extends ComponentProps<"button"> {
  href?: string;
  target?: string;
  rel?: string;
  /**
   * `pill` e `pill-invert` sao adicoes da Aydara, medidas no prototipo
   * `claude-design-nova-ui-aydara/`: pilula de raio 50px, tinta sobre claro e claro
   * sobre escuro. As demais variantes vieram por copia do Dashboard DentalUNI e nao
   * sao alteradas (AGENTS.md secao 10).
   */
  variant:
    | "primary"
    | "primary-icon"
    | "secondary"
    | "tertiary"
    | "link"
    | "pill"
    | "pill-invert";
  size: "sm" | "md" | "lg" | "default";
  background?:
    | "bg-primary"
    | "bg-secondary"
    | "dangerPrimary"
    | "dangerSecondary"
    | "dangerTertiary";
  icon?: "none" | "icon";
  positionIcon?: "left" | "md" | "right";
}
