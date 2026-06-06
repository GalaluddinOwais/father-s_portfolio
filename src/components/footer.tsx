"use client";

import Link from "next/link";
import { Facebook, Linkedin, Microscope } from "lucide-react";
import { useLanguage, useLocalized } from "@/i18n/language-provider";
import { profile } from "@/data/profile";

const socialLinks = [
  { key: "facebook", label: "Facebook", icon: Facebook, href: profile.social.facebook },
  { key: "linkedin", label: "LinkedIn", icon: Linkedin, href: profile.social.linkedin },
];

const quickLinks = ["about", "expertise", "publications", "contact"] as const;

export function Footer() {
  const { t } = useLanguage();
  const loc = useLocalized();
  const year = 2026;
  const navLabels = t.nav as Record<string, string>;

  return (
    <footer className="no-print border-t border-border bg-navy-900 text-navy-100">
      <div className="container mx-auto px-6 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Identity + quote */}
          <div className="md:col-span-1">
            <div className="mb-4 flex items-center gap-2">
              <span className="flex size-9 items-center justify-center rounded-lg bg-medical-600 text-white">
                <Microscope className="size-5" />
              </span>
              <span className="font-bold text-white">{loc(profile.shortName)}</span>
            </div>
            <p className="text-sm italic leading-relaxed text-navy-200">
              {t.footer.quote}
            </p>
            <p className="mt-3 text-xs text-navy-300">{t.footer.role}</p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-navy-300">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((id) => (
                <li key={id}>
                  <a
                    href={`/#${id}`}
                    className="text-navy-200 transition-colors hover:text-medical-300"
                  >
                    {navLabels[id]}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href="/publications"
                  className="text-navy-200 transition-colors hover:text-medical-300"
                >
                  {t.nav.publications}
                </Link>
              </li>
              <li>
                <Link
                  href="/cv"
                  className="text-navy-200 transition-colors hover:text-medical-300"
                >
                  {t.nav.cv}
                </Link>
              </li>
            </ul>
          </div>

          {/* Social / connect */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-navy-300">
              {t.footer.connect}
            </h3>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map(({ key, label, icon: Icon, href }) => (
                <a
                  key={key}
                  href={href.startsWith("[") ? "#" : href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={`${label} — ${href}`}
                  className="flex size-11 items-center justify-center rounded-lg border border-navy-700 bg-navy-800 text-navy-200 transition-all hover:border-medical-500 hover:text-medical-300"
                >
                  <Icon className="size-5" />
                </a>
              ))}
            </div>
            <p className="mt-4 break-words text-xs text-navy-400">
              {profile.email} · {profile.phone}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-navy-800 pt-6 text-xs text-navy-400 sm:flex-row">
          <p>
            © {year} {loc(profile.name)}. {t.footer.rights}
          </p>
          <p>{t.footer.builtNote}</p>
        </div>
      </div>
    </footer>
  );
}
