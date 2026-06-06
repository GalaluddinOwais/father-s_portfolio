import type { Metadata, Viewport } from "next";
import { Inter, Cairo, Lora } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-arabic",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const SITE_URL = "https://owais-salman.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Prof. Dr. Owais Galal Affan Salman — Veterinary Vaccine Researcher",
    template: "%s | Prof. Dr. Owais Salman",
  },
  description:
    "Academic portfolio of Prof. Dr. Owais Galal Affan Salman — Head Researcher, Department of Newcastle Disease Virus Vaccines, Veterinary Serum and Vaccine Research Institute, Agricultural Research Center, Egypt. 30+ years in veterinary virology and viral poultry vaccine development.",
  keywords: [
    "veterinary virology",
    "poultry vaccines",
    "Newcastle disease vaccine",
    "avian influenza vaccine",
    "vaccine production",
    "Agricultural Research Center Egypt",
    "Owais Salman",
    "veterinary scientist",
  ],
  authors: [{ name: "Prof. Dr. Owais Galal Affan Salman" }],
  creator: "Prof. Dr. Owais Galal Affan Salman",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  alternates: {
    canonical: "/",
    languages: { en: "/", ar: "/" },
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    alternateLocale: "ar_EG",
    url: SITE_URL,
    title: "Prof. Dr. Owais Galal Affan Salman — Veterinary Vaccine Researcher",
    description:
      "Head Researcher in viral poultry vaccines. 30+ years advancing veterinary virology and vaccine production in Egypt.",
    siteName: "Prof. Dr. Owais Salman — Academic Portfolio",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Prof. Dr. Owais Galal Affan Salman — Veterinary Vaccine Researcher",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prof. Dr. Owais Galal Affan Salman",
    description:
      "Head Researcher in viral poultry vaccines — veterinary virology & vaccine production.",
    images: ["/og-image.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  category: "science",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a1422" },
  ],
  width: "device-width",
  initialScale: 1,
};

// JSON-LD structured data for rich results.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Prof. Dr. Owais Galal Affan Salman",
  jobTitle: "Head Researcher",
  worksFor: {
    "@type": "Organization",
    name: "Veterinary Serum and Vaccine Research Institute, Agricultural Research Center",
  },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Cairo University" },
  knowsAbout: [
    "Veterinary Virology",
    "Poultry Vaccines",
    "Newcastle Disease",
    "Avian Influenza",
    "Vaccine Production",
  ],
  url: SITE_URL,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${cairo.variable} ${lora.variable} font-sans`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="no-print sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
