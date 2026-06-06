"use client";

import { RevealGroup, RevealItem } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { Icon } from "@/components/icon";
import { useLanguage, useLocalized } from "@/i18n/language-provider";
import { trainingItems } from "@/data/academic";

export function Training() {
  const { t } = useLanguage();
  const loc = useLocalized();

  return (
    <section
      id="training"
      className="section-container bg-secondary/40 dark:bg-card/30"
    >
      <SectionHeading
        eyebrow={t.training.eyebrow}
        title={t.training.title}
        subtitle={t.training.subtitle}
      />

      <div className="mx-auto max-w-3xl">
        <RevealGroup className="relative space-y-0 border-s-2 border-medical-200 ps-8 dark:border-navy-700">
          {trainingItems.map((item) => (
            <RevealItem key={item.title.en} className="relative pb-8 last:pb-0">
              <span className="absolute -start-[2.6rem] top-1 flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-medical-500 to-medical-700 text-white shadow ring-4 ring-background">
                <Icon name={item.icon} className="size-4" />
              </span>
              <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
                <h3 className="font-semibold text-foreground">
                  {loc(item.title)}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {loc(item.detail)}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
