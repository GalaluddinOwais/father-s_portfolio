"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, FileText, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionBackground } from "@/components/section-background";
import { useLanguage } from "@/i18n/language-provider";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-gradient-to-b from-medical-50 via-background to-background pt-16 dark:from-navy-900 dark:via-background"
    >
      <SectionBackground variant="light" priority />

      <div className="container relative z-10 mx-auto grid items-center gap-12 px-6 py-16 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Text column */}
        <div className="flex flex-col items-start gap-6 rounded-3xl border border-white/40 bg-background/70 p-6 text-start shadow-lg backdrop-blur-md sm:p-8 dark:border-white/10 dark:bg-navy-950/60">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl md:text-5xl"
          >
            <span className="block text-xl font-semibold text-medical-700 dark:text-medical-300 sm:text-2xl md:text-3xl">
              {t.hero.title}
            </span>
            <span className="block">{t.hero.name}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="space-y-1"
          >
            <p className="text-lg font-semibold text-medical-700 dark:text-medical-300 md:text-xl">
              {t.hero.role}
            </p>
            <p className="max-w-xl text-sm text-foreground/75 md:text-base">
              {t.hero.department}
            </p>
            <p className="text-sm font-medium text-foreground/85">
              {t.hero.institute}
            </p>
            <p className="text-sm text-foreground/70">{t.hero.center}</p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="max-w-xl text-base leading-relaxed text-foreground/80"
          >
            {t.hero.bio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="flex flex-wrap gap-3"
          >
            <Button asChild size="lg">
              <a href="#contact">
                <Mail className="size-4" />
                {t.hero.contactBtn}
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/publications">
                <FileText className="size-4" />
                {t.hero.publicationsBtn}
              </Link>
            </Button>
          </motion.div>

          {/* Institutional logos */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-2 flex flex-wrap items-center gap-3"
          >
            <div className="flex h-16 items-center justify-center rounded-xl bg-white p-2 shadow-sm ring-1 ring-black/5">
              <Image
                src="/INSTITUTE_LOGO.jpg"
                alt={t.hero.institute}
                width={56}
                height={56}
                className="h-full w-auto object-contain"
              />
            </div>
            <div className="flex h-16 items-center justify-center rounded-xl bg-white px-3 py-2 shadow-sm ring-1 ring-black/5">
              <Image
                src="/AGRICULTURAL_RESEARCH_CENTER_LOGO.png"
                alt={t.hero.center}
                width={120}
                height={56}
                className="h-full w-auto object-contain"
              />
            </div>
          </motion.div>
        </div>

        {/* Portrait column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-medical-400/30 to-medical-700/20 blur-2xl" />
          <div className="relative rounded-[2rem] border border-medical-200/60 bg-card/60 p-3 shadow-xl backdrop-blur-sm dark:border-navy-700">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl">
              <Image
                src="/Profile.png"
                alt={t.hero.profileAlt}
                fill
                priority
                sizes="(max-width: 768px) 80vw, 384px"
                className="object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <a
        href="#about"
        className="no-print absolute bottom-6 start-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-muted-foreground transition-colors hover:text-foreground rtl:translate-x-1/2"
        aria-label={t.hero.scroll}
      >
        <span className="text-[11px] uppercase tracking-wider">
          {t.hero.scroll}
        </span>
        <ArrowDown className="size-4 animate-bounce" />
      </a>
    </section>
  );
}
