import clsx from "clsx";
import { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

interface BadgeProps extends ComponentProps<"span"> {
  variant: "default" | "light" | "success" | "info" | "number";
  disabled?: boolean;
}

export function Badge({ variant, disabled = false, ...props }: BadgeProps) {
  const classes = twMerge(
    clsx(
      "font-inter text-xs font-normal leading-[150%] rounded-[8px] flex justify-center items-center duration-200 ease-linear transition-colors gap-[2px]",
      !disabled &&
        "shadow-[0_1px_4px_0_rgba(0,0,0,0.08),0_1px_2px_0_rgba(25,25,25,0.08)]",

      variant === "default" &&
        (disabled
          ? "bg-line grayscale opacity-60 p-[2px_8px]"
          : "bg-neutral-25 text-neutral-800 border border-line p-[2px_8px]"),

      variant === "light" &&
        (disabled
          ? "bg-neutral-200 grayscale opacity-60 border border-line p-[2px_8px]"
          : "bg-white text-neutral-800 border border-line p-[2px_8px]"),

      variant === "success" &&
        (disabled
          ? "bg-neutral-200 grayscale opacity-60 border border-line p-[2px_8px]"
          : "bg-auxiliary-success-background text-auxiliary-success-default border border-auxiliary-success-border p-[2px_8px]"),
      variant === "info" &&
        (disabled
          ? "bg-neutral-200 grayscale opacity-60 border border-line p-[2px_8px]"
          : "bg-auxiliary-info-background text-auxiliary-info-default border border-auxiliary-info-border p-[2px_8px]"),

      variant === "number" &&
        (disabled
          ? "w-[24px] h-[24px] px-[2px] rounded-full bg-line text-[10px] text-neutral-800 border border-line grayscale opacity-60"
          : "w-[24px] h-[24px] px-[2px] rounded-full bg-neutral-25 text-[10px] text-neutral-800 border border-line")
    )
  );

  return <span className={classes} {...props} />;
}
