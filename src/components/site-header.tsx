"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { ProductTour } from "@/components/product-tour";
import { buttonVariants } from "@/components/ui/button";

const links = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Dashboard", href: "#dashboard" },
  { label: "Method", href: "#method" },
  { label: "FAQ", href: "#faq" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/8 bg-navy/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between px-5 sm:px-8">
        <a href="#top" aria-label="PreBuy Copilot home" className="rounded-lg">
          <BrandMark inverted />
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/68 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 sm:flex">
          <ProductTour
            label="Product tour"
            className="h-10 border-white/15 bg-white/5 px-4 text-white hover:bg-white/10"
          />
          <a
            href="#dashboard"
            className={buttonVariants({
              className:
                "h-10 rounded-full bg-amber px-4 text-navy hover:bg-amber/90",
            })}
          >
            Explore demo
            <ArrowUpRight className="size-4" />
          </a>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((value) => !value)}
          className="grid size-10 place-items-center rounded-full border border-white/15 text-white sm:hidden"
        >
          {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="overflow-hidden border-t border-white/8 bg-navy sm:hidden"
        >
          <nav aria-label="Mobile navigation" className="space-y-1 px-5 py-5">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between rounded-xl px-3 py-3 text-base font-medium text-white/80 hover:bg-white/5 hover:text-white"
              >
                {link.label}
                <ArrowUpRight className="size-4 text-mint" />
              </a>
            ))}
            <div className="flex gap-3 pt-3">
              <ProductTour
                label="Product tour"
                className="flex-1 border-white/15 bg-white/5 px-3 text-white hover:bg-white/10"
              />
              <a
                href="#dashboard"
                onClick={() => setMenuOpen(false)}
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-amber px-4 text-sm font-semibold text-navy"
              >
                Explore demo
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
