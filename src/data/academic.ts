import type { Award, Membership, ThesisStat, TrainingItem } from "./types";

export const thesisStats: ThesisStat[] = [
  {
    icon: "GraduationCap",
    label: { en: "Master's Theses Supervised", ar: "رسائل ماجستير تم الإشراف عليها" },
    description: {
      en: "Supervision of M.V.Sc. candidates in poultry diseases and virology.",
      ar: "الإشراف على طلاب الماجستير في أمراض الدواجن والفيروسات.",
    },
  },
  {
    icon: "ScrollText",
    label: { en: "PhD Theses Supervised", ar: "رسائل دكتوراه تم الإشراف عليها" },
    description: {
      en: "Doctoral supervision in vaccine development and veterinary virology.",
      ar: "الإشراف على الدكتوراه في تطوير اللقاحات والفيروسات البيطرية.",
    },
  },
  {
    icon: "Users",
    label: { en: "Examination Committees", ar: "لجان المناقشة والحكم" },
    description: {
      en: "Service on examination and discussion committees for graduate theses.",
      ar: "المشاركة في لجان الفحص والمناقشة لرسائل الدراسات العليا.",
    },
  },
];

export const awards: Award[] = [
  {
    icon: "Trophy",
    title: { en: "Best Scientific Thesis Award", ar: "جائزة أفضل رسالة علمية" },
    organization: {
      en: "Egyptian Veterinary Poultry Association",
      ar: "الجمعية المصرية لأمراض الدواجن البيطرية",
    },
    year: "2008",
  },
  {
    icon: "Crown",
    title: { en: "Appointment as Head Researcher", ar: "التعيين كرئيس بحوث" },
    organization: { en: "Agricultural Research Center", ar: "مركز البحوث الزراعية" },
    year: "2018",
  },
  {
    icon: "Globe2",
    title: {
      en: "International Training Participation",
      ar: "المشاركة في تدريبات دولية",
    },
    organization: {
      en: "Biosafety & Vaccine Production Programs",
      ar: "برامج الأمان الحيوي وإنتاج اللقاحات",
    },
  },
  {
    icon: "Lightbulb",
    title: {
      en: "Vaccine Development Leadership",
      ar: "ريادة في تطوير اللقاحات",
    },
    organization: {
      en: "Viral Poultry Vaccines Department",
      ar: "قسم اللقاحات الفيروسية للدواجن",
    },
  },
];

export const trainingItems: TrainingItem[] = [
  {
    icon: "ShieldCheck",
    title: { en: "Biosafety Training", ar: "تدريب الأمان الحيوي" },
    detail: {
      en: "Advanced biosafety and biosecurity practices for vaccine facilities.",
      ar: "ممارسات متقدمة في الأمان والأمن الحيوي لمنشآت اللقاحات.",
    },
  },
  {
    icon: "Factory",
    title: { en: "Vaccine Production Programs", ar: "برامج إنتاج اللقاحات" },
    detail: {
      en: "Hands-on training in industrial viral vaccine manufacturing.",
      ar: "تدريب عملي على التصنيع الصناعي للقاحات الفيروسية.",
    },
  },
  {
    icon: "Dna",
    title: { en: "Biotechnology Workshops", ar: "ورش التقنية الحيوية" },
    detail: {
      en: "Modern biotechnology applications in vaccine science.",
      ar: "تطبيقات التقنية الحيوية الحديثة في علوم اللقاحات.",
    },
  },
  {
    icon: "Microscope",
    title: { en: "Jordan Diagnostic Workshop", ar: "ورشة التشخيص بالأردن" },
    detail: {
      en: "Regional workshop on veterinary diagnostic techniques in Jordan.",
      ar: "ورشة إقليمية حول تقنيات التشخيص البيطري في الأردن.",
    },
  },
  {
    icon: "Globe2",
    title: { en: "International Biosafety Programs", ar: "برامج الأمان الحيوي الدولية" },
    detail: {
      en: "Participation in international biosafety capacity-building programs.",
      ar: "المشاركة في برامج دولية لبناء قدرات الأمان الحيوي.",
    },
  },
  {
    icon: "Ship",
    title: {
      en: "Somalia Veterinary Quarantine Experience",
      ar: "خبرة الحجر البيطري في الصومال",
    },
    detail: {
      en: "Field experience in veterinary quarantine operations in Somalia.",
      ar: "خبرة ميدانية في عمليات الحجر البيطري في الصومال.",
    },
  },
];

export const memberships: Membership[] = [
  {
    icon: "Stethoscope",
    logo: "/EgyptianVeterinariansSyndicate.png",
    name: { en: "Egyptian Veterinary Syndicate", ar: "نقابة الأطباء البيطريين المصرية" },
    description: {
      en: "Member of the national professional body for veterinarians in Egypt.",
      ar: "عضو في الهيئة المهنية الوطنية للأطباء البيطريين في مصر.",
    },
  },
  {
    icon: "Bird",
    logo: "/evpa-fav.png",
    name: {
      en: "Egyptian Veterinary Poultry Association",
      ar: "الجمعية البيطرية المصرية للدواجن",
    },
    description: {
      en: "Member of the leading association for poultry veterinary science.",
      ar: "عضو في الجمعية الرائدة في علوم الدواجن البيطرية.",
    },
  },
];
