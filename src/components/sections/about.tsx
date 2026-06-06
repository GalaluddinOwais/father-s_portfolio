"use client";

import {
  BriefcaseMedical,
  Bird,
  Factory,
  Users,
} from "lucide-react";
import { Reveal } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { useLanguage, useLocalized } from "@/i18n/language-provider";
import { careerSteps } from "@/data/profile";

export function About() {
  const { t } = useLanguage();
  const loc = useLocalized();

  const highlights = [
    { icon: BriefcaseMedical, label: t.about.highlights.virology },
    { icon: Bird, label: t.about.highlights.poultry },
    { icon: Factory, label: t.about.highlights.production },
    { icon: Users, label: t.about.highlights.leadership },
  ];

  return (
    <section id="about" className="section-container">
      <SectionHeading
        eyebrow={t.about.eyebrow}
        title={t.about.title}
        subtitle={t.about.lead}
      />

      <div className="grid gap-12 lg:grid-cols-2">
        {/* Bio + highlights */}
        <Reveal className="space-y-6">
          <p className="text-base leading-relaxed text-muted-foreground">
            {t.about.p1}
          </p>
          <p className="text-base leading-relaxed text-muted-foreground">
            {t.about.p2}
          </p>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {highlights.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-sm"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <Icon className="size-5" />
                </span>
                <span className="text-sm font-medium text-foreground">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Career timeline */}
        <Reveal delay={0.1}>
          <h3 className="mb-6 text-lg font-semibold text-foreground">
            {t.about.timelineTitle}
          </h3>
          <ol className="relative space-y-6 border-s-2 border-medical-200 ps-6 dark:border-navy-700">
            {careerSteps.map((step, i) => (
              <li key={step.year} className="relative">
                <span
                  className={`absolute -start-[1.95rem] top-1 flex size-4 items-center justify-center rounded-full ring-4 ring-background ${
                    i === careerSteps.length - 1
                      ? "bg-medical-600"
                      : "bg-medical-300 dark:bg-medical-500"
                  }`}
                />
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-bold text-medical-700 dark:text-medical-300">
                    {step.year}
                  </span>
                  <span className="text-base font-medium text-foreground">
                    {loc(step.title)}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
