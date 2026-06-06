"use client";

import Image from "next/image";
import { RevealGroup, RevealItem } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { Icon } from "@/components/icon";
import { useLanguage, useLocalized } from "@/i18n/language-provider";
import { memberships } from "@/data/academic";

export function Memberships() {
  const { t } = useLanguage();
  const loc = useLocalized();

  return (
    <section id="memberships" className="section-container">
      <SectionHeading
        eyebrow={t.memberships.eyebrow}
        title={t.memberships.title}
        subtitle={t.memberships.subtitle}
      />

      <RevealGroup className="mx-auto grid max-w-3xl gap-6 sm:grid-cols-2">
        {memberships.map((m) => (
          <RevealItem key={m.name.en}>
            <div className="hover-lift flex h-full flex-col items-center gap-4 rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
              {m.logo ? (
                <span className="flex size-20 items-center justify-center rounded-2xl bg-white p-2 shadow-sm ring-1 ring-black/5">
                  <Image
                    src={m.logo}
                    alt={loc(m.name)}
                    width={72}
                    height={72}
                    className="h-full w-full object-contain"
                  />
                </span>
              ) : (
                <span className="flex size-14 items-center justify-center rounded-2xl bg-accent text-medical-700 dark:text-medical-300">
                  <Icon name={m.icon} className="size-7" />
                </span>
              )}
              <h3 className="text-lg font-semibold text-foreground">
                {loc(m.name)}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {loc(m.description)}
              </p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
