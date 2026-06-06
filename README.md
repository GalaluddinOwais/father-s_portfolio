# Prof. Dr. Owais Galal Affan Salman — Academic Portfolio

A production-quality, fully bilingual (English / العربية) personal academic
portfolio for a veterinary vaccine researcher. Frontend-only, static content,
no backend or database.

## Tech stack

- **Next.js 15** (App Router) + **React 19**
- **TypeScript**
- **Tailwind CSS** with a soft medical-blue / deep-navy design system
- **shadcn/ui**-style primitives (local, dependency-light)
- **Framer Motion** for subtle scroll animations
- **lucide-react** icons
- **next-themes** for dark mode

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve production build
```

## Features

- Fully bilingual EN / AR with a navbar language switcher and proper **RTL**.
- Light / **dark mode** (system-aware, persisted).
- Sticky navbar, smooth-scroll nav, scroll-spy active link, back-to-top.
- Scroll-reveal animations + animated scientific background.
- **Dedicated publications page** (`/publications`) — searchable, filter by year,
  grouped by year, count statistics.
- **Print-friendly CV page** (`/cv`) with a Download/Print button (`window.print`).
- SEO metadata, Open Graph + Twitter cards, dynamic OG image, JSON-LD,
  `sitemap.xml`, `robots.txt`, web manifest.
- Accessible: skip link, focus rings, ARIA labels, semantic landmarks.
- Mobile-first responsive layouts throughout.

## Editing content

All content is centralized and bilingual. **Edit these files only:**

| File | Contents |
|------|----------|
| `src/i18n/dictionary.ts` | All UI labels & section copy (EN + AR) |
| `src/data/profile.ts` | Name, contact placeholders, career steps, education, headline stats |
| `src/data/expertise.ts` | Research expertise cards |
| `src/data/vaccines.ts` | Live & inactivated vaccine lists |
| `src/data/projects.ts` | Major projects |
| `src/data/publications.ts` | Publications (add real DOIs via the `doi` field) |
| `src/data/academic.ts` | Thesis supervision, awards, training, memberships |

Each data item uses a `{ en, ar }` shape — fill in both languages.

## Placeholders to replace

Search the codebase for these tokens and swap in real assets/values:

- `[PROFILE_IMAGE_PLACEHOLDER]`, `[PROJECT_IMAGE_PLACEHOLDER]`
- `[INSTITUTE_LOGO_PLACEHOLDER]`, `[AGRICULTURAL_RESEARCH_CENTER_LOGO_PLACEHOLDER]`
- `[PHONE_PLACEHOLDER]`, `[EMAIL_PLACEHOLDER]`, `[OFFICE_ADDRESS_PLACEHOLDER]` (in `src/data/profile.ts`)
- `[GOOGLE_SCHOLAR_PLACEHOLDER]`, `[RESEARCHGATE_PLACEHOLDER]`, `[ORCID_PLACEHOLDER]`, `[LINKEDIN_PLACEHOLDER]` (in `src/data/profile.ts`)
- `[PUBLICATION_LINK_PLACEHOLDER]` — set the `doi` field per publication
- Google Maps placeholder — replace the map box in `src/components/sections/contact.tsx`

To use real images, drop them in `public/` and replace the
`ImagePlaceholder` / `LogoPlaceholder` components with `next/image`.

## Project structure

```
src/
  app/                 # routes: / , /publications , /cv  + SEO files
  components/
    sections/          # one file per home-page section
    ui/                # button, card, input, badge, select, slot
    ...                # navbar, footer, motion, placeholders, etc.
  data/                # bilingual static content
  i18n/                # locale config, dictionary, language provider
  lib/                 # utils (cn)
```

> **Note:** Publication titles/journals are representative placeholders in the
> researcher's field; replace with verified records before publishing.
