"use client";

import { Beaker, CheckCircle2, Droplets } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { useLanguage, useLocalized } from "@/i18n/language-provider";
import { vaccineGroups } from "@/data/vaccines";

export function Vaccines() {
  const { t } = useLanguage();
  const loc = useLocalized();

  const meta = {
    live: {
      title: t.vaccines.live,
      desc: t.vaccines.liveDesc,
      icon: Droplets,
      accent: "from-medical-500 to-medical-700",
    },
    inactivated: {
      title: t.vaccines.inactivated,
      desc: t.vaccines.inactivatedDesc,
      icon: Beaker,
      accent: "from-navy-600 to-navy-800",
    },
  } as const;

  return (
    <section
      id="vaccines"
      className="section-container bg-secondary/40 dark:bg-card/30"
    >
      <SectionHeading
        eyebrow={t.vaccines.eyebrow}
        title={t.vaccines.title}
        subtitle={t.vaccines.subtitle}
      />

      <div className="grid gap-8 lg:grid-cols-2">
        {vaccineGroups.map((group) => {
          const m = meta[group.type];
          const GroupIcon = m.icon;
          return (
            <Reveal key={group.type}>
              <div className="h-full overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                <div
                  className={`flex items-center gap-4 bg-gradient-to-r ${m.accent} p-6 text-white`}
                >
                  <span className="flex size-12 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
                    <GroupIcon className="size-6" />
                  </span>
                  <div>
                    <h3 className="text-xl font-bold">{m.title}</h3>
                    <p className="text-sm text-white/80">{m.desc}</p>
                  </div>
                </div>
                <RevealGroup
                  className="grid grid-cols-1 gap-2 p-6 sm:grid-cols-2"
                  stagger={0.04}
                >
                  {group.items.map((item) => (
                    <RevealItem key={item.en}>
                      <div className="flex items-center gap-2.5 rounded-lg border border-border bg-background/60 px-3 py-2.5">
                        <CheckCircle2 className="size-4 shrink-0 text-medical-600 dark:text-medical-400" />
                        <span className="text-sm font-medium text-foreground">
                          {loc(item)}
                        </span>
                      </div>
                    </RevealItem>
                  ))}
                </RevealGroup>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
