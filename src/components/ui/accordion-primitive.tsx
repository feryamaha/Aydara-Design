"use client";
import * as React from "react";

type AccordionType = "single" | "multiple";

type AccordionContextValue = {
  openItems: Set<string>;
  type: AccordionType;
  collapsible: boolean;
  toggleItem: (value: string) => void;
};

const AccordionContext = React.createContext<AccordionContextValue | null>(null);
const ItemValueContext = React.createContext<string | undefined>(undefined);

type RootBaseProps = React.PropsWithChildren<{
  type?: AccordionType;
  collapsible?: boolean;
  defaultValue?: string | string[];
  onValueChange?: (value: string | string[]) => void;
}>;

type RootProps = RootBaseProps & React.HTMLAttributes<HTMLDivElement>;
export function Root({
  type = "single",
  collapsible = true,
  defaultValue,
  onValueChange,
  className,
  children,
  ...props
}: RootProps) {
  const initialize = React.useCallback(() => {
    const initial = new Set<string>();
    if (typeof defaultValue === "string") {
      if (defaultValue) initial.add(defaultValue);
    } else if (Array.isArray(defaultValue)) {
      for (const v of defaultValue) if (v) initial.add(v);
    }
    return initial;
  }, [defaultValue]);

  const [openItems, setOpenItems] = React.useState<Set<string>>(initialize);

  const toggleItem = (value: string) => {
    setOpenItems((prev) => {
      const next = new Set(prev);
      const isOpen = next.has(value);

      if (type === "single") {
        if (isOpen) {
          if (collapsible) next.delete(value);
        } else {
          next.clear();
          next.add(value);
        }
      } else {
        if (isOpen) next.delete(value);
        else next.add(value);
      }

      if (onValueChange) {
        onValueChange(type === "single" ? (next.values().next().value ?? "") : Array.from(next));
      }

      return next;
    });
  };
  return (
    <AccordionContext.Provider value={{ openItems, type, collapsible, toggleItem }}>
      <div className={className} {...props}>{children}</div>
    </AccordionContext.Provider>
  );
}

export const Header = ({
  className,
  children,
}: React.PropsWithChildren<{ className?: string }>) => (
  <div className={className}>{children}</div>
);

export const Item = React.forwardRef<
  HTMLDivElement,
  React.PropsWithChildren<{ className?: string; value?: string }>
>(({ className, children, value }, ref) => (
  <ItemValueContext.Provider value={value}>
    <div ref={ref} className={className}>
      {children}
    </div>
  </ItemValueContext.Provider>
));
Item.displayName = "Item";

export const Trigger = React.forwardRef<
  HTMLButtonElement,
  React.PropsWithChildren<{ className?: string; value?: string }>
>(({ className, children, value }, ref) => {
  const ctx = React.useContext(AccordionContext);
  const itemValue = React.useContext(ItemValueContext);
  const resolvedValue = value ?? itemValue ?? "item";
  const open = !!ctx?.openItems.has(resolvedValue);
  const label =
    typeof children === "string"
      ? children
      : Array.isArray(children)
      ? children.filter((c) => typeof c === "string").join(" ")
      : undefined;
  return (
    <button
      ref={ref}
      className={className}
      data-state={open ? "open" : "closed"}
      onClick={() => ctx?.toggleItem(resolvedValue)}
      type="button"
      aria-label={label}
    >
      {children}
    </button>
  );
});
Trigger.displayName = "Trigger";

export const Content = React.forwardRef<
  HTMLDivElement,
  React.PropsWithChildren<{ className?: string; value?: string }>
>(({ className, children, value }, ref) => {
  const ctx = React.useContext(AccordionContext);
  const itemValue = React.useContext(ItemValueContext);
  const resolvedValue = value ?? itemValue ?? "item";
  const open = !!ctx?.openItems.has(resolvedValue);
  return (
    <div ref={ref} className={className} data-state={open ? "open" : "closed"}>
      {children}
    </div>
  );
});
Content.displayName = "Content";
