"use client";

import { RevealGroup, RevealItem } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { Icon } from "@/components/icon";
import { useLanguage, useLocalized } from "@/i18n/language-provider";
import { expertiseFields } from "@/data/expertise";

export function Expertise() {
  const { t } = useLanguage();
  const loc = useLocalized();

  return (
    <section id="expertise" className="section-container">
      <SectionHeading
        eyebrow={t.expertise.eyebrow}
        title={t.expertise.title}
        subtitle={t.expertise.subtitle}
      />

      <RevealGroup
        className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
        stagger={0.05}
      >
        {expertiseFields.map((field) => (
          <RevealItem key={field.title.en}>
            <div className="group hover-lift h-full rounded-2xl border border-border bg-card p-6 shadow-sm">
              <span className="mb-4 flex size-12 items-center justify-center rounded-xl bg-accent text-medical-700 transition-colors group-hover:bg-medical-600 group-hover:text-white dark:text-medical-300">
                <Icon name={field.icon} className="size-6" />
              </span>
              <h3 className="mb-1.5 text-base font-semibold text-foreground">
                {loc(field.title)}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {loc(field.description)}
              </p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
