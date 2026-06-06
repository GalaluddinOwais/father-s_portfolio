"use client";

import Image from "next/image";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { Icon } from "@/components/icon";
import { useLanguage, useLocalized } from "@/i18n/language-provider";
import { awards } from "@/data/academic";

export function Awards() {
  const { t } = useLanguage();
  const loc = useLocalized();
  const [featured, ...rest] = awards;

  return (
    <section id="awards" className="section-container">
      <SectionHeading
        eyebrow={t.awards.eyebrow}
        title={t.awards.title}
        subtitle={t.awards.subtitle}
      />

      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        {/* Featured award */}
        <Reveal>
          <div className="relative flex h-full min-h-[18rem] flex-col justify-center overflow-hidden rounded-3xl border border-medical-200 bg-navy-900 p-8 text-white shadow-lg dark:border-navy-700">
            {/* Background: 1st-place rosette (kept in natural orientation). */}
            <Image
              src="/1st_place.jpg"
              alt=""
              aria-hidden
              fill
              sizes="(max-width: 1024px) 100vw, 600px"
              className="object-cover"
            />
            {/* Transparent gradient overlay — flips per direction so the opaque
                (readable) side is always behind the text. */}
            <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/75 to-navy-900/20 rtl:bg-gradient-to-l" />
            <div className="relative">
              <h3 className="text-2xl font-bold">{t.awards.featuredTitle}</h3>
              <p className="mt-2 text-white/90">{t.awards.featuredFor}</p>
              <p className="mt-1 text-white/85">{t.awards.featuredOrg}</p>
              <span className="mt-4 inline-block rounded-full bg-white/20 px-4 py-1.5 text-sm font-semibold backdrop-blur-sm">
                {featured.year}
              </span>
            </div>
          </div>
        </Reveal>

        {/* Other achievements */}
        <RevealGroup className="grid gap-4">
          {rest.map((award) => (
            <RevealItem key={award.title.en}>
              <div className="hover-lift flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-medical-700 dark:text-medical-300">
                  <Icon name={award.icon} className="size-5" />
                </span>
                <div>
                  <h3 className="font-semibold text-foreground">
                    {loc(award.title)}
                  </h3>
                  {award.organization && (
                    <p className="text-sm text-muted-foreground">
                      {loc(award.organization)}
                      {award.year ? ` · ${award.year}` : ""}
                    </p>
                  )}
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
