"use client";

import Link from "next/link";
import { ArrowLeft, Download, Mail, MapPin, Phone, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useLanguage, useLocalized } from "@/i18n/language-provider";
import { careerSteps, education, profile } from "@/data/profile";
import { expertiseFields } from "@/data/expertise";
import { vaccineGroups } from "@/data/vaccines";
import { projects } from "@/data/projects";
import { awards, memberships, trainingItems } from "@/data/academic";
import { publications } from "@/data/publications";

function CvSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="print-break mb-7">
      <h2 className="mb-3 border-b-2 border-medical-600 pb-1 text-sm font-bold uppercase tracking-wider text-medical-700 dark:text-medical-300">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function CvContent() {
  const { t } = useLanguage();
  const loc = useLocalized();

  return (
    <div className="min-h-screen bg-muted/40 py-10 print:bg-white print:py-0">
      {/* Toolbar (hidden on print) */}
      <div className="no-print container mx-auto mb-6 flex flex-wrap items-center justify-between gap-3 px-6">
        <Button asChild variant="ghost" size="sm">
          <Link href="/">
            <ArrowLeft className="size-4 rtl:rotate-180" />
            {t.cv.backHome}
          </Link>
        </Button>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <Button size="sm" onClick={() => window.print()}>
            <Printer className="size-4" />
            {t.cv.print}
          </Button>
          <Button size="sm" variant="navy" onClick={() => window.print()}>
            <Download className="size-4" />
            {t.cv.download}
          </Button>
        </div>
      </div>

      {/* CV sheet */}
      <article className="container mx-auto max-w-3xl rounded-2xl bg-white p-8 text-navy-900 shadow-lg print:max-w-none print:rounded-none print:p-0 print:shadow-none sm:p-12 dark:bg-card dark:text-card-foreground print:dark:bg-white print:dark:text-black">
        {/* Header */}
        <header className="mb-7 border-b-2 border-navy-800 pb-5">
          <h1 className="text-2xl font-bold sm:text-3xl">{loc(profile.name)}</h1>
          <p className="mt-1 font-semibold text-medical-700 dark:text-medical-400 print:text-medical-700">
            {t.hero.role} — {t.hero.institute}
          </p>
          <p className="text-sm text-muted-foreground print:text-gray-600">
            {t.hero.center}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground print:text-gray-700">
            <span className="inline-flex items-center gap-1.5">
              <Phone className="size-3.5" /> {profile.phone}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Mail className="size-3.5" /> {profile.email}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5" /> {loc(profile.office)}
            </span>
          </div>
        </header>

        {/* Profile */}
        <CvSection title={t.cv.sections.profile}>
          <p className="text-sm leading-relaxed">{t.about.p1}</p>
          <p className="mt-2 text-sm leading-relaxed">{t.about.p2}</p>
        </CvSection>

        {/* Education */}
        <CvSection title={t.cv.sections.education}>
          <ul className="space-y-2">
            {education.map((e) => (
              <li key={e.year} className="text-sm">
                <span className="font-semibold">{loc(e.degree)}</span>{" "}
                <span className="text-muted-foreground print:text-gray-600">
                  — {loc(e.university)}, {e.year}
                </span>
                {e.specialization && (
                  <span className="text-muted-foreground print:text-gray-600">
                    {" "}
                    ({t.education.specialization}: {loc(e.specialization)})
                  </span>
                )}
              </li>
            ))}
          </ul>
        </CvSection>

        {/* Experience */}
        <CvSection title={t.cv.sections.experience}>
          <ul className="space-y-1.5">
            {[...careerSteps].reverse().map((s) => (
              <li key={s.year} className="flex gap-3 text-sm">
                <span className="w-12 shrink-0 font-semibold text-medical-700 dark:text-medical-400 print:text-medical-700">
                  {s.year}
                </span>
                <span>{loc(s.title)}</span>
              </li>
            ))}
          </ul>
        </CvSection>

        {/* Expertise */}
        <CvSection title={t.cv.sections.expertise}>
          <p className="text-sm leading-relaxed">
            {expertiseFields.map((f) => loc(f.title)).join(" · ")}
          </p>
        </CvSection>

        {/* Vaccines */}
        <CvSection title={t.cv.sections.vaccines}>
          {vaccineGroups.map((g) => (
            <div key={g.type} className="mb-2">
              <span className="text-sm font-semibold">
                {g.type === "live" ? t.vaccines.live : t.vaccines.inactivated}:
              </span>{" "}
              <span className="text-sm text-muted-foreground print:text-gray-700">
                {g.items.map((i) => loc(i)).join(", ")}
              </span>
            </div>
          ))}
        </CvSection>

        {/* Projects */}
        <CvSection title={t.cv.sections.projects}>
          <ul className="list-inside list-disc space-y-1 text-sm">
            {projects.map((p) => (
              <li key={p.title.en}>{loc(p.title)}</li>
            ))}
          </ul>
        </CvSection>

        {/* Awards */}
        <CvSection title={t.cv.sections.awards}>
          <ul className="list-inside list-disc space-y-1 text-sm">
            {awards.map((a) => (
              <li key={a.title.en}>
                {loc(a.title)}
                {a.organization ? ` — ${loc(a.organization)}` : ""}
                {a.year ? ` (${a.year})` : ""}
              </li>
            ))}
          </ul>
        </CvSection>

        {/* Training */}
        <CvSection title={t.cv.sections.training}>
          <ul className="list-inside list-disc space-y-1 text-sm">
            {trainingItems.map((tr) => (
              <li key={tr.title.en}>{loc(tr.title)}</li>
            ))}
          </ul>
        </CvSection>

        {/* Memberships */}
        <CvSection title={t.cv.sections.memberships}>
          <ul className="list-inside list-disc space-y-1 text-sm">
            {memberships.map((m) => (
              <li key={m.name.en}>{loc(m.name)}</li>
            ))}
          </ul>
        </CvSection>

        {/* Publications */}
        <CvSection title={t.cv.sections.publications}>
          <ol className="space-y-1.5 text-sm">
            {publications.map((p) => (
              <li key={p.id} className="leading-snug">
                {loc(p.authors)} ({p.year}). <em>{loc(p.title)}</em>.{" "}
                {loc(p.journal)}.
              </li>
            ))}
          </ol>
        </CvSection>
      </article>
    </div>
  );
}
