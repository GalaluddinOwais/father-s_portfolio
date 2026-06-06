import type { Metadata } from "next";
import { CvContent } from "./content";

export const metadata: Metadata = {
  title: "Curriculum Vitae",
  description:
    "Print-friendly curriculum vitae of Prof. Dr. Owais Galal Affan Salman — veterinary vaccine researcher.",
  robots: { index: false, follow: true },
};

export default function CvPage() {
  return <CvContent />;
}
