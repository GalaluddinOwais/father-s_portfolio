"use client";

import { RevealGroup, RevealItem } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { Icon } from "@/components/icon";
import { useLanguage, useLocalized } from "@/i18n/language-provider";
import { thesisStats } from "@/data/academic";

export function Thesis() {
  const { t } = useLanguage();
  const loc = useLocalized();

  return (
    <section
      id="thesis"
      className="section-container bg-secondary/40 dark:bg-card/30"
    >
      <SectionHeading
        eyebrow={t.thesis.eyebrow}
        title={t.thesis.title}
        subtitle={t.thesis.subtitle}
      />

      <RevealGroup className="grid gap-6 md:grid-cols-3">
        {thesisStats.map((item) => (
          <RevealItem key={item.label.en}>
            <div className="hover-lift flex h-full flex-col items-center gap-4 rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
              <span className="flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-medical-500 to-medical-700 text-white shadow-md">
                <Icon name={item.icon} className="size-8" />
              </span>
              <h3 className="text-lg font-semibold text-foreground">
                {loc(item.label)}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {loc(item.description)}
              </p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
