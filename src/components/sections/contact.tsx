"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { useLanguage, useLocalized } from "@/i18n/language-provider";
import { profile } from "@/data/profile";

export function Contact() {
  const { t } = useLanguage();
  const loc = useLocalized();

  const cards = [
    {
      icon: Phone,
      label: t.contact.phone,
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s+/g, "")}`,
    },
    {
      icon: Mail,
      label: t.contact.email,
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    {
      icon: MapPin,
      label: t.contact.office,
      value: loc(profile.office),
      href: profile.map.link,
    },
  ];

  return (
    <section id="contact" className="section-container">
      <SectionHeading
        eyebrow={t.contact.eyebrow}
        title={t.contact.title}
        subtitle={t.contact.subtitle}
      />

      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-2">
        {/* Contact info */}
        <Reveal className="space-y-4">
          {cards.map(({ icon: Icon, label, value, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="hover-lift flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
            </a>
          ))}
        </Reveal>

        {/* Embedded Google Map */}
        <Reveal delay={0.1}>
          <a
            href={profile.map.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block h-full min-h-[16rem] overflow-hidden rounded-2xl border border-border shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={`${t.contact.mapTitle} — ${loc(profile.office)}`}
          >
            <iframe
              src={profile.map.embed}
              title={t.contact.mapTitle}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[16rem] w-full border-0"
            />
            {/* Open-in-Maps chip */}
            <span className="pointer-events-none absolute bottom-3 end-3 inline-flex items-center gap-1.5 rounded-full bg-background/90 px-3 py-1.5 text-xs font-semibold text-foreground shadow backdrop-blur transition-colors group-hover:text-medical-700 dark:group-hover:text-medical-300">
              <MapPin className="size-3.5" />
              {t.contact.mapTitle}
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
