import type { Metadata } from "next";
import { PublicationsPageContent } from "./content";

export const metadata: Metadata = {
  title: "Scientific Publications",
  description:
    "Complete, searchable archive of peer-reviewed publications by Prof. Dr. Owais Galal Affan Salman in veterinary virology and vaccinology.",
  openGraph: {
    title: "Scientific Publications | Prof. Dr. Owais Salman",
    description:
      "Searchable archive of peer-reviewed veterinary vaccine and virology research.",
  },
};

export default function PublicationsPage() {
  return <PublicationsPageContent />;
}
