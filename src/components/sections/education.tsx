"use client";

import { GraduationCap } from "lucide-react";
import { RevealGroup, RevealItem } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { useLanguage, useLocalized } from "@/i18n/language-provider";
import { education } from "@/data/profile";

export function Education() {
  const { t } = useLanguage();
  const loc = useLocalized();

  return (
    <section
      id="education"
      className="section-container bg-secondary/40 dark:bg-card/30"
    >
      <SectionHeading
        eyebrow={t.education.eyebrow}
        title={t.education.title}
        subtitle={t.education.subtitle}
      />

      <RevealGroup className="mx-auto max-w-3xl space-y-6">
        {education.map((item) => (
          <RevealItem key={item.year}>
            <div className="hover-lift flex gap-5 rounded-2xl border border-border bg-card p-6 shadow-sm">
              <div className="flex flex-col items-center">
                <span className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-medical-500 to-medical-700 text-white shadow-sm">
                  <GraduationCap className="size-6" />
                </span>
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold text-foreground">
                    {loc(item.degree)}
                  </h3>
                  <Badge variant="accent">{item.year}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  {loc(item.faculty)} · {loc(item.university)}
                </p>
                {item.specialization && (
                  <p className="pt-1 text-sm">
                    <span className="font-medium text-medical-700 dark:text-medical-300">
                      {t.education.specialization}:
                    </span>{" "}
                    <span className="text-foreground">
                      {loc(item.specialization)}
                    </span>
                  </p>
                )}
              </div>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
