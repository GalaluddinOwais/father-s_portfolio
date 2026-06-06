/** Bilingual string helper. */
export interface I18nText {
  en: string;
  ar: string;
}

export interface CareerStep {
  year: string;
  title: I18nText;
}

export interface EducationItem {
  degree: I18nText;
  faculty: I18nText;
  university: I18nText;
  year: string;
  specialization?: I18nText;
}

export interface ExpertiseField {
  /** lucide-react icon name */
  icon: string;
  title: I18nText;
  description: I18nText;
}

export interface VaccineGroup {
  type: "live" | "inactivated";
  items: I18nText[];
}

export interface Project {
  title: I18nText;
  description: I18nText;
  icon: string;
}

export interface Publication {
  id: string;
  title: I18nText;
  journal: I18nText;
  year: number;
  authors: I18nText;
  /** [PUBLICATION_LINK_PLACEHOLDER] — set a real DOI/URL later. */
  doi?: string;
}

export interface ThesisStat {
  icon: string;
  label: I18nText;
  description: I18nText;
}

export interface Award {
  title: I18nText;
  organization?: I18nText;
  year?: string;
  icon: string;
}

export interface TrainingItem {
  title: I18nText;
  detail: I18nText;
  icon: string;
}

export interface Membership {
  name: I18nText;
  description: I18nText;
  icon: string;
  /** Optional logo image path in /public. Shown instead of the icon when set. */
  logo?: string;
}
