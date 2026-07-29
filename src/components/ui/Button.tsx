"use client";
import clsx from "clsx";
import React, { ComponentProps, useState, useMemo } from "react";
import { twMerge } from "tailwind-merge";
import Link from "next/link";
import { Icon, IconProps } from "@/scripts/Icon";

interface ButtonProps extends ComponentProps<"button"> {
  href?: string;
  variant: "primary" | "primary-icon" | "secondary" | "tertiary" | "link";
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

export function Button({
  variant,
  size,
  disabled,
  background,
  icon = "none",
  positionIcon = "left",
  href,
  ...props
}: ButtonProps) {
  const [isHovered, setIsHovered] = useState(false);
  const classes = twMerge(
    clsx(
      "font-inter leading-[150%] text-base font-semibold rounded-pill flex  items-center duration-200 ease-linear transition-colors cursor-pointer w-fit whitespace-nowrap",
      variant === "primary" &&
      (disabled
        ? "bg-neutral-200 text-neutral-400 gap-[8px] cursor-not-allowed justify-center"
        : "bg-ink text-white hover:bg-neutral-800 gap-[8px] justify-center"),
      variant === "primary-icon" &&
      (disabled
        ? "bg-neutral-200 text-neutral-400 gap-[8px] cursor-not-allowed justify-between"
        : "bg-ink text-white hover:bg-neutral-800 gap-[8px] justify-between"),
      variant === "secondary" &&
      (disabled
        ? "font-medium border border-line text-neutral-200 justify-between rounded-lg cursor-not-allowed justify-between"
        : "font-medium border border-line text-neutral-950 justify-between rounded-lg bg-neutral-25 hover:border-neutral-300 justify-between"),
      variant === "tertiary" &&
      (disabled
        ? "text-neutral-200 gap-[12px] cursor-not-allowed justify-center"
        : "text-primary-500 hover:text-neutral-800 gap-[12px] shadow-none justify-center"),
      variant === "link" &&
      (disabled
        ? "text-neutral-200 font-normal gap-[12px] cursor-not-allowed"
        : "text-primary-500 font-medium leading-[140%] hover:underline underline-offset-4  gap-[8px] shadow-none"),
      size === "lg" && "p-[18px_30px]",
      size === "md" && "p-[12px_20px]",
      size === "sm" && "p-[9px_12px]",
      size === "default" && "p-0",
      background === "dangerPrimary" &&
      (disabled
        ? "bg-neutral-200 text-neutral-400 cursor-not-allowed"
        : "bg-white text-accent border border-accent hover:text-neutral-800 hover:border-neutral-800"),
      background === "dangerSecondary" &&
      (disabled
        ? "border border-line bg-white text-neutral-200 gap-[8px] cursor-not-allowed"
        : "bg-auxiliary-danger-background text-auxiliary-danger-default border border-auxiliary-danger-border hover:bg-auxiliary-danger-background hover:border-auxiliary-danger-default hover:text-auxiliary-danger-dark gap-[8px]"),
      background === "dangerTertiary" &&
      (disabled
        ? "text-neutral-200 gap-[12px] cursor-not-allowed"
        : "text-auxiliary-danger-default hover:text-auxiliary-danger-dark underline-offset-4 gap-[8px]")
    )
  );

  const isDangerSecondaryCombo =
    variant === "secondary" && background === "dangerSecondary";
  const hasManualIcon = useMemo(() => {
    return React.Children.toArray(props.children).some((child) =>
      React.isValidElement(child) && child.type === Icon
    );
  }, [props.children]);

  const processedChildren = React.Children.map(props.children, (child) => {
    if (!React.isValidElement(child)) return child;
    const isIcon = child.type === Icon;
    const isDangerIcon =
      isIcon && (child.props as IconProps).name === "iconHome";
    const shouldSwap =
      isIcon &&
      isDangerIcon &&
      isDangerSecondaryCombo &&
      isHovered &&
      !disabled;
    return shouldSwap
      ? (React.cloneElement(child, {
        name: "iconToAdd",
      } as IconProps) as typeof child)
      : child;
  });

  const resolveAutoIconName = (): IconProps["name"] | null => {
    if (icon !== "icon" || hasManualIcon) return null;

    let autoIconName: IconProps["name"] = "iconToAdd";

    if (!disabled) {
      if (
        (variant === "tertiary" && isHovered) ||
        (background === "dangerTertiary" && isHovered) ||
        (variant === "secondary" && isDangerSecondaryCombo && isHovered)
      ) {
        autoIconName = "iconToAdd";
      } else if (variant === "primary" || variant === "secondary") {
        autoIconName = "iconToAdd";
      }
    }
    return autoIconName;
  };

  const autoIconName = resolveAutoIconName();
  const autoIcon = autoIconName ? <Icon name={autoIconName} /> : null;

  const buttonContent = (
    <>
      {positionIcon === "left" && autoIcon}
      {processedChildren}
      {positionIcon === "right" && autoIcon}
    </>
  );

  const { className, ...restProps } = props;
  
  const commonButtonProps = {
    className: twMerge(
      classes,
      className // Classes adicionais do usuário
    ),
    onMouseEnter: () => !disabled && setIsHovered(true),
    onMouseLeave: () => setIsHovered(false),
    ...restProps,
  };

  if (href) {
    const isExternal =
      href.startsWith("http://") || href.startsWith("https://");
    const linkProps = isExternal ? { target: "_blank", rel: "noopener" } : {};
    return (
      <Link href={href} className="flex" {...linkProps}>
        <button
          {...commonButtonProps}
          onClick={disabled ? (e) => e.preventDefault() : undefined}
        >
          {buttonContent}
        </button>
      </Link>
    );
  }

  return (
    <button {...commonButtonProps} disabled={disabled}>
      {buttonContent}
    </button>
  );
}
