import type { ContainerProps } from "@/types/components/container.types";

const LARGURA = {
  padrao: "w-full max-w-containerLarge @wide:max-w-none",
  "reset-0": "w-full",
} as const;

const RESPIRO = {
  padrao: "px-[5%]",
  "reset-0": "",
} as const;

export function Container({
  children,
  className = "",
  variant,
  as: Tag = "div",
}: ContainerProps) {
  const chave = variant ?? "padrao";

  return (
    <Tag className={`mx-auto ${LARGURA[chave]} ${RESPIRO[chave]} ${className}`.trim()}>
      {children}
    </Tag>
  );
}
