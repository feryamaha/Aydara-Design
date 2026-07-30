import React from "react";
import type { ContainerProps } from "@/types/components/container.types";

export function Container({ children, className = "", variant }: ContainerProps) {
  const paddingClasses = variant === "reset-0" ? "" : "px-[16px] @tablet:px-[80px]";

  return (
    <div
      className={`container max-w-containerLarge @UltraWide:max-w-containerXLarge mx-auto ${paddingClasses} ${className}`}
    >
      {children}
    </div>
  );
}
