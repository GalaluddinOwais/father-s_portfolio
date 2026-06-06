"use client";

import { Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/language-provider";

export function LanguageSwitcher() {
  const { locale, toggleLocale } = useLanguage();

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleLocale}
      aria-label={locale === "en" ? "التبديل إلى العربية" : "Switch to English"}
      className="gap-2 font-semibold"
    >
      <Languages className="size-4" />
      <span>{locale === "en" ? "العربية" : "EN"}</span>
    </Button>
  );
}
