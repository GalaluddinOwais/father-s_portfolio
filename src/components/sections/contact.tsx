"use client";

import * as React from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { Reveal } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { useLanguage, useLocalized } from "@/i18n/language-provider";
import { profile } from "@/data/profile";

export function Contact() {
  const { t } = useLanguage();
  const loc = useLocalized();
  const [submitted, setSubmitted] = React.useState(false);

  const cards = [
    { icon: Phone, label: t.contact.phone, value: profile.phone },
    { icon: Mail, label: t.contact.email, value: profile.email },
    { icon: MapPin, label: t.contact.office, value: loc(profile.office) },
  ];

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Frontend-only demo: no network request.
    setSubmitted(true);
  }

  return (
    <section id="contact" className="section-container">
      <SectionHeading
        eyebrow={t.contact.eyebrow}
        title={t.contact.title}
        subtitle={t.contact.subtitle}
      />

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Contact info + map */}
        <Reveal className="space-y-4">
          {cards.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-medical-700 dark:text-medical-300">
                <Icon className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {label}
                </p>
                <p className="break-words text-sm font-medium text-foreground">
                  {value}
                </p>
              </div>
            </div>
          ))}

          {/* Embedded Google Map */}
          <a
            href={profile.map.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block overflow-hidden rounded-2xl border border-border shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={`${t.contact.mapTitle} — ${loc(profile.office)}`}
          >
            <iframe
              src={profile.map.embed}
              title={t.contact.mapTitle}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="aspect-[16/10] w-full border-0"
            />
            {/* Open-in-Maps chip */}
            <span className="pointer-events-none absolute bottom-3 end-3 inline-flex items-center gap-1.5 rounded-full bg-background/90 px-3 py-1.5 text-xs font-semibold text-foreground shadow backdrop-blur transition-colors group-hover:text-medical-700 dark:group-hover:text-medical-300">
              <MapPin className="size-3.5" />
              {t.contact.mapTitle}
            </span>
          </a>
        </Reveal>

        {/* Inquiry form */}
        <Reveal delay={0.1}>
          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
            noValidate
          >
            <h3 className="text-lg font-semibold text-foreground">
              {t.contact.formTitle}
            </h3>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="name" className="text-sm font-medium text-foreground">
                  {t.contact.formName}
                </label>
                <Input
                  id="name"
                  name="name"
                  required
                  placeholder={t.contact.formNamePlaceholder}
                  autoComplete="name"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="email" className="text-sm font-medium text-foreground">
                  {t.contact.formEmail}
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder={t.contact.formEmailPlaceholder}
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="subject" className="text-sm font-medium text-foreground">
                {t.contact.formSubject}
              </label>
              <Input
                id="subject"
                name="subject"
                required
                placeholder={t.contact.formSubjectPlaceholder}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="message" className="text-sm font-medium text-foreground">
                {t.contact.formMessage}
              </label>
              <Textarea
                id="message"
                name="message"
                required
                placeholder={t.contact.formMessagePlaceholder}
              />
            </div>

            <Button type="submit" size="lg" className="w-full">
              <Send className="size-4" />
              {t.contact.formSubmit}
            </Button>

            {submitted && (
              <p
                role="status"
                className="rounded-lg bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400"
              >
                {t.contact.formSuccess}
              </p>
            )}
            <p className="text-center text-xs text-muted-foreground">
              {t.contact.formNote}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
