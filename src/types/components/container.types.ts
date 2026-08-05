import type React from "react";

export type ContainerVariant = "reset-0";

export interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  variant?: ContainerVariant;

  as?: "div" | "section" | "header" | "footer" | "nav";
}
