import * as React from "react";
import { cn } from "@/lib/utils";

export interface NavigationMenuProps extends React.HTMLAttributes<HTMLElement> {}

export function NavigationMenu({ className, children, ...props }: NavigationMenuProps) {
  return (
    <nav
      aria-label={props["aria-label"] ?? "Primary navigation"}
      className={cn("relative flex max-w-max items-center", className)}
      {...props}
    >
      {children}
    </nav>
  );
}

export function NavigationMenuList({
  className,
  ...props
}: React.HTMLAttributes<HTMLUListElement>) {
  return (
    <ul
      className={cn("flex list-none items-center gap-1 m-0 p-0", className)}
      {...props}
    />
  );
}

export function NavigationMenuItem({
  className,
  ...props
}: React.LiHTMLAttributes<HTMLLIElement>) {
  return <li className={cn("list-none", className)} {...props} />;
}

export interface NavigationMenuLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  active?: boolean;
}

export function NavigationMenuLink({
  className,
  active = false,
  ...props
}: NavigationMenuLinkProps) {
  return (
    <a
      data-active={active ? "true" : undefined}
      aria-current={active ? "page" : undefined}
      className={cn(
        "inline-flex items-center rounded-md px-2.5 py-1.5 text-sm font-medium whitespace-nowrap no-underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3C8C]",
        active
          ? "bg-[#EEF2FB] text-[#1C3C8C]"
          : "text-[#52607A] hover:bg-[#F6F8FC] hover:text-[#1C3C8C]",
        className
      )}
      {...props}
    />
  );
}
