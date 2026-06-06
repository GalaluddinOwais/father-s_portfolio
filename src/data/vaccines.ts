import type { VaccineGroup } from "./types";

export const vaccineGroups: VaccineGroup[] = [
  {
    type: "live",
    items: [
      { en: "Hitchner B1", ar: "هيتشنر B1" },
      { en: "LaSota", ar: "لاسوتا" },
      { en: "Clone 30", ar: "كلون 30" },
      { en: "Komarov", ar: "كوماروف" },
      { en: "Gumboro Vaccines", ar: "لقاحات الجمبورو" },
      { en: "Infectious Bronchitis Vaccines", ar: "لقاحات الالتهاب الشعبي المعدي" },
      { en: "ILT Vaccines", ar: "لقاحات الالتهاب الحنجري القصبي" },
      { en: "Duck Hepatitis Vaccines", ar: "لقاحات التهاب كبد البط" },
      { en: "Duck Plague Vaccines", ar: "لقاحات طاعون البط" },
      { en: "Reovirus Vaccines", ar: "لقاحات الريوفيروس" },
    ],
  },
  {
    type: "inactivated",
    items: [
      { en: "Newcastle Disease", ar: "مرض النيوكاسل" },
      { en: "Avian Influenza H5N1", ar: "إنفلونزا الطيور H5N1" },
      { en: "Avian Influenza H9N2", ar: "إنفلونزا الطيور H9N2" },
      { en: "Rabbit Hemorrhagic Disease", ar: "النزف الفيروسي للأرانب" },
      { en: "Combined Poultry Vaccines", ar: "لقاحات الدواجن المركبة" },
      { en: "Oil Emulsion Vaccines", ar: "اللقاحات المستحلبة بالزيت" },
    ],
  },
];
