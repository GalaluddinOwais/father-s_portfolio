"use client";

import { RevealGroup, RevealItem } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { Icon } from "@/components/icon";
import { useLanguage, useLocalized } from "@/i18n/language-provider";
import { projects } from "@/data/projects";

export function Projects() {
  const { t } = useLanguage();
  const loc = useLocalized();

  return (
    <section id="projects" className="section-container">
      <SectionHeading
        eyebrow={t.projects.eyebrow}
        title={t.projects.title}
        subtitle={t.projects.subtitle}
      />

      <RevealGroup className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <RevealItem key={project.title.en}>
            <article className="group hover-lift flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
              <span className="flex size-12 items-center justify-center rounded-xl bg-medical-600 text-white shadow-sm">
                <Icon name={project.icon} className="size-6" />
              </span>
              <div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  {loc(project.title)}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {loc(project.description)}
                </p>
              </div>
            </article>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
