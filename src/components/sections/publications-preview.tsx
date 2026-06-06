"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, ExternalLink } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLanguage, useLocalized } from "@/i18n/language-provider";
import { publications } from "@/data/publications";

export function PublicationsPreview() {
  const { t } = useLanguage();
  const loc = useLocalized();
  const recent = publications.slice(0, 5);

  return (
    <section id="publications" className="section-container">
      <SectionHeading
        eyebrow={t.publications.eyebrow}
        title={t.publications.title}
        subtitle={t.publications.subtitle}
      />

      <div className="mx-auto max-w-4xl">
        <Reveal className="mb-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-2xl border border-medical-200 bg-accent p-5 dark:border-navy-700">
          <BookOpen className="size-7 shrink-0 text-medical-700 dark:text-medical-300" />
          <span className="text-3xl font-bold leading-none text-medical-700 dark:text-medical-300">
            {publications.length}+
          </span>
          <span className="text-lg font-semibold leading-none text-foreground">
            {t.publications.total}
          </span>
        </Reveal>

        <RevealGroup className="space-y-3">
          {recent.map((p) => (
            <RevealItem key={p.id}>
              <article className="hover-lift rounded-xl border border-border bg-card p-5 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-semibold leading-snug text-foreground">
                    {loc(p.title)}
                  </h3>
                  <Badge variant="accent" className="shrink-0">
                    {p.year}
                  </Badge>
                </div>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  {loc(p.journal)} · {loc(p.authors)}
                </p>
                <a
                  href={p.doi || "#"}
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-medical-700 hover:text-medical-900 dark:text-medical-300"
                  title="[PUBLICATION_LINK_PLACEHOLDER]"
                >
                  <ExternalLink className="size-3.5" />
                  {t.publications.viewDoi}
                </a>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-8 flex justify-center">
          <Button asChild size="lg" variant="navy">
            <Link href="/publications">
              {t.publications.viewAll}
              <ArrowRight className="size-4 rtl:rotate-180" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
