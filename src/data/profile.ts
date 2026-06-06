import type { CareerStep, EducationItem } from "./types";

/** Central contact + identity placeholders — edit these to go live. */
export const profile = {
  name: { en: "Prof. Dr. Owais Galal Affan Salman", ar: "أ.د. عويس جلال عفان سلمان" },
  shortName: { en: "Dr. Owais Salman", ar: "د. عويس سلمان" },
  // Placeholders — replace with real values.
  phone: "+201018260045",
  email: "doctorowissalmanrhdv@gmail.com",
  office: {
    en: "Veterinary Serum and Vaccine Research Institute (VSVRI), Abbasia, Cairo, Egypt",
    ar: "معهد بحوث الأمصال واللقاحات البيطرية، العباسية، القاهرة، مصر",
  },
  // Office location. `mapLink` opens Google Maps; `mapEmbed` is the iframe src (no API key needed).
  map: {
    link: "https://maps.app.goo.gl/fVRvv6WVyKEGBJ9r7",
    embed:
      "https://www.google.com/maps?q=30.0579449,31.2936823&z=17&output=embed",
  },
  social: {
    facebook: "https://www.facebook.com/wysslman",
    linkedin: "https://www.linkedin.com/in/dr-owais-salman-428747120/",
  },
} as const;

export const careerSteps: CareerStep[] = [
  { year: "1995", title: { en: "Veterinary Doctor III", ar: "طبيب بيطري ثالث" } },
  { year: "2002", title: { en: "Veterinary Doctor II", ar: "طبيب بيطري ثانٍ" } },
  { year: "2004", title: { en: "Assistant Researcher", ar: "باحث مساعد" } },
  { year: "2008", title: { en: "Researcher", ar: "باحث" } },
  { year: "2013", title: { en: "Senior Researcher", ar: "باحث أول" } },
  { year: "2018", title: { en: "Head Researcher", ar: "رئيس بحوث" } },
];

export const education: EducationItem[] = [
  {
    degree: {
      en: "Bachelor of Veterinary Medical Sciences",
      ar: "بكالوريوس العلوم الطبية البيطرية",
    },
    faculty: { en: "Faculty of Veterinary Medicine", ar: "كلية الطب البيطري" },
    university: { en: "Cairo University", ar: "جامعة القاهرة" },
    year: "1994",
  },
  {
    degree: {
      en: "Master of Veterinary Medical Sciences",
      ar: "ماجستير العلوم الطبية البيطرية",
    },
    faculty: { en: "Faculty of Veterinary Medicine", ar: "كلية الطب البيطري" },
    university: { en: "Cairo University", ar: "جامعة القاهرة" },
    year: "1999",
    specialization: { en: "Poultry Diseases", ar: "أمراض الدواجن" },
  },
  {
    degree: {
      en: "PhD in Veterinary Medical Sciences",
      ar: "دكتوراه في العلوم الطبية البيطرية",
    },
    faculty: { en: "Faculty of Veterinary Medicine", ar: "كلية الطب البيطري" },
    university: { en: "Cairo University", ar: "جامعة القاهرة" },
    year: "2007",
    specialization: { en: "Poultry Diseases", ar: "أمراض الدواجن" },
  },
];

/** Headline statistics for the stats band. */
export const stats = {
  years: 30,
  publications: 24,
  vaccinePrograms: 16,
  projects: 4,
};
