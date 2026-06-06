import {
  Activity,
  BadgeCheck,
  Beaker,
  Bird,
  Building2,
  ClipboardPlus,
  Crown,
  Dna,
  Egg,
  Factory,
  FlaskConical,
  Globe2,
  GraduationCap,
  HeartPulse,
  Lightbulb,
  Microscope,
  Rabbit,
  ScrollText,
  Ship,
  ShieldCheck,
  ShieldPlus,
  Stethoscope,
  Syringe,
  TestTubes,
  Trophy,
  Users,
  Workflow,
  type LucideProps,
} from "lucide-react";

/** Registry mapping data icon-names to Lucide components. */
const registry = {
  Activity,
  BadgeCheck,
  Beaker,
  Bird,
  Building2,
  ClipboardPlus,
  Crown,
  Dna,
  Egg,
  Factory,
  FlaskConical,
  Globe2,
  GraduationCap,
  HeartPulse,
  Lightbulb,
  Microscope,
  Rabbit,
  ScrollText,
  Ship,
  ShieldCheck,
  ShieldPlus,
  Stethoscope,
  Syringe,
  TestTubes,
  Trophy,
  Users,
  Workflow,
} as const;

export type IconName = keyof typeof registry;

export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Cmp = registry[name as IconName] ?? FlaskConical;
  return <Cmp {...props} />;
}
