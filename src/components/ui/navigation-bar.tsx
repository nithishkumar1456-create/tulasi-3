import React, { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { BreatheButton } from "@/components/ui/breathe-button";

const desktopNavigationLinks = [
  { href: "#doctor-heading", label: "Dr. Anu Yadav" },
  { href: "#conditions", label: "Concerns" },
  { href: "#opd-steps-root", label: "OPD Visit" },
  { href: "#location-heading", label: "Location" },
  { href: "#faq-heading", label: "FAQ" },
];

const mobileNavigationLinks = [
  { href: "#doctor-heading", label: "Dr. Anu Yadav" },
  { href: "#conditions", label: "Concerns" },
  { href: "#when-help", label: "When to Consult" },
  { href: "#opd-steps-root", label: "OPD Visit" },
  { href: "#comparison", label: "Comparison" },
  { href: "#clinic-gallery", label: "Clinic" },
  { href: "#location-heading", label: "Location" },
  { href: "#faq-heading", label: "FAQ" },
];

export function NavigationBar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("#doctor-heading");

  useEffect(() => {
    const targets = desktopNavigationLinks
      .map((item) => ({
        href: item.href,
        el: document.querySelector(item.href),
      }))
      .filter((item): item is { href: string; el: Element } => Boolean(item.el));

    if (!targets.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const match = targets.find((t) => t.el === visible[0].target);
          if (match) setActiveHref(match.href);
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0.05, 0.25, 0.5] }
    );

    targets.forEach((t) => observer.observe(t.el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="container topbar__inner flex h-16 items-center justify-between gap-3">
      {/* Left side: Mobile hamburger + Brand + Desktop NavigationMenu */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        {/* Mobile menu trigger */}
        <Popover open={mobileOpen} onOpenChange={setMobileOpen}>
          <PopoverTrigger asChild>
            <Button
              className="group size-9 shrink-0 lg:hidden"
              variant="ghost"
              size="icon"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              <svg
                className="pointer-events-none text-[#142D6B]"
                width={18}
                height={18}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M4 12L20 12"
                  className="origin-center -translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-x-0 group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[315deg]"
                />
                <path
                  d="M4 12H20"
                  className="origin-center transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.8)] group-aria-expanded:rotate-45"
                />
                <path
                  d="M4 12H20"
                  className="origin-center translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[135deg]"
                />
              </svg>
            </Button>
          </PopoverTrigger>
          <PopoverContent align="start" className="w-56 p-1.5 lg:hidden">
            <NavigationMenu className="max-w-none w-full" aria-label="Mobile navigation">
              <NavigationMenuList className="w-full flex-col items-stretch gap-0.5">
                {mobileNavigationLinks.map((link) => (
                  <NavigationMenuItem key={link.href} className="w-full">
                    <NavigationMenuLink
                      href={link.href}
                      active={activeHref === link.href}
                      className="nav-link-item w-full py-2 px-3"
                      onClick={() => {
                        setActiveHref(link.href);
                        setMobileOpen(false);
                      }}
                    >
                      {link.label}
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ))}
                <li className="mt-1.5 border-t border-[#E6ECF5] pt-2 px-1 flex flex-col gap-1.5 sm:hidden">
                  <Button asChild size="sm" className="nav-btn-primary w-full">
                    <a href="#book" onClick={() => setMobileOpen(false)}>
                      Book OPD
                    </a>
                  </Button>
                </li>
              </NavigationMenuList>
            </NavigationMenu>
          </PopoverContent>
        </Popover>

        {/* Brand + Desktop NavigationMenu */}
        <div className="flex items-center gap-5 xl:gap-7 min-w-0">
          <a
            href="#crowd-hero-root"
            className="nav-brand flex items-center gap-2.5 shrink-0 no-underline text-[#142D6B] hover:opacity-90 transition-opacity"
            aria-label="Tulasi Healthcare Home"
          >
            <picture className="flex items-center shrink-0">
              <source srcSet="/assets/img/tulasi-logo.webp" type="image/webp" />
              <img
                src="/assets/img/tulasi-logo.png"
                alt="Tulasi Healthcare logo"
                width={36}
                height={36}
                className="size-9 object-contain block"
                decoding="async"
              />
            </picture>
            <span className="font-bold text-[1rem] tracking-[-0.015em] text-[#142D6B] whitespace-nowrap">
              Tulasi Healthcare
            </span>
          </a>

          <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList className="gap-1">
              {desktopNavigationLinks.map((link) => (
                <NavigationMenuItem key={link.href}>
                  <NavigationMenuLink
                    active={activeHref === link.href}
                    href={link.href}
                    className="nav-link-item"
                    onClick={() => setActiveHref(link.href)}
                  >
                    {link.label}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </div>

      {/* Right side: Call + Book OPD + Breathe */}
      <div className="flex items-center gap-2 shrink-0">
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="nav-btn-ghost hidden md:inline-flex text-[#142D6B] font-semibold px-2.5 xl:px-3"
        >
          <a
            href="tel:+917707070001"
            data-conversion="call"
            data-config="phone-link"
            aria-label="Call Tulasi Healthcare JP Nagar clinic"
          >
            <Phone className="size-4 text-[#1C3C8C] shrink-0" aria-hidden="true" />
            <span className="hidden xl:inline tabular-nums" data-config="phone-display">
              +91 77070 70001
            </span>
            <span className="xl:hidden">Call</span>
          </a>
        </Button>

        <Button
          asChild
          size="sm"
          className="nav-btn-primary hidden sm:inline-flex px-4 font-semibold"
        >
          <a href="#book">Book OPD</a>
        </Button>

        <BreatheButton />
      </div>
    </div>
  );
}

export default NavigationBar;
