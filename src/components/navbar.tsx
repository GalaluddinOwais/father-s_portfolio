"use client";

import * as React from "react";
import Link from "next/link";
import { FileText, Menu, X, Microscope } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useLanguage } from "@/i18n/language-provider";

const sections = [
  "about",
  "education",
  "expertise",
  "vaccines",
  "projects",
  "publications",
  "contact",
] as const;

export function Navbar() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState<string>("");

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track active section for nav highlight.
  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const navLabels = t.nav as Record<string, string>;

  return (
    <header
      className={cn(
        "no-print fixed inset-x-0 top-0 z-50 border-b border-border bg-background transition-shadow duration-300",
        scrolled && "shadow-sm"
      )}
    >
      <nav className="container mx-auto flex h-16 items-center justify-between px-6">
        {/* Brand */}
        <Link
          href="/#home"
          className="flex items-center gap-2 font-bold text-foreground"
          onClick={() => setOpen(false)}
        >
          <span className="flex size-9 items-center justify-center rounded-lg bg-gradient-to-br from-medical-500 to-medical-700 text-white shadow-sm">
            <Microscope className="size-5" />
          </span>
          <span className="hidden text-sm leading-tight sm:block">
            {t.hero.role}
            <span className="block text-xs font-normal text-muted-foreground">
              {t.hero.center}
            </span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {sections.map((id) => (
            <li key={id}>
              <a
                href={`/#${id}`}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground",
                  active === id && "bg-accent text-accent-foreground"
                )}
              >
                {navLabels[id]}
              </a>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>
          <ThemeToggle />
          <Button asChild size="sm" className="hidden md:inline-flex">
            <Link href="/cv">
              <FileText className="size-4" />
              {t.nav.cv}
            </Link>
          </Button>

          {/* Mobile toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={cn(
          "overflow-hidden border-t border-border bg-background/95 backdrop-blur-md transition-[max-height] duration-300 lg:hidden",
          open ? "max-h-[32rem]" : "max-h-0 border-t-0"
        )}
      >
        <ul className="container mx-auto flex flex-col gap-1 px-6 py-4">
          {sections.map((id) => (
            <li key={id}>
              <a
                href={`/#${id}`}
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
              >
                {navLabels[id]}
              </a>
            </li>
          ))}
          <li className="mt-2 flex items-center gap-2">
            <LanguageSwitcher />
            <Button asChild size="sm" className="flex-1">
              <Link href="/cv" onClick={() => setOpen(false)}>
                <FileText className="size-4" />
                {t.nav.cv}
              </Link>
            </Button>
          </li>
        </ul>
      </div>
    </header>
  );
}
