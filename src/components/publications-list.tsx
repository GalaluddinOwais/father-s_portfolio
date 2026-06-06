"use client";

import * as React from "react";
import { ExternalLink, FileSearch, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/motion";
import { useLanguage, useLocalized } from "@/i18n/language-provider";
import { publications, publicationYears } from "@/data/publications";

export function PublicationsList() {
  const { t, locale } = useLanguage();
  const loc = useLocalized();
  const [query, setQuery] = React.useState("");
  const [year, setYear] = React.useState<string>("all");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return publications.filter((p) => {
      const matchesYear = year === "all" || String(p.year) === year;
      if (!matchesYear) return false;
      if (!q) return true;
      const haystack = [
        p.title.en,
        p.title.ar,
        p.journal.en,
        p.journal.ar,
        p.authors.en,
        p.authors.ar,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, year]);

  // Group filtered results by year (descending).
  const grouped = React.useMemo(() => {
    const map = new Map<number, typeof publications>();
    for (const p of filtered) {
      const arr = map.get(p.year) ?? [];
      arr.push(p);
      map.set(p.year, arr);
    }
    return Array.from(map.entries()).sort((a, b) => b[0] - a[0]);
  }, [filtered]);

  return (
    <div className="space-y-8">
      {/* Controls + count */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.publications.searchPlaceholder}
            className="ps-10"
            aria-label={t.publications.searchPlaceholder}
          />
        </div>
        <div className="sm:w-48">
          <Select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            aria-label={t.publications.year}
          >
            <option value="all">{t.publications.allYears}</option>
            {publicationYears.map((y) => (
              <option key={y} value={String(y)}>
                {y}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <p className="text-sm text-muted-foreground" aria-live="polite">
        <span className="font-semibold text-foreground">{filtered.length}</span>{" "}
        {t.publications.results}
      </p>

      {/* Results */}
      {grouped.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border py-16 text-center text-muted-foreground">
          <FileSearch className="size-8 opacity-50" />
          <p>{t.publications.noResults}</p>
        </div>
      ) : (
        <div className="space-y-10">
          {grouped.map(([groupYear, items]) => (
            <div key={groupYear} className="print-break">
              <div className="mb-4 flex items-center gap-3">
                <h3 className="text-xl font-bold text-medical-700 dark:text-medical-300">
                  {groupYear}
                </h3>
                <span className="h-px flex-1 bg-border" />
                <Badge variant="secondary">{items.length}</Badge>
              </div>
              <ul className="space-y-3">
                {items.map((p) => (
                  <Reveal key={p.id} as="li">
                    <article className="hover-lift rounded-xl border border-border bg-card p-5 shadow-sm">
                      <h4 className="text-base font-semibold leading-snug text-foreground">
                        {loc(p.title)}
                      </h4>
                      <p className="mt-1.5 text-sm text-muted-foreground">
                        <span className="font-medium text-foreground/80">
                          {loc(p.journal)}
                        </span>
                        {" · "}
                        {p.year}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {t.publications.authors}: {loc(p.authors)}
                      </p>
                      <div className="mt-3">
                        <a
                          href={p.doi || "#"}
                          target={p.doi ? "_blank" : undefined}
                          rel="noopener noreferrer"
                          aria-disabled={!p.doi}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-medical-700 transition-colors hover:text-medical-900 dark:text-medical-300"
                          title={
                            p.doi
                              ? t.publications.viewDoi
                              : "[PUBLICATION_LINK_PLACEHOLDER]"
                          }
                        >
                          <ExternalLink className="size-3.5" />
                          {p.doi
                            ? t.publications.viewDoi
                            : locale === "ar"
                              ? "[رابط البحث — عنصر نائب]"
                              : "[PUBLICATION_LINK_PLACEHOLDER]"}
                        </a>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
