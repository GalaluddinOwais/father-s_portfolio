"use client";

import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { BackToTop } from "@/components/back-to-top";
import { PublicationsList } from "@/components/publications-list";
import { SectionBackground } from "@/components/section-background";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/language-provider";
import { publications } from "@/data/publications";

export function PublicationsPageContent() {
  const { t } = useLanguage();

  return (
    <>
      <Navbar />
      <main id="main">
        {/* Page header */}
        <header className="relative overflow-hidden border-b border-border bg-gradient-to-b from-medical-50 to-background pb-12 pt-28 dark:from-navy-900">
          <SectionBackground variant="light" />
          <div className="container relative z-10 mx-auto px-6">
            <Button asChild variant="ghost" size="sm" className="mb-6 -ms-2">
              <Link href="/">
                <ArrowLeft className="size-4 rtl:rotate-180" />
                {t.publications.backHome}
              </Link>
            </Button>
            <div className="flex items-center gap-4">
              <span className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-medical-500 to-medical-700 text-white shadow-md">
                <BookOpen className="size-7" />
              </span>
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                  {t.publications.pageTitle}
                </h1>
                <p className="mt-1 max-w-2xl text-muted-foreground">
                  {t.publications.pageSubtitle}
                </p>
              </div>
            </div>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground">
              {publications.length}+ {t.publications.total}
            </p>
          </div>
        </header>

        <div className="container mx-auto px-6 py-12">
          <PublicationsList />
        </div>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
