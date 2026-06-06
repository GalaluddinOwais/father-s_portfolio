"use client";

import { Award, BookOpen, FlaskConical, Syringe } from "lucide-react";
import { CountUp, RevealGroup, RevealItem } from "@/components/motion";
import { useLanguage } from "@/i18n/language-provider";
import { stats } from "@/data/profile";

export function Stats() {
  const { t } = useLanguage();

  const items = [
    { icon: Award, value: stats.years, suffix: "+", label: t.stats.years },
    { icon: BookOpen, value: stats.publications, suffix: "+", label: t.stats.publications },
    { icon: Syringe, value: stats.vaccinePrograms, suffix: "+", label: t.stats.vaccines },
    { icon: FlaskConical, value: stats.projects, suffix: "", label: t.stats.projects },
  ];

  return (
    <section className="relative -mt-px bg-gradient-to-br from-navy-800 to-navy-900 py-16 text-white">
      <div className="container relative mx-auto px-6">
        <RevealGroup className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {items.map(({ icon: Icon, value, suffix, label }) => (
            <RevealItem
              key={label}
              className="flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm"
            >
              <Icon className="size-7 text-medical-300" />
              <div className="text-3xl font-bold md:text-4xl">
                <CountUp value={value} suffix={suffix} />
              </div>
              <p className="text-sm text-navy-200">{label}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
