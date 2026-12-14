"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface AccordionContextValue {
  type: "single" | "multiple";
  collapsible: boolean;
  openValues: string[];
  toggle: (value: string) => void;
}

const AccordionContext = React.createContext<AccordionContextValue | null>(null);
const AccordionItemContext = React.createContext<{ value: string; open: boolean } | null>(null);

export interface AccordionProps extends React.HTMLAttributes<HTMLDivElement> {
  type?: "single" | "multiple";
  collapsible?: boolean;
  defaultValue?: string | string[];
  value?: string | string[];
  onValueChange?: (value: string | string[]) => void;
}

export function Accordion({
  type = "single",
  collapsible = false,
  defaultValue,
  value,
  onValueChange,
  className,
  children,
  ...props
}: AccordionProps) {
  const normalize = (v?: string | string[]) => {
    if (v === undefined) return [];
    return Array.isArray(v) ? v : v ? [v] : [];
  };

  const [internal, setInternal] = React.useState<string[]>(() => normalize(defaultValue));
  const openValues = value !== undefined ? normalize(value) : internal;

  const toggle = React.useCallback(
    (itemValue: string) => {
      const isOpen = openValues.includes(itemValue);
      let next: string[];

      if (type === "single") {
        if (isOpen) {
          next = collapsible ? [] : openValues;
        } else {
          next = [itemValue];
        }
      } else {
        next = isOpen
          ? openValues.filter((v) => v !== itemValue)
          : [...openValues, itemValue];
      }

      if (value === undefined) {
        setInternal(next);
      }
      if (onValueChange) {
        onValueChange(type === "single" ? (next[0] ?? "") : next);
      }
    },
    [collapsible, onValueChange, openValues, type, value]
  );

  return (
    <AccordionContext.Provider value={{ type, collapsible, openValues, toggle }}>
      <div className={cn("w-full", className)} {...props}>
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

export interface AccordionItemProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}

export function AccordionItem({ value, className, children, ...props }: AccordionItemProps) {
  const ctx = React.useContext(AccordionContext);
  const open = ctx ? ctx.openValues.includes(value) : false;

  return (
    <AccordionItemContext.Provider value={{ value, open }}>
      <div
        data-state={open ? "open" : "closed"}
        className={cn("faq3-item border-b border-border", className)}
        {...props}
      >
        {children}
      </div>
    </AccordionItemContext.Provider>
  );
}

export interface AccordionTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export function AccordionTrigger({
  className,
  children,
  onClick,
  ...props
}: AccordionTriggerProps) {
  const acc = React.useContext(AccordionContext);
  const item = React.useContext(AccordionItemContext);
  const open = item?.open ?? false;

  return (
    <h3 className="faq3-trigger-heading flex">
      <button
        type="button"
        aria-expanded={open}
        data-state={open ? "open" : "closed"}
        onClick={(e) => {
          onClick?.(e);
          if (acc && item) acc.toggle(item.value);
        }}
        className={cn(
          "faq3-trigger flex flex-1 items-center justify-between gap-4 py-4 text-left font-medium transition-all",
          className
        )}
        {...props}
      >
        {children}
        <ChevronDown
          className={cn(
            "faq3-chevron h-5 w-5 shrink-0 transition-transform duration-200",
            open && "rotate-180"
          )}
          aria-hidden="true"
        />
      </button>
    </h3>
  );
}

export interface AccordionContentProps extends React.HTMLAttributes<HTMLDivElement> {}

export function AccordionContent({
  className,
  children,
  ...props
}: AccordionContentProps) {
  const item = React.useContext(AccordionItemContext);
  const open = item?.open ?? false;

  return (
    <div
      role="region"
      data-state={open ? "open" : "closed"}
      className={cn(
        "faq3-content-wrap grid transition-[grid-template-rows,opacity] duration-200 ease-out",
        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
      )}
      aria-hidden={!open}
    >
      <div className="overflow-hidden">
        <div className={cn("pb-4 pt-0 text-sm", className)} {...props}>
          {children}
        </div>
      </div>
    </div>
  );
}
